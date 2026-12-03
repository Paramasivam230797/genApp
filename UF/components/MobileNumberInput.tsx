'use client'

import React, {
  useState,
  useEffect,
  useRef,
  useLayoutEffect,
  useId,
  useMemo
} from 'react'
import { createPortal } from 'react-dom'
import { useGlobal } from '@/context/GlobalContext'
import { useEventBus } from '@/context/EventBusContext'
import { useInfoMsg } from '@/app/components/infoMsgHandler'
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io'
import {
  TextAreaPin,
  TextInputView,
  HeaderPosition,
  TooltipProps as TooltipPropsType,
  ComponentEvents
} from '@/types/global'
import { getBorderRadiusClass } from '@/app/utils/branding'
import { RiCloseCircleLine } from 'react-icons/ri'
import { CommonHeaderAndTooltip } from './CommonHeaderAndTooltip'

type ContentAlign = 'center' | 'left' | 'right'

// Same stroke palette as TextInput / Dropdown - single source of truth for every border state
const STROKE = {
  light: '#E5E5E5',
  dark: '#484848',
  invalid: '#EF4444',
  valid: '#10B981',
  none: 'transparent'
} as const

const getDefaultStroke = (isDark: boolean, view: TextInputView) =>
  view === 'clear' ? STROKE.none : isDark ? STROKE.dark : STROKE.light

// ---------------------------------------------------------------------------
// Country data
// ---------------------------------------------------------------------------

/**
 * Simplified, round flag drawn as inline SVG, so no image assets or network
 * calls are needed. Stripes fill the circle; the optional parts are drawn on top.
 */
export interface FlagSpec {
  stripes: string[]
  direction?: 'h' | 'v'
  /** Vertical band on the hoist (left) side */
  hoist?: string
  /** Top-left rectangle */
  canton?: string
  /** Centered cross, optionally with a border (e.g. GB) */
  cross?: { color: string; border?: string }
  /** Circle emblem, in a 20x20 viewBox */
  dot?: { color: string; cx?: number; cy?: number; r?: number }
}

export interface CountryOption {
  /** ISO 3166-1 alpha-2 code, e.g. "IN" */
  code: string
  name: string
  /** Dial code without "+", e.g. "91" */
  dialCode: string
  /** Allowed length of the national number (trunk prefix excluded) */
  minLength: number
  maxLength: number
  /** Digit groups used for display, e.g. [3, 3, 3] -> "977 123 456" */
  format: number[]
  /** National trunk prefix the user may type, e.g. "0" -> "0977 123 456" */
  trunkPrefix?: string
  /** Built-in flag spec, or any custom node (e.g. an <Image />) */
  flag?: FlagSpec | React.ReactNode
}

