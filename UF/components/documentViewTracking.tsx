'use client'

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import dayjs from 'dayjs'
import i18n from '@/app/components/i18n'
import { getCdnImage } from '@/app/utils/getAssets'
import { useGlobal } from '@/context/GlobalContext'
import {
  HeaderPosition,
  TooltipProps as TooltipPropsType
} from '@/types/global'
import { CommonHeaderAndTooltip } from './CommonHeaderAndTooltip'
import type { FileItem } from './DocumentViewer'
import { Modal } from './Modal'
import { Text } from './Text'

// The viewer pulls in the PDF, Word, Excel and TIFF renderers, so it is only
// loaded once a document is opened.
const DocViewer = dynamic(() => import('./DocumentViewer'), { ssr: false })

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

/** A document exactly as received from the API. Only the paths named in
 *  `fieldMap` are read. */
export type DocumentRecord = Record<string, unknown>

export type FieldPath = string

/** Where each document field lives in a record. Same idea as
 *  ProcessingTimeLine's `fieldMap`; values may be dot paths. */
export interface DocumentFieldMap {
  /** Unique per document; the viewed status is kept against it. */
  id: FieldPath
  name: FieldPath
  url: FieldPath
  /** MIME type or extension. Falls back to the extension of the name or url. */
  fileType: FieldPath
  category: FieldPath
  description: FieldPath
}

export interface DocumentViewStatus {
  total: number
  viewed: number
  /** True when no document is left to view, including when there are none. */
  allViewed: boolean
}

export interface LoadedDocument {
  blob: Blob
  /** Name of the stored file. Its extension helps when the record has no file type. */
  fileName: string
}

interface DocumentViewTrackingProps {
  documents: DocumentRecord[]
  fieldMap?: Partial<DocumentFieldMap>
  /** Fetches the file of the record with the given id. Called when the user opens a
   *  document whose url is not one the browser can open by itself. */
  loadDocument?: (recordId: string) => Promise<LoadedDocument>
  /** Shown in "Opened by …" once the current user has opened a document. */
  viewerName?: string
  /** Fired on mount and whenever the documents or their viewed statuses change. */
  onViewStatusChange?: (status: DocumentViewStatus) => void
  isLoading?: boolean
  /** Shown instead of the list when the documents could not be loaded. */
  errorMessage?: string
  onRetry?: () => void
  /** Fired when the list is scrolled near its bottom, and while the loaded documents
   *  do not fill the scroll area. Same contract as ProcessingTimeLine's. */
  onLoadMore?: () => void
  /** Shows a spinner at the end of the list and stops further `onLoadMore` calls. */
  isLoadingMore?: boolean
  /** `false` once every document has been loaded. Only read with `onLoadMore`. */
  hasMore?: boolean
  /** Shown at the end of the list, with a retry button, when the last `onLoadMore` failed. */
  loadMoreError?: string
  title?: string
  /** dayjs format for the time a document was opened. */
  timeFormat?: string
  needTooltip?: boolean
  tooltipProps?: TooltipPropsType
  headerText?: string
  headerPosition?: HeaderPosition
  className?: string
}

interface DocumentItem {
  key: string
  name: string
  details: string
  /** Null when the record carries no file to open. */
  file: FileItem | null
  /** Id to fetch the file with, or empty when `file.url` can be opened directly. */
  recordId: string
}

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

const DEFAULT_FIELD_MAP: DocumentFieldMap = {
  id: 'id',
  name: 'name',
  url: 'url',
  fileType: 'fileType',
  category: 'category',
  description: 'description'
}

const EXTENSION_MIME: Record<string, string> = {
  pdf: 'application/pdf',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  jfif: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  bmp: 'image/bmp',
  svg: 'image/svg+xml',
  tif: 'image/tiff',
  tiff: 'image/tiff',
  csv: 'text/csv',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
}

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

/** Reads a property or dot path as text; a literal key containing dots wins. */
const readText = (record: DocumentRecord, path: FieldPath): string => {
  const value =
    path in record
      ? record[path]
      : path
          .split('.')
          .reduce<unknown>((acc, part) => (isPlainObject(acc) ? acc[part] : undefined), record)
  return value === undefined || value === null || typeof value === 'object'
    ? ''
    : String(value).trim()
}

