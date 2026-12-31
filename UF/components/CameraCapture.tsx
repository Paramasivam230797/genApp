'use client'
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Modal } from './Modal'
import { Button } from './Button'

type CameraCaptureProps = {
  title?: string
  onCapture: (photo: Blob) => void
  onClose: () => void
}

type CameraStatus = 'starting' | 'live' | 'captured' | 'error'

const getCameraErrorMessage = (err: any): string => {
  switch (err?.name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'Camera access was blocked. Allow camera access for this site in your browser settings and try again.'
    case 'NotFoundError':
    case 'OverconstrainedError':
      return 'No camera was found. Connect a camera and try again.'
    case 'NotReadableError':
    case 'AbortError':
      return 'The camera could not be started. It may be in use by another application.'
    default:
      return 'The camera could not be started. Please try again.'
  }
}

// Mount to open the camera, unmount to close it. The parent receives the
// confirmed photo as a JPEG blob; nothing is uploaded from here.
const CameraCapture = ({ title, onCapture, onClose }: CameraCaptureProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [status, setStatus] = useState<CameraStatus>('starting')
  const [errorMessage, setErrorMessage] = useState('')
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([])
  const [selectedDeviceId, setSelectedDeviceId] = useState('')
  const [activeDeviceId, setActiveDeviceId] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null)

  // The stream only runs while no photo is being reviewed. Cleanup also covers
  // the permission prompt being answered after the dialog was closed.
  useEffect(() => {
    if (photo) return
    let cancelled = false
    let stream: MediaStream | null = null
    const video = videoRef.current

    const start = async () => {
      setStatus('starting')
      if (!navigator.mediaDevices?.getUserMedia) {
        setErrorMessage(
          'Camera is not available. It requires a supported browser and a secure (HTTPS) connection.'
        )
        setStatus('error')
        return
      }
      try {
        const media = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            width: { ideal: 1920 },
            height: { ideal: 1080 },
            ...(selectedDeviceId
              ? { deviceId: { exact: selectedDeviceId } }
              : { facingMode: { ideal: 'environment' } })
          }
        })
        if (cancelled) {
          media.getTracks().forEach(track => track.stop())
          return
        }
        stream = media
        const track = media.getVideoTracks()[0]
        track.onended = () => {
          if (cancelled) return
          setErrorMessage('The camera was disconnected.')
          setStatus('error')
        }
        if (video) {
          video.srcObject = media
          await video.play()
        }
        if (cancelled) return
        setActiveDeviceId(track.getSettings().deviceId || '')
        setStatus('live')

        const all = await navigator.mediaDevices.enumerateDevices()
        if (!cancelled) setDevices(all.filter(d => d.kind === 'videoinput'))
      } catch (err) {
        if (cancelled) return
        setErrorMessage(getCameraErrorMessage(err))
        setStatus('error')
      }
    }
    start()

    return () => {
      cancelled = true
      stream?.getTracks().forEach(track => track.stop())
      if (video) video.srcObject = null
    }
  }, [photo, selectedDeviceId, attempt])

  useEffect(() => {
    if (!photo) return
    return () => URL.revokeObjectURL(photo.url)
  }, [photo])

  const handleCapture = () => {
    const video = videoRef.current
    if (!video?.videoWidth) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d')?.drawImage(video, 0, 0)
    canvas.toBlob(
      blob => {
        if (!blob) {
          setErrorMessage('The photo could not be captured. Please try again.')
          setStatus('error')
          return
        }
        setPhoto({ blob, url: URL.createObjectURL(blob) })
        setStatus('captured')
      },
      'image/jpeg',
      0.92
    )
  }

  const handleRetry = () => {
    setSelectedDeviceId('')
    setAttempt(prev => prev + 1)
  }

  const buttonClass = 'px-4 py-1.5 text-sm'

  return createPortal(
    <Modal
      open
      onClose={onClose}
      title={title}
      className='w-[min(92vw,720px)]'
      footer={
        <>
          {status === 'captured' && photo ? (
            <>
              <Button
                view='outlined-action'
                fillContainer={false}
                className={buttonClass}
                onClick={() => setPhoto(null)}
              >
                Retake
              </Button>
              <Button
                fillContainer={false}
                className={buttonClass}
                onClick={() => onCapture(photo.blob)}
              >
                Upload photo
              </Button>
            </>
          ) : status === 'error' ? (
            <Button
              fillContainer={false}
              className={buttonClass}
              onClick={handleRetry}
            >
              Try again
            </Button>
          ) : (
            <Button
              fillContainer={false}
              className={buttonClass}
              disabled={status !== 'live'}
              onClick={handleCapture}
            >
              Capture
            </Button>
          )}
        </>
      }
    >
      <div className='flex flex-col gap-3'>
        {devices.length > 1 && !photo && (
          <select
            aria-label='Select camera'
            className='w-full rounded-md border border-gray-300 bg-transparent px-2 py-1.5 text-sm'
            value={selectedDeviceId || activeDeviceId}
            onChange={e => setSelectedDeviceId(e.target.value)}
          >
            {devices.map((device, i) => (
              <option
                key={device.deviceId || i}
                value={device.deviceId}
                className='text-gray-800'
              >
                {device.label || `Camera ${i + 1}`}
              </option>
            ))}
          </select>
        )}

        <div className='relative flex h-[50vh] items-center justify-center overflow-hidden rounded-lg bg-black'>
          <video
            ref={videoRef}
            playsInline
            muted
            className={`h-full w-full object-contain ${
              status === 'live' ? '' : 'invisible'
            }`}
          />
          {photo && (
            <img
              src={photo.url}
              alt='Captured photo'
              className='absolute inset-0 h-full w-full object-contain'
            />
          )}
          {status === 'starting' && (
            <span role='status' className='absolute text-sm text-white'>
              Starting camera…
            </span>
          )}
          {status === 'error' && (
            <span
              role='alert'
              className='absolute px-6 text-center text-sm text-white'
            >
              {errorMessage}
            </span>
          )}
        </div>
      </div>
    </Modal>,
    document.body
  )
}

export default CameraCapture