export const MOBILE_COUNTRIES: CountryOption[] = [
  { code: 'IN', name: 'India', dialCode: '91', minLength: 10, maxLength: 10, format: [4, 3, 3], trunkPrefix: '0', flag: { stripes: ['#FF9933', '#FFFFFF', '#138808'], dot: { color: '#000080', r: 2.2 } } },
  { code: 'ZM', name: 'Zambia', dialCode: '260', minLength: 9, maxLength: 9, format: [3, 3, 3], trunkPrefix: '0', flag: { stripes: ['#198A00', '#198A00', '#198A00', '#DE2010', '#000000', '#EF7D00'], direction: 'v' } },
  { code: 'US', name: 'United States', dialCode: '1', minLength: 10, maxLength: 10, format: [3, 3, 4], flag: { stripes: ['#B22234', '#FFFFFF', '#B22234', '#FFFFFF', '#B22234', '#FFFFFF', '#B22234'], canton: '#3C3B6E' } },
  { code: 'GB', name: 'United Kingdom', dialCode: '44', minLength: 10, maxLength: 10, format: [4, 6], trunkPrefix: '0', flag: { stripes: ['#012169'], cross: { color: '#C8102E', border: '#FFFFFF' } } },
  { code: 'AE', name: 'United Arab Emirates', dialCode: '971', minLength: 9, maxLength: 9, format: [2, 3, 4], trunkPrefix: '0', flag: { stripes: ['#00732F', '#FFFFFF', '#000000'], hoist: '#FF0000' } },
  { code: 'ZA', name: 'South Africa', dialCode: '27', minLength: 9, maxLength: 9, format: [2, 3, 4], trunkPrefix: '0', flag: { stripes: ['#E03C31', '#FFFFFF', '#007749', '#FFFFFF', '#001489'], hoist: '#000000' } },
  { code: 'KE', name: 'Kenya', dialCode: '254', minLength: 9, maxLength: 9, format: [3, 3, 3], trunkPrefix: '0', flag: { stripes: ['#000000', '#BB0000', '#006600'] } },
  { code: 'TZ', name: 'Tanzania', dialCode: '255', minLength: 9, maxLength: 9, format: [3, 3, 3], trunkPrefix: '0', flag: { stripes: ['#1EB53A', '#000000', '#00A3DD'] } },
  { code: 'MW', name: 'Malawi', dialCode: '265', minLength: 9, maxLength: 9, format: [3, 3, 3], trunkPrefix: '0', flag: { stripes: ['#000000', '#CE1126', '#339E35'] } },
  { code: 'ZW', name: 'Zimbabwe', dialCode: '263', minLength: 9, maxLength: 9, format: [2, 3, 4], trunkPrefix: '0', flag: { stripes: ['#006400', '#FFD200', '#D40000', '#000000', '#D40000', '#FFD200', '#006400'], hoist: '#FFFFFF' } },
  { code: 'BW', name: 'Botswana', dialCode: '267', minLength: 8, maxLength: 8, format: [2, 3, 3], flag: { stripes: ['#75AADB', '#75AADB', '#FFFFFF', '#000000', '#FFFFFF', '#75AADB', '#75AADB'] } },
  { code: 'NG', name: 'Nigeria', dialCode: '234', minLength: 10, maxLength: 10, format: [3, 3, 4], trunkPrefix: '0', flag: { stripes: ['#008751', '#FFFFFF', '#008751'], direction: 'v' } },
  { code: 'SG', name: 'Singapore', dialCode: '65', minLength: 8, maxLength: 8, format: [4, 4], flag: { stripes: ['#EF3340', '#FFFFFF'] } },
  { code: 'MY', name: 'Malaysia', dialCode: '60', minLength: 9, maxLength: 10, format: [2, 4, 4], trunkPrefix: '0', flag: { stripes: ['#CC0001', '#FFFFFF', '#CC0001', '#FFFFFF', '#CC0001', '#FFFFFF', '#CC0001'], canton: '#010066' } },
  { code: 'CN', name: 'China', dialCode: '86', minLength: 11, maxLength: 11, format: [3, 4, 4], flag: { stripes: ['#DE2910'], dot: { color: '#FFDE00', cx: 6, cy: 6, r: 2.4 } } },
  { code: 'DE', name: 'Germany', dialCode: '49', minLength: 10, maxLength: 11, format: [3, 4, 4], trunkPrefix: '0', flag: { stripes: ['#000000', '#DD0000', '#FFCE00'] } },
  { code: 'FR', name: 'France', dialCode: '33', minLength: 9, maxLength: 9, format: [1, 2, 2, 2, 2], trunkPrefix: '0', flag: { stripes: ['#002395', '#FFFFFF', '#ED2939'], direction: 'v' } }
]

// ---------------------------------------------------------------------------
// Pure helpers (exported so forms can validate on submit with the same rules)
// ---------------------------------------------------------------------------

/** Removes a leading trunk prefix ("0977..." -> "977...") */
export const getNationalNumber = (digits: string, country: CountryOption) =>
  country.trunkPrefix && digits.startsWith(country.trunkPrefix)
    ? digits.slice(country.trunkPrefix.length)
    : digits

/** Groups digits for display, keeping a typed trunk prefix in the first group */
export const formatMobileNumber = (digits: string, country: CountryOption) => {
  if (!digits) return ''
  const national = getNationalNumber(digits, country)
  const trunk = digits.slice(0, digits.length - national.length)
  const parts: string[] = []
  let i = 0
  for (const size of country.format) {
    if (i >= national.length) break
    parts.push(national.slice(i, i + size))
    i += size
  }
  if (i < national.length) {
    if (parts.length) parts[parts.length - 1] += national.slice(i)
    else parts.push(national.slice(i))
  }
  if (trunk) parts[0] = trunk + (parts[0] ?? '')
  return parts.join(' ')
}

/** "+<dial><national>" (E.164), or '' when no number is entered */
export const toFullNumber = (digits: string, country: CountryOption) => {
  const national = getNationalNumber(digits, country)
  return national ? `+${country.dialCode}${national}` : ''
}