const extensionOf = (value: string) =>
  /\.([a-z0-9]+)$/i.exec(value.split(/[?#]/)[0])?.[1].toLowerCase() || ''

/** The viewer picks its renderer from a MIME type, while records may carry one,
 *  a bare extension ("PDF"), or a business type that says nothing about the file. */
const resolveMime = (type: string, name: string, url: string) => {
  if (type.includes('/') && type.toLowerCase() !== 'application/octet-stream')
    return type.toLowerCase()
  return (
    [type.replace(/^\./, '').toLowerCase(), extensionOf(name), extensionOf(url)]
      .map((extension) => EXTENSION_MIME[extension])
      .find(Boolean) || ''
  )
}

const isDirectUrl = (url: string) => /^(https?:|blob:|data:)/i.test(url)

/** Absolute, blob and data URLs are used as they are; paths live on the CDN. */
const resolveUrl = (url: string) => (!url || isDirectUrl(url) ? url : getCdnImage(url))

/* -------------------------------------------------------------------------- */
/*                              Sub components                                */
/* -------------------------------------------------------------------------- */

/** Small page thumbnail, drawn rather than loaded from the document. */
const PageThumbnail = ({ isDark }: { isDark: boolean }) => (
  <span
    aria-hidden='true'
    className={`flex h-12 w-10 shrink-0 flex-col justify-evenly rounded border ${
      isDark ? 'border-gray-600 bg-gray-900' : 'border-gray-300 bg-white'
    }`}
  >
    {[0, 1, 2].map((line) => (
      <span key={line} className={`h-0.5 w-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`} />
    ))}
  </span>
)

/** fetch() resolves on 4xx/5xx too, so the status has to be checked. */
const isReachable = async (url: string) => {
  try {
    const response = await fetch(url)
    void response.body?.cancel()
    return response.ok
  } catch {
    return false
  }
}

// DocumentViewer does not report whether a document was displayed, so the result
// is read from what it renders. These selectors mirror its markup.
const VIEWER_ERROR = 'p.text-red-500'
const VIEWER_IMAGE = 'img[alt="document"].object-contain'
const VIEWER_WORD = '.max-w-none'

/** Whether the viewer has put the content of a PDF, spreadsheet, Word or text
 *  document on screen. Images and iframes are covered by their load event. */
const hasRenderedContent = (root: HTMLElement) => {
  const canvas = root.querySelector<HTMLCanvasElement>('canvas')
  // react-pdf sizes the canvas and keeps it hidden until the page is painted.
  if (canvas) return !!canvas.style.width && canvas.style.visibility !== 'hidden'
  return !!root.querySelector(`td, pre, ${VIEWER_WORD} > *`)
}

/** DocumentViewer for one file, reporting once whether it was displayed. */
const TrackedViewer = ({
  file,
  onDisplayed,
  onFailed
}: {
  file: FileItem
  onDisplayed: (file: FileItem) => void
  onFailed: (file: FileItem) => void
}) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const files = useMemo(() => [file], [file])

  // A layout effect, so the listeners are attached before the browser can fire
  // `load`. Once the viewer is downloaded its image mounts together with this
  // component, and an image that loads at once would finish before a plain effect.
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    let settled = false

    const settle = (displayed: boolean) => {
      if (settled) return
      settled = true
      observer.disconnect()
      if (displayed) onDisplayed(file)
      else onFailed(file)
    }

    // The viewer also renders the body of an error response (a 404 page parses as
    // a CSV, and an iframe fires `load` for it), so the file itself is checked.
    // Images need no check, and may come from a host that does not allow one.
    const isPlainImage = file.fileType.startsWith('image/') && file.fileType !== 'image/tiff'
    const reachable = isPlainImage ? Promise.resolve(true) : isReachable(file.url)
    void reachable.then((ok) => {
      if (!ok) settle(false)
    })
    const settleIfReachable = async () => settle(await reachable)

    const inspect = () => {
      if (root.querySelector(VIEWER_ERROR)) settle(false)
      else if (hasRenderedContent(root)) void settleIfReachable()
    }
    const observer = new MutationObserver(inspect)
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style']
    })

    // load and error do not bubble, so they are caught in the capture phase.
    const handleLoad = ({ target }: Event) => {
      if (target instanceof HTMLIFrameElement) void settleIfReachable()
      else if (target instanceof HTMLImageElement && target.matches(VIEWER_IMAGE)) settle(true)
    }
    const handleError = ({ target }: Event) => {
      if (target instanceof HTMLImageElement && target.matches(VIEWER_IMAGE)) settle(false)
    }
    root.addEventListener('load', handleLoad, true)
    root.addEventListener('error', handleError, true)
    inspect()

    return () => {
      settled = true
      observer.disconnect()
      root.removeEventListener('load', handleLoad, true)
      root.removeEventListener('error', handleError, true)
    }
  }, [file, onDisplayed, onFailed])

  return (
    <div ref={rootRef} className='h-[65vh]'>
      <DocViewer files={files} needDocumentInfo={false} />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                               Main component                               */
/* -------------------------------------------------------------------------- */

export const DocumentViewTracking: React.FC<DocumentViewTrackingProps> = ({
  documents,
  fieldMap,
  loadDocument,
  viewerName,
  onViewStatusChange,
  isLoading = false,
  errorMessage,
  onRetry,
  onLoadMore,
  isLoadingMore = false,
  hasMore = true,
  loadMoreError,
  title,
  timeFormat = 'DD MMM · HH:mm',
  needTooltip = false,
  tooltipProps,
  headerText,
  headerPosition = 'top',
  className = ''
}) => {
  const { theme } = useGlobal()
  const isDark = theme === 'dark' || theme === 'dark-hc'
  const keyset = i18n.keyset('language')

  // Only its presence matters to the list; callers rebuild the callback on every render.
  const canLoadDocument = !!loadDocument

  const items = useMemo<DocumentItem[]>(() => {
    const fm: DocumentFieldMap = { ...DEFAULT_FIELD_MAP, ...(fieldMap || {}) }
    const seenKeys = new Set<string>()

    return (Array.isArray(documents) ? documents : [])
      .filter(isPlainObject)
      .map((record, index) => {
        const id = readText(record, fm.id)
        const recordUrl = readText(record, fm.url)
        const recordId = canLoadDocument && !isDirectUrl(recordUrl) ? recordUrl : ''
        const url = recordId ? '' : resolveUrl(recordUrl)
        const name = readText(record, fm.name)

        let key = id || url || `document-${index}`
        if (seenKeys.has(key)) key = `${key}-${index}`
        seenKeys.add(key)

        return {
          key,
          name,
          details: [readText(record, fm.category), readText(record, fm.description)]
            .filter(Boolean)
            .join(' · '),
          file: url || recordId
            ? {
                url,
                fileName: name,
                fileType: resolveMime(readText(record, fm.fileType), name, recordUrl),
                originalId: key
              }
            : null,
          recordId
        }
      })
  }, [documents, fieldMap, canLoadDocument])

  /* ---------- view tracking ---------- */
  // Document key -> when it was first opened.
  const [viewedAt, setViewedAt] = useState<Map<string, Date>>(() => new Map())
  const [failedKeys, setFailedKeys] = useState<Set<string>>(() => new Set())

  const total = items.length
  const viewed = items.filter((item) => viewedAt.has(item.key)).length
  const allViewed = viewed === total

  // Read from a ref because callers usually rebuild the callback on every render.
  const onViewStatusChangeRef = useRef(onViewStatusChange)
  useEffect(() => {
    onViewStatusChangeRef.current = onViewStatusChange
  }, [onViewStatusChange])
  useEffect(() => {
    onViewStatusChangeRef.current?.({ total, viewed, allViewed })
  }, [total, viewed, allViewed])

  /* ---------- infinite scroll ---------- */
  // Same approach as ProcessingTimeLine. The callback is read from a ref because
  // callers rebuild it on every render, which would restart the timer below.
  // After a failure only the retry button loads, or a short list would retry forever.
  const scrollRef = useRef<HTMLUListElement>(null)
  const onLoadMoreRef = useRef(onLoadMore)
  useEffect(() => {
    onLoadMoreRef.current = onLoadMore
  }, [onLoadMore])
  const canLoadMore = !!onLoadMore && hasMore && !isLoadingMore && !loadMoreError

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el || !canLoadMore) return
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 50) onLoadMoreRef.current?.()
  }

  // A list that does not overflow cannot be scrolled, so it is topped up until it does.
  useEffect(() => {
    if (!canLoadMore) return
    const timer = setTimeout(() => {
      const el = scrollRef.current
      if (el && el.scrollHeight <= el.clientHeight) onLoadMoreRef.current?.()
    }, 100)
    return () => clearTimeout(timer)
  }, [items, canLoadMore])

  /* ---------- modal ---------- */
  // The file outlives `isOpen` so the modal keeps its content while it fades out.
  const [activeFile, setActiveFile] = useState<FileItem | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  // Remounts the viewer per opening, so reopening a failed document retries it.
  const [openCount, setOpenCount] = useState(0)
  const openKeyRef = useRef<string | null>(null)
  const activeKey = activeFile?.originalId || ''

  // Changes whenever a document is opened or closed, so a file that arrives late is dropped.
  const requestRef = useRef(0)
  // Object URL of the fetched file on screen. Released once another document is opened,
  // not on close, because the modal still shows it while it fades out.
  const objectUrlRef = useRef('')
  const releaseObjectUrl = () => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current)
    objectUrlRef.current = ''
  }
  useEffect(
    () => () => {
      requestRef.current++
      releaseObjectUrl()
    },
    []
  )

  const fetchDocument = async (file: FileItem, recordId: string) => {
    const request = requestRef.current
    try {
      const loaded = await loadDocument?.(recordId)
      if (request !== requestRef.current) return
      if (!loaded) throw new Error('No file was returned')
      const url = URL.createObjectURL(loaded.blob)
      objectUrlRef.current = url
      setActiveFile({
        ...file,
        url,
        fileName: file.fileName || loaded.fileName,
        fileType: file.fileType || resolveMime(loaded.blob.type, loaded.fileName, '')
      })
    } catch (err) {
      if (request !== requestRef.current) return
      console.error(`Failed to fetch document ${recordId}`, err)
      handleFailed(file)
    }
  }

  const openDocument = (file: FileItem, recordId: string) => {
    requestRef.current++
    releaseObjectUrl()
    openKeyRef.current = file.originalId || null
    setFailedKeys((prev) => {
      const next = new Set(prev)
      next.delete(file.originalId || '')
      return next
    })
    setActiveFile(file)
    setOpenCount((count) => count + 1)
    setIsOpen(true)
    if (recordId) void fetchDocument(file, recordId)
  }

  const closeDocument = useCallback(() => {
    requestRef.current++
    openKeyRef.current = null
    setIsOpen(false)
  }, [])

  // A result that arrives after the modal was closed is ignored: the user never
  // saw that document.
  const handleDisplayed = useCallback(({ originalId }: FileItem) => {
    if (!originalId || openKeyRef.current !== originalId) return
    setViewedAt((prev) =>
      prev.has(originalId) ? prev : new Map(prev).set(originalId, new Date())
    )
  }, [])

  const handleFailed = useCallback(({ originalId }: FileItem) => {
    if (!originalId || openKeyRef.current !== originalId) return
    setFailedKeys((prev) => new Set(prev).add(originalId))
  }, [])

  /* ---------- rendering ---------- */
  const mutedText = isDark ? 'text-gray-400' : 'text-gray-500'
  const strongText = isDark ? 'text-gray-100' : 'text-gray-900'
  const buttonClass = `inline-flex shrink-0 items-center gap-1 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:cursor-not-allowed disabled:opacity-50 ${
    isDark
      ? 'border-gray-600 text-gray-200 hover:bg-gray-700'
      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
  }`

  const renderViewStatus = ({ key, file }: DocumentItem) => {
    const openedAt = viewedAt.get(key)
    if (openedAt) {
      const opened = [
        viewerName ? `${keyset('Opened by')} ${viewerName}` : keyset('Opened'),
        dayjs(openedAt).format(timeFormat)
      ].join(' · ')
      return (
        <p className={`break-words text-sm ${isDark ? 'text-green-400' : 'text-green-700'}`}>
          ✓ {opened}
        </p>
      )
    }
    const label = !file ? 'File unavailable' : failedKeys.has(key) ? 'Failed to load' : 'Not opened'
    return (
      <p className={`text-sm ${isDark ? 'text-red-400' : 'text-red-700'}`}>{keyset(label)}</p>
    )
  }

  const renderBody = () => {
    if (isLoading)
      return (
        <div className='flex justify-center py-4' role='status' aria-label={keyset('Loading')}>
          <div className='h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-blue-500' />
        </div>
      )

    if (errorMessage)
      return (
        <div className='flex flex-col items-center gap-2 py-4' role='alert'>
          <p className='text-center text-sm text-red-500'>{errorMessage}</p>
          {onRetry && (
            <button type='button' onClick={onRetry} className={buttonClass}>
              {keyset('Retry')}
            </button>
          )}
        </div>
      )

    if (total === 0)
      return <p className={`text-center text-sm ${mutedText}`}>{keyset('No data available')}</p>

    return (
      <ul
        ref={scrollRef}
        onScroll={handleScroll}
        className='flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto'
      >
        {items.map((item) => (
          <li
            key={item.key}
            className={`flex shrink-0 items-center gap-4 rounded-xl border p-4 ${
              isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
            }`}
          >
            <PageThumbnail isDark={isDark} />

            <div className='flex min-w-0 flex-1 flex-col gap-0.5'>
              <Text
                fillContainer={false}
                contentAlign='left'
                wordBreak='break-word'
                className={`text-base font-semibold leading-6 ${strongText}`}
              >
                {item.name || keyset('Untitled document')}
              </Text>
              {item.details && (
                <p className={`break-words text-sm ${mutedText}`}>{item.details}</p>
              )}
              {renderViewStatus(item)}
            </div>

            <button
              type='button'
              disabled={!item.file}
              onClick={() => item.file && openDocument(item.file, item.recordId)}
              aria-label={`${keyset('View')} ${item.name}`}
              className='shrink-0 rounded px-3 py-1 text-base font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:cursor-not-allowed disabled:no-underline disabled:opacity-50'
              style={{ color: isDark ? '#93b4ff' : 'var(--brand-color, #2f5bd3)' }}
            >
              {keyset('View')}
            </button>
          </li>
        ))}
        {isLoadingMore && (
          <li className='flex shrink-0 justify-center py-4' role='status' aria-label={keyset('Loading')}>
            <div className='h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-blue-500' />
          </li>
        )}
        {loadMoreError && !isLoadingMore && (
          <li className='flex shrink-0 flex-col items-center gap-2 py-4' role='alert'>
            <p className='text-center text-sm text-red-500'>{loadMoreError}</p>
            <button type='button' onClick={onLoadMore} className={buttonClass}>
              {keyset('Retry')}
            </button>
          </li>
        )}
      </ul>
    )
  }

  return (
    <>
      <CommonHeaderAndTooltip
        needTooltip={needTooltip}
        tooltipProps={tooltipProps}
        headerText={headerText}
        headerPosition={headerPosition}
        className={className}
      >
        <div
          className={`flex h-full min-h-0 flex-col rounded-xl border p-4 ${
            isDark ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'
          }`}
        >
          <div className='mb-4 flex shrink-0 flex-wrap items-center justify-between gap-3'>
            {title && <h3 className={`text-lg font-semibold ${strongText}`}>{title}</h3>}
            {!isLoading && !errorMessage && total > 0 && (
              <span className={`text-sm ${mutedText}`} aria-live='polite'>
                {viewed} {keyset('of')} {total}
                {onLoadMore && hasMore ? '+' : ''} {keyset('opened')}
              </span>
            )}
          </div>
          {renderBody()}
        </div>
      </CommonHeaderAndTooltip>

      {/* Outside the tooltip wrapper, so hovering the document does not trigger it. */}
      <Modal
        open={isOpen}
        onClose={closeDocument}
        title={activeFile?.fileName || keyset('Document')}
        className='w-[90vw] max-w-5xl'
        footer={
          <button type='button' onClick={closeDocument} className={buttonClass}>
            {keyset('Close')}
          </button>
        }
      >
        {failedKeys.has(activeKey) && (
          <p className='mb-2 text-sm text-red-500' role='alert'>
            {keyset('This document could not be displayed. Close it and try again.')}
          </p>
        )}
        {activeFile && !activeFile.url && !failedKeys.has(activeKey) && (
          <div
            className='flex h-[65vh] items-center justify-center'
            role='status'
            aria-label={keyset('Loading')}
          >
            <div className='h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-blue-500' />
          </div>
        )}
        {activeFile?.url && (
          <TrackedViewer
            key={openCount}
            file={activeFile}
            onDisplayed={handleDisplayed}
            onFailed={handleFailed}
          />
        )}
      </Modal>
    </>
  )
}

export default DocumentViewTracking