/** Returns an error message, or undefined when empty or valid */
export const validateMobileNumber = (
  digits: string,
  country: CountryOption
): string | undefined => {
  if (!digits) return undefined
  const { length } = getNationalNumber(digits, country)
  if (length >= country.minLength && length <= country.maxLength) return undefined
  const expected =
    country.minLength === country.maxLength
      ? `${country.minLength}`
      : `${country.minLength}-${country.maxLength}`
  return `Enter a valid ${expected}-digit mobile number for ${country.name}`
}

/**
 * Splits a stored value into country + digits. A value starting with "+" is
 * matched on the longest dial code; ties (e.g. +1) prefer `preferredCode`.
 */
export const parseMobileNumber = (
  raw: string,
  countries: CountryOption[],
  preferredCode?: string
): { country?: CountryOption; digits: string } => {
  const trimmed = (raw ?? '').trim()
  const allDigits = trimmed.replace(/\D/g, '')
  if (!allDigits) return { digits: '' }
  if (trimmed.startsWith('+')) {
    const matches = countries
      .filter(c => allDigits.startsWith(c.dialCode))
      .sort((a, b) => b.dialCode.length - a.dialCode.length)
    if (matches.length) {
      const longest = matches[0].dialCode.length
      const best =
        matches.find(c => c.code === preferredCode && c.dialCode.length === longest) ??
        matches[0]
      return { country: best, digits: allDigits.slice(best.dialCode.length) }
    }
  }
  return { digits: allDigits }
}

// ---------------------------------------------------------------------------
// Flag
// ---------------------------------------------------------------------------

const isFlagSpec = (flag: CountryOption['flag']): flag is FlagSpec =>
  !!flag && typeof flag === 'object' && !React.isValidElement(flag) && 'stripes' in flag

const CountryFlag: React.FC<{ country: CountryOption; size?: number }> = ({
  country,
  size = 20
}) => {
  const clipId = `mni-flag-${useId().replace(/:/g, '')}`
  const { flag } = country

  if (flag && !isFlagSpec(flag)) {
    return (
      <span
        className='inline-flex shrink-0 overflow-hidden rounded-full'
        style={{ width: size, height: size }}
      >
        {flag}
      </span>
    )
  }

  if (!flag) {
    return (
      <span
        className='inline-flex shrink-0 items-center justify-center rounded-full bg-gray-200 text-[8px] font-semibold text-gray-700'
        style={{ width: size, height: size }}
      >
        {country.code}
      </span>
    )
  }

  const spec = flag as FlagSpec
  const count = spec.stripes.length
  const band = 20 / count
  return (
    <svg width={size} height={size} viewBox='0 0 20 20' aria-hidden='true' className='shrink-0'>
      <defs>
        <clipPath id={clipId}>
          <circle cx='10' cy='10' r='10' />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {spec.stripes.map((color, i) =>
          spec.direction === 'v' ? (
            <rect key={i} x={i * band} y='0' width={band + 0.05} height='20' fill={color} />
          ) : (
            <rect key={i} x='0' y={i * band} width='20' height={band + 0.05} fill={color} />
          )
        )}
        {spec.hoist && <rect x='0' y='0' width='6' height='20' fill={spec.hoist} />}
        {spec.canton && <rect x='0' y='0' width='10' height='10' fill={spec.canton} />}
        {spec.cross && (
          <>
            {spec.cross.border && (
              <>
                <rect x='7' y='0' width='6' height='20' fill={spec.cross.border} />
                <rect x='0' y='7' width='20' height='6' fill={spec.cross.border} />
              </>
            )}
            <rect x='8.25' y='0' width='3.5' height='20' fill={spec.cross.color} />
            <rect x='0' y='8.25' width='20' height='3.5' fill={spec.cross.color} />
          </>
        )}
        {spec.dot && (
          <circle
            cx={spec.dot.cx ?? 10}
            cy={spec.dot.cy ?? 10}
            r={spec.dot.r ?? 2.5}
            fill={spec.dot.color}
          />
        )}
      </g>
      <circle cx='10' cy='10' r='9.6' fill='none' stroke='rgba(0,0,0,0.08)' strokeWidth='0.8' />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export interface MobileNumberChangeDetails {
  /** E.164 value, e.g. "+919771234560"; '' when empty */
  value: string
  /** Digits as typed (may include the trunk prefix) */
  number: string
  /** National number without the trunk prefix */
  nationalNumber: string
  country: CountryOption
  isValid: boolean
}

export interface MobileNumberInputProps {
  nodeId?: string
  disabled?: boolean
  label?: string
  topContent?: boolean
  pin?: TextAreaPin
  placeholder?: string
  readOnly?: boolean
  view?: TextInputView
  name?: string
  /** E.164 ("+919771234560") or national digits for the current country */
  value?: string
  /** ISO code selected on load when `value` has no dial code */
  defaultCountry?: string
  /** Overrides the built-in country list */
  countries?: CountryOption[]
  /** Shows a search box in the country list */
  searchable?: boolean
  validationState?: 'valid' | 'invalid'
  errorMessage?: string
  /** Validates the length on blur and shows the result like `errorMessage` */
  autoValidate?: boolean
  hasClear?: boolean
  autoFocus?: boolean
  needTooltip?: boolean
  tooltipProps?: TooltipPropsType
  headerText?: string
  headerPosition?: HeaderPosition
  require?: boolean
  /** `e.target.value` is the E.164 value, as with TextInput consumers */
  onChange?: React.ChangeEventHandler<HTMLInputElement> | undefined
  /** `e.target.value` is the E.164 value */
  onBlur?: React.FocusEventHandler<HTMLInputElement> | undefined
  /** Fired with the parsed number on every change */
  onValueChange?: (details: MobileNumberChangeDetails) => void
  onCountryChange?: (country: CountryOption) => void
  events?: ComponentEvents[]
  className?: string
  fillContainer?: boolean
  contentAlign?: ContentAlign
}

// Re-targets an event (or builds one, like TextInput's handleClear) so that
// consumers reading e.target.value receive the E.164 value.
const withValue = <E extends React.SyntheticEvent<HTMLInputElement>>(
  base: E | undefined,
  value: string,
  name: string
): E => {
  const target = { value, name }
  if (!base) return { target, currentTarget: target } as unknown as E
  const event = Object.create(base)
  Object.defineProperty(event, 'target', { value: target })
  Object.defineProperty(event, 'currentTarget', { value: target })
  return event as E
}

const ALLOWED_SEPARATORS = /[\s\-().]/g

export const MobileNumberInput: React.FC<MobileNumberInputProps> = ({
  nodeId,
  disabled = false,
  label,
  topContent = false,
  pin = 'clear-clear',
  placeholder = '',
  readOnly = false,
  view = 'normal',
  name = '',
  value = '',
  defaultCountry = 'IN',
  countries = MOBILE_COUNTRIES,
  searchable = true,
  validationState,
  errorMessage,
  autoValidate = true,
  hasClear = false,
  autoFocus = false,
  needTooltip = false,
  tooltipProps,
  headerText,
  headerPosition = 'top',
  require = false,
  onChange,
  onBlur = () => {},
  onValueChange,
  onCountryChange,
  events,
  className = '',
  fillContainer = true,
  contentAlign = 'left'
}) => {
  const { theme, direction, branding } = useGlobal()
  const eventBus = useEventBus()
  const showToast = useInfoMsg()
  const isDark = theme === 'dark' || theme === 'dark-hc'

  const fallbackCountry = useMemo(
    () => countries.find(c => c.code === defaultCountry) ?? countries[0],
    [countries, defaultCountry]
  )

  const initial = useMemo(
    () => parseMobileNumber(value, countries, defaultCountry),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )
  const [country, setCountry] = useState<CountryOption>(initial.country ?? fallbackCountry)
  const [digits, setDigits] = useState(initial.digits)
  const [internalError, setInternalError] = useState<string | undefined>()
  const [isDisabled, setIsDisabled] = useState(disabled)
  const [isVisible, setIsVisible] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const [filterText, setFilterText] = useState('')
  const [highlightedIndex, setHighlightedIndex] = useState(-1)

  const rowRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const highlightedItemRef = useRef<HTMLDivElement | null>(null)
  const lastEmittedRef = useRef<string | undefined>(undefined)
  const pendingCaretRef = useRef<number | null>(null)

  useEffect(() => setIsDisabled(disabled), [disabled])
  const inactive = isDisabled || readOnly

  // Toast parent-provided errors, same as TextInput
  useEffect(() => {
    if (validationState === 'invalid' && errorMessage) {
      showToast(errorMessage, 'danger')
    }
  }, [validationState, errorMessage])

  // Toast our own length error once per new message
  useEffect(() => {
    if (internalError && !errorMessage) showToast(internalError, 'danger')
  }, [internalError])

  // Sync internal state with the value prop. Skip our own echo so a typed
  // trunk prefix ("0977...") is not stripped while the user types.
  useEffect(() => {
    if (value === lastEmittedRef.current) return
    const parsed = parseMobileNumber(value, countries, country.code)
    if (parsed.country) setCountry(parsed.country)
    setDigits(parsed.digits)
    setInternalError(undefined)
  }, [value])

  const emit = (
    nextDigits: string,
    nextCountry: CountryOption,
    baseEvent?: React.ChangeEvent<HTMLInputElement>
  ) => {
    const fullNumber = toFullNumber(nextDigits, nextCountry)
    lastEmittedRef.current = fullNumber
    onChange?.(withValue(baseEvent, fullNumber, name))
    onValueChange?.({
      value: fullNumber,
      number: nextDigits,
      nationalNumber: getNationalNumber(nextDigits, nextCountry),
      country: nextCountry,
      isValid: !!nextDigits && !validateMobileNumber(nextDigits, nextCountry)
    })

    const onChangeEvent = events?.find(e => e.name === 'onChange')
    if (onChangeEvent?.enabled && onChangeEvent.rise && nodeId) {
      onChangeEvent.rise.forEach(riseEvent => {
        eventBus.emit(riseEvent.key, {
          nodeId,
          data: { value: fullNumber, countryCode: nextCountry.code, dialCode: nextCountry.dialCode }
        })
      })
    }
  }

  const updateDigits = (
    nextDigits: string,
    nextCountry: CountryOption,
    baseEvent?: React.ChangeEvent<HTMLInputElement>
  ) => {
    setDigits(nextDigits)
    // Once an error is shown, re-check live so it clears as soon as the number is fixed
    if (internalError) setInternalError(validateMobileNumber(nextDigits, nextCountry))
    emit(nextDigits, nextCountry, baseEvent)
  }

  const maxDigitsFor = (c: CountryOption, typed: string) =>
    c.maxLength +
    (c.trunkPrefix && typed.startsWith(c.trunkPrefix) ? c.trunkPrefix.length : 0)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value

    // Pasted international number: switch country from its dial code
    if (raw.trim().startsWith('+')) {
      const parsed = parseMobileNumber(raw, countries, country.code)
      const nextCountry = parsed.country ?? country
      if (parsed.country && parsed.country.code !== country.code) {
        setCountry(parsed.country)
        onCountryChange?.(parsed.country)
      }
      updateDigits(parsed.digits.slice(0, nextCountry.maxLength), nextCountry, e)
      return
    }

    const cleaned = raw.replace(ALLOWED_SEPARATORS, '')
    if (/\D/.test(cleaned)) {
      showToast('please enter numbers only', 'danger')
      return
    }
    if (cleaned.length > maxDigitsFor(country, cleaned)) {
      // Pasted too much: keep what fits; typed past the limit: ignore the key
      if (cleaned.length - digits.length > 1) {
        updateDigits(cleaned.slice(0, maxDigitsFor(country, cleaned)), country, e)
      }
      return
    }

    // Remember how many digits sit before the caret so it survives reformatting
    const caret = e.target.selectionStart ?? raw.length
    pendingCaretRef.current = raw.slice(0, caret).replace(/\D/g, '').length
    updateDigits(cleaned, country, e)
  }

  const displayValue = formatMobileNumber(digits, country)

  useLayoutEffect(() => {
    const target = pendingCaretRef.current
    pendingCaretRef.current = null
    const input = inputRef.current
    if (target === null || !input || document.activeElement !== input) return
    let seen = 0
    let pos = 0
    while (pos < displayValue.length && seen < target) {
      if (/\d/.test(displayValue[pos])) seen++
      pos++
    }
    input.setSelectionRange(pos, pos)
  }, [displayValue])

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (autoValidate) setInternalError(validateMobileNumber(digits, country))
    onBlur(withValue(e, toFullNumber(digits, country), name))
  }

  const handleClear = () => {
    setInternalError(undefined)
    updateDigits('', country)
    inputRef.current?.focus()
  }

  const selectCountry = (next: CountryOption) => {
    setIsOpen(false)
    setFilterText('')
    inputRef.current?.focus()
    if (next.code === country.code) return
    const trimmed = digits.slice(0, maxDigitsFor(next, digits))
    setCountry(next)
    onCountryChange?.(next)
    if (internalError) setInternalError(validateMobileNumber(trimmed, next))
    setDigits(trimmed)
    emit(trimmed, next)
  }

  // Subscribe to riseListen events (same contract as TextInput)
  useEffect(() => {
    if (!nodeId || !events) return
    const unsubscribers: (() => void)[] = []

    events.forEach(event => {
      if (event.enabled && event.riseListen) {
        event.riseListen.forEach(listener => {
          const subscribe =
            listener.listenerType === 'type1'
              ? eventBus.subscribeGlobal
              : (key: string, cb: any) => eventBus.subscribe(key, nodeId, cb)

          const unsubscribe = subscribe(listener.key, (payload: any) => {
            switch (listener.key) {
              case 'hideElement':
                setIsVisible(false)
                break
              case 'showElement':
                setIsVisible(true)
                break
              case 'disableElement':
                setIsDisabled(true)
                break
              case 'enableElement':
                setIsDisabled(false)
                break
              case 'clearHandler':
                setDigits('')
                setInternalError(undefined)
                break
              case 'refreshElement':
                if (payload?.data?.value !== undefined) {
                  const parsed = parseMobileNumber(String(payload.data.value), countries, country.code)
                  if (parsed.country) setCountry(parsed.country)
                  setDigits(parsed.digits)
                }
                break
              default:
                console.log(`MobileNumberInput ${nodeId} received event: ${listener.key}`, payload)
            }
          })
          unsubscribers.push(unsubscribe)
        })
      }
    })

    return () => unsubscribers.forEach(unsub => unsub())
  }, [nodeId, events, eventBus])

  // ------------------------------------------------------------------
  // Country list: portaled, fixed-position panel (same approach as Dropdown)
  // ------------------------------------------------------------------
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const [panelStyle, setPanelStyle] = useState<React.CSSProperties>({})

  const filteredCountries = useMemo(() => {
    const q = filterText.trim().toLowerCase().replace(/^\+/, '')
    if (!q) return countries
    return countries.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase() === q ||
        c.dialCode.startsWith(q)
    )
  }, [countries, filterText])

  useEffect(() => {
    if (!isOpen) {
      setHighlightedIndex(-1)
      return
    }
    setHighlightedIndex(Math.max(0, filteredCountries.findIndex(c => c.code === country.code)))
    if (searchable) requestAnimationFrame(() => searchRef.current?.focus())
  }, [isOpen])

  useEffect(() => {
    if (isOpen && filterText) setHighlightedIndex(0)
  }, [filterText])

  useEffect(() => {
    highlightedItemRef.current?.scrollIntoView({ block: 'nearest' })
  }, [highlightedIndex])

  useLayoutEffect(() => {
    if (!isOpen) return
    const GAP = 4
    const VIEWPORT_MARGIN = 8
    const ESTIMATED_HEIGHT = 300
    const MIN_WIDTH = 260

    const recalcPosition = () => {
      const row = rowRef.current
      if (!row) return
      const rowRect = row.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const panelHeight = listRef.current?.getBoundingClientRect().height || ESTIMATED_HEIGHT
      const width = Math.min(Math.max(rowRect.width, MIN_WIDTH), window.innerWidth - VIEWPORT_MARGIN * 2)

      const spaceBelow = viewportHeight - rowRect.bottom - GAP
      const spaceAbove = rowRect.top - GAP
      const openUpward = spaceBelow < panelHeight && spaceAbove > spaceBelow
      const availableVertical = Math.max(160, (openUpward ? spaceAbove : spaceBelow) - VIEWPORT_MARGIN)

      let left = direction === 'RTL' ? rowRect.right - width : rowRect.left
      left = Math.min(Math.max(left, VIEWPORT_MARGIN), window.innerWidth - width - VIEWPORT_MARGIN)

      const style: React.CSSProperties = { position: 'fixed', left, width, zIndex: 9999 }
      if (openUpward) style.bottom = viewportHeight - rowRect.top + GAP
      else style.top = rowRect.bottom + GAP
      if (panelHeight > availableVertical) style.maxHeight = availableVertical
      setPanelStyle(style)
    }

    const handleWindowScroll = (e: Event) => {
      if (listRef.current && listRef.current.contains(e.target as Node)) return
      recalcPosition()
    }

    recalcPosition()
    const raf = requestAnimationFrame(recalcPosition)
    window.addEventListener('resize', recalcPosition)
    window.addEventListener('scroll', handleWindowScroll, true)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', recalcPosition)
      window.removeEventListener('scroll', handleWindowScroll, true)
    }
  }, [isOpen, filterText, direction])

  // Close on outside click (trigger row and portaled panel both count as inside)
  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (!rowRef.current?.contains(target) && !listRef.current?.contains(target)) {
        setIsOpen(false)
        setFilterText('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const closeList = (refocusTrigger: boolean) => {
    setIsOpen(false)
    setFilterText('')
    if (refocusTrigger) triggerRef.current?.focus()
  }

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        if (!inactive) setIsOpen(true)
      }
      return
    }
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setHighlightedIndex(prev => (prev < filteredCountries.length - 1 ? prev + 1 : prev))
        break
      case 'ArrowUp':
        e.preventDefault()
        setHighlightedIndex(prev => (prev > 0 ? prev - 1 : 0))
        break
      case 'Enter':
        e.preventDefault()
        if (highlightedIndex >= 0 && highlightedIndex < filteredCountries.length) {
          selectCountry(filteredCountries[highlightedIndex])
        }
        break
      case 'Escape':
        e.preventDefault()
        closeList(true)
        break
      case 'Tab':
        closeList(false)
        break
    }
  }

  // ------------------------------------------------------------------
  // Styling (mirrors TextInput)
  // ------------------------------------------------------------------
  const activeError = errorMessage || internalError
  const hasFixedBorder = !!(activeError || validationState)

  const getPinClasses = () => {
    const baseRadius = getBorderRadiusClass(branding.borderRadius)
    if (pin === 'clear-clear') return 'rounded-lg'
    const [left, right] = pin.split('-')
    const leftRadius =
      left === 'round'
        ? 'rounded-l-3xl'
        : left === 'brick'
        ? 'rounded-l-none'
        : left === 'clear'
        ? 'rounded-l-lg'
        : `rounded-l${baseRadius.replace('rounded', '')}`
    const rightRadius =
      right === 'round'
        ? 'rounded-r-3xl'
        : right === 'brick'
        ? 'rounded-r-none'
        : right === 'clear'
        ? 'rounded-r-lg'
        : `rounded-r${baseRadius.replace('rounded', '')}`
    return `${leftRadius} ${rightRadius}`
  }

  const getBorderColor = () => {
    if (validationState === 'invalid' || activeError) return STROKE.invalid
    if (validationState === 'valid') return STROKE.valid
    return getDefaultStroke(isDark, view)
  }

  const getTextAlignClasses = () => {
    switch (contentAlign) {
      case 'right':
        return 'text-right'
      case 'center':
        return 'text-center'
      default:
        return 'text-left'
    }
  }

  const fieldClasses = `
    ${getPinClasses()}
    ${view === 'clear' ? 'border border-transparent' : 'border'}
    ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}
    ${isDisabled ? 'cursor-not-allowed opacity-50' : ''}
    transition-all duration-200 focus:outline-none
  `

  // Hover / focus border handlers, same rules as TextInput
  const hoverHandlers = {
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      if (!isDisabled && !hasFixedBorder && document.activeElement !== e.currentTarget) {
        e.currentTarget.style.borderColor = branding.hoverColor
      }
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      if (!isDisabled && !hasFixedBorder && document.activeElement !== e.currentTarget) {
        e.currentTarget.style.borderColor = getBorderColor()
      }
    }
  }
  const focusBorder = (e: React.FocusEvent<HTMLElement>) => {
    if (!hasFixedBorder) e.currentTarget.style.borderColor = branding.selectionColor
  }
  const blurBorder = (e: React.FocusEvent<HTMLElement>) => {
    if (!hasFixedBorder) e.currentTarget.style.borderColor = getBorderColor()
  }

  const listboxId = `mni-list-${useId().replace(/:/g, '')}`
  const showClear = hasClear && !!digits && !inactive

  const optionsPanel = (
    <div
      ref={listRef}
      data-modal='true'
      className={`flex flex-col overflow-hidden border shadow-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}
      style={{
        borderRadius: 'var(--border-radius)',
        borderColor: getDefaultStroke(isDark, 'normal'),
        maxHeight: panelStyle.maxHeight ?? 300,
        ...panelStyle
      }}
      onMouseDown={e => e.stopPropagation()}
    >
      {searchable && (
        <div className={`border-b p-2 ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
          <input
            ref={searchRef}
            type='text'
            value={filterText}
            onChange={e => setFilterText(e.target.value)}
            onKeyDown={handleListKeyDown}
            placeholder='Search country or code'
            aria-controls={listboxId}
            className={`w-full rounded-md border px-3 py-1.5 text-sm focus:outline-none ${
              isDark ? 'border-gray-600 bg-gray-800 text-white' : 'border-gray-200 bg-white text-gray-900'
            }`}
            style={{ fontFamily: 'var(--font-body)' }}
          />
        </div>
      )}
      <div
        id={listboxId}
        role='listbox'
        aria-label='Country code'
        className='min-h-0 flex-1 overflow-auto'
        style={{ overscrollBehavior: 'contain' }}
      >
        {filteredCountries.map((option, index) => {
          const isSelected = option.code === country.code
          const isHighlighted = index === highlightedIndex
          return (
            <div
              key={option.code}
              ref={isHighlighted ? highlightedItemRef : null}
              role='option'
              aria-selected={isSelected}
              onClick={() => selectCountry(option)}
              onMouseEnter={() => setHighlightedIndex(index)}
              className={`flex cursor-pointer items-center gap-3 px-4 py-2 transition-colors ${
                isSelected ? 'text-white' : isDark ? 'text-gray-200' : 'text-gray-700'
              }`}
              style={{
                fontFamily: 'var(--font-body)',
                backgroundColor: isSelected
                  ? branding.selectionColor
                  : isHighlighted
                  ? branding.hoverColor
                  : undefined
              }}
            >
              <CountryFlag country={option} />
              <span className='flex-1 truncate'>{option.name}</span>
              <span className='tabular-nums opacity-80' dir='ltr'>+{option.dialCode}</span>
            </div>
          )
        })}
        {filteredCountries.length === 0 && (
          <div className={`px-4 py-2 text-center text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            No matching country
          </div>
        )}
      </div>
    </div>
  )

  const inputElement = (
    <div className={`${fillContainer ? 'h-full w-full' : ''} relative flex flex-col`}>
      {label && topContent && (
        <label
          htmlFor={name || undefined}
          className={`mb-2 block font-medium ${isDark ? 'text-gray-200' : 'text-gray-900'}`}
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {label}
        </label>
      )}

      <div ref={rowRef} className={`flex items-stretch gap-2 ${fillContainer ? 'min-h-0 flex-1' : ''}`}>
        <button
          ref={triggerRef}
          type='button'
          disabled={inactive}
          aria-haspopup='listbox'
          aria-expanded={isOpen}
          aria-controls={isOpen ? listboxId : undefined}
          aria-label={`Country code: ${country.name} +${country.dialCode}`}
          title={`${country.name} (+${country.dialCode})`}
          onClick={() => !inactive && (isOpen ? closeList(false) : setIsOpen(true))}
          onKeyDown={handleListKeyDown}
          className={`${fieldClasses} flex shrink-0 items-center gap-1 px-2.5 ${
            readOnly && !isDisabled ? 'cursor-default' : ''
          }`}
          style={{
            borderColor: !hasFixedBorder && isOpen ? branding.selectionColor : getBorderColor()
          }}
          {...hoverHandlers}
          onFocus={focusBorder}
          onBlur={e => !isOpen && blurBorder(e)}
        >
          <CountryFlag country={country} />
          {isOpen ? <IoIosArrowUp size={12} /> : <IoIosArrowDown size={12} />}
        </button>

        <div className='relative min-w-0 flex-1'>
          <input
            ref={inputRef}
            id={name || undefined}
            type='tel'
            inputMode='tel'
            autoComplete='tel-national'
            dir='ltr'
            name={name}
            value={displayValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={isDisabled}
            readOnly={readOnly}
            autoFocus={autoFocus}
            required={require}
            aria-invalid={validationState === 'invalid' || !!activeError}
            className={`${fieldClasses} h-full w-full p-2 px-4 ${getTextAlignClasses()} ${className}`}
            style={{
              fontFamily: 'var(--font-body)',
              borderColor: getBorderColor(),
              ...(showClear ? { paddingRight: 36 } : {})
            }}
            {...hoverHandlers}
            onFocus={focusBorder}
            onBlur={e => {
              blurBorder(e)
              handleBlur(e)
            }}
          />
          {showClear && (
            <button
              type='button'
              aria-label='Clear mobile number'
              onClick={handleClear}
              className={`absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-200 ${
                isDark ? 'text-gray-400' : 'text-gray-500'
              }`}
              onMouseEnter={e => {
                e.currentTarget.style.color = branding.hoverColor
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = isDark ? '#9CA3AF' : '#6B7280'
              }}
            >
              <RiCloseCircleLine size={16} />
            </button>
          )}
        </div>
      </div>

      {mounted && isOpen && createPortal(optionsPanel, document.body)}
    </div>
  )

  if (!isVisible) return null

  return (
    <CommonHeaderAndTooltip
      needTooltip={needTooltip}
      tooltipProps={tooltipProps}
      headerText={headerText}
      headerPosition={headerPosition}
      className={className}
      fillContainer={fillContainer}
      required={require}
    >
      {inputElement}
    </CommonHeaderAndTooltip>
  )
}
