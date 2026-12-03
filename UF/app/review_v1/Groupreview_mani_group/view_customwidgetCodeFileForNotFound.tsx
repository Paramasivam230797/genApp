'use client'
/* =============================================================================
   OALD Review section (ported from Attorney-v7.011.html, Review view).

   Data flow (no API call)
   - All values are read from TotalContext in the container at the bottom of
     this file (see "Map context to the review"). Set each field there.
   - The data shape is the ReviewData interface below.
   - Until the account and documents are in context, the loading skeleton shows.
   - Review progress is kept in localStorage per account; each attorney action
     is also passed to onAction so it can be written back to context.
   ============================================================================= */
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react'
import { useRouter } from 'next/navigation'
import { TotalContext, TotalContextProps } from '@/app/globalContext'
import { useGlobal } from '@/context/GlobalContext'
import decodeToken from '@/app/components/decodeToken'
import { AxiosService } from '@/app/components/axiosService'

/* useLayoutEffect on the client, useEffect during server rendering. */
const useIsoLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

const REVIEW_CSS: string =
  '@font-face{font-family:"Montserrat";font-style:italic;font-weight:400;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUFjIg1_i6t8kCHKm459Wx7xQYXK0vOoz6jq6R9aX8.ttf) format("truetype")}\n@font-face{font-family:"Montserrat";font-style:italic;font-weight:500;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUFjIg1_i6t8kCHKm459Wx7xQYXK0vOoz6jq5Z9aX8.ttf) format("truetype")}\n@font-face{font-family:"Montserrat";font-style:italic;font-weight:600;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUFjIg1_i6t8kCHKm459Wx7xQYXK0vOoz6jq3p6aX8.ttf) format("truetype")}\n@font-face{font-family:"Montserrat";font-style:italic;font-weight:700;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUFjIg1_i6t8kCHKm459Wx7xQYXK0vOoz6jq0N6aX8.ttf) format("truetype")}\n@font-face{font-family:"Montserrat";font-style:normal;font-weight:300;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCs16Ew-.ttf) format("truetype")}\n@font-face{font-family:"Montserrat";font-style:normal;font-weight:400;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCtr6Ew-.ttf) format("truetype")}\n@font-face{font-family:"Montserrat";font-style:normal;font-weight:500;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCtZ6Ew-.ttf) format("truetype")}\n@font-face{font-family:"Montserrat";font-style:normal;font-weight:600;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCu170w-.ttf) format("truetype")}\n@font-face{font-family:"Montserrat";font-style:normal;font-weight:700;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCuM70w-.ttf) format("truetype")}\n@font-face{font-family:"Montserrat";font-style:normal;font-weight:800;font-display:swap;src:url(https://fonts.gstatic.com/s/montserrat/v31/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCvr70w-.ttf) format("truetype")}\n@font-face{font-family:"Source Serif 4";font-style:italic;font-weight:400;font-display:swap;src:url(https://fonts.gstatic.com/s/sourceserif4/v14/vEF02_tTDB4M7-auWDN0ahZJW1ge6NmXpVAHV83Bfb_US2D2QYxoUKIkn98pRl9dCw.ttf) format("truetype")}\n@font-face{font-family:"Source Serif 4";font-style:normal;font-weight:400;font-display:swap;src:url(https://fonts.gstatic.com/s/sourceserif4/v14/vEFy2_tTDB4M7-auWDN0ahZJW3IX2ih5nk3AucvUHf6OAVIJmeUDygwjihdqrhw.ttf) format("truetype")}\n@font-face{font-family:"Source Serif 4";font-style:normal;font-weight:600;font-display:swap;src:url(https://fonts.gstatic.com/s/sourceserif4/v14/vEFy2_tTDB4M7-auWDN0ahZJW3IX2ih5nk3AucvUHf6OAVIJmeUDygwjisltrhw.ttf) format("truetype")}\n@font-face{font-family:"Source Serif 4";font-style:normal;font-weight:700;font-display:swap;src:url(https://fonts.gstatic.com/s/sourceserif4/v14/vEFy2_tTDB4M7-auWDN0ahZJW3IX2ih5nk3AucvUHf6OAVIJmeUDygwjivBtrhw.ttf) format("truetype")}\n.rv-root{--brand:#0D3B62; --brand-hover:#0B3354; --brand-press:#082843;\n  --brand-tint:#E9EEF3; --brand-tint-2:#D5DFE9;\n  --accent:#6BAADF; --accent-ink:#1F5F99;\n  --willow:#A7D16C;\n\n  \n  --chrome:#F1EFEA;            \n  --bg:#F7F6F2;                \n  --surface:#FFFFFF; --surface-2:#FAF9F6; --surface-3:#EFEDE7; --hover:#F5F3EE;\n  --line:#E5E2DA; --line-2:#D5D1C7; --line-strong:#A8A294;\n  --ink:#161E27; --ink-2:#3F4650; --ink-3:#62666C; --ink-4:#8A8D91; --placeholder:#6F7277;\n\n  \n  --ok:#2F6A1F; --ok-tint:#EEF4E6; --ok-tint-2:#E2EDD3; --ok-line:#CADDB3;\n  --warn:#8A5200; --warn-tint:#FCF2DE; --warn-line:#EBCF97;\n  --danger:#A4271F; --danger-tint:#FBECEA; --danger-line:#EDC4BF;\n  --info:#1F5F99; --info-tint:#E9F0F7; --info-line:#C8D9EA;\n\n  \n  --paper:#fcfcfc; --paper-ink:#23262B; --paper-hot:#F7F0D9; --sig-ink:#1D3263;\n  --toast:#1B222B; --data-3:#B9AE98; --ref-hl:#FBE3A0;\n\n  \n  --font:"Public Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;\n  --serif:"Source Serif 4",Georgia,"Times New Roman",Times,serif;\n  --mono:ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace;\n\n  --r-xs:4px; --r-sm:6px; --r-md:8px; --r-lg:10px;\n  --shadow-xs:0 1px 1px rgba(22,30,39,.04);\n  --shadow-sm:0 1px 2px rgba(22,30,39,.06),0 2px 6px rgba(22,30,39,.04);\n  --shadow-pop:0 12px 32px rgba(22,30,39,.14),0 2px 6px rgba(22,30,39,.06);\n  --focus:#1F5F99; --focus-ring:0 0 0 3px rgba(31,95,153,.2);\n  --ease:cubic-bezier(.2,0,0,1);\n  color-scheme:light;}\n.rv-root *,.rv-root *::before,.rv-root *::after{box-sizing:border-box}\n.rv-root{height:100%}\n.rv-root{margin:0;font:400 14px/1.5 var(--font);color:var(--ink);background:var(--bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;caret-color:var(--brand)}\n.rv-root h1,.rv-root h2,.rv-root h3,.rv-root h4,.rv-root p{margin:0}\n.rv-root ul,.rv-root ol{margin:0;padding:0;list-style:none}\n.rv-root button,.rv-root input,.rv-root select,.rv-root textarea{font:inherit;color:inherit}\n.rv-root [hidden]{display:none!important}\n.rv-root .tnum,.rv-root .kv dd{font-variant-numeric:tabular-nums}\n.rv-root .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n.rv-root :focus{outline:none}\n.rv-root :focus-visible{outline:2px solid var(--focus);outline-offset:2px}\n.rv-root ::selection{background:var(--brand-tint-2);color:var(--ink)}\n.rv-root *{scrollbar-width:thin;scrollbar-color:var(--line-2) transparent}\n.rv-root ::-webkit-scrollbar{width:10px;height:10px}\n.rv-root ::-webkit-scrollbar-thumb{background:var(--line-2);border:3px solid transparent;border-radius:10px;background-clip:padding-box}\n.rv-root ::-webkit-scrollbar-thumb:hover{background-color:var(--line-strong)}\n.rv-root .i{width:16px;height:16px;flex:none;stroke:currentColor;fill:none;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n.rv-root .i--sm{width:14px;height:14px}\n.rv-root .i--lg{width:20px;height:20px}\n.rv-root .view{min-height:100%}\n.rv-root .view--fill{height:100%}\n.rv-root .text-danger{color:var(--danger)}\n.rv-root .btn.is-listening{color:var(--brand);background:var(--brand-tint)}\n.rv-root .btn.is-listening .i{animation:pulse 1s var(--ease) infinite}\n@keyframes pulse{50%{opacity:.35}}\n.rv-root .crumbs{display:flex;align-items:center;flex-wrap:wrap;gap:4px;font-size:13px;color:var(--ink-3);margin-bottom:8px}\n.rv-root .crumbs button{border:0;background:none;padding:2px 4px;margin:0 -4px;border-radius:var(--r-xs);color:var(--ink-3);cursor:pointer;font-weight:500}\n.rv-root .crumbs button:hover{color:var(--ink);text-decoration:underline;text-underline-offset:3px}\n.rv-root .crumbs .i{color:var(--ink-4)}\n.rv-root .crumbs [aria-current]{color:var(--ink);font-weight:600}\n.rv-root .page-head__text{min-width:0}\n.rv-root .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.rv-root .spacer{margin-left:auto}\n.rv-root .muted{color:var(--ink-3)}\n.rv-root .small{font-size:13px}\n.rv-root .xsmall{font-size:12px}\n.rv-root .is-sticky{position:sticky;top:24px}\n.rv-root .btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:34px;padding:0 13px;border-radius:var(--r-sm);border:1px solid transparent;font-size:13.5px;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;text-decoration:none;transition:background-color .12s var(--ease),border-color .12s var(--ease),color .12s var(--ease)}\n.rv-root .btn--primary{background:var(--brand);color:#fff}\n.rv-root .btn--primary:hover{background:var(--brand-hover)}\n.rv-root .btn--primary:active{background:var(--brand-press)}\n.rv-root .btn--secondary{background:var(--surface);border-color:var(--line-2);color:var(--ink);box-shadow:var(--shadow-xs)}\n.rv-root .btn--secondary:hover{background:var(--surface-2);border-color:var(--line-strong)}\n.rv-root .btn--secondary:active{background:var(--surface-3)}\n.rv-root .btn--ghost{background:transparent;color:var(--ink-2)}\n.rv-root .btn--ghost:hover{background:rgba(22,30,39,.05);color:var(--ink)}\n.rv-root .btn--danger{background:var(--surface);border-color:var(--danger-line);color:var(--danger);box-shadow:var(--shadow-xs)}\n.rv-root .btn--danger:hover{background:var(--danger-tint)}\n.rv-root .btn--link{height:auto;padding:0;border:0;background:none;color:var(--brand);font-weight:600}\n.rv-root .btn--link:hover{text-decoration:underline;text-underline-offset:3px}\n.rv-root .btn--sm{height:30px;padding:0 10px;font-size:13px;gap:6px}\n.rv-root .btn--xs{height:26px;padding:0 8px;font-size:12px;gap:5px;border-radius:5px}\n.rv-root .btn:disabled,.rv-root .btn[aria-disabled="true"]{background:var(--surface-3);border-color:var(--line);color:var(--ink-4);box-shadow:none;cursor:not-allowed}\n.rv-root .btn--link:disabled{background:none;color:var(--ink-4)}\n.rv-root .icon-btn{width:34px;height:34px;display:inline-grid;place-items:center;border:0;border-radius:var(--r-sm);background:none;color:var(--ink-2);cursor:pointer;flex:none;transition:background-color .12s var(--ease),color .12s var(--ease)}\n.rv-root .icon-btn:hover{background:rgba(22,30,39,.06);color:var(--ink)}\n.rv-root .icon-btn:disabled{color:var(--line-strong);background:none;cursor:not-allowed}\n.rv-root .icon-btn--sm{width:28px;height:28px}\n.rv-root .badge{display:inline-flex;align-items:center;gap:5px;height:20px;padding:0 7px;border-radius:var(--r-xs);font-size:12px;font-weight:500;line-height:1;white-space:nowrap;background:var(--surface-3);color:var(--ink-2)}\n.rv-root .badge .i{width:12px;height:12px;stroke-width:2.2}\n.rv-root .badge--ok{background:var(--ok-tint);color:var(--ok)}\n.rv-root .badge--warn{background:var(--warn-tint);color:var(--warn)}\n.rv-root .badge--outline{background:transparent;box-shadow:inset 0 0 0 1px var(--line-2);color:var(--ink-2)}\n.rv-root .status{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:500;color:var(--ink-2);white-space:nowrap;line-height:1.3}\n.rv-root .status::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--line-strong);flex:none}\n.rv-root .status--ok{color:var(--ok)}\n.rv-root .status--ok::before{background:var(--ok)}\n.rv-root .status--warn{color:var(--warn)}\n.rv-root .status--warn::before{background:#D08A1E}\n.rv-root .status--danger{color:var(--danger)}\n.rv-root .status--danger::before{background:var(--danger)}\n.rv-root .status--muted{color:var(--ink-3)}\n.rv-root .status--muted::before{background:var(--line-2)}\n.rv-root .status--icon::before{display:none}\n.rv-root .status--live::before{background:var(--ok)}\n.rv-root .menu__item .ic-ok{color:var(--ok)}\n.rv-root .status--icon .i{width:14px;height:14px;stroke-width:2.2}\n.rv-root .input{width:100%;height:36px;padding:0 11px;border:1px solid var(--line-2);border-radius:var(--r-sm);background:var(--surface);color:var(--ink);font-size:14px;transition:border-color .12s var(--ease),box-shadow .12s var(--ease)}\n.rv-root .input:hover{border-color:var(--line-strong)}\n.rv-root .input:focus{outline:none;border-color:var(--focus);box-shadow:var(--focus-ring)}\n.rv-root .input::placeholder{color:var(--placeholder)}\n.rv-root .input[readonly]{background:var(--surface-2);color:var(--ink-2)}\n.rv-root .input:disabled{background:var(--surface-3);color:var(--ink-4);cursor:not-allowed}\n.rv-root kbd{font:600 11px/1 var(--font);min-width:18px;text-align:center;padding:3px 5px;border:1px solid var(--line-2);border-bottom-width:2px;border-radius:var(--r-xs);color:var(--ink-3);background:var(--surface-2)}\n.rv-root .cb{appearance:none;-webkit-appearance:none;width:16px;height:16px;margin:2px 0 0;flex:none;border:1.5px solid var(--line-strong);border-radius:4px;background:var(--surface);display:inline-grid;place-items:center;cursor:pointer;transition:background-color .12s var(--ease),border-color .12s var(--ease)}\n.rv-root .cb:hover{border-color:var(--ink-3)}\n.rv-root .cb:checked{background:var(--brand);border-color:var(--brand)}\n.rv-root .cb:checked::after{content:"";width:4px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:translateY(-1px) rotate(45deg)}\n.rv-root .cb:disabled{cursor:default}\n.rv-root .cb:disabled:checked{background:var(--ink-3);border-color:var(--ink-3)}\n.rv-root .table-wrap{overflow-x:auto}\n.rv-root .table{width:100%;border-collapse:separate;border-spacing:0;font-size:13.5px}\n.rv-root .table th{background:var(--surface-2);text-align:left;font-size:12px;font-weight:600;color:var(--ink-3);padding:9px 14px;border-bottom:1px solid var(--line);white-space:nowrap}\n.rv-root .table td{padding:11px 14px;font-variant-numeric:lining-nums;border-bottom:1px solid var(--line);color:var(--ink-2);vertical-align:middle}\n.rv-root .table tbody tr:last-child td{border-bottom:0}\n.rv-root .table tbody tr{transition:background-color .12s var(--ease)}\n.rv-root .table tbody tr[data-goto],.rv-root .table tbody tr[data-row-stub]{cursor:pointer}\n.rv-root .table tbody tr[data-goto]:hover td,.rv-root .table tbody tr[data-row-stub]:hover td{background:var(--hover)}\n.rv-root .table tbody tr:focus-visible{outline:2px solid var(--focus);outline-offset:-2px}\n.rv-root .table .t-strong{color:var(--ink);font-weight:600}\n.rv-root .table th:first-child,.rv-root .table td:first-child{padding-left:16px}\n.rv-root .table th:last-child,.rv-root .table td:last-child{padding-right:14px}\n.rv-root .table-wrap:last-child tbody:last-child tr:last-child td:first-child{border-bottom-left-radius:var(--r-lg)}\n.rv-root .table-wrap:last-child tbody:last-child tr:last-child td:last-child{border-bottom-right-radius:var(--r-lg)}\n.rv-root .table .muted{color:var(--ink-3)}\n.rv-root .menu-wrap{position:relative;display:inline-flex}\n.rv-root .menu{position:absolute;z-index:50;top:calc(100% + 6px);left:0;min-width:260px;padding:5px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-md);box-shadow:var(--shadow-pop)}\n.rv-root .menu__item{display:flex;align-items:flex-start;gap:10px;width:100%;padding:8px 10px;border:0;border-radius:5px;background:none;text-align:left;font-size:13.5px;color:var(--ink);cursor:pointer}\n.rv-root .menu__item:hover,.rv-root .menu__item:focus-visible{background:var(--hover);outline:none}\n.rv-root .menu__item[aria-selected="true"]{background:var(--brand-tint)}\n.rv-root .menu__item .i{margin-top:2px;color:var(--ink-3)}\n.rv-root .menu__text{display:flex;flex-direction:column;gap:1px;flex:1 1 auto;min-width:0}\n.rv-root .menu__sub{font-size:12px;color:var(--ink-3)}\n.rv-root .menu__aside{font-size:12px;color:var(--ink-3);white-space:nowrap;margin-left:auto;padding-left:12px;font-variant-numeric:tabular-nums}\n.rv-root .menu__head{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3);padding:8px 10px 4px}\n.rv-root .item-icon{width:32px;height:32px;border-radius:var(--r-md);display:grid;place-items:center;flex:none;background:var(--surface-3);color:var(--ink-2)}\n.rv-root .item-icon--info{background:var(--info-tint);color:var(--info)}\n.rv-root .item-icon--danger{background:var(--danger-tint);color:var(--danger)}\n.rv-root .kv{display:grid;grid-template-columns:auto minmax(0,1fr);gap:9px 16px;font-size:13px;margin:0}\n.rv-root .kv dt{color:var(--ink-3)}\n.rv-root .kv dd{margin:0;text-align:right;color:var(--ink);font-weight:500;min-width:0}\n.rv-root .review{display:grid;grid-template-columns:minmax(0,1fr) 352px;height:100%;min-height:0}\n.rv-root .review.is-rail-closed{grid-template-columns:minmax(0,1fr)}\n.rv-root .review.is-rail-closed .rail{display:none}\n.rv-root .review__main{display:flex;flex-direction:column;min-width:0;min-height:0}\n.rv-root .review__scroll{flex:1 1 auto;overflow-y:auto;min-height:0}\n.rv-root .record{background:var(--surface);border-bottom:1px solid var(--line);padding:18px 28px 0}\n.rv-root .record__top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap}\n.rv-root .record__title{font-size:22px;font-weight:650;letter-spacing:-.02em;line-height:1.25}\n.rv-root .record__meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px;font-size:13px;color:var(--ink-3)}\n.rv-root .record__meta .sep{color:var(--line-strong)}\n.rv-root .record__meta .badge{margin-right:2px}\n.rv-root .record__status{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;margin-top:12px}\n.rv-root .record__tools{display:flex;gap:8px;align-items:center}\n.rv-root .doc-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 28px;background:var(--surface-2);border-bottom:1px solid var(--line)}\n.rv-root .doc-picker{display:inline-flex;align-items:center;gap:10px;height:34px;padding:0 10px 0 11px;border:1px solid var(--line-2);border-radius:var(--r-sm);background:var(--surface);box-shadow:var(--shadow-xs);font-weight:600;font-size:13.5px;cursor:pointer;min-width:220px}\n.rv-root .doc-picker:hover{border-color:var(--line-strong)}\n.rv-root .doc-picker .i-chev{margin-left:auto;color:var(--ink-3)}\n.rv-root .ask{position:relative;flex:1 1 180px;max-width:340px;min-width:150px}\n.rv-root .ask > .i{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--accent-ink);pointer-events:none}\n.rv-root .ask .input{padding-left:34px;height:34px;font-size:13.5px}\n.rv-root .pager{display:inline-flex;align-items:center;gap:2px;font-size:13px;color:var(--ink-2);font-variant-numeric:tabular-nums;white-space:nowrap}\n.rv-root .pager span{padding:0 6px}\n@media (max-width:1200px){.rv-root .doc-bar [data-stub="Full screen"]{display:none}}\n.rv-root .canvas{padding:28px 28px 48px;background:var(--bg)}\n.rv-root .paper{position:relative;max-width:780px;margin:0 auto;background:var(--paper);border:1px solid var(--line);border-radius:2px;box-shadow:0 1px 2px rgba(22,30,39,.04),0 10px 28px rgba(22,30,39,.06);padding:56px 72px 60px;font-family:var(--serif);font-size:15.5px;line-height:1.75;color:var(--paper-ink);font-optical-sizing:auto}\n.rv-root .paper__court{text-align:center;font-family:var(--font);font-size:11.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3)}\n.rv-root .paper__title{text-align:center;font-size:20px;font-weight:700;letter-spacing:.06em;margin:10px 0 4px;color:var(--ink)}\n.rv-root .paper__sub{text-align:center;font-family:var(--font);font-size:12px;color:var(--ink-3);margin-bottom:32px}\n.rv-root .paper p{margin:0 0 16px}\n.rv-root .paper__foot{display:flex;justify-content:space-between;gap:12px;margin-top:32px;padding-top:12px;border-top:1px solid var(--line);font-family:var(--font);font-size:11.5px;color:var(--ink-3)}\n.rv-root .fld{font-family:var(--font);font-size:.86em;font-weight:600;color:var(--ink);background:var(--brand-tint);border-radius:3px;padding:1px 4px;-webkit-box-decoration-break:clone;box-decoration-break:clone}\n.rv-root .editable{position:relative;font-family:var(--font);font-size:.86em;font-weight:600;color:var(--brand);background:var(--brand-tint);border-bottom:1.5px dashed var(--accent-ink);border-radius:3px 3px 0 0;padding:1px 4px;cursor:pointer;transition:background-color .12s var(--ease)}\n.rv-root .editable:hover{background:var(--brand-tint-2)}\n.rv-root .editable__pen{position:absolute;top:-10px;right:-10px;width:18px;height:18px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;opacity:0;transform:scale(.8);transition:opacity .12s var(--ease),transform .12s var(--ease)}\n.rv-root .editable__pen .i{width:10px;height:10px;stroke-width:2.4}\n.rv-root .editable:hover .editable__pen,.rv-root .editable:focus-visible .editable__pen{opacity:1;transform:scale(1)}\n.rv-root .sentence{border-radius:2px;transition:background-color .12s var(--ease);-webkit-box-decoration-break:clone;box-decoration-break:clone}\n.rv-root .sentence.is-hot{background:var(--paper-hot)}\n.rv-root .sig{margin-top:28px;display:flex;align-items:center;gap:14px;padding:12px 14px;border:1.5px dashed var(--line-strong);border-radius:var(--r-md);font-family:var(--font);transition:border-color .12s var(--ease),background-color .12s var(--ease)}\n.rv-root .sig__hit{display:flex;align-items:center;gap:14px;flex:1 1 auto;min-width:0;border:0;background:none;padding:0;text-align:left;cursor:pointer;font:inherit;color:inherit}\n.rv-root .sig__hit:focus-visible{outline-offset:6px;border-radius:var(--r-xs)}\n.rv-root .sig:hover{border-color:var(--accent-ink);background:var(--info-tint)}\n.rv-root .sig__tag{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:5px;background:var(--brand);color:#fff;font-size:12px;font-weight:600;flex:none}\n.rv-root .sig__label{flex:1 1 auto;font-size:14px;color:var(--ink-2)}\n.rv-root .sig__mark{flex:1 1 auto;font-family:"Segoe Script","Brush Script MT","Snell Roundhand",cursive;font-size:24px;color:var(--sig-ink);line-height:1.2}\n.rv-root .sig.is-signed{border-style:solid;border-color:var(--ok-line);background:var(--ok-tint)}\n.rv-root .sig.is-signed .sig__hit{cursor:default}\n.rv-root .sig.is-signed .sig__tag{background:var(--ok)}\n.rv-root .notary{margin-top:14px;display:flex;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid var(--ink);font-family:var(--font);font-size:12px;color:var(--ink-3)}\n.rv-root .rail{background:var(--surface);border-left:1px solid var(--line);display:flex;flex-direction:column;min-height:0}\n.rv-root .rail__head{display:flex;align-items:center;gap:8px;padding:0 8px 0 20px;border-bottom:1px solid var(--line);min-height:50px}\n.rv-root .rail__body{overflow-y:auto;flex:1 1 auto;min-height:0}\n.rv-root .paper [data-ref]{transition:background-color .15s var(--ease),box-shadow .15s var(--ease)}\n.rv-root .paper .is-ref,.rv-root .paper .is-ref .fld{background-color:var(--ref-hl)!important;box-shadow:0 0 0 2px var(--ref-hl);border-radius:2px;-webkit-box-decoration-break:clone;box-decoration-break:clone}\n.rv-root .paper .sig.is-ref,.rv-root .paper .notary.is-ref{box-shadow:0 0 0 6px var(--ref-hl);border-radius:4px}\n.rv-root .fold__chev{color:var(--ink-3);transition:transform .15s var(--ease)}\n.rv-root .progress{height:4px;border-radius:2px;background:var(--surface-3);overflow:hidden;margin-bottom:8px}\n.rv-root .progress > span{display:block;height:100%;width:100%;background:var(--ok);border-radius:2px;transform-origin:left center;transform:scaleX(0);transition:transform .3s var(--ease)}\n.rv-root .ask-trigger{position:fixed;z-index:60;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--surface);border:1px solid var(--line-2);color:var(--accent-ink);box-shadow:var(--shadow-sm);cursor:pointer;opacity:0;pointer-events:none;transition:opacity .12s var(--ease),transform .12s var(--ease)}\n.rv-root .ask-trigger.is-visible{opacity:1;pointer-events:auto}\n.rv-root .ask-trigger:hover{background:var(--brand);color:#fff;border-color:var(--brand)}\n.rv-root .ask-pop{position:fixed;z-index:70;width:300px;padding:8px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);box-shadow:var(--shadow-pop)}\n.rv-root .ask-pop__row{position:relative;margin-bottom:6px}\n.rv-root .ask-pop__row .input{height:36px;padding-right:40px}\n.rv-root .ask-pop__row .icon-btn{position:absolute;right:3px;top:3px;width:30px;height:30px;background:var(--brand);color:#fff}\n.rv-root .ask-pop__row .icon-btn:hover{background:var(--brand-hover)}\n.rv-root .ask-answer{margin-top:8px;padding:12px;border-radius:var(--r-md);background:var(--surface-2);border:1px solid var(--line)}\n.rv-root .ask-answer__text{font-size:13px;color:var(--ink)}\n.rv-root .ask-answer__why{font-size:12px;color:var(--ink-2);margin-top:8px}\n.rv-root .ask-answer__src{font-size:12px;color:var(--ink-3);margin-top:4px;display:flex;gap:6px;align-items:center}\n.rv-root .ask-answer__foot{display:flex;gap:6px;margin-top:10px}\n.rv-root .toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));z-index:200;display:flex;align-items:center;gap:10px;max-width:min(560px,calc(100vw - 32px));padding:10px 16px;border-radius:var(--r-md);background:var(--toast);color:#fff;font-size:13.5px;box-shadow:var(--shadow-pop);opacity:0;transform:translate(-50%,10px);pointer-events:none;transition:opacity .18s var(--ease),transform .18s var(--ease)}\n.rv-root .toast.is-on{opacity:1;transform:translate(-50%,0)}\n.rv-root .toast .i{color:var(--willow)}\n@media (prefers-reduced-motion:reduce){.rv-root .btn.is-listening .i{animation:none}.rv-root .toast,.rv-root .toast.is-on{transform:translate(-50%,0);transition:opacity .18s linear}.rv-root .editable__pen,.rv-root .editable:hover .editable__pen{transform:none}.rv-root .progress > span,.rv-root .fold__chev,.rv-root .paper [data-ref]{transition:none}}\n@media (max-width:1200px){.rv-root .review{grid-template-columns:minmax(0,1fr);height:auto}.rv-root .view--fill{height:auto}.rv-root .review__scroll{overflow:visible}.rv-root .rail{border-left:0;border-top:1px solid var(--line)}.rv-root .rail__body{overflow:visible}.rv-root .review.is-rail-closed .rail{display:none}}\n@media (max-width:900px){.rv-root .is-sticky{position:static}.rv-root .record,.rv-root .doc-bar,.rv-root .canvas{padding-left:16px;padding-right:16px}.rv-root .paper{padding:40px 24px 44px;font-size:14.5px}}\n@media (max-width:640px){.rv-root .table--stack thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}.rv-root .table--stack,.rv-root .table--stack tbody,.rv-root .table--stack tr,.rv-root .table--stack td,.rv-root .table--stack th{display:block;width:100%}.rv-root .table--stack tr{position:relative;display:flex;flex-direction:column;gap:6px;padding:12px 16px;border-bottom:1px solid var(--line)}.rv-root .table--stack td.lead{order:-1}.rv-root .table--stack tbody tr:last-child{border-bottom:0}.rv-root .table--stack td,.rv-root .table--stack td:first-child,.rv-root .table--stack td:last-child{padding:0;border:0;background:none!important}.rv-root .table--stack td[data-label]{display:flex;align-items:baseline;gap:12px;font-size:13px}.rv-root .table--stack td[data-label]::before{content:attr(data-label);flex:0 0 96px;font-size:12px;color:var(--ink-3)}.rv-root .table--stack tbody tr[data-goto]:hover,.rv-root .table--stack tbody tr[data-row-stub]:hover{background:var(--hover)}}\n@media (pointer:coarse){.rv-root .btn{height:44px}.rv-root .btn--sm{height:40px}.rv-root .btn--xs{height:36px}.rv-root .icon-btn{width:44px;height:44px}.rv-root .icon-btn--sm{width:40px;height:40px}.rv-root .btn--link{height:auto;min-height:32px}}\n.rv-root{--brand:#0d3b62;\n  --brand-hover:#0a3152;\n  --brand-press:#08243d;\n  --brand-tint:#edf4f8;\n  --brand-tint-2:#d7e7f1;\n  --accent:#6baadf;\n  --accent-ink:#007dac;\n  --willow:#a7d16c;\n\n  --chrome:#0d3b62;\n  --bg:#f3f7f9;\n  --surface:#ffffff;\n  --surface-2:#f7fafb;\n  --surface-3:#e9eff3;\n  --hover:#eef6f8;\n  --line:#dce6eb;\n  --line-2:#c6d4dc;\n  --line-strong:#91a6b2;\n  --ink:#263139;\n  --ink-2:#505052;\n  --ink-3:#69757c;\n  --ink-4:#89959b;\n  --placeholder:#708089;\n\n  --ok:#5d842d;\n  --ok-tint:#f0f7e6;\n  --ok-tint-2:#e4f0d3;\n  --ok-line:#c8dda9;\n  --info:#007dac;\n  --info-tint:#eaf5fa;\n  --info-line:#bedce9;\n\n  --font:"Montserrat","Helvetica Neue",Arial,sans-serif;\n  --r-xs:2px;\n  --r-sm:3px;\n  --r-md:4px;\n  --r-lg:5px;\n  --shadow-xs:0 1px 2px rgba(13,59,98,.06);\n  --shadow-sm:0 5px 18px rgba(13,59,98,.09),0 1px 3px rgba(13,59,98,.05);\n  --shadow-pop:0 18px 48px rgba(8,36,61,.19),0 3px 10px rgba(8,36,61,.08);\n  --focus:#007dac;\n  --focus-ring:0 0 0 3px rgba(107,170,223,.28);}\n.rv-root{color:var(--ink-2);\n  background:var(--bg);\n  font-weight:400;\n  letter-spacing:-.005em;}\n.rv-root ::selection{background:rgba(167,209,108,.38);color:var(--brand)}\n.rv-root :focus-visible{outline-color:var(--accent)}\n.rv-root .crumbs{margin-bottom:10px;color:var(--ink-3);font-size:12px;text-transform:uppercase;letter-spacing:.06em}\n.rv-root .crumbs button{color:var(--accent-ink)}\n.rv-root .table thead th{background:#edf4f8;color:var(--brand);font-size:10.5px;font-weight:750;letter-spacing:.08em;text-transform:uppercase}\n.rv-root .table tbody tr:hover{background:#f3f9fb}\n.rv-root .t-strong{color:var(--ink);font-weight:650}\n.rv-root .btn{height:36px;padding:0 16px;border-radius:999px;font-size:12px;font-weight:650;letter-spacing:.01em}\n.rv-root .btn--sm{height:31px;padding:0 13px;font-size:11.5px}\n.rv-root .btn--xs{height:27px;padding:0 10px;font-size:11px}\n.rv-root .btn--primary{background:var(--brand);box-shadow:0 3px 9px rgba(13,59,98,.16)}\n.rv-root .btn--primary:hover{background:var(--accent-ink)}\n.rv-root .btn--secondary{border-color:var(--line-2);color:var(--brand);box-shadow:var(--shadow-xs)}\n.rv-root .btn--secondary:hover{border-color:var(--accent);background:var(--info-tint)}\n.rv-root .btn--link{padding:0;color:var(--accent-ink);box-shadow:none}\n.rv-root .icon-btn{border-radius:50%}\n.rv-root .input{border-radius:2px;background-color:#fff}\n.rv-root .input:focus{border-color:var(--accent)}\n.rv-root .badge{border-radius:999px;padding:0 8px}\n.rv-root .status--ok{color:var(--ok)}\n.rv-root .item-icon{border-radius:50%;background:var(--brand-tint);color:var(--brand)}\n.rv-root .item-icon--info{background:var(--info-tint);color:var(--accent-ink)}\n.rv-root .record{padding:20px 30px 0;border-bottom-color:var(--line);box-shadow:inset 0 3px 0 var(--willow)}\n.rv-root .record__title{color:var(--brand);font-size:26px;font-weight:350}\n.rv-root .record__meta{color:var(--ink-3)}\n.rv-root .doc-bar{padding:11px 30px;background:#edf4f8}\n.rv-root .doc-picker{border-radius:999px;color:var(--brand)}\n.rv-root .canvas{background:linear-gradient(135deg,#edf3f6,#f7fafb)}\n.rv-root .paper{border:0;box-shadow:0 18px 45px rgba(13,59,98,.12),0 2px 6px rgba(13,59,98,.06)}\n.rv-root .paper__court{color:var(--accent-ink)}\n.rv-root .paper__title{color:var(--brand)}\n.rv-root .editable{color:var(--brand);border-bottom-color:var(--accent)}\n.rv-root .sig__tag{background:var(--brand);border-radius:999px}\n.rv-root .rail{border-left-color:var(--line);box-shadow:-8px 0 22px rgba(13,59,98,.06)}\n.rv-root .rail__head{border-top:3px solid var(--accent)}\n.rv-root .progress > span{background:var(--willow)}\n.rv-root .review{grid-template-columns:minmax(0,1fr) 390px}\n.rv-root .review-panel{background:var(--surface)}\n.rv-root .review-panel .rail__head{min-height:62px;padding:9px 10px 9px 18px;align-items:center}\n.rv-root .review-panel__heading{min-width:0;flex:1 1 auto}\n.rv-root .review-panel__title{color:var(--brand);font-size:16px;font-weight:700;letter-spacing:0}\n.rv-root .review-panel__body{background:var(--surface-2)}\n.rv-root .review-progress{padding:14px 18px 16px;border-bottom:1px solid var(--line);background:var(--surface)}\n.rv-root .review-progress__head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:9px}\n.rv-root .review-progress__head h3{color:var(--brand);font-size:13px;font-weight:700}\n.rv-root .review-progress__head p{margin-top:2px;color:var(--ink-3);font-size:11px;line-height:1.35}\n.rv-root .review-progress__count{flex:0 0 auto;color:var(--accent-ink);font-size:10.5px;font-weight:700;white-space:nowrap}\n.rv-root .review-progress>.progress{height:5px;margin-bottom:12px;border-radius:999px}\n.rv-root .review-progress>.progress>span{background:linear-gradient(90deg,var(--willow),var(--accent))}\n.rv-root .review-steps{display:grid;gap:4px;margin:0;padding:0;list-style:none}\n.rv-root .review-step{display:grid;grid-template-columns:24px minmax(0,1fr) auto;align-items:center;gap:9px;width:100%;min-height:38px;padding:6px 8px;border:1px solid transparent;border-radius:var(--r-md);background:transparent;color:var(--ink-2);text-align:left;cursor:pointer}\n.rv-root .review-step:hover{background:var(--hover)}\n.rv-root .review-step[aria-current="step"]{border-color:var(--accent);background:var(--info-tint);box-shadow:inset 3px 0 0 var(--accent)}\n.rv-root .review-step[data-state="verified"]{color:var(--ink)}\n.rv-root .review-step[data-state="issue"]{border-color:var(--danger-line);background:var(--danger-tint)}\n.rv-root .review-step__mark{width:20px;height:20px;display:grid;place-items:center;border:1px solid var(--line-2);border-radius:50%;color:var(--ink-3);font-size:10px;font-weight:700;background:var(--surface)}\n.rv-root .review-step__copy{display:flex;flex-direction:column;min-width:0}\n.rv-root .review-step__copy strong{color:inherit;font-size:12.5px;font-weight:650;line-height:1.25}\n.rv-root .review-step__copy small{margin-top:1px;color:var(--ink-3);font-size:10.5px}\n.rv-root .review-step[aria-current="step"] .review-step__copy small{color:var(--accent-ink);font-weight:700}\n.rv-root .review-step[data-state="issue"] .review-step__copy small{color:var(--danger);font-weight:700}\n.rv-root .review-step>.i{width:14px;height:14px;color:var(--ink-4)}\n.rv-root .review-step[data-state="verified"] .review-step__mark{border-color:var(--ok);background:var(--ok);color:#fff}\n.rv-root .review-step[data-state="issue"] .review-step__mark{border-color:var(--danger);background:var(--danger);color:#fff}\n.rv-root .review-context{margin:12px;padding:16px;border:1px solid var(--line);border-top:3px solid var(--accent);border-radius:var(--r-lg);background:var(--surface);box-shadow:var(--shadow-sm)}\n.rv-root .review-context__head{display:block}\n.rv-root .review-context__head h3{margin-top:7px;color:var(--brand);font-size:18px;font-weight:600;line-height:1.25}\n.rv-root .review-context__head p{margin-top:7px;color:var(--ink-2);font-size:12.5px;line-height:1.5}\n.rv-root .review-state{display:inline-flex;align-items:center;gap:6px;min-height:22px;padding:0 8px;border-radius:999px;background:var(--brand-tint);color:var(--brand);font-size:10.5px;font-weight:700;white-space:nowrap}\n.rv-root .review-state::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}\n.rv-root .review-state[data-state="verified"]{background:var(--ok-tint);color:var(--ok)}\n.rv-root .review-state[data-state="issue"]{background:var(--danger-tint);color:var(--danger)}\n.rv-root .review-comparison{display:grid;grid-template-columns:minmax(0,1fr) 18px minmax(0,1fr);align-items:center;gap:7px;margin-top:14px}\n.rv-root .review-comparison>div{min-width:0;padding:10px;border:1px solid var(--line);border-radius:var(--r-md);background:var(--surface-2)}\n.rv-root .review-comparison>div>span{display:block;margin-bottom:4px;color:var(--ink-3);font-size:9.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase}\n.rv-root .review-comparison>div>strong{display:block;color:var(--ink);font-size:12px;font-weight:650;line-height:1.35}\n.rv-root .review-comparison>.i{width:14px;height:14px;color:var(--accent-ink)}\n.rv-root .review-evidence{margin-top:10px;padding:11px;border:1px solid var(--info-line);border-radius:var(--r-md);background:var(--info-tint)}\n.rv-root .review-evidence{display:flex;align-items:flex-start;gap:9px}\n.rv-root .review-evidence>.item-icon{flex:0 0 auto;width:30px;height:30px;color:var(--accent-ink);background:var(--surface)}\n.rv-root .review-evidence__copy{display:flex;flex:1 1 auto;flex-direction:column;min-width:0}\n.rv-root .review-evidence__copy strong{color:var(--brand);font-size:11.5px;font-weight:650;line-height:1.3}\n.rv-root .review-evidence__copy span{margin-top:2px;color:var(--ink-3);font-size:10.5px;line-height:1.35}\n.rv-root .review-evidence[data-state="loading"]>.item-icon{animation:pulse 1s var(--ease) infinite}\n.rv-root .review-evidence[data-state="unavailable"]{border-color:var(--warn-line);background:var(--warn-tint)}\n.rv-root .review-evidence[data-state="unavailable"]>.item-icon{color:var(--warn)}\n.rv-root .review-evidence[data-state="unavailable"]{border-color:var(--warn-line);background:var(--warn-tint)}\n.rv-root .review-context__actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:14px}\n.rv-root .review-context__actions .btn--primary{margin-left:0}\n.rv-root .review-context__actions .btn--link{margin-left:0;padding-left:0}\n.rv-root .review-problem{margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}\n.rv-root .review-problem>.row{justify-content:flex-end;margin-top:8px}\n.rv-root .review-problem textarea{height:auto;min-height:76px;resize:vertical}\n.rv-root .doc-bar{gap:8px;padding:9px 28px}\n.rv-root .doc-nav{display:flex;align-items:center;gap:4px;min-width:0}\n.rv-root .doc-nav .doc-picker{min-width:238px;height:38px;border-radius:var(--r-md)}\n.rv-root .doc-picker__copy{display:flex;flex-direction:column;align-items:flex-start;min-width:0;line-height:1.1}\n.rv-root .doc-picker__name{max-width:180px;overflow:hidden;color:var(--brand);font-size:12.5px;text-overflow:ellipsis;white-space:nowrap}\n.rv-root .doc-picker__position{margin-top:3px;color:var(--ink-3);font-size:10.5px;font-weight:500}\n.rv-root .doc-view-tools{display:flex;align-items:center;gap:2px;padding:2px;border:1px solid var(--line);border-radius:999px;background:var(--surface)}\n.rv-root .doc-view-tools .icon-btn{width:29px;height:29px}\n.rv-root .zoom-level{min-width:42px;color:var(--ink-3);font-size:10.5px;font-weight:650;text-align:center}\n.rv-root .ask{flex:1 1 240px;max-width:430px}\n.rv-root .ask .input{height:38px;padding-right:34px}\n.rv-root .ask #doc-ask-go{position:absolute;right:3px;top:50%;width:32px;height:32px;transform:translateY(-50%)}\n.rv-root .doc-ai-result{position:absolute;top:43px;left:0;right:0;z-index:50;padding:11px;border:1px solid var(--line);border-radius:var(--r-md);background:var(--surface);box-shadow:var(--shadow-pop);color:var(--ink-2);font-size:12px;line-height:1.45}\n.rv-root .pager{margin-left:0}\n.rv-root .canvas{--doc-zoom:1;overflow:auto}\n.rv-root .doc-bar{position:sticky;top:0;z-index:30}\n.rv-root .doc-bar{flex-wrap:nowrap}\n.rv-root .doc-search{position:relative;display:flex;justify-content:center;flex:1 1 auto;min-width:0}\n.rv-root .doc-search .ask{flex:1 1 auto;width:auto;max-width:440px;min-width:0}\n.rv-root .doc-bar .doc-view-tools{flex:0 0 auto}\n.rv-root .doc-bar .doc-nav{flex:0 0 auto}\n.rv-root .doc-bar{padding-left:20px;padding-right:20px}\n.rv-root .doc-nav .doc-picker{min-width:206px}\n.rv-root .doc-search .ask .input{font-size:13px}\n@media (max-width:1320px){.rv-root .doc-bar{flex-wrap:wrap}.rv-root .doc-bar .doc-view-tools{margin-left:auto}.rv-root .doc-search{order:3;flex:1 1 100%}.rv-root .doc-search .ask{max-width:none}}\n.rv-root #doc-menu{max-height:min(440px, calc(100vh - 280px));overflow-y:auto;overscroll-behavior:contain}\n.rv-root .doc-footbar{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 28px;border-top:1px solid var(--line);background:var(--surface);box-shadow:0 -6px 16px rgba(13,59,98,.05);z-index:20}\n.rv-root .doc-footbar{display:grid;grid-template-columns:1fr auto 1fr}\n.rv-root .doc-footbar .pager{margin:0;justify-self:center;grid-column:2;grid-row:1}\n.rv-root .doc-footbar__end{justify-self:end;grid-column:3;grid-row:1}\n@media (max-width:640px){.rv-root .doc-bar{flex-wrap:wrap}.rv-root .doc-search{order:3;flex:1 1 100%}.rv-root .doc-search .ask{max-width:none}.rv-root .doc-bar .doc-view-tools{display:none}.rv-root .doc-footbar{grid-template-columns:auto 1fr}.rv-root .doc-footbar .pager{justify-self:start;grid-column:1;grid-row:1;order:0}.rv-root .doc-footbar__end{grid-column:2;grid-row:1}}\n@media (max-width:900px){.rv-root .doc-footbar{position:sticky;bottom:0;padding:8px 16px}}\n.rv-root .canvas .paper{zoom:var(--doc-zoom)}\n.rv-root .evidence-value{display:inline-flex;align-items:center;gap:3px;padding:0 2px;border:0;border-bottom:1px dotted var(--accent-ink);background:var(--info-tint);color:var(--brand);font:inherit;font-weight:650;cursor:pointer}\n.rv-root .evidence-value:hover{background:var(--brand-tint-2);border-bottom-style:solid}\n.rv-root .evidence-value .i{width:11px;height:11px;color:var(--accent-ink)}\n.rv-root .evidence-source{padding:10px 12px;border-left:3px solid var(--accent);background:var(--info-tint)}\n.rv-root .evidence-source.is-source-focus{animation:source-flash 1.2s var(--ease)}\n@keyframes source-flash{0%,100%{box-shadow:none}35%{box-shadow:0 0 0 4px rgba(107,170,223,.35)}}\n.rv-root .paper > [data-doc-state]{position:absolute;top:16px;left:16px;font-family:var(--font)}\n.rv-root .review.is-doc-fullscreen .review__main{position:fixed;inset:70px 0 0 248px;z-index:110;background:var(--surface)}\n.rv-root .review.is-doc-fullscreen .record{display:none}\n.rv-root .review.is-doc-fullscreen .review__scroll{height:100%}\n.rv-root .review.is-doc-fullscreen .canvas{min-height:calc(100vh - 130px)}\n@media (max-width:1200px){.rv-root .review{grid-template-columns:minmax(0,1fr) 340px;height:100%}.rv-root .view--fill{height:100%}.rv-root .review__scroll{overflow-y:auto}.rv-root .rail{border-top:0;border-left:1px solid var(--line)}.rv-root .rail__body{overflow-y:auto}}\n@media (max-width:900px){.rv-root .review{grid-template-columns:minmax(0,1fr);height:auto}.rv-root .view--fill{height:auto}.rv-root .review__scroll{overflow:visible}.rv-root .review-panel{border-top:3px solid var(--accent);border-left:0}.rv-root .review-panel .rail__body{overflow:visible}.rv-root .review.is-doc-fullscreen .review__main{inset:70px 0 0 0}}\n@media (max-width:640px){.rv-root .doc-bar{padding:9px 16px}.rv-root .doc-nav{width:100%}.rv-root .doc-nav .menu-wrap{flex:1 1 auto}.rv-root .doc-nav .doc-picker{width:100%;min-width:0}.rv-root .doc-view-tools{order:2}.rv-root .ask{order:3;flex-basis:100%;max-width:none}.rv-root .pager{order:4}.rv-root .review-context{margin:10px}}\n.rv-root .menu,.rv-root .ask-pop{border-color:var(--line);box-shadow:var(--shadow-pop)}\n.rv-root .menu__head{color:var(--accent-ink)}\n.rv-root .toast{border-radius:999px;background:var(--brand)}\n.rv-root .ask-trigger{color:var(--accent-ink)}\n.rv-root .ask-trigger:hover{background:var(--accent-ink);border-color:var(--accent-ink)}\n.rv-root .sheet-scrim{position:fixed;inset:0;z-index:60;background:rgba(22,30,39,.34);display:flex;justify-content:flex-end}\n.rv-root .sheet-scrim[hidden]{display:none!important}\n.rv-root .sheet{background:var(--surface);width:min(760px,100%);display:flex;flex-direction:column;box-shadow:var(--shadow-pop);border-left:1px solid var(--line)}\n.rv-root .sheet--wide{width:min(1020px,100%)}\n.rv-root .sheet__head{display:flex;align-items:flex-start;gap:12px;padding:16px 20px;border-bottom:1px solid var(--line);background:var(--surface-2)}\n.rv-root .sheet__head .sheet__copy{flex:1 1 auto;min-width:0}\n.rv-root .sheet__eyebrow{font-size:11px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--ink-3)}\n.rv-root .sheet__title{font-size:18px;font-weight:600;letter-spacing:-.01em;margin-top:2px}\n.rv-root .sheet__sub{font-size:13px;color:var(--ink-3);margin-top:3px}\n.rv-root .sheet__body{flex:1 1 auto;overflow:auto;padding:18px 20px;display:flex;flex-direction:column;gap:16px}\n.rv-root .sheet__foot{display:flex;align-items:center;gap:8px;padding:12px 20px;border-top:1px solid var(--line);background:var(--surface-2)}\n.rv-root .sheet__foot .spacer{margin-left:auto}\n.rv-root .sheet-section{display:flex;flex-direction:column;gap:10px}\n.rv-root .sheet-section__head{display:flex;align-items:center;gap:10px}\n.rv-root .sheet-section__head h4{font-size:13px;font-weight:600;color:var(--ink)}\n@media (max-width:760px){.rv-root .sheet,.rv-root .sheet--wide{width:100%;border-left:0}}\n.rv-root .prep{display:inline-flex;align-items:center;gap:5px;height:19px;padding:0 7px;border-radius:var(--r-xs);font-size:11.5px;font-weight:600;white-space:nowrap}\n.rv-root .prep--ready{background:var(--ok-tint);color:var(--ok)}\n.rv-root .prep--incomplete{background:var(--warn-tint);color:var(--warn)}\n.rv-root .prep--impeded{background:var(--danger-tint);color:var(--danger)}\n.rv-root .prep .i{width:11px;height:11px;stroke-width:2.4}\n.rv-root tr.is-picked > td{background:var(--brand-tint)}\n.rv-root .acct-status{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:9px 14px;border:1px solid var(--line);border-radius:var(--r-md);background:var(--surface-2)}\n.rv-root .acct-status__label{font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3);margin-right:2px}\n.rv-root .chk{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 8px;border-radius:999px;font-size:12px;font-weight:500;background:var(--surface);box-shadow:inset 0 0 0 1px var(--line-2);color:var(--ink-2);cursor:pointer;border:0;font-family:inherit}\n.rv-root .chk .i{width:12px;height:12px;stroke-width:2.3}\n.rv-root .chk--clear{color:var(--ok)}\n.rv-root .chk--clear .i{color:var(--ok)}\n.rv-root .chk--note{color:var(--warn);background:var(--warn-tint);box-shadow:inset 0 0 0 1px var(--warn-line)}\n.rv-root .chk--stop{color:var(--danger);background:var(--danger-tint);box-shadow:inset 0 0 0 1px var(--danger-line);font-weight:600}\n.rv-root .chk:hover{box-shadow:inset 0 0 0 1px var(--line-strong)}\n.rv-root .hardstop{display:flex;gap:12px;align-items:flex-start;padding:13px 15px;border:1px solid var(--danger-line);border-left:4px solid var(--danger);border-radius:var(--r-md);background:var(--danger-tint)}\n.rv-root .hardstop__title{font-size:14px;font-weight:600;color:var(--danger)}\n.rv-root .hardstop__body{font-size:13px;color:var(--ink-2);margin-top:3px;line-height:1.5}\n.rv-root .hardstop__meta{font-size:11.5px;color:var(--ink-3);margin-top:6px}\n.rv-root .hardstop__actions{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}\n.rv-root .review-step__data{display:block;font-size:12.5px;font-weight:600;color:var(--ink-2);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}\n.rv-root .review-step[data-state="verified"] .review-step__data{color:var(--ok)}\n.rv-root .review-step[data-state="issue"] .review-step__data{color:var(--danger)}\n.rv-root .evidence-source.is-current-source{background:var(--paper-hot);box-shadow:0 0 0 6px var(--paper-hot);border-radius:2px}\n.rv-root .ai-suggest{display:flex;align-items:flex-start;gap:8px;padding:9px 11px;border:1px solid var(--info-line);background:var(--info-tint);border-radius:var(--r-sm);font-size:12.5px;color:var(--ink-2)}\n.rv-root .ai-suggest .i{width:14px;height:14px;color:var(--info);flex:none;margin-top:1px}\n.rv-root .ai-suggest b{font-weight:600;color:var(--info)}\n.rv-root .mini-note{font-size:11.5px;color:var(--ink-3);line-height:1.5}\n.rv-root .review-step[data-state="held"]{border-color:var(--warn-line);background:var(--warn-tint)}\n.rv-root .review-step[data-state="na"]{opacity:.6}\n.rv-root .review-step--check{align-items:start}\n.rv-root .review-step--check .review-step__mark{margin-top:1px}\n.rv-root .review-step--check > .i{margin-top:3px}\n.rv-root .review-step--check .review-step__copy strong{font-weight:500;font-size:12.5px;line-height:1.42}\n.rv-root .review-step--check .review-step__copy small{margin-top:3px}\n.rv-root .review-step--check .review-step__mark{font-size:9.5px}\n.rv-root .review-step--check .review-step__data{white-space:normal;font-weight:500;font-size:11.5px;color:var(--ink-3)}\n.rv-root .vchip{display:inline-flex;align-items:center;gap:3px;margin-left:6px;color:var(--accent-ink);font-size:10.5px;font-weight:650;white-space:nowrap}\n.rv-root .vchip .i{width:11px;height:11px}\n.rv-root .vchip--warn{color:var(--warn)}\n.rv-root .vchip--fail{color:var(--danger)}\n.rv-root .review-verdict{display:grid;grid-template-columns:16px minmax(0,1fr);gap:8px;margin-top:12px;padding:9px 11px;border:1px solid var(--line);border-radius:var(--r-md);background:var(--info-tint);color:var(--ink);font-size:12.5px;line-height:1.45}\n.rv-root .review-verdict .i{width:15px;height:15px;margin-top:1px;color:var(--accent-ink)}\n.rv-root .review-verdict b{display:block;font-size:11px;letter-spacing:.03em;text-transform:uppercase;color:var(--accent-ink)}\n.rv-root .review-verdict[data-v="warn"]{border-color:var(--warn-line);background:var(--warn-tint)}\n.rv-root .review-verdict[data-v="warn"] .i,.rv-root .review-verdict[data-v="warn"] b{color:var(--warn)}\n.rv-root .review-verdict[data-v="fail"]{border-color:var(--danger-line);background:var(--danger-tint)}\n.rv-root .review-verdict[data-v="fail"] .i,.rv-root .review-verdict[data-v="fail"] b{color:var(--danger)}\n.rv-root .review-verdict[data-v="na"]{border-color:var(--line);background:var(--surface)}\n.rv-root .review-verdict[data-v="na"] .i,.rv-root .review-verdict[data-v="na"] b{color:var(--ink-3)}\n.rv-root .review-context__source{margin-top:6px;color:var(--ink-3);font-size:11.5px;line-height:1.45}\n.rv-root .paper .is-hl{background:var(--paper-hot);outline:2px solid var(--warn);outline-offset:2px;border-radius:2px}\n.rv-root .paper .redact.is-hl{background:#1b1b1b}\n.rv-root .src-pop{position:fixed;z-index:90;width:360px;max-width:calc(100vw - 24px);padding:12px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);box-shadow:var(--shadow-pop);opacity:0;transform:translateY(4px);transition:opacity .16s var(--ease),transform .16s var(--ease)}\n.rv-root .src-pop.is-on{opacity:1;transform:none}\n.rv-root .src-pop__head{display:flex;align-items:center;gap:10px;margin-bottom:10px}\n.rv-root .src-pop__head b{display:block;color:var(--brand);font-size:13px}\n.rv-root .src-pop__head span:not(.item-icon){display:block;color:var(--ink-3);font-size:11.5px}\n.rv-root .paper.src-pop__paper{max-width:none;margin:0;padding:12px 14px;border:1px solid var(--line);border-radius:var(--r-md);box-shadow:none;font-size:13.5px;line-height:1.6}\n.rv-root .src-pop__paper p,.rv-root .src-pop__paper .kvline{margin:0}\n.rv-root .src-pop__paper .kvline{grid-template-columns:130px minmax(0,1fr)}\n.rv-root .src-pop__paper .src-pop__whole{background:var(--paper-hot);outline:0}\n.rv-root .src-pop__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px}\n.rv-root .src-pop__check{min-width:0;color:var(--ink-3);font-size:11.5px;line-height:1.35}\n.rv-root .src-pop__foot .btn{flex:none;gap:4px}\n@media (prefers-reduced-motion:reduce){.rv-root .src-pop{transition:none}}\n.rv-root .review-inline{display:grid;grid-template-rows:0fr;opacity:0;margin:0;transition:grid-template-rows .28s var(--ease),opacity .22s var(--ease),margin .28s var(--ease)}\n.rv-root .review-inline.is-open{grid-template-rows:1fr;opacity:1;margin:4px 0 10px}\n.rv-root .review-inline__in{overflow:hidden;min-height:0}\n.rv-root .review-inline .review-context{margin:0;padding:4px 12px 12px;border:0;border-radius:0;box-shadow:none;background:transparent}\n.rv-root .review-inline .review-context__head h3{display:none}\n.rv-root .review-inline .review-context__head p{margin-top:6px}\n.rv-root .review-inline .review-verdict{margin-top:10px}\n.rv-root .review-inline .review-comparison{margin-top:10px}\n.rv-root #review-evidence{display:none}\n.rv-root .review-step__copy small:empty{display:none}\n.rv-root #review-steps > li{border:1px solid transparent;border-radius:var(--r-md);transition:border-color .2s var(--ease),background-color .2s var(--ease),box-shadow .2s var(--ease)}\n.rv-root #review-steps > li.is-expanded{border-color:var(--accent);background:var(--surface);box-shadow:inset 3px 0 0 var(--accent),var(--shadow-sm)}\n.rv-root #review-steps > li.is-expanded > .review-step{border-color:transparent;box-shadow:none;background:transparent}\n.rv-root .review-step--check{transition:background-color .2s var(--ease),border-color .2s var(--ease)}\n.rv-root .review-step--check > .i{transition:transform .2s var(--ease)}\n.rv-root .review-step--check[aria-expanded="true"] > .i{transform:rotate(90deg)}\n.rv-root #review-steps > li{scroll-margin-top:10px}\n@media (prefers-reduced-motion:reduce){.rv-root .review-inline,.rv-root .review-step--check,.rv-root .review-step--check > .i{transition:none}}\n.rv-root .rail__top{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-bottom:1px solid var(--line);background:var(--surface)}\n.rv-root .rail__top .btn{gap:6px}\n.rv-root .rail__top-count{min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:var(--surface-3);color:var(--ink-2);font-size:10.5px;font-weight:700;line-height:18px;text-align:center}\n.rv-root .rail__foot{flex:0 0 auto;padding:10px 20px 12px;border-top:1px solid var(--line);background:var(--surface);box-shadow:0 -6px 16px rgba(13,59,98,.05)}\n.rv-root .rail__foot-row{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:6px}\n.rv-root .rail__foot-label{color:var(--ink-3);font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}\n.rv-root .review-panel .rail__head{position:static;border-top:0;min-height:52px}\n.rv-root .rail__top{border-top:3px solid var(--accent)}\n.rv-root .rail__top{box-sizing:border-box;height:57px;padding-top:0;padding-bottom:0}\n.rv-root .doc-footbar,.rv-root .rail__foot{box-sizing:border-box;height:56px}\n.rv-root .rail__foot{display:flex;flex-direction:column;justify-content:center;padding-top:0;padding-bottom:0}\n.rv-root .doc-footbar{padding-top:0;padding-bottom:0}\n.rv-root .review-progress__head{position:sticky;top:0;z-index:4;margin:-14px -18px 6px;padding:12px 18px 8px;background:var(--surface);border-bottom:1px solid var(--line)}\n@media (max-width:900px){.rv-root .rail__top{position:sticky;top:0;z-index:5}.rv-root .rail__foot{position:sticky;bottom:0;z-index:5}}\n.rv-root .canvas article.paper{aspect-ratio:8.5/11;display:flex;flex-direction:column}\n.rv-root .canvas article.paper[hidden]{display:none}\n.rv-root .canvas article.paper > .paper__foot{margin-top:auto}\n.rv-root .doc-done{margin-top:10px;padding:12px;border:1px solid var(--ok-line);border-radius:var(--r-md);background:var(--ok-tint)}\n.rv-root .doc-done p{margin:0 0 8px;color:var(--ink);font-size:12.5px;line-height:1.45}\n.rv-root .doc-done p b{color:var(--ok)}\n.rv-root .doc-done[data-state="issues"]{border-color:var(--danger-line);background:var(--danger-tint)}\n.rv-root .doc-done[data-state="issues"] p b{color:var(--danger)}\n.rv-root .doc-done[data-state="na"]{border-color:var(--line);background:var(--surface)}\n.rv-root .doc-done[data-state="na"] p b{color:var(--ink-2)}\n.rv-root .review-step[data-state="na"] .review-step__mark{border-style:dashed;background:transparent}\n.rv-root .redact{display:inline-block;padding:0 .25em;border-radius:2px;background:#1b1b1b;color:transparent;user-select:none;line-height:1.2}\n.rv-root .paper .kvline{display:grid;grid-template-columns:170px minmax(0,1fr);gap:4px 12px;margin:0 0 6px}\n@media (max-width:640px){.rv-root .paper .kvline{grid-template-columns:1fr}}\n.rv-root .review-step[data-state="held"] .review-step__copy small{color:var(--warn);font-weight:700}\n.rv-root .review-passnote{margin-top:8px;font-size:12px;color:var(--ink-3);line-height:1.45}\n.rv-root .review-passnote b{color:var(--ok)}\n.rv-root .reject-link{color:var(--danger)!important;margin-left:0!important}\n.rv-root .reject-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px}\n.rv-root .reject-head__l1{display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:999px;background:var(--danger-tint);color:var(--danger);font-size:12px;font-weight:700}\n.rv-root .reject-l2{display:flex;flex-direction:column;gap:2px;padding-left:10px;border-left:2px solid var(--danger-line)}\n.rv-root .reject-reason{display:flex;align-items:center;gap:9px;padding:6px 8px;border-radius:var(--r-sm);font-size:13px;color:var(--ink);cursor:pointer}\n.rv-root .reject-reason:hover{background:var(--hover)}\n.rv-root .reject-reason--other{color:var(--ink-2)}\n.rv-root .lockbar{display:flex;align-items:center;gap:10px;margin-top:12px;padding:10px 12px;border:1px solid var(--warn-line);border-radius:var(--r-md);background:var(--warn-tint);font-size:13px;color:var(--ink-2)}\n.rv-root .lockbar > .i{color:var(--warn)}\n.rv-root .lockbar > div{flex:1 1 auto}\n.rv-root .audit__list{max-height:220px;overflow:auto;padding:0 12px;border-top:1px solid var(--line)}\n.rv-root .audit__row{display:grid;grid-template-columns:62px minmax(0,1fr);gap:6px;padding:6px 0;font-size:12px;color:var(--ink-2);border-bottom:1px solid var(--line)}\n.rv-root .audit__row:last-child{border-bottom:0}\n.rv-root .audit__t{color:var(--ink-3)}\n.rv-root .audit__row--pass span:last-child{color:var(--ok)}\n.rv-root .audit__row--reject span:last-child{color:var(--danger)}\n.rv-root .audit__row--warn span:last-child{color:var(--warn)}\n.rv-root tr.is-excluded > td{opacity:.5}\n.rv-root tr[data-pl-open]{cursor:pointer}\n.rv-root .paper .is-editable{cursor:text;border-bottom:1px dashed var(--accent-ink);transition:background-color .12s var(--ease)}\n.rv-root .paper .is-editable:hover,.rv-root .paper .is-editable:focus-visible{background:var(--brand-tint-2);outline:none;box-shadow:0 0 0 2px var(--brand-tint-2)}\n.rv-root .paper .is-edited{background:var(--warn-tint)!important;border-bottom:1.5px solid var(--warn)!important;color:var(--ink)}\n.rv-root .fld-wrap{white-space:nowrap}\n.rv-root .fld-pen{display:inline-grid;place-items:center;width:18px;height:18px;margin-left:2px;border:0;border-radius:50%;background:transparent;color:var(--accent-ink);cursor:pointer;vertical-align:-3px;opacity:.55}\n.rv-root .fld-pen .i{width:11px;height:11px}\n.rv-root .fld-pen:hover,.rv-root .fld-pen:focus-visible{opacity:1;background:var(--brand-tint)}\n.rv-root .evidence-value.is-edited + .fld-pen{opacity:1;color:var(--warn)}\n.rv-root .fld-input{font:inherit;font-family:var(--font);font-size:.9em;font-weight:600;color:var(--ink);padding:1px 6px;border:1.5px solid var(--accent);border-radius:4px;background:#fff;box-shadow:0 0 0 3px var(--brand-tint);min-width:6ch;max-width:100%}\n.rv-root .view.is-readonly .paper .is-editable,.rv-root .view.is-blocked .paper .is-editable{cursor:default;border-bottom-style:dotted}\n.rv-root .view.is-readonly .fld-pen,.rv-root .view.is-blocked .fld-pen{display:none}\n.rv-root .toast.is-on{pointer-events:auto}\n.rv-root .toast__undo{margin-left:12px;border:0;background:none;color:#fff;font:inherit;font-weight:700;text-decoration:underline;cursor:pointer}\n.rv-root tr.is-you > td{background:var(--brand-tint)}\n.rv-root .acct-status{flex-direction:column;align-items:stretch;gap:8px}\n.rv-root .acct-status__top{display:flex;align-items:baseline;gap:8px}\n.rv-root .acct-status__chips{display:flex;flex-wrap:wrap;gap:6px}\n.rv-root .view:not([data-view="review"]) .acct-status{flex-direction:row;align-items:center;flex-wrap:wrap}\n.rv-root .view:not([data-view="review"]) .acct-status__chips{display:flex;flex-wrap:wrap}\n.rv-root .prior-wrap{margin:12px 12px 4px}\n.rv-root .review-wrap{display:flex;flex-direction:column;height:100%;min-height:0}\n.rv-root .review-wrap > .review{flex:1 1 auto;height:auto;min-height:0}\n.rv-root .record--review{padding:12px 28px 12px}\n.rv-root .record--review .crumbs{margin-bottom:4px}\n.rv-root .record--review .record__top{flex-wrap:nowrap;align-items:stretch;gap:24px}\n.rv-root .record--review .record__title{font-size:22px;line-height:1.2}\n.rv-root .record--review .page-head__text{display:flex;flex-wrap:wrap;align-items:center;column-gap:14px;align-content:flex-start}\n.rv-root .record--review .page-head__text .record__title,.rv-root .record--review .page-head__text .crumbs{flex:1 1 100%}\n.rv-root .record--review .record__top > .page-head__text{flex:1 1 0;min-width:0}\n.rv-root .record--review .record__meta,.rv-root .record--review .record__status{margin-top:5px;font-size:12.5px}\n.rv-root .record--review .record__status{gap:4px 14px}\n.rv-root .record__checks{flex:0 1 470px;min-width:0;margin-left:auto;padding-left:24px;border-left:1px solid var(--line);display:flex;align-items:flex-start}\n.rv-root .record--review .acct-status{flex:1 1 auto;padding:0;border:0;border-radius:0;background:none;gap:4px}\n.rv-root .record--review .acct-status__top{align-items:center;height:22px}\n.rv-root .record--review .acct-status__runs{line-height:22px;height:22px}\n.rv-root .acct-status__runs{margin-left:auto;padding:0;gap:4px}\n.rv-root .acct-status__runs .i{width:14px;height:14px}\n.rv-root .record--review .chk{height:20px;padding:0 7px;font-size:11.5px}\n.rv-root .record--review .acct-status__chips{gap:5px}\n.rv-root .record--review .prior-wrap{margin:10px 0 0}\n.rv-root .record--review .prior > summary{padding:6px 12px}\n@media (max-width:1100px){.rv-root .record--review .record__top{flex-wrap:wrap;gap:10px}.rv-root .record__checks{flex:1 1 100%;margin-left:0;padding:10px 0 0;border-left:0;border-top:1px solid var(--line)}}\n@media (max-width:900px){.rv-root .review-wrap{height:auto}}\n.rv-root .prior{border:1px solid var(--warn-line);border-radius:var(--r-md);background:var(--warn-tint)}\n.rv-root .prior > summary{list-style:none;display:flex;align-items:center;gap:8px;padding:9px 12px;font-size:12.5px;color:var(--ink-2);cursor:pointer}\n.rv-root .prior > summary::-webkit-details-marker{display:none}\n.rv-root .prior > summary > .i:first-child{color:var(--warn)}\n.rv-root .prior > summary .fold__chev{margin-left:auto}\n.rv-root .prior[open] > summary .fold__chev{transform:rotate(180deg)}\n.rv-root .prior__list{list-style:none;margin:0;padding:0 6px 6px}\n.rv-root .prior__row{display:flex;gap:10px;width:100%;padding:7px 6px;border:0;border-top:1px solid var(--warn-line);background:none;font:inherit;text-align:left;cursor:pointer;border-radius:4px}\n.rv-root .prior__row:hover{background:rgba(255,255,255,.6)}\n.rv-root .prior__d{width:44px;flex:none;font-size:11.5px;color:var(--ink-3);font-variant-numeric:tabular-nums}\n.rv-root .prior__main{display:flex;flex-direction:column;gap:2px;font-size:12.5px;color:var(--ink)}\n.rv-root .prior__fix{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;color:var(--ok)}\n.rv-root .prior__fix .i{width:11px;height:11px}\n.rv-root .review-step__prior{display:block;font-size:10.5px;font-weight:650;color:var(--warn);margin:1px 0}'
const ICON_SPRITE: string =
  '<symbol id="rv-i-chev-right" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol><symbol id="rv-i-chev-left" viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></symbol><symbol id="rv-i-chev-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol><symbol id="rv-i-file" viewBox="0 0 24 24"><path d="M14 3H6.5A2.5 2.5 0 0 0 4 5.5v13A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></symbol><symbol id="rv-i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol><symbol id="rv-i-circle-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/></symbol><symbol id="rv-i-lock" viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></symbol><symbol id="rv-i-sparkle" viewBox="0 0 24 24"><path d="M11 3.5 12.7 8.3 17.5 10 12.7 11.7 11 16.5 9.3 11.7 4.5 10 9.3 8.3z"/><path d="M18.5 15v5M16 17.5h5"/></symbol><symbol id="rv-i-arrow-right" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol><symbol id="rv-i-arrow-up" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></symbol><symbol id="rv-i-fit-width" viewBox="0 0 24 24"><path d="M3 5v14M21 5v14M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3"/></symbol><symbol id="rv-i-expand" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></symbol><symbol id="rv-i-link" viewBox="0 0 24 24"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></symbol><symbol id="rv-i-pen" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></symbol><symbol id="rv-i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol><symbol id="rv-i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol><symbol id="rv-i-mic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></symbol><symbol id="rv-i-alert" viewBox="0 0 24 24"><path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17h.01"/></symbol><symbol id="rv-i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></symbol><symbol id="rv-i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/></symbol><symbol id="rv-i-send" viewBox="0 0 24 24"><path d="M21 3 10 14"/><path d="M21 3 14.5 21l-4.5-7-7-4.5z"/></symbol><symbol id="rv-i-book" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></symbol><symbol id="rv-i-flag" viewBox="0 0 24 24"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/></symbol>'

/* ------------------------------------------------------- data contract ---- */
/** A piece of document text. Plain strings are fixed template wording. */
export type Seg =
  | string
  | { t: 'fld'; v: string; hl?: string } // merged value, editable
  | { t: 'ev'; v: string; hl?: string; key: string; src: string } // value linked to a check on its source document
  | { t: 'edit'; v: string; field: string } // field the reviewer is expected to change
  | { t: 'redact'; hl?: string } // redacted SSN block
  | { t: 'hl'; v: string; hl: string } // highlightable plain text
  | { t: 'ref'; v: string; ref: string } // plain text with a data-ref
export type Block =
  | {
      type: 'p'
      lead?: string
      marginTop?: number
      sentences?: { refs?: string; segs: Seg[] }[]
    }
  | { type: 'kv'; label: string; value: Seg }
  | { type: 'source'; source: string; blocks: Block[] } // .evidence-source
  | { type: 'hl'; hl: string; blocks: Block[] } // highlightable group
  | { type: 'note'; text: string }
  | { type: 'signature'; hl?: string; signer: string; label: string } // affiant signs here
  | { type: 'signed'; hl?: string; name: string; meta: string } // existing signature
  | { type: 'notary'; hl?: string; left: string; right: string }
export interface DocPage {
  court: Seg[]
  title: Seg[]
  sub: Seg[]
  subHl?: string
  blocks: Block[]
  foot: [string, string]
}
export interface ApiCheck {
  title: string
  sys?: [string, string] // system label / value
  dv?: [string, string] // document label / value
  verdict?: ['ok' | 'warn' | 'fail', string]
  hl?: string // space-separated highlight keys on the document
  page?: number
  na?: string // reason the check does not apply
  calc?: 'sig' | 'exec' // worked out live: affiant signature / execution time limit
  loading?: boolean // evidence is still being fetched
  source?: string // evidence-source key when there is no single value
  evidence?: [string, string] // evidence label / meta override
  hint?: string
  rejectReasons?: string[] // reasons specific to this check
}
export interface ApiDocument {
  id: string
  name: string
  na?: string
  rejectRoute: string // team the rejection is routed to
  rejectReasons: { code: string; label: string; keywords: string[] }[] // fallback reasons
  groups: { group: string; description: string; checks: ApiCheck[] }[]
  pages: DocPage[]
}
export type HostCheck = {
  id: string
  label: string
  state: 'clear' | 'note' | 'stop'
  value: string
  detail: string
  lastRun?: string
  routesTo?: string
  whatHappens?: string
}
export interface ReviewData {
  stateName?: string
  asOf?: string // ISO date the time-limit check runs against (default: today)
  execution?: {
    date: string
    limitMonths: Record<string, number>
    defaultMonths?: number
  }
  hostCode: string
  hostCodes: Record<string, string>
  hostLiveAt?: string
  hostChecks: HostCheck[]
  routeNotes?: { label: string; routesTo: string; whatHappens: string }[]
  priorRejections?: { d: string; req: string; what: string; fix: string }[]
  askAnswers?: Partial<
    Record<
      'define' | 'source' | 'verify',
      { text: string; why: string; src: string }
    >
  >
  block?: { title: string; body: string; meta: string } | null
  lockedBy?: { who: string; since: string } | null
  routed?: { team: string; at: string } | null
  documents: ApiDocument[]
  state?: Partial<ReviewState> // saved review state from the server
}
export interface AccountInfo {
  accountNo: string
  customerName: string
  stateCode: string
  venue: string
}

/* ------------------------------------------------- document checks API ---- */
/* The Document checks panel is filled from the Document Checks API. Done for
   the Bill of Sale only, for now; every other document keeps its own checks.

   Response: { review_steps: [ { step, title, status, description,
   transfer | bill_of_sale | source + target | entities + documentation |
   comparison, system_suggestion } ] } — one step becomes one check. */

/** Pagination key the Document Checks API is read with. */
const DOC_CHECKS_KEY =
  'CK:CT006:FNGK:AFP:FNK:DF-DST:CATK:LAP:AFGK:LEAP:AFK:activityCheckListItem:AFVK:v1:'

export interface ReviewStepParty {
  label?: string
  from_entity?: string
  to_entity?: string
  date?: string
  sale_id?: string | number
  account_number?: string | number
  masked_account_number?: string | number
}
export interface ReviewStep {
  step?: number | string
  title?: string
  status?: string
  description?: string
  transfer?: ReviewStepParty
  bill_of_sale?: ReviewStepParty
  source?: ReviewStepParty
  target?: ReviewStepParty
  entities?: (string | { name?: string; label?: string })[]
  documentation?: {
    label?: string
    completed?: number | string
    total?: number | string
    display?: string
  }
  comparison?: {
    source?: ReviewStepParty
    target?: ReviewStepParty
    match?: boolean
  }
  system_suggestion?: { title?: string; message?: string }
}

/** The document the API checks are for. Only the Bill of Sale, for now. */
const isBillOfSaleDoc = (d?: { id?: string; name?: string } | null) =>
  !!d &&
  (/bill\s*[-_ ]?of\s*[-_ ]?sale/i.test(String(d.name || '')) ||
    /^(bos|bill_of_sale|billofsale)$/i.test(String(d.id || '')))

const safeJson = (s: any) => {
  try {
    return JSON.parse(String(s))
  } catch (e) {
    return null
  }
}
/** review_steps can sit on the response itself or inside a pagination record. */
function pickReviewSteps(payload: any): ReviewStep[] {
  const seen = new Set<any>()
  const walk = (node: any, depth: number): ReviewStep[] | null => {
    if (!node || typeof node !== 'object' || depth > 6 || seen.has(node))
      return null
    seen.add(node)
    const raw =
      (node as any).review_steps ??
      (node as any).reviewSteps ??
      (node as any).document_checks ??
      (node as any).documentChecks
    const found = typeof raw === 'string' ? safeJson(raw) : raw
    if (Array.isArray(found)) return found as ReviewStep[]
    if (found && Array.isArray(found.review_steps))
      return found.review_steps as ReviewStep[]
    for (const v of Object.values(node)) {
      const next = typeof v === 'string' && /^\s*[[{]/.test(v) ? safeJson(v) : v
      const hit = walk(next, depth + 1)
      if (hit) return hit
    }
    return null
  }
  return walk(payload, 0) || []
}

const txt = (v: any) => (v === null || v === undefined ? '' : String(v).trim())
const sentence = (s: string) =>
  s
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^./, c => c.toUpperCase())
const stepEntities = (s: ReviewStep) =>
  (Array.isArray(s?.entities) ? s.entities : [])
    .map(e => (typeof e === 'string' ? e : txt(e?.name ?? e?.label)))
    .filter(Boolean)
const partyValue = (p?: ReviewStepParty) =>
  txt(p?.masked_account_number ?? p?.account_number ?? p?.sale_id)

/** One review step becomes one check in the Document checks panel. */
function stepToCheck(step: ReviewStep, docName: string): ApiCheck {
  const suggestion = step?.system_suggestion || {}
  const transfer = step?.transfer,
    bos = step?.bill_of_sale
  const src = step?.comparison?.source || step?.source,
    tgt = step?.comparison?.target || step?.target
  const tone: 'ok' | 'fail' =
    step?.comparison && step.comparison.match === false ? 'fail' : 'ok'
  let sys: [string, string] | undefined,
    dv: [string, string] | undefined,
    evidence: [string, string] | undefined

  if (transfer || bos) {
    /* A transfer and the bill of sale that covers it. */
    const chain = [txt(transfer?.from_entity), txt(transfer?.to_entity)]
      .filter(Boolean)
      .join(' → ')
    sys = [
      txt(transfer?.label) || 'TRANSFER',
      [chain, txt(transfer?.date)].filter(Boolean).join(' · ') || '—'
    ]
    dv = [txt(bos?.label) || 'BILL OF SALE', txt(bos?.sale_id) || '—']
    evidence = [
      docName + (txt(bos?.sale_id) ? ' · ' + txt(bos?.sale_id) : ''),
      chain ? 'Transfer ' + chain : 'Transfer on file'
    ]
  } else if (step?.entities || step?.documentation) {
    /* Every entity in the chain of title, and how many of them are documented. */
    const names = stepEntities(step),
      d = step?.documentation
    const display =
      txt(d?.display) ||
      [txt(d?.completed), txt(d?.total)].filter(Boolean).join(' of ')
    sys = ['CHAIN OF TITLE', names.join(' → ') || '—']
    dv = [txt(d?.label) || 'DOCUMENTED', display || '—']
    evidence = [
      'Chain of title',
      names.length
        ? names.length +
          (names.length === 1 ? ' entity' : ' entities') +
          ' before the plaintiff'
        : 'Entities before the plaintiff'
    ]
  } else if (src || tgt) {
    /* Two values side by side: account number, sale id, ... */
    sys = [txt(src?.label) || 'SYSTEM', partyValue(src) || '—']
    dv = [txt(tgt?.label) || docName.toUpperCase(), partyValue(tgt) || '—']
    const both = [partyValue(src), partyValue(tgt)].filter(Boolean)
    evidence = [
      sentence(txt(src?.label)) || docName,
      both.length === 2
        ? both[0] + ' compared with ' + both[1]
        : 'Values compared'
    ]
  }

  return {
    title: txt(step?.title) || 'Document check',
    sys,
    dv,
    verdict: [
      tone,
      txt(suggestion.message) ||
        txt(suggestion.title) ||
        (tone === 'fail'
          ? 'Values do not match'
          : 'Checked against the document')
    ],
    evidence: evidence || [docName, 'Checked on the document'],
    hint: txt(step?.description),
    page: 1
  }
}
/** The API's review_steps, in step order, as the groups of one document. */
function stepsToGroups(
  steps: ReviewStep[],
  docName: string
): ApiDocument['groups'] {
  const checks = (Array.isArray(steps) ? steps : [])
    .slice()
    .sort((a, b) => (Number(a?.step) || 0) - (Number(b?.step) || 0))
    .map(s => stepToCheck(s, docName))
  return checks.length
    ? [{ group: 'Document checks', description: '', checks }]
    : []
}

/* --------------------------------------------------------------- model ---- */
interface Item {
  key: string
  doc: string
  n: number
  of: number
  gi: number
  g: string
  full: string
  title: string
  text: string
  description: string
  na: string
  calc?: string
  hl: string
  v: string
  vt: string
  chip?: string
  systemLabel: string
  systemValue: string
  documentLabel: string
  documentValue: string
  evidenceLabel: string
  evidenceMeta: string
  source: string
  page: number
  evidenceState?: string
  hint: string
  rejectReasons?: string[]
}
interface Model {
  docOrder: string[]
  docNames: Record<string, string>
  docPages: Record<string, number>
  docNA: Record<string, string>
  docs: Record<string, ApiDocument>
  items: Item[]
  byKey: Record<string, Item>
  counted: Item[]
  signer: string
  first: string
}
function buildModel(data: ReviewData): Model {
  const docs: Record<string, ApiDocument> = {},
    docNames: Record<string, string> = {},
    docPages: Record<string, number> = {},
    docNA: Record<string, string> = {}
  ;(data.documents || []).forEach(d => {
    docs[d.id] = d
    docNames[d.id] = d.name
    docPages[d.id] = Math.max(1, d.pages?.length || 0)
    if (d.na) docNA[d.id] = d.na
  })
  /* Documents that don't apply to the account aren't shown or navigated to. */
  const docOrder = (data.documents || [])
    .map(d => d.id)
    .filter(id => !docNA[id])
  const items: Item[] = []
  docOrder.forEach(d => {
    const groups = docs[d].groups || []
    let n = 0
    const total = groups.reduce((s, g) => s + (g.checks || []).length, 0)
    groups.forEach((g, gi) =>
      (g.checks || []).forEach((o, i) => {
        n++
        const na = o.na || docNA[d] || '',
          key = d + '-' + (gi + 1) + '-' + (i + 1)
        const ev =
          o.evidence ||
          (docNA[d]
            ? ['No document needed', docNA[d]]
            : [
                docNames[d] + ' · page ' + (o.page || 1),
                o.hl ? 'Highlighted on the document' : 'Whole document checked'
              ])
        items.push({
          key,
          doc: d,
          n,
          of: total,
          gi: gi + 1,
          g: g.group,
          full: g.description,
          title: docNames[d] + ' · ' + o.title,
          text: o.title,
          description: g.description,
          na,
          calc: o.calc,
          hl: o.hl || '',
          v: na ? 'na' : o.verdict ? o.verdict[0] : 'ok',
          vt: na ? na : o.verdict ? o.verdict[1] : '',
          systemLabel: o.sys ? o.sys[0] : '',
          systemValue: o.sys ? o.sys[1] : '',
          documentLabel: o.dv ? o.dv[0] : '',
          documentValue: o.dv ? o.dv[1] : '',
          evidenceLabel: ev[0],
          evidenceMeta: ev[1],
          source: o.source || d,
          page: o.page || 1,
          evidenceState: o.loading ? 'loading' : undefined,
          hint: o.hint || '',
          rejectReasons: o.rejectReasons
        })
      })
    )
  })
  const byKey: Record<string, Item> = Object.fromEntries(
    items.map(i => [i.key, i])
  )
  let signer = ''
  const findSigner = (bs: Block[]) =>
    bs.forEach(b => {
      if (b.type === 'signature' && !signer) signer = b.signer
      if (b.type === 'source' || b.type === 'hl') findSigner(b.blocks || [])
    })
  docOrder.forEach(d =>
    (docs[d].pages || []).forEach(p => findSigner(p.blocks || []))
  )
  return {
    docOrder,
    docNames,
    docPages,
    docNA,
    docs,
    items,
    byKey,
    counted: items.filter(i => !i.na),
    signer,
    first: items[0]?.key || ''
  }
}
const isNA = (item?: Item) => !!(item && item.na)
function reasonsFor(m: Model, item: Item): [string, string, string[]][] {
  if (item.rejectReasons && item.rejectReasons.length) {
    return item.rejectReasons.map((l, j) => [
      item.key + '-r' + j,
      l,
      l
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, ' ')
        .split(/\s+/)
        .filter(w => w.length > 3)
    ])
  }
  return (m.docs[item.doc]?.rejectReasons || []).map(
    r => [r.code, r.label, r.keywords || []] as [string, string, string[]]
  )
}

/* --------------------------------------------------------------- state ---- */
type AuditRow = { t: string; text: string; kind: string; acct: string }
type Rejection = { reasons: string[]; note: string; at: string }
export interface ReviewState {
  current: string
  doc: string
  page: number
  zoom: number
  items: Record<string, string>
  openedEvidence: Record<string, boolean>
  evidenceLoaded: Record<string, boolean>
  approved: boolean
  affiantSigned: boolean
  audit: AuditRow[]
  rejections: Record<string, Rejection>
  confirmedAt: Record<string, string>
}
const emptyState = (m: Model): ReviewState => ({
  current: m.first,
  doc: m.docOrder[0] || '',
  page: 1,
  zoom: 1,
  items: {},
  openedEvidence: {},
  evidenceLoaded: {},
  approved: false,
  affiantSigned: false,
  audit: [],
  rejections: {},
  confirmedAt: {}
})
function mergeState(base: ReviewState, saved: any): ReviewState {
  if (!saved) return base
  const n: any = { ...base, ...saved }
  ;[
    'items',
    'openedEvidence',
    'evidenceLoaded',
    'rejections',
    'confirmedAt'
  ].forEach(k => {
    n[k] = n[k] || {}
  })
  n.audit = n.audit || []
  /* Older saved state used verified / issue. */
  Object.keys(n.items).forEach(k => {
    if (n.items[k] === 'verified') n.items[k] = 'passed'
    if (n.items[k] === 'issue') n.items[k] = 'rejected'
  })
  return n
}
const clone = <T,>(o: T): T => JSON.parse(JSON.stringify(o))
const pad = (n: number) => (n < 10 ? '0' : '') + n
const nowStamp = () => {
  const d = new Date()
  return (
    pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
  )
}
const MON = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec'
]
const fmtShort = (d: Date) =>
  d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear()
const itemState = (st: ReviewState, key: string) =>
  st.items[key] || 'not-started'
const evidenceState = (st: ReviewState, item: Item) => {
  if (isNA(item)) return 'ready'
  if (item.evidenceState === 'loading' && !st.evidenceLoaded[item.key])
    return 'loading'
  return item.evidenceState === 'unavailable' ? 'unavailable' : 'ready'
}
const docOpen = (m: Model, st: ReviewState, d: string) =>
  m.items.filter(i => {
    const s = itemState(st, i.key)
    return i.doc === d && !isNA(i) && s !== 'passed' && s !== 'rejected'
  })
const docTally = (m: Model, st: ReviewState, d: string) => {
  const list = m.items.filter(i => i.doc === d && !isNA(i))
  return {
    total: list.length,
    passed: list.filter(i => itemState(st, i.key) === 'passed').length,
    rejected: m.items.filter(
      i => i.doc === d && itemState(st, i.key) === 'rejected'
    ).length
  }
}
const allPassed = (m: Model, st: ReviewState) =>
  m.counted.every(i => itemState(st, i.key) === 'passed')
const nextDocAfter = (m: Model, st: ReviewState, d: string) => {
  const i = m.docOrder.indexOf(d),
    order = m.docOrder.slice(i + 1).concat(m.docOrder.slice(0, i))
  return order.filter(x => docOpen(m, st, x).length)[0] || null
}
/* Checks the system works out live: affidavit signature and the state time limit. */
function resolveItem(
  base: Item,
  st: ReviewState,
  data: ReviewData,
  account: AccountInfo
): Item {
  const item = { ...base }
  if (item.calc === 'sig') {
    const on = !!st.affiantSigned,
      who = item.systemValue
    item.documentValue = on ? 'Signed · ' + who : 'Not signed yet'
    item.v = on ? 'ok' : 'warn'
    item.vt = on
      ? 'Signature applied on page ' + item.page
      : 'Signature block is there but not signed yet · sign on page ' +
        item.page
    item.chip = on ? 'Suggests signed' : 'Suggests not signed'
  }
  if (item.calc === 'exec' && data.execution?.date) {
    const today = data.asOf ? new Date(data.asOf) : new Date(),
      exec = new Date(data.execution.date)
    const months =
      data.execution.limitMonths?.[account.stateCode] ||
      data.execution.defaultMonths ||
      6
    const stName = data.stateName || account.stateCode
    const cutoff = new Date(today)
    cutoff.setMonth(cutoff.getMonth() - months)
    const until = new Date(exec)
    until.setMonth(until.getMonth() + months)
    const age = Math.round((+today - +exec) / 864e5),
      left = Math.round((+until - +today) / 864e5),
      ok = exec >= cutoff
    item.systemLabel = stName + ' limit · ' + months + ' months'
    item.systemValue = 'On or after ' + fmtShort(cutoff)
    item.documentLabel = 'Executed'
    item.documentValue =
      fmtShort(exec) + ' · ' + age + (age === 1 ? ' day' : ' days') + ' ago'
    item.v = ok ? 'ok' : 'fail'
    item.chip = ok ? 'Suggests within limit' : 'Suggests past the limit'
    item.vt = ok
      ? 'Within the limit · stays valid until ' +
        fmtShort(until) +
        ' (' +
        left +
        ' more days)'
      : 'Outside the limit · executed before ' +
        fmtShort(cutoff) +
        '. Needs a new affidavit.'
  }
  return item
}

/* ---------------------------------------------------------- primitives ---- */
const Ico = ({ n, className }: { n: string; className?: string }) => (
  <svg className={'i' + (className ? ' ' + className : '')} aria-hidden='true'>
    <use href={'#rv-i-' + n} />
  </svg>
)

type SrcHandlers = {
  enter: (el: HTMLElement) => void
  leave: (el: HTMLElement) => void
  focus: (el: HTMLElement) => void
  blur: (el: HTMLElement, e: React.FocusEvent) => void
  click: (el: HTMLElement) => void
}
interface DocCtxValue {
  curDoc: string
  curPage: number
  activeHl: string[]
  currentSource: string | null
  focusSource: string | null
  locked: boolean
  hotId: string | null
  docNames: Record<string, string>
  signed: boolean
  onSign: () => void
  onUndoSign: () => void
  setEdited: (id: string, edited: boolean) => void
  onValueChanged: (
    old: string,
    next: string,
    label: string,
    undo: () => void
  ) => void
  onLockedEdit: () => void
  src: SrcHandlers
  sentence: {
    enter: (id: string, el: HTMLElement) => void
    open: (id: string, el: HTMLElement) => void
  }
}
const DocCtx = createContext<DocCtxValue | null>(null)
const PaperCtx = createContext<{ doc: string; page: number }>({
  doc: '',
  page: 1
})
const useDoc = () => useContext(DocCtx) as DocCtxValue
const usePaper = () => useContext(PaperCtx)
const useHl = (hl?: string) => {
  const ctx = useDoc(),
    paper = usePaper()
  return (
    !!hl &&
    paper.doc === ctx.curDoc &&
    hl.split(' ').some(h => ctx.activeHl.indexOf(h) > -1)
  )
}
const cx = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(' ') || undefined

/* A highlightable block or span (data-hl in the original). */
function Hl({
  hl,
  as = 'span',
  className,
  children,
  ...rest
}: {
  hl?: string
  as?: 'span' | 'div'
  className?: string
  children?: React.ReactNode
  [k: string]: any
}) {
  const on = useHl(hl)
  const Tag: any = as
  return (
    <Tag data-hl={hl} className={cx(className, on && 'is-hl')} {...rest}>
      {children}
    </Tag>
  )
}
const Redact = ({ hl }: { hl?: string }) => (
  <Hl hl={hl} className='redact' role='img' aria-label='redacted'>
    000-00-0000
  </Hl>
)

/* Inline value editing shared by .fld, .editable and .evidence-value. */
function useInlineEdit(initial: string) {
  const ctx = useDoc(),
    paper = usePaper(),
    id = useId()
  const [value, setValue] = useState(initial)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const orig = useRef(initial),
    doneRef = useRef(false),
    elRef = useRef<HTMLElement | null>(null)
  const edited = value !== orig.current
  useEffect(() => {
    ctx.setEdited(id, edited)
  }, [edited]) // eslint-disable-line react-hooks/exhaustive-deps
  const start = () => {
    if (ctx.locked) {
      ctx.onLockedEdit()
      return
    }
    if (editing) return
    doneRef.current = false
    setDraft(value)
    setEditing(true)
  }
  const finish = (save: boolean) => {
    if (doneRef.current) return
    doneRef.current = true
    const v = draft.trim(),
      old = value
    setEditing(false)
    setTimeout(() => elRef.current?.focus(), 0)
    if (!save || !v || v === old) return
    setValue(v)
    ctx.onValueChanged(
      old,
      v,
      (ctx.docNames[paper.doc] || 'document') + ' · page ' + paper.page,
      () => setValue(old)
    )
  }
  const input = editing ? (
    <input
      className='fld-input'
      autoFocus
      value={draft}
      aria-label='New value'
      style={{ width: Math.max(6, value.length + 2) + 'ch' }}
      onFocus={e => e.currentTarget.select()}
      onChange={e => setDraft(e.target.value)}
      onKeyDown={e => {
        e.stopPropagation()
        if (e.key === 'Enter') {
          e.preventDefault()
          finish(true)
        }
        if (e.key === 'Escape') {
          e.preventDefault()
          finish(false)
        }
      }}
      onBlur={() => finish(true)}
      onClick={e => e.stopPropagation()}
    />
  ) : null
  const title = edited
    ? 'Changed from “' + orig.current + '” · click to edit again'
    : undefined
  return { value, editing, edited, start, input, title, elRef }
}
const editKeys = (start: () => void) => ({
  onClick: (ev: React.MouseEvent) => {
    ev.preventDefault()
    ev.stopPropagation()
    start()
  },
  onKeyDown: (ev: React.KeyboardEvent) => {
    if (ev.key === 'Enter' || ev.key === 'F2') {
      ev.preventDefault()
      ev.stopPropagation()
      start()
    }
  }
})

/* .fld · a merged value on the document; click, Enter or F2 to change it. */
function F({ hl, children }: { hl?: string; children: string }) {
  const e = useInlineEdit(children),
    on = useHl(hl)
  return (
    <>
      <span
        ref={el => {
          e.elRef.current = el
        }}
        data-hl={hl}
        hidden={e.editing}
        className={cx(
          'fld',
          'is-editable',
          on && 'is-hl',
          e.edited && 'is-edited'
        )}
        tabIndex={0}
        role='button'
        aria-label={'Edit value: ' + e.value}
        title={e.title}
        {...editKeys(e.start)}
      >
        {e.value}
      </span>
      {e.input}
    </>
  )
}
/* .editable · a field reviewers are expected to change. */
function Editable({ field, children }: { field: string; children: string }) {
  const e = useInlineEdit(children)
  return (
    <>
      <span
        ref={el => {
          e.elRef.current = el
        }}
        hidden={e.editing}
        data-field={field}
        className={cx('editable', 'is-editable', e.edited && 'is-edited')}
        tabIndex={0}
        role='button'
        aria-label={'Edit value: ' + e.value}
        title={e.title}
        {...editKeys(e.start)}
      >
        {e.value}
        <span className='editable__pen'>
          <Ico n='pen' />
        </span>
      </span>
      {e.input}
    </>
  )
}
/* .evidence-value · a value linked to its source document (hover previews it). */
function EV({
  hl,
  ek,
  src,
  children
}: {
  hl?: string
  ek: string
  src: string
  children: string
}) {
  const ctx = useDoc(),
    e = useInlineEdit(children),
    on = useHl(hl)
  return (
    <span className='fld-wrap'>
      <button
        type='button'
        ref={el => {
          e.elRef.current = el
        }}
        hidden={e.editing}
        data-hl={hl}
        data-evidence-key={ek}
        data-source-doc={src}
        className={cx('evidence-value', on && 'is-hl', e.edited && 'is-edited')}
        aria-haspopup='dialog'
        title={e.title}
        onMouseEnter={ev => ctx.src.enter(ev.currentTarget)}
        onMouseLeave={ev => ctx.src.leave(ev.currentTarget)}
        onFocus={ev => ctx.src.focus(ev.currentTarget)}
        onBlur={ev => ctx.src.blur(ev.currentTarget, ev)}
        onClick={ev => {
          ev.preventDefault()
          ctx.src.click(ev.currentTarget)
        }}
      >
        {e.value}
        <Ico n='link' className='i--sm' />
      </button>
      {e.input}
      <button
        type='button'
        className='fld-pen'
        aria-label='Edit this value'
        onClick={ev => {
          ev.preventDefault()
          ev.stopPropagation()
          e.start()
        }}
      >
        <Ico n='pen' />
      </button>
    </span>
  )
}
/* .sentence · hover or focus shows the ask trigger; Enter opens the ask popover. */
function S({ refs, children }: { refs?: string; children: React.ReactNode }) {
  const ctx = useDoc(),
    id = useId()
  return (
    <span
      className={'sentence' + (ctx.hotId === id ? ' is-hot' : '')}
      tabIndex={0}
      data-ref={refs}
      data-rv-id={id}
      onMouseEnter={ev => ctx.sentence.enter(id, ev.currentTarget)}
      onFocus={ev => ctx.sentence.enter(id, ev.currentTarget)}
      onKeyDown={ev => {
        if (ev.key === 'Enter' && ev.target === ev.currentTarget)
          ctx.sentence.open(id, ev.currentTarget)
      }}
    >
      {children}
    </span>
  )
}
/* .evidence-source · the block a check points at when it has no single value. */
function ES({ src, children }: { src: string; children: React.ReactNode }) {
  const ctx = useDoc(),
    paper = usePaper()
  const mine = paper.doc === ctx.curDoc
  return (
    <div
      className={cx(
        'evidence-source',
        mine && ctx.currentSource === src && 'is-current-source',
        mine && ctx.focusSource === src && 'is-source-focus'
      )}
      data-evidence-source={src}
    >
      {children}
    </div>
  )
}
function AffiantSignature({
  hl,
  signer,
  label
}: {
  hl?: string
  signer: string
  label: string
}) {
  const ctx = useDoc(),
    on = useHl(hl),
    signed = ctx.signed
  return (
    <div
      data-hl={hl}
      className={cx('sig', signed && 'is-signed', on && 'is-hl')}
    >
      <button
        type='button'
        className='sig__hit'
        aria-label={signed ? 'Signed by ' + signer : 'Sign as ' + label}
        onClick={ctx.onSign}
      >
        <span className='sig__tag'>
          <Ico n='pen' />
          <span>{signed ? 'Signed' : 'Sign here'}</span>
        </span>
        <span className='sig__label' hidden={signed}>
          {label}
        </span>
        <span className='sig__mark' hidden={!signed}>
          {signer}
        </span>
      </button>
      <button
        type='button'
        className='btn btn--ghost btn--xs'
        hidden={!signed}
        onClick={ctx.onUndoSign}
      >
        Undo
      </button>
    </div>
  )
}

/* ------------------------------------------------- document renderer ---- */
function SegView({ seg }: { seg: Seg }) {
  if (typeof seg === 'string') return <>{seg}</>
  switch (seg.t) {
    case 'fld':
      return <F hl={seg.hl}>{seg.v}</F>
    case 'ev':
      return (
        <EV hl={seg.hl} ek={seg.key} src={seg.src}>
          {seg.v}
        </EV>
      )
    case 'edit':
      return <Editable field={seg.field}>{seg.v}</Editable>
    case 'redact':
      return <Redact hl={seg.hl} />
    case 'hl':
      return <Hl hl={seg.hl}>{seg.v}</Hl>
    case 'ref':
      return <span data-ref={seg.ref}>{seg.v}</span>
    default:
      return null
  }
}
const Segs = ({ segs }: { segs?: Seg[] }) => (
  <>
    {(segs || []).map((s, i) => (
      <SegView key={i} seg={s} />
    ))}
  </>
)
function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'p':
      return (
        <p style={b.marginTop ? { marginTop: b.marginTop } : undefined}>
          {b.lead && <strong>{b.lead}</strong>}
          {b.lead && b.sentences?.length ? ' ' : null}
          {(b.sentences || []).map((s, i) => (
            <React.Fragment key={i}>
              {i > 0 ? ' ' : null}
              <S refs={s.refs}>
                <Segs segs={s.segs} />
              </S>
            </React.Fragment>
          ))}
        </p>
      )
    case 'kv':
      return (
        <p className='kvline'>
          <strong>{b.label}</strong>
          {typeof b.value === 'string' ? (
            <span>{b.value}</span>
          ) : b.value.t === 'fld' ? (
            <SegView seg={b.value} />
          ) : (
            <span>
              <SegView seg={b.value} />
            </span>
          )}
        </p>
      )
    case 'source':
      return (
        <ES src={b.source}>
          <Blocks blocks={b.blocks} />
        </ES>
      )
    case 'hl':
      return (
        <Hl hl={b.hl} as='div'>
          <Blocks blocks={b.blocks} />
        </Hl>
      )
    case 'note':
      return <p className='xsmall muted'>{b.text}</p>
    case 'signature':
      return <AffiantSignature hl={b.hl} signer={b.signer} label={b.label} />
    case 'signed':
      return (
        <Hl
          hl={b.hl}
          as='div'
          className='sig is-signed'
          style={{ marginTop: 18 }}
        >
          <span className='sig__mark'>{b.name}</span>
          <span className='xsmall muted' style={{ marginLeft: 12 }}>
            {b.meta}
          </span>
        </Hl>
      )
    case 'notary':
      return (
        <Hl hl={b.hl} as='div' className='notary'>
          <span>{b.left}</span>
          <span>{b.right}</span>
        </Hl>
      )
    default:
      return null
  }
}
const Blocks = ({ blocks }: { blocks?: Block[] }) => (
  <>
    {(blocks || []).map((b, i) => (
      <BlockView key={i} b={b} />
    ))}
  </>
)
function Paper({ doc, page, p }: { doc: string; page: number; p: DocPage }) {
  const ctx = useDoc()
  return (
    <PaperCtx.Provider value={{ doc, page }}>
      <article
        className='paper'
        data-doc={doc}
        data-page={page}
        hidden={!(ctx.curDoc === doc && ctx.curPage === page)}
      >
        <div className='paper__court'>
          <Segs segs={p.court} />
        </div>
        <div className='paper__title'>
          <Segs segs={p.title} />
        </div>
        {p.subHl ? (
          <Hl hl={p.subHl} as='div' className='paper__sub'>
            <Segs segs={p.sub} />
          </Hl>
        ) : (
          <div className='paper__sub'>
            <Segs segs={p.sub} />
          </div>
        )}
        <Blocks blocks={p.blocks} />
        <div className='paper__foot'>
          <span>{p.foot?.[0]}</span>
          <span>{p.foot?.[1]}</span>
        </div>
      </article>
    </PaperCtx.Provider>
  )
}
/* All pages stay mounted (hidden when not shown) so inline edits survive navigation. */
function Documents({ m }: { m: Model }) {
  return (
    <>
      {m.docOrder.map(d =>
        (m.docs[d].pages || []).map((p, i) => (
          <Paper key={d + '-' + i} doc={d} page={i + 1} p={p} />
        ))
      )}
    </>
  )
}
/* The real document, served from the url the attachment API returned.
   Images render inline; PDFs and everything else go in an iframe. */
function DocumentFile({
  url,
  name,
  contentType
}: {
  url: string
  name: string
  contentType?: string
}) {
  const [failed, setFailed] = useState(false)
  /* A blob url carries no extension, so the mime type from the response decides. */
  const isImage =
    /^image\//i.test(contentType || '') ||
    /\.(png|jpe?g|gif|webp|bmp|svg)(\?|#|$)/i.test(url)
  if (failed) {
    return (
      <article
        className='paper'
        style={{ display: 'grid', gap: 10, placeItems: 'center', padding: 32 }}
      >
        <p>This document could not be displayed.</p>
        <a
          className='btn btn--secondary btn--sm'
          href={url}
          target='_blank'
          rel='noreferrer'
        >
          Open in a new tab
        </a>
      </article>
    )
  }
  return (
    <article
      className='paper paper--file'
      data-doc-url={url}
      style={{ padding: 0, overflow: 'hidden' }}
    >
      {isImage ? (
        <img
          src={url}
          alt={name}
          onError={() => setFailed(true)}
          style={{ display: 'block', width: '100%', height: 'auto' }}
        />
      ) : (
        <iframe
          src={url}
          title={name}
          onError={() => setFailed(true)}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            minHeight: '78vh',
            border: 0
          }}
        />
      )}
    </article>
  )
}

/* ------------------------------------------------------- decision log ---- */
/* "Latest runs" lists the readiness checklist from the decision log:
     outputs.basis.checklist    -> Check
     outputs.documents[].status -> Result   (the document in the same position)
     outputs.checks[].name      -> Detail   (joined on the checklist item)
     Last run                   -> today, at the time the log was read. */
const DECISION_LOG_URL = 'http://dev3wp.tvlgss.com:31428/tpc/decision-log'

export interface RunRow {
  check: string
  detail: string
  result: string
  tone: 'ok' | 'warn' | 'fail' | 'none'
}

const RESULT_FAIL =
  /(missing|absent|not received|expired|fail|defect|reject|invalid)/i
const RESULT_WARN = /(pending|awaiting|partial|unconfirmed|outstanding|review)/i
const resultTone = (s: string): RunRow['tone'] =>
  !s
    ? 'none'
    : RESULT_FAIL.test(s)
    ? 'fail'
    : RESULT_WARN.test(s)
    ? 'warn'
    : 'ok'

function decisionRunRows(payload: any): RunRow[] {
  const out = payload?.outputs || payload || {}
  const checks: any[] = Array.isArray(out?.checks) ? out.checks : []
  const documents: any[] = Array.isArray(out?.documents) ? out.documents : []
  const checklist: string[] =
    Array.isArray(out?.basis?.checklist) && out.basis.checklist.length
      ? out.basis.checklist.map((c: any) => txt(c))
      : checks.map(c => txt(c?.item))
  return checklist.filter(Boolean).map((item, i) => {
    const check =
      checks.filter(c => txt(c?.item) === item)[0] || checks[i] || {}
    /* The result is the status of the document in the same position. The
       checklist can be longer than the document list; those rows fall back to
       the outcome the check itself reported. */
    const result =
      txt(documents[i]?.status) ||
      (check?.passed === false
        ? 'failed'
        : check?.passed === true
        ? 'passed'
        : '')
    return {
      check: sentence(item),
      detail: txt(check?.name),
      result: sentence(result),
      tone: resultTone(result)
    }
  })
}

/* Read each time the Latest runs sheet is opened. */
function LatestRuns() {
  const [rows, setRows] = useState<RunRow[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [ranAt, setRanAt] = useState('')
  const { token } = useGlobal()
  useEffect(() => {
    let live = true
    ;(async () => {
      try {
        // const res: any = await AxiosService.post(
        //   DECISION_LOG_URL,
        //   {}, // inputs for the decision go here
        //   { headers: { 'Content-Type': 'application/json' } }
        // )
        const res: any = await AxiosService.post(
          '/UF/pagination',
          {
            key: DECISION_LOG_URL,
            page: 1,
            count: 10,
            searchFilter: {}
          },
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        console.log(
          '🚀 ~ fetchData ~ api_paginationData:',
          res.data
        )
        if (!live) return
        const d = new Date()
        setRanAt('Today ' + pad(d.getHours()) + ':' + pad(d.getMinutes()))
        setRows(decisionRunRows(res?.data))
      } catch (err) {
        console.error('decision log failed', err)
        if (live) setFailed(true)
      }
    })()
    return () => {
      live = false
    }
  }, [])

  if (failed)
    return (
      <p className='mini-note'>
        The decision log could not be read. Close this and open it again to
        retry.
      </p>
    )
  if (!rows) return <p className='mini-note'>Reading the latest runs…</p>
  if (!rows.length)
    return (
      <p className='mini-note'>
        The decision log has no checklist for this account yet.
      </p>
    )
  return (
    <>
      <div className='table-wrap'>
        <table className='table--stack table'>
          <thead>
            <tr>
              <th>Check</th>
              <th>Result</th>
              <th>Last run</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.check + '-' + i}>
                <td className='t-strong lead'>{r.check}</td>
                <td data-label='Result'>
                  {r.tone === 'none' ? (
                    <span className='small'>—</span>
                  ) : (
                    <span
                      className={
                        'prep ' +
                        (r.tone === 'fail'
                          ? 'prep--impeded'
                          : r.tone === 'warn'
                          ? 'prep--incomplete'
                          : 'prep--ready')
                      }
                    >
                      {r.result}
                    </span>
                  )}
                </td>
                <td data-label='Last run' className='tnum'>
                  {ranAt || '—'}
                </td>
                <td data-label='Detail' className='small'>
                  {r.detail || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className='mini-note'>
        A failed check takes the account out of every attorney queue, even
        mid-review.
      </p>
    </>
  )
}

/* ---------------------------------------------------- review context ---- */
interface RejectProps {
  picks: string[]
  note: string
  aiGuess: string | null
  micOn: boolean
  onToggle: (label: string, on: boolean) => void
  onNote: (v: string) => void
  onApplyAi: () => void
  onMic: () => void
  onCancel: () => void
  onSubmit: () => void
}
interface ContextProps {
  m: Model
  item: Item
  status: string
  source: string
  readOnly: boolean
  impeded: boolean
  frozen?: boolean
  confirmedAt?: string
  rejection?: Rejection
  showForm: boolean
  reject: RejectProps
  onConfirm: () => void
  onReject: () => void
  onWithdraw: () => void
}
/* The open check's detail; it expands under its step in the rail. */
function ReviewContext(p: ContextProps) {
  const {
    item: current,
    status,
    source: sourceState,
    readOnly,
    impeded,
    frozen
  } = p
  const curNA = isNA(current) && status !== 'rejected'
  const stateAttr = curNA
    ? 'not-started'
    : status === 'passed'
    ? 'verified'
    : status === 'rejected'
    ? 'issue'
    : 'current'
  const stateText = curNA
    ? 'Not applicable'
    : status === 'passed'
    ? 'Confirmed'
    : status === 'rejected'
    ? 'Rejected'
    : readOnly
    ? 'Viewing'
    : 'Reviewing now'
  const hint = curNA ? current.na + '.' : current.hint || ''
  const vv = curNA ? 'na' : current.v
  const id = (s: string) => (frozen ? undefined : s)
  const dis = !!frozen
  const doc = p.m.docs[current.doc]
  const r = p.reject
  const needsNote = r.picks.indexOf('Other') > -1
  const submitDisabled =
    !(r.picks.length || r.note.trim()) || (needsNote && !r.note.trim())

  let passnote: React.ReactNode = null
  if (readOnly)
    passnote = 'You are viewing only. Nothing you open is recorded as reviewed.'
  else if (curNA)
    passnote =
      'Doesn’t apply to this account, so it isn’t counted. If it should apply, reject it.'
  else if (status === 'passed')
    passnote = 'Confirmed by you · ' + (p.confirmedAt || '') + '.'
  else if (status === 'rejected') {
    const rj = p.rejection || { reasons: [], note: '' }
    passnote = (
      <>
        <span className='text-danger'>Rejected</span> ·{' '}
        {rj.reasons.join(', ') || 'Other'}
        {rj.note ? ' · “' + rj.note + '”' : ''}{' '}
        <button
          type='button'
          className='btn btn--link btn--xs'
          disabled={dis}
          onClick={p.onWithdraw}
        >
          Withdraw rejection
        </button>
      </>
    )
  } else if (sourceState !== 'ready')
    passnote = 'You can confirm this once its evidence has loaded.'

  return (
    <section
      className='review-context'
      aria-labelledby={id('review-context-title')}
    >
      <div className='review-context__head'>
        <span className='review-state' data-state={stateAttr}>
          {stateText}
        </span>
        <h3 id={id('review-context-title')}>{current.text}</h3>
        <p className='review-context__source' hidden={!hint}>
          {hint}
        </p>
      </div>
      <div
        className='review-comparison'
        aria-label='Value comparison'
        hidden={!current.systemValue}
      >
        <div>
          <span>{current.systemLabel}</span>
          <strong>{current.systemValue}</strong>
        </div>
        <Ico n='arrow-right' />
        <div>
          <span>{current.documentLabel}</span>
          <strong>{current.documentValue}</strong>
        </div>
      </div>
      <div className='review-verdict' data-v={vv}>
        <Ico n={vv === 'ok' ? 'sparkle' : vv === 'na' ? 'info' : 'alert'} />
        <div>
          <b>{vv === 'na' ? 'Not applicable' : 'System suggestion'}</b>
          <span>
            {curNA
              ? current.na + '. Not counted.'
              : sourceState === 'loading'
              ? 'Checking…'
              : current.vt}
          </span>
        </div>
      </div>
      <div
        className='review-evidence'
        id={id('review-evidence')}
        data-state={sourceState}
      >
        <span className='item-icon'>
          <Ico n='file' />
        </span>
        <div className='review-evidence__copy'>
          <strong>
            {sourceState === 'loading'
              ? 'Loading supporting evidence'
              : sourceState === 'unavailable'
              ? 'Supporting evidence unavailable'
              : current.evidenceLabel}
          </strong>
          <span>
            {sourceState === 'loading'
              ? 'Checking the current host record…'
              : current.evidenceMeta}
          </span>
        </div>
      </div>
      {/* The attorney confirms each check. Reject is the exception path. */}
      <div className='review-context__actions'>
        <button
          type='button'
          className='btn btn--link btn--sm reject-link'
          hidden={readOnly || status === 'rejected'}
          disabled={impeded || dis}
          aria-label={'Reject ' + current.title}
          title={'Reject ' + current.title}
          onClick={p.onReject}
        >
          <Ico n='x' />
          <span>Reject</span>
        </button>
        <span className='spacer' />
        <button
          type='button'
          className={
            'btn btn--sm ' +
            (status === 'passed' ? 'btn--secondary' : 'btn--primary')
          }
          hidden={readOnly || curNA || status === 'rejected'}
          disabled={
            dis || impeded || (status !== 'passed' && sourceState !== 'ready')
          }
          onClick={p.onConfirm}
        >
          {status === 'passed' ? (
            'Undo confirmation'
          ) : (
            <>
              <Ico n='check' />
              Confirm
            </>
          )}
        </button>
      </div>
      <p className='review-passnote' hidden={!passnote}>
        {passnote}
      </p>
      <form
        className='review-problem'
        hidden={!p.showForm}
        onSubmit={e => {
          e.preventDefault()
          r.onSubmit()
        }}
      >
        <div className='reject-head'>
          <span className='reject-head__l1'>{current.text}</span>
          <span className='mini-note'>Reasons for this check</span>
        </div>
        <div className='reject-l2' role='group' aria-label='Rejection reasons'>
          {reasonsFor(p.m, current).map(rs => (
            <label key={rs[0]} className='reject-reason'>
              <input
                type='checkbox'
                className='cb'
                disabled={dis}
                checked={r.picks.indexOf(rs[1]) > -1}
                onChange={e => r.onToggle(rs[1], e.target.checked)}
              />
              <span>{rs[1]}</span>
            </label>
          ))}
          <label className='reject-reason reject-reason--other'>
            <input
              type='checkbox'
              className='cb'
              disabled={dis}
              checked={needsNote}
              onChange={e => r.onToggle('Other', e.target.checked)}
            />
            <span>Other · explain below</span>
          </label>
        </div>
        <label className='field-label' style={{ marginTop: 10 }}>
          Explain{' '}
          <span className='muted' style={{ fontWeight: 400 }}>
            {needsNote
              ? '· required for Other'
              : '· optional when a reason is selected'}
          </span>
        </label>
        <div style={{ position: 'relative' }}>
          <textarea
            className='input'
            rows={3}
            placeholder='Dictate or type what is wrong.'
            disabled={dis}
            value={r.note}
            onChange={e => r.onNote(e.target.value)}
          />
          <button
            type='button'
            className='btn btn--ghost btn--xs'
            aria-pressed={r.micOn}
            disabled={dis}
            style={{ position: 'absolute', right: 6, bottom: 6 }}
            onClick={r.onMic}
          >
            <Ico n='mic' />
            <span>{r.micOn ? 'Listening…' : 'Dictate'}</span>
          </button>
        </div>
        <div
          className='ai-suggest'
          hidden={!r.aiGuess}
          style={{ marginTop: 8 }}
        >
          <Ico n='sparkle' />
          <div>
            <b>Suggested reason:</b> <span>{r.aiGuess}</span>{' '}
            <button
              type='button'
              className='btn btn--link btn--xs'
              disabled={dis}
              onClick={r.onApplyAi}
            >
              Use this
            </button>
          </div>
        </div>
        <p className='mini-note' style={{ marginTop: 8 }}>
          Rejecting sends <b>{doc?.name}</b> to <b>{doc?.rejectRoute}</b> for
          correction. The other checks keep their status.
        </p>
        <div className='row' style={{ marginTop: 10 }}>
          <button
            type='button'
            className='btn btn--ghost btn--sm'
            disabled={dis}
            onClick={r.onCancel}
          >
            Cancel
          </button>
          <span className='spacer' />
          <button
            type='submit'
            className='btn btn--danger btn--sm'
            disabled={dis || submitDisabled}
          >
            Reject check
          </button>
        </div>
      </form>
    </section>
  )
}

/* Animates open on mount; the closing copy is kept for 300ms by the parent. */
function InlineDetail({
  open,
  children
}: {
  open: boolean
  children: React.ReactNode
}) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    if (!open) {
      setShown(false)
      return
    }
    const raf = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(raf)
  }, [open])
  return (
    <div className={'review-inline' + (shown && open ? ' is-open' : '')}>
      <div className='review-inline__in'>{children}</div>
    </div>
  )
}

/* ---------------------------------------------------------- review view ---- */
type SheetSpec = {
  eyebrow: string
  title: string
  sub?: string
  wide?: boolean
  body: React.ReactNode
  foot?: React.ReactNode
} | null
type SrcPop = {
  key: string
  src: string
  html: string
  page: number
  of: number
  text: string
} | null
interface ViewProps {
  data: ReviewData
  account: AccountInfo
  reviewer: string
  onAction: (action: string, payload: any, state: ReviewState) => void
  onReload: () => void
}

function ReviewView({
  data,
  account,
  reviewer,
  onAction,
  onReload
}: ViewProps) {
  const { token } = useGlobal()
  const router = useRouter()
  const m = useMemo(() => buildModel(data), [data])
  const storeKey = 'oald-review-' + account.accountNo
  const rootRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)

  const [st, setSt] = useState<ReviewState>(() =>
    mergeState(emptyState(m), data.state)
  )
  const [loaded, setLoaded] = useState(false)
  const [railExpanded, setRailExpanded] = useState<string | null>(null)
  const [closing, setClosing] = useState<string | null>(null)
  const [rejectFormKey, setRejectFormKey] = useState<string | null>(null)
  const [picks, setPicks] = useState<string[]>([])
  const [note, setNote] = useState('')
  const [aiGuess, setAiGuess] = useState<string | null>(null)
  const [micOn, setMicOn] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [askQuery, setAskQuery] = useState('')
  const [askResult, setAskResult] = useState<string | null>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [toastState, setToastState] = useState<{
    msg: string
    on: boolean
    undo?: () => void
  }>({ msg: '', on: false })
  const [sheet, setSheet] = useState<SheetSpec>(null)
  const [edits, setEdits] = useState<Record<string, boolean>>({})
  const [focusSource, setFocusSource] = useState<string | null>(null)
  const [lockNotified, setLockNotified] = useState(false)
  const [srcPop, setSrcPop] = useState<SrcPop>(null)
  const [srcOn, setSrcOn] = useState(false)
  const [srcPos, setSrcPos] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0
  })
  const [hotId, setHotId] = useState<string | null>(null)
  const [trigger, setTrigger] = useState<{
    visible: boolean
    left: number
    top: number
  }>({ visible: false, left: 0, top: 0 })
  const [askPop, setAskPop] = useState<{
    open: boolean
    left: number
    top: number
    answer: string | null
    input: string
  }>({ open: false, left: 0, top: 0, answer: null, input: '' })

  const toastTimer = useRef<any>(null),
    micTimer = useRef<any>(null)
  const srcAnchor = useRef<HTMLElement | null>(null),
    srcShowT = useRef<any>(null),
    srcHideT = useRef<any>(null)
  const srcPopRef = useRef<HTMLDivElement>(null),
    askPopRef = useRef<HTMLDivElement>(null),
    askInputRef = useRef<HTMLInputElement>(null)
  const hotEl = useRef<HTMLElement | null>(null)
  const pendingFocus = useRef<string | null | undefined>(undefined)
  const prevExpanded = useRef<string | null>(null)

  const readOnly = !!data.lockedBy,
    impeded = !!data.block,
    blocked = impeded
  const curDoc = m.docOrder.indexOf(st.doc) > -1 ? st.doc : m.docOrder[0] || ''
  const pageCount = m.docPages[curDoc] || 1
  const curPage = Math.min(Math.max(1, +st.page || 1), pageCount)
  const resolve = (it: Item, s: ReviewState = st) =>
    resolveItem(it, s, data, account)
  const baseCurrent = m.byKey[st.current] || m.items[0]
  const current = baseCurrent ? resolve(baseCurrent) : null
  const hostCode = data.hostCode || ''
  const hostChecks = data.hostChecks || []
  const priorRej = data.priorRejections || []

  /* Every state change made by an attorney action is also posted to the action API. */
  const commit = (n: ReviewState, action: string, payload?: any) => {
    setSt(n)
    onAction(action, payload || {}, n)
  }
  const pushAudit = (n: ReviewState, text: string, kind?: string) => {
    n.audit.unshift({
      t: nowStamp(),
      text,
      kind: kind || 'open',
      acct: account.accountNo
    })
    if (n.audit.length > 60) n.audit.length = 60
  }

  /* ---- local cache per account (server state wins on load) ---- */
  useEffect(() => {
    if (!data.state) {
      try {
        const saved = JSON.parse(localStorage.getItem(storeKey) || 'null')
        if (saved) setSt(s => mergeState(s, saved))
      } catch (e) {
        /* storage unavailable */
      }
    }
    setLoaded(true)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(storeKey, JSON.stringify(st))
    } catch (e) {
      /* ignore */
    }
  }, [st, loaded, storeKey])

  /* ---- toast ---- */
  const toast = useCallback((msg: string, undo?: () => void) => {
    setToastState({ msg, on: true, undo })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(
      () => setToastState(t => ({ ...t, on: false })),
      undo ? 5000 : 2600
    )
  }, [])

  /* ---- closing animation for the inline detail ---- */
  useEffect(() => {
    const prev = prevExpanded.current
    prevExpanded.current = railExpanded
    if (prev && prev !== railExpanded) {
      setClosing(prev)
      const t = setTimeout(() => setClosing(c => (c === prev ? null : c)), 300)
      return () => clearTimeout(t)
    }
  }, [railExpanded])

  /* ---- document navigation ---- */
  const hideAsk = () => {
    setTrigger(t => ({ ...t, visible: false }))
    setAskPop(a => ({ ...a, open: false }))
    setHotId(null)
    hotEl.current = null
  }
  const resetView = (source?: string) => {
    setAskResult(null)
    hideAsk()
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    pendingFocus.current = source
  }
  /* Opening another document moves the rail to that document's checks. */
  const navigate = (doc: string, page: number, source?: string) => {
    const n = clone(st)
    n.doc = doc
    n.page = page
    let ex = railExpanded
    const c = m.byKey[n.current]
    if (!(c && c.doc === doc)) {
      const list = m.items.filter(i => i.doc === doc)
      if (list.length) {
        const t =
          list.filter(i => {
            const s = itemState(n, i.key)
            return !isNA(i) && s !== 'passed' && s !== 'rejected'
          })[0] || list[0]
        ex = t.key === railExpanded ? railExpanded : null
        n.current = t.key
      }
    }
    resetView(source)
    setSt(n)
    setRailExpanded(ex)
  }
  /* Loads the file for whichever document is current (Bill of Sale, Affidavit, ...).
     docId is the document's id, i.e. documentDatas[i].code from the container. */
  const [docDetail, setDocDetail] = useState<any>(null)
  const [docLoading, setDocLoading] = useState(false)
  const reqDoc = useRef<string>('') // the document the in-flight request is for
  const fetchDocumentDetail = useCallback(
    async (docId: string) => {
      if (!docId) return
      reqDoc.current = docId
      setDocDetail(null) // drop the previous document while the new one loads
      setDocLoading(true)
      console.log(m.docNames[docId], 'm.docNames[docId]')
      console.log(account.accountNo, 'account.accountNo')

      try {
        const res: any = await AxiosService.post(
          '/UF/pagination',
          {
            key: 'CK:CT006:FNGK:AFP:FNK:DF-DST:CATK:LAP:AFGK:LEAP:AFK:attachment:AFVK:v1:',
            page: 1,
            count: 10,
            searchFilter: {
              doc_group: m.docNames[docId],
              account_no: account.accountNo
            }
          },
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (reqDoc.current !== docId) return // another document was picked meanwhile
        const fileUrl = res?.data?.records?.[0]?.url
        if (!fileUrl) {
          setDocLoading(false)
          return
        }

        /* The file sits behind DFS auth, so it cannot be used as a src directly.
         Pull the bytes through getDFS and hand the viewer a blob url instead. */
        const fileRes: any = await AxiosService.post(
          '/UF/getDFS',
          { id: fileUrl, enableEncryption: false },
          {
            responseType: 'blob',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (reqDoc.current !== docId) return // another document was picked meanwhile
        const contentType =
          fileRes.headers['content-type'] || fileRes.data.type || ''
        const blob = new Blob([fileRes.data], { type: contentType })
        const blobUrl = window.URL.createObjectURL(blob)
        setDocDetail({ blobUrl, contentType, fileUrl })
      } catch (err) {
        console.error('document detail failed', docId, err)
      } finally {
        if (reqDoc.current === docId) setDocLoading(false)
      }
    },
    [token, m, account.accountNo]
  )

  /* Load the current document's file: on first render for the first document in
     the list, and again whenever the document changes (menu, arrows, Alt+Arrow). */
  useEffect(() => {
    if (curDoc && reqDoc.current !== curDoc) fetchDocumentDetail(curDoc)
  }, [curDoc, fetchDocumentDetail])

  /* Object urls are held by the browser until revoked; release the previous one
     whenever it is replaced, and the last one when the view closes. */
  useEffect(() => {
    const url = docDetail?.blobUrl
    if (!url) return
    return () => {
      try {
        window.URL.revokeObjectURL(url)
      } catch {}
    }
  }, [docDetail])

  const moveDocument = (delta: number) => {
    const next = Math.min(
      Math.max(m.docOrder.indexOf(curDoc) + delta, 0),
      m.docOrder.length - 1
    )
    if (m.docOrder[next] === curDoc) return
    navigate(m.docOrder[next], 1)
  }
  const setPage = (p: number) => {
    const n = clone(st)
    n.page = p
    setSt(n)
    setAskResult(null)
    hideAsk()
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }

  /* Highlight the evidence for the open check, then bring it into view. */
  const activeHl =
    current &&
    railExpanded === current.key &&
    current.hl &&
    current.doc === curDoc
      ? current.hl.split(' ')
      : []
  const currentSource =
    current && railExpanded === current.key && !current.hl
      ? current.source
      : null
  useEffect(() => {
    if (pendingFocus.current === undefined) return
    const source = pendingFocus.current
    pendingFocus.current = undefined
    const t = setTimeout(() => {
      const hl = rootRef.current?.querySelector(
        'article.paper:not([hidden]) .is-hl'
      ) as HTMLElement | null
      if (hl) {
        hl.scrollIntoView({ block: 'center', behavior: 'smooth' })
        return
      }
      if (!source) return
      const target = rootRef.current?.querySelector(
        'article.paper:not([hidden]) .evidence-source[data-evidence-source="' +
          source +
          '"]'
      ) as HTMLElement | null
      if (!target) return
      setFocusSource(source)
      target.scrollIntoView({ block: 'center', behavior: 'smooth' })
      setTimeout(() => setFocusSource(f => (f === source ? null : f)), 1400)
    }, 60)
    return () => clearTimeout(t)
  })

  /* ---- selecting checks ---- */
  function selectDraft(n: ReviewState, key: string, expand: boolean) {
    if (!m.byKey[key]) return railExpanded
    const changed = key !== n.current || (expand && railExpanded !== key)
    const ex = expand ? key : key === railExpanded ? railExpanded : null
    if (key !== n.current) n.current = key
    if (changed && expand && !readOnly)
      pushAudit(n, 'Opened “' + m.byKey[key].title + '”', 'open')
    if (changed && expand) {
      setTimeout(() => {
        const step = rootRef.current?.querySelector(
          '#review-steps [data-review-key="' + key + '"]'
        )
        step?.parentElement?.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth'
        })
      }, 320)
    }
    const item = m.byKey[key]
    if (item.evidenceState === 'loading' && !n.evidenceLoaded[key]) {
      setTimeout(
        () =>
          setSt(prev => {
            const x = clone(prev)
            x.evidenceLoaded[key] = true
            return x
          }),
        900
      )
    }
    return ex
  }
  function openItemDocDraft(n: ReviewState, key: string) {
    const item = m.byKey[key]
    if (!item) return
    n.openedEvidence[key] = true
    const sameView =
      curDoc === item.doc && curPage === (item.page || 1) && n.doc === item.doc
    if (sameView) {
      pendingFocus.current = item.source
      return
    }
    n.doc = item.doc
    n.page = item.page || 1
    resetView(item.source)
  }
  const openCheck = (key: string) => {
    const n = clone(st)
    const ex = selectDraft(n, key, true)
    openItemDocDraft(n, key)
    commit(n, 'open', { key })
    setRailExpanded(ex)
  }
  const onStepClick = (key: string) => {
    if (railExpanded === key) {
      setRailExpanded(null)
      return
    }
    openCheck(key)
  }

  /* Confirm is the attorney's own check. It moves to the next open check in this document. */
  const onConfirm = () => {
    const key = st.current,
      item = m.byKey[key]
    if (!item || readOnly || isNA(item)) return
    const n = clone(st)
    if (itemState(n, key) === 'passed') {
      delete n.items[key]
      delete n.confirmedAt[key]
      pushAudit(n, 'Confirmation undone on “' + item.title + '”', 'warn')
      commit(n, 'undo-confirm', { key })
      return
    }
    const r = resolve(item, n)
    n.items[key] = 'passed'
    n.confirmedAt[key] = (reviewer || 'You') + ' · ' + nowStamp()
    pushAudit(
      n,
      'Confirmed “' +
        item.title +
        '” · ' +
        (r.vt ? 'system suggested: ' + r.vt : 'no system suggestion'),
      'pass'
    )
    const open = docOpen(m, n, item.doc)
    const nextInDoc = open.filter(i => i.n > item.n)[0] || open[0]
    if (nextInDoc) {
      const ex = selectDraft(n, nextInDoc.key, true)
      openItemDocDraft(n, nextInDoc.key)
      commit(n, 'confirm', { key })
      setRailExpanded(ex)
      return
    }
    commit(n, 'confirm', { key })
    setRailExpanded(null)
    setTimeout(
      () =>
        rootRef.current
          ?.querySelector('#doc-done:not([hidden])')
          ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }),
      40
    )
  }

  /* ---- rejection ---- */
  const guess = (text: string): string | null => {
    if (!current) return null
    const tl = text.toLowerCase()
    let best: string | null = null,
      score = 0
    reasonsFor(m, current).forEach(r => {
      let sc = 0
      r[2].forEach(w => {
        if (tl.indexOf(w) > -1) sc++
      })
      if (sc > score) {
        score = sc
        best = r[1]
      }
    })
    return score ? best : null
  }
  const updateNote = (v: string) => {
    setNote(v)
    const g = guess(v)
    setAiGuess(g && picks.indexOf(g) < 0 && v.trim().length > 8 ? g : null)
  }
  const reject: RejectProps = {
    picks,
    note,
    aiGuess,
    micOn,
    onToggle: (label, on) =>
      setPicks(p => {
        const i = p.indexOf(label)
        if (on && i < 0) return [...p, label]
        if (!on && i > -1) return p.filter(x => x !== label)
        return p
      }),
    onNote: v => updateNote(v),
    onApplyAi: () => {
      if (aiGuess && picks.indexOf(aiGuess) < 0) setPicks([...picks, aiGuess])
      setAiGuess(null)
    },
    onMic: () => {
      if (micOn) {
        clearTimeout(micTimer.current)
        setMicOn(false)
        return
      }
      setMicOn(true)
      micTimer.current = setTimeout(() => {
        const rs0 = current ? reasonsFor(m, current)[0] : undefined
        const v = rs0
          ? 'Checked it against the system: ' +
            rs0[1].charAt(0).toLowerCase() +
            rs0[1].slice(1) +
            '.'
          : 'Something on this check is wrong.'
        setMicOn(false)
        updateNote(v)
        toast('Transcription added. Check it before rejecting.')
      }, 1100)
    },
    onCancel: () => {
      setRejectFormKey(null)
      setNote('')
      setAiGuess(null)
    },
    onSubmit: () => {
      const key = st.current,
        doc = m.docs[m.byKey[key].doc],
        nt = note.trim()
      if (!picks.length && !nt) {
        toast('Choose a reason or explain')
        return
      }
      const n = clone(st)
      n.items[key] = 'rejected'
      n.rejections[key] = { reasons: picks.slice(), note: nt, at: nowStamp() }
      pushAudit(
        n,
        'Rejected “' +
          m.byKey[key].title +
          '” · ' +
          (picks.join(', ') || 'Other') +
          (nt ? ' · “' + nt + '”' : ''),
        'reject'
      )
      commit(n, 'reject', {
        key,
        reasons: picks.slice(),
        note: nt,
        route: doc?.rejectRoute
      })
      setRejectFormKey(null)
      setNote('')
      setAiGuess(null)
      toast('Rejected · routed to ' + (doc?.rejectRoute || ''))
    }
  }
  const onReject = () => {
    setPicks([])
    setNote('')
    setAiGuess(null)
    setRejectFormKey(st.current)
  }
  /* Withdrawing returns the check to Reviewing now. */
  const onWithdraw = () => {
    const key = st.current,
      n = clone(st)
    delete n.items[key]
    delete n.rejections[key]
    pushAudit(n, 'Rejection withdrawn on “' + m.byKey[key].title + '”', 'warn')
    commit(n, 'withdraw-rejection', { key })
  }

  /* ---- affiant signature ---- */
  const signAffiant = () => {
    if (st.affiantSigned) return
    commit({ ...clone(st), affiantSigned: true }, 'sign', { signer: m.signer })
    toast('Affiant signature applied · ' + m.signer)
  }
  const unsignAffiant = () => {
    commit({ ...clone(st), affiantSigned: false }, 'unsign', {
      signer: m.signer
    })
    toast('Affiant signature removed')
  }

  /* ---- approval: one Approve OALD, needs every check confirmed ---- */
  const approved = !!st.approved
  let approveWhy = ''
  if (readOnly) approveWhy = 'View only while another attorney is reviewing.'
  else if (impeded) approveWhy = 'This account is impeded.'
  else if (!approved) {
    const rej = m.items.filter(i => itemState(st, i.key) === 'rejected').length
    const left = m.counted.filter(i => itemState(st, i.key) !== 'passed').length
    if (rej)
      approveWhy =
        rej +
        ' check' +
        (rej === 1 ? '' : 's') +
        ' rejected. The package goes back for correction.'
    else if (left)
      approveWhy = 'Confirm every document check first · ' + left + ' left.'
  }
  const onApprove = () => {
    const n = clone(st),
      undoing = n.approved
    n.approved = !undoing
    pushAudit(
      n,
      undoing
        ? 'Approval withdrawn · checks reset'
        : 'OALD approved by ' + (reviewer || 'you'),
      undoing ? 'warn' : 'pass'
    )
    if (undoing) {
      n.items = {}
      n.rejections = {}
      n.current = m.first
      n.confirmedAt = {}
      n.openedEvidence = {}
      n.evidenceLoaded = {}
      setRailExpanded(null)
    }
    commit(n, undoing ? 'withdraw-approval' : 'approve')
    toast(
      undoing
        ? 'Attorney approval withdrawn · review checks reset'
        : 'OALD approved. The suit package is built in Pleadings when the account is ready to file.'
    )
  }

  /* ---- zoom / fullscreen ---- */
  const setZoom = (value: number) =>
    setSt(s => ({
      ...s,
      zoom: Math.min(1.5, Math.max(0.65, Math.round(value * 10) / 10))
    }))
  const fitWidth = () => {
    const c = canvasRef.current
    if (c) setZoom((c.clientWidth - 56) / 760)
  }
  const toggleFullscreen = () => {
    const on = !fullscreen
    setFullscreen(on)
    toast(on ? 'Document view expanded' : 'Document view restored')
  }

  /* ---- contextual document question ---- */
  const askCurrentDocument = () => {
    const q = askQuery.trim()
    if (!q) return
    setAskResult(
      m.docNames[curDoc] +
        ': the answer is limited to this document. “' +
        q +
        '” matches the highlighted account values and any cited source can be opened from the review panel.'
    )
    setAskQuery('')
  }

  /* ---- record, host checks, sheets ---- */
  const auditRows = st.audit.filter(
    a => !a.acct || a.acct === account.accountNo
  )
  const openRecord = () => {
    if (!auditRows.length) return
    setSheet({
      eyebrow: 'Account ' + account.accountNo + ' · OALD review',
      title: 'Review record',
      sub: 'Kept with the account. Every check opened, confirmed or rejected, with the time.',
      body: (
        <ol className='audit__list'>
          {auditRows.map((a, i) => (
            <li key={i} className={'audit__row audit__row--' + a.kind}>
              <span className='audit__t tnum'>{a.t}</span>
              <span>{a.text}</span>
            </li>
          ))}
        </ol>
      )
    })
  }
  const prep = (k: HostCheck, short?: boolean) =>
    k.state === 'stop' ? (
      <span className='prep prep--impeded'>
        {short ? 'Impedes' : 'Impedes this account'}
      </span>
    ) : k.state === 'note' ? (
      <span className='prep prep--incomplete'>Needs attention</span>
    ) : (
      <span className='prep prep--ready'>Clear</span>
    )
  const openCheckDetail = (k: HostCheck) =>
    setSheet({
      eyebrow: 'Host system status check',
      title: k.label,
      sub:
        'Account ' +
        account.accountNo +
        ' · ' +
        account.customerName +
        (k.lastRun ? ' · checked ' + k.lastRun : ''),
      body: (
        <>
          <div className='sheet-section'>
            <div className='sheet-section__head'>
              <h4>Result</h4>
              {prep(k)}
            </div>
            <p style={{ fontSize: 14, fontWeight: 600 }}>{k.value}</p>
            <p
              style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.55 }}
            >
              {k.detail}
            </p>
          </div>
          {k.routesTo && (
            <div className='sheet-section'>
              <div className='sheet-section__head'>
                <h4>If this check fails</h4>
              </div>
              <dl className='kv'>
                <dt>Routes to</dt>
                <dd>{k.routesTo}</dd>
                <dt>What happens</dt>
                <dd>{k.whatHappens}</dd>
              </dl>
            </div>
          )}
          <p className='mini-note'>
            Checks run continuously. A failure takes the account out of every
            attorney queue, even mid-review.
          </p>
        </>
      )
    })
  const openCheckRoutes = () =>
    setSheet({
      wide: true,
      eyebrow: 'Host system status checks',
      title: 'Where an account goes when a check fails',
      sub: 'Attorneys never see these accounts. They leave the queue as soon as a check fails.',
      body: (
        <>
          <div className='table-wrap'>
            <table className='table--stack table'>
              <thead>
                <tr>
                  <th>Check</th>
                  <th>Routes to</th>
                  <th>What happens</th>
                </tr>
              </thead>
              <tbody>
                {hostChecks
                  .filter(k => k.routesTo)
                  .map(k => (
                    <tr key={k.id}>
                      <td className='t-strong lead'>{k.label}</td>
                      <td data-label='Routes to'>{k.routesTo}</td>
                      <td data-label='What happens' className='small'>
                        {k.whatHappens}
                      </td>
                    </tr>
                  ))}
                {(data.routeNotes || []).map((r, i) => (
                  <tr key={'n' + i}>
                    <td className='t-strong lead'>{r.label}</td>
                    <td data-label='Routes to'>{r.routesTo}</td>
                    <td data-label='What happens' className='small'>
                      {r.whatHappens}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='sheet-section'>
            <div className='sheet-section__head'>
              <h4>Host status codes</h4>
            </div>
            <dl className='kv'>
              {Object.keys(data.hostCodes || {}).map(k => (
                <React.Fragment key={k}>
                  <dt>{k}</dt>
                  <dd>{data.hostCodes[k]}</dd>
                </React.Fragment>
              ))}
            </dl>
          </div>
        </>
      )
    })
  const openCheckRuns = () =>
    setSheet({
      wide: true,
      eyebrow: 'Host system status checks',
      title: 'Latest runs',
      sub:
        'Account ' +
        account.accountNo +
        ' · ' +
        account.customerName +
        ' · checks run continuously, so this can change mid-review',
      body: <LatestRuns />,
      foot: (
        <>
          <button
            type='button'
            className='btn btn--secondary btn--sm'
            onClick={openCheckRoutes}
          >
            How failures route
          </button>
          <span className='spacer' />
          <button
            type='button'
            className='btn btn--ghost btn--sm'
            onClick={() => {
              setSheet(null)
              onReload()
            }}
          >
            Re-run now
          </button>
        </>
      )
    })

  /* ---- linked value preview (hover card, then open the source) ---- */
  const snippetFor = (key: string, srcDoc: string) => {
    const item = m.byKey[key]
    const pages = Array.from(
      rootRef.current?.querySelectorAll(
        '.canvas article.paper[data-doc="' + srcDoc + '"]'
      ) || []
    ) as HTMLElement[]
    const hls = item && item.hl ? item.hl.split(' ') : []
    let el: HTMLElement | null = null,
      page = 1
    for (let i = 0; i < pages.length && !el; i++)
      for (let j = 0; j < hls.length && !el; j++) {
        el = pages[i].querySelector('[data-hl="' + hls[j] + '"]')
        if (el) page = +(pages[i].getAttribute('data-page') || 1)
      }
    const box = el
      ? (el.closest('.kvline, p, .paper__sub') as HTMLElement) || el
      : pages[0] && (pages[0].querySelector('.evidence-source') as HTMLElement)
    if (!box)
      return {
        html: '<p class="muted">Preview not available.</p>',
        page: 1,
        of: pages.length || 1
      }
    const c = box.cloneNode(true) as HTMLElement
    c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'))
    c.querySelectorAll(
      '.fld-pen, .editable__pen, button.sig__hit, .fld-input'
    ).forEach(x => x.remove())
    c.querySelectorAll('.is-hl').forEach(x => x.classList.remove('is-hl'))
    if (el && box !== el) {
      const mark = c.querySelector(
        '[data-hl="' + el.getAttribute('data-hl') + '"]'
      )
      if (mark) mark.classList.add('is-hl')
    } else if (el) c.classList.add('src-pop__whole')
    return { html: c.outerHTML, page, of: pages.length || 1 }
  }
  const showSrc = (v: HTMLElement) => {
    clearTimeout(srcHideT.current)
    clearTimeout(srcShowT.current)
    const key = v.getAttribute('data-evidence-key') || '',
      src = v.getAttribute('data-source-doc') || '',
      item = m.byKey[key]
    if (!item) return
    const sn = snippetFor(key, src)
    if (srcAnchor.current && srcAnchor.current !== v)
      srcAnchor.current.setAttribute('aria-expanded', 'false')
    srcAnchor.current = v
    v.setAttribute('aria-expanded', 'true')
    setSrcPop({
      key,
      src,
      html: sn.html,
      page: sn.page,
      of: sn.of,
      text: item.text
    })
    requestAnimationFrame(() => setSrcOn(true))
  }
  const hideSrc = (now?: boolean) => {
    clearTimeout(srcShowT.current)
    const go = () => {
      setSrcOn(false)
      if (srcAnchor.current)
        srcAnchor.current.setAttribute('aria-expanded', 'false')
      srcAnchor.current = null
      setTimeout(() => {
        if (!srcAnchor.current) setSrcPop(null)
      }, 160)
    }
    clearTimeout(srcHideT.current)
    if (now) go()
    else srcHideT.current = setTimeout(go, 180)
  }
  useIsoLayoutEffect(() => {
    if (!srcPop || !srcAnchor.current || !srcPopRef.current) return
    const r = srcAnchor.current.getBoundingClientRect(),
      w = srcPopRef.current.offsetWidth,
      h = srcPopRef.current.offsetHeight
    let top = r.bottom + 8
    if (top + h > window.innerHeight - 12) top = Math.max(12, r.top - h - 8)
    const left = Math.min(Math.max(12, r.left), window.innerWidth - w - 12)
    setSrcPos({ top, left })
  }, [srcPop])
  const srcHandlers: SrcHandlers = {
    enter: v => {
      clearTimeout(srcHideT.current)
      clearTimeout(srcShowT.current)
      srcShowT.current = setTimeout(() => showSrc(v), 220)
    },
    leave: v => {
      clearTimeout(srcShowT.current)
      if (srcAnchor.current === v) hideSrc()
    },
    focus: v => showSrc(v),
    blur: (_v, e) => {
      if (
        !(
          e.relatedTarget &&
          srcPopRef.current?.contains(e.relatedTarget as Node)
        )
      )
        hideSrc()
    },
    click: v => {
      if (srcAnchor.current === v && srcPop) return
      showSrc(v)
    }
  }
  const openSrcDoc = () => {
    if (!srcPop) return
    const { key, src, page } = srcPop
    hideSrc(true)
    const n = clone(st)
    const ex = selectDraft(n, key, true)
    n.openedEvidence[key] = true
    n.doc = src
    n.page = page || 1
    resetView(m.byKey[key].source)
    commit(n, 'open', { key, src })
    setRailExpanded(ex)
  }

  /* ---- inline ask on document passages ---- */
  const placeNear = (r: DOMRect, w = 300, h = 40) => {
    const x = Math.min(Math.max(8, r.left), window.innerWidth - w - 8)
    let y = r.bottom + 8
    if (y + h > window.innerHeight - 8) y = Math.max(8, r.top - h - 8)
    return { left: x, top: y }
  }
  const openAsk = (rect: DOMRect) => {
    setTrigger(t => ({ ...t, visible: false }))
    const pos = placeNear(
      rect,
      askPopRef.current?.offsetWidth || 300,
      askPopRef.current?.offsetHeight || 40
    )
    setAskPop({ open: true, answer: null, input: '', ...pos })
  }
  const sentenceHandlers = {
    enter: (id: string, s: HTMLElement) => {
      if (askPop.open) return
      hotEl.current = s
      setHotId(id)
      const first = s.getClientRects()[0] || s.getBoundingClientRect()
      const paperEl = s.closest('.paper') as HTMLElement,
        paper = paperEl.getBoundingClientRect()
      const gutter = parseFloat(getComputedStyle(paperEl).paddingLeft) || 0
      setTrigger({
        visible: true,
        left:
          gutter >= 44
            ? paper.left + (gutter - 28) / 2
            : Math.max(4, paper.left - 32),
        top: first.top + first.height / 2 - 14
      })
    },
    open: (id: string, s: HTMLElement) => {
      hotEl.current = s
      setHotId(id)
      openAsk(s.getBoundingClientRect())
    }
  }
  const askAnswer = (kind: string) =>
    setAskPop(a => {
      const pos = hotEl.current
        ? placeNear(
            hotEl.current.getBoundingClientRect(),
            askPopRef.current?.offsetWidth || 300,
            askPopRef.current?.offsetHeight || 40
          )
        : {}
      return { ...a, ...pos, answer: kind }
    })
  const askAns = askPop.answer
    ? ((data.askAnswers as any)?.[askPop.answer] as
        | { text: string; why: string; src: string }
        | undefined)
    : undefined
  useEffect(() => {
    const onUp = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest && target.closest('.ask-pop')) return
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed || !sel.rangeCount) return
      const node: any =
        sel.anchorNode &&
        (sel.anchorNode.nodeType === 1
          ? sel.anchorNode
          : sel.anchorNode.parentElement)
      if (
        !node ||
        !rootRef.current?.contains(node) ||
        !node.closest('.paper') ||
        sel.toString().trim().length < 3
      )
        return
      const s = node.closest('.sentence') as HTMLElement | null
      if (s) {
        hotEl.current = s
        setHotId(s.getAttribute('data-rv-id'))
      }
      openAsk(sel.getRangeAt(0).getBoundingClientRect())
    }
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (!t.closest('.ask-pop') && !t.closest('.ask-trigger'))
        setAskPop(a => (a.open ? { ...a, open: false } : a))
    }
    document.addEventListener('mouseup', onUp)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('mousedown', onDown)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!askPop.open && !trigger.visible) setHotId(null)
  }, [askPop.open, trigger.visible])
  useEffect(() => {
    if (askPop.open) askInputRef.current?.focus({ preventScroll: true })
  }, [askPop.open])

  /* ---- global keys and outside clicks ---- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag =
        (document.activeElement && document.activeElement.tagName) || ''
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setAskPop(a => ({ ...a, open: false }))
        setTrigger(t => ({ ...t, visible: false }))
        setSheet(null)
        if (srcAnchor.current) {
          const a = srcAnchor.current
          hideSrc(true)
          a.focus()
        }
      }
      if (
        e.altKey &&
        (e.key === 'ArrowLeft' || e.key === 'ArrowRight') &&
        !/INPUT|TEXTAREA|SELECT/.test(tag)
      ) {
        e.preventDefault()
        moveDocument(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (!t.closest('.menu-wrap')) setMenuOpen(false)
      if (
        srcAnchor.current &&
        !srcPopRef.current?.contains(t) &&
        !t.closest('.evidence-value')
      )
        hideSrc(true)
    }
    const onResize = () => {
      if (srcAnchor.current) setSrcPop(p => (p ? { ...p } : p))
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
      window.removeEventListener('resize', onResize)
    }
  })

  /* ---- context for the documents ---- */
  const setEdited = useCallback(
    (id: string, edited: boolean) =>
      setEdits(x => (!!x[id] === edited ? x : { ...x, [id]: edited })),
    []
  )
  const editCount = Object.values(edits).filter(Boolean).length
  const docCtx: DocCtxValue = {
    curDoc,
    curPage,
    activeHl,
    currentSource,
    focusSource,
    locked: readOnly || impeded,
    hotId,
    docNames: m.docNames,
    signed: !!st.affiantSigned,
    onSign: signAffiant,
    onUndoSign: unsignAffiant,
    setEdited,
    onValueChanged: (old, next, label, undo) => {
      const n = clone(st)
      pushAudit(
        n,
        'Changed “' + old + '” to “' + next + '” on ' + label,
        'warn'
      )
      commit(n, 'edit-value', { old, next, label })
      toast('Value changed · recorded in the review record', () => {
        undo()
        setSt(s => {
          const x = clone(s)
          pushAudit(
            x,
            'Undid change on ' + label + ' · back to “' + old + '”',
            'warn'
          )
          onAction('undo-edit-value', { old, next, label }, x)
          return x
        })
        toast('Change undone')
      })
    },
    onLockedEdit: () =>
      toast(
        readOnly
          ? 'View only while ' + (data.lockedBy?.who || '') + ' is reviewing'
          : 'This account is impeded, so the documents can’t be changed'
      ),
    src: srcHandlers,
    sentence: sentenceHandlers
  }

  if (!current)
    return (
      <EmptyState
        text='No document checks were returned for this account.'
        onRetry={onReload}
      />
    )

  /* ---- document done box ---- */
  const doneDoc = current.doc,
    openInDoc = docOpen(m, st, doneDoc)
  const doneTally = docTally(m, st, doneDoc),
    doneNext = nextDocAfter(m, st, doneDoc),
    doneNA = !!m.docNA[doneDoc] && !doneTally.rejected
  const onDoneNext = () => {
    if (!doneNext) {
      if (!allPassed(m, st)) return
      const n = clone(st)
      pushAudit(
        n,
        'All ' +
          m.counted.length +
          ' document checks confirmed · ready to approve',
        'pass'
      )
      commit(n, 'ready')
      toast(
        'All checks confirmed. Approve OALD is ready in the bar below the document.'
      )
      ;(
        rootRef.current?.querySelector('#approve-btn') as HTMLElement | null
      )?.focus()
      return
    }
    const first = docOpen(m, st, doneNext)[0]
    if (first) openCheck(first.key)
  }

  /* ---- rail ---- */
  const railDoc = current.doc
  const railItems = m.items.filter(i => i.doc === railDoc).map(i => resolve(i))
  const dt = docTally(m, st, railDoc),
    docNA = !!m.docNA[railDoc] && !dt.rejected
  const stateCopy = (key: string, cur: boolean) => {
    const s = itemState(st, key)
    if (s === 'passed') return 'Confirmed'
    if (s === 'rejected') {
      const r = st.rejections[key]
      return 'Rejected' + (r && r.reasons.length ? ' · ' + r.reasons[0] : '')
    }
    if (isNA(m.byKey[key])) return 'Not applicable'
    if (s === 'held')
      return cur ? 'Reviewing now' : 'Evidence unavailable · not passed'
    if (cur) return readOnly ? 'Viewing' : 'Reviewing now'
    return 'Not started'
  }
  const contextFor = (it: Item, frozen: boolean) => (
    <ReviewContext
      m={m}
      item={it}
      status={itemState(st, it.key)}
      source={evidenceState(st, it)}
      readOnly={readOnly}
      impeded={impeded}
      frozen={frozen}
      confirmedAt={st.confirmedAt[it.key]}
      rejection={st.rejections[it.key]}
      showForm={
        !frozen &&
        rejectFormKey === it.key &&
        itemState(st, it.key) !== 'rejected' &&
        railExpanded === it.key
      }
      reject={reject}
      onConfirm={onConfirm}
      onReject={onReject}
      onWithdraw={onWithdraw}
    />
  )
  const docIndex = m.docOrder.indexOf(curDoc)
  const zoom = st.zoom || 1
  const lastName =
    account.customerName
      .split(/[\s,]+/)
      .filter(Boolean)
      .pop() || ''

  return (
    <div
      className='rv-root'
      ref={rootRef}
      style={{ height: '100%', minHeight: 'calc(100vh - 64px)' }}
    >
      <RvAssets />
      <DocCtx.Provider value={docCtx}>
        <section
          className={cx(
            'view',
            'view--fill',
            blocked && 'is-blocked',
            readOnly && 'is-readonly'
          )}
          data-view='review'
          data-nav='readiness'
        >
          <div className='review-wrap'>
            <div className='record record--review'>
              <div className='record__top'>
                <div className='page-head__text'>
                  <nav className='crumbs' aria-label='Breadcrumb'>
                    <button
                      type='button'
                      onClick={() => router.back()}
                    >
                      OALD
                    </button>
                    <Ico n='chev-right' className='i--sm' />
                    <span>
                      {account.accountNo} · {lastName}
                    </span>
                    <Ico n='chev-right' className='i--sm' />
                    <span aria-current='page'>Review</span>
                  </nav>
                  <h1 className='record__title'>
                    Account {account.accountNo} · {account.customerName}
                  </h1>
                  <div className='record__meta'>
                    <span>{data.stateName || account.stateCode}</span>
                    <span className='sep'>·</span>
                    <span>{account.venue}</span>
                  </div>
                  <div className='record__status'>
                    {data.lockedBy ? (
                      <span className='status status--icon status--warn'>
                        <Ico n='lock' />
                        View only · {data.lockedBy.who} is editing
                      </span>
                    ) : (
                      <span
                        className={
                          'status status--icon ' +
                          (blocked ? 'status--danger' : 'status--ok')
                        }
                      >
                        <Ico n={blocked ? 'lock' : 'circle-check'} />
                        {blocked
                          ? 'Impeded — cannot proceed'
                          : 'Ready for attorney review'}
                      </span>
                    )}
                    {hostCode && (
                      <span
                        className={
                          'status status--live ' +
                          (hostCode === 'LEGL'
                            ? 'status--muted'
                            : 'status--danger')
                        }
                        title={
                          hostCode +
                          ' means ' +
                          (data.hostCodes?.[hostCode] || '').toLowerCase()
                        }
                      >
                        Host status · Live {data.hostLiveAt || ''} · {hostCode}
                      </span>
                    )}
                  </div>
                </div>
                <div className='record__checks'>
                  <div
                    className='acct-status'
                    aria-label='Host system status checks'
                  >
                    <div className='acct-status__top'>
                      <span className='acct-status__label'>
                        Host system status checks
                      </span>
                      <button
                        type='button'
                        className='btn btn--link btn--xs acct-status__runs'
                        title='See when each check last ran and what it found'
                        onClick={openCheckRuns}
                      >
                        <Ico n='info' />
                        Latest runs
                      </button>
                    </div>
                    <div className='acct-status__chips'>
                      {hostChecks.map(k => (
                        <button
                          key={k.id}
                          type='button'
                          className={
                            'chk ' +
                            (k.state === 'stop'
                              ? 'chk--stop'
                              : k.state === 'note'
                              ? 'chk--note'
                              : 'chk--clear')
                          }
                          title={k.value}
                          onClick={() => openCheckDetail(k)}
                        >
                          <Ico
                            n={
                              k.state === 'stop'
                                ? 'lock'
                                : k.state === 'note'
                                ? 'alert'
                                : 'check'
                            }
                          />
                          {k.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className='record__tools' />
              </div>
              <div className='prior-wrap' hidden={!priorRej.length}>
                <details className='prior'>
                  <summary>
                    <Ico n='alert' />
                    <span>
                      <b>{priorRej.length} prior rejections</b> · all resolved
                    </span>
                    <Ico n='chev-down' className='fold__chev' />
                  </summary>
                  <ol className='prior__list'>
                    {priorRej.map((x, i) => (
                      <li key={i}>
                        <button
                          type='button'
                          className='prior__row'
                          onClick={() => m.byKey[x.req] && openCheck(x.req)}
                        >
                          <span className='prior__d'>{x.d}</span>
                          <span className='prior__main'>
                            <span>{x.what}</span>
                            <span className='prior__fix'>
                              <Ico n='check' />
                              {x.fix}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </details>
              </div>
              <div className='lockbar' hidden={!data.lockedBy}>
                <Ico n='lock' />
                <div>
                  <b>{data.lockedBy?.who}</b> is reviewing this account
                  <span className='muted'> · since {data.lockedBy?.since}</span>
                  . You can view everything; editing is locked until they
                  finish.
                </div>
                <button
                  type='button'
                  className='btn btn--ghost btn--xs'
                  disabled={lockNotified}
                  onClick={() => {
                    toast(
                      'You’ll be notified when ' +
                        (data.lockedBy?.who || '') +
                        ' finishes'
                    )
                    setLockNotified(true)
                    onAction('notify-when-free', {}, st)
                  }}
                >
                  {lockNotified ? 'Notification set' : 'Notify me when free'}
                </button>
              </div>
              {/* Hard stop: shown when the account cannot proceed. */}
              <div
                className='hardstop'
                hidden={!blocked}
                style={{ marginTop: 14 }}
              >
                <span className='item-icon item-icon--danger'>
                  <Ico n='lock' />
                </span>
                <div style={{ flex: '1 1 auto', minWidth: 0 }}>
                  <div className='hardstop__title'>{data.block?.title}</div>
                  <div className='hardstop__body'>{data.block?.body}</div>
                  <div className='hardstop__meta'>{data.block?.meta}</div>
                  <div className='hardstop__actions'>
                    {data.routed && (
                      <span className='status status--icon status--muted'>
                        <Ico n='send' />
                        Routed automatically to {data.routed.team} ·{' '}
                        {data.routed.at} · leaving attorney queues
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={'review' + (fullscreen ? ' is-doc-fullscreen' : '')}
              id='review'
            >
              <div className='review__main'>
                <div
                  className='review__scroll'
                  ref={scrollRef}
                  onScroll={() => {
                    if (srcAnchor.current) hideSrc(true)
                    if (!askPop.open) hideAsk()
                  }}
                >
                  <div
                    style={
                      blocked
                        ? { opacity: 0.45, pointerEvents: 'none' }
                        : undefined
                    }
                  >
                    <div className='doc-bar'>
                      <div className='doc-nav' aria-label='Document navigation'>
                        <button
                          type='button'
                          className='icon-btn icon-btn--sm'
                          aria-label='Previous document'
                          aria-keyshortcuts='Alt+ArrowLeft'
                          disabled={docIndex <= 0}
                          onClick={() => moveDocument(-1)}
                        >
                          <Ico n='chev-left' />
                        </button>
                        <div className='menu-wrap'>
                          <button
                            type='button'
                            className='doc-picker'
                            aria-haspopup='listbox'
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen(o => !o)}
                          >
                            <Ico n='file' className='muted' />
                            <span className='doc-picker__copy'>
                              <span className='doc-picker__name'>
                                {m.docNames[curDoc]}
                              </span>
                              <span className='doc-picker__position'>
                                Document {docIndex + 1} of {m.docOrder.length}
                              </span>
                            </span>
                            <Ico n='chev-down' className='i-chev' />
                          </button>
                          <div
                            className='menu'
                            id='doc-menu'
                            role='listbox'
                            hidden={!menuOpen}
                          >
                            <div className='menu__head'>Filing order</div>
                            {m.docOrder.map(d => {
                              const t = docTally(m, st, d),
                                na = !!m.docNA[d] && !t.rejected
                              const icon = t.rejected
                                ? 'alert'
                                : !na && t.passed === t.total
                                ? 'circle-check'
                                : 'clock'
                              const sub = na
                                ? 'Not applicable · ' + m.docNA[d]
                                : (t.rejected
                                    ? t.rejected + ' rejected · '
                                    : '') +
                                  t.passed +
                                  ' of ' +
                                  t.total +
                                  ' checks confirmed'
                              const pages = m.docPages[d]
                              return (
                                <button
                                  key={d}
                                  type='button'
                                  className='menu__item'
                                  role='option'
                                  aria-selected={d === curDoc}
                                  style={na ? { opacity: 0.6 } : undefined}
                                  onClick={() => {
                                    navigate(d, 1)
                                    setMenuOpen(false)
                                  }}
                                >
                                  <Ico
                                    n={icon}
                                    className={cx(
                                      icon === 'circle-check' && 'ic-ok',
                                      t.rejected > 0 && 'text-danger'
                                    )}
                                  />
                                  <span className='menu__text'>
                                    {m.docNames[d]}
                                    <span className='menu__sub'>{sub}</span>
                                  </span>
                                  <span className='menu__aside'>
                                    {pages} {pages === 1 ? 'page' : 'pages'}
                                  </span>
                                </button>
                              )
                            })}
                          </div>
                        </div>
                        <button
                          type='button'
                          className='icon-btn icon-btn--sm'
                          aria-label='Next document'
                          aria-keyshortcuts='Alt+ArrowRight'
                          disabled={docIndex >= m.docOrder.length - 1}
                          onClick={() => moveDocument(1)}
                        >
                          <Ico n='chev-right' />
                        </button>
                      </div>
                      <span className='badge badge--warn' hidden={!editCount}>
                        {editCount} value{editCount === 1 ? '' : 's'} changed
                      </span>
                      <div className='doc-search'>
                        <div className='ask'>
                          <Ico n='sparkle' />
                          <label className='sr-only' htmlFor='doc-ask'>
                            Search or ask about this document
                          </label>
                          <input
                            className='input'
                            id='doc-ask'
                            type='search'
                            placeholder='Search or ask about this document'
                            value={askQuery}
                            onChange={e => setAskQuery(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === 'Escape') {
                                setAskQuery('')
                                setAskResult(null)
                              }
                              if (e.key === 'Enter') {
                                e.preventDefault()
                                askCurrentDocument()
                              }
                            }}
                          />
                          <button
                            type='button'
                            className='icon-btn icon-btn--sm'
                            id='doc-ask-go'
                            aria-label='Ask about this document'
                            onClick={askCurrentDocument}
                          >
                            <Ico n='arrow-right' />
                          </button>
                          <div
                            className='doc-ai-result'
                            role='status'
                            aria-live='polite'
                            hidden={!askResult}
                          >
                            {askResult}
                          </div>
                        </div>
                      </div>
                      <div
                        className='doc-view-tools'
                        aria-label='Document view controls'
                      >
                        <button
                          type='button'
                          className='icon-btn icon-btn--sm'
                          aria-label='Zoom out'
                          onClick={() => setZoom(zoom - 0.1)}
                        >
                          <span aria-hidden='true'>−</span>
                        </button>
                        <span className='zoom-level' aria-live='polite'>
                          {Math.round(zoom * 100)}%
                        </span>
                        <button
                          type='button'
                          className='icon-btn icon-btn--sm'
                          aria-label='Zoom in'
                          onClick={() => setZoom(zoom + 0.1)}
                        >
                          <span aria-hidden='true'>+</span>
                        </button>
                        <button
                          type='button'
                          className='icon-btn icon-btn--sm'
                          aria-label='Fit width'
                          title='Fit width'
                          onClick={fitWidth}
                        >
                          <Ico n='fit-width' />
                        </button>
                        <button
                          type='button'
                          className='icon-btn icon-btn--sm'
                          aria-label={
                            fullscreen
                              ? 'Exit full screen'
                              : 'Enter full screen'
                          }
                          onClick={toggleFullscreen}
                        >
                          <Ico n='expand' />
                        </button>
                      </div>
                    </div>
                    <div
                      className='canvas'
                      ref={canvasRef}
                      style={{ ['--doc-zoom' as any]: zoom }}
                      onMouseLeave={e => {
                        const rt = e.relatedTarget as HTMLElement | null
                        if (
                          !askPop.open &&
                          !(rt && rt.closest && rt.closest('.ask-trigger'))
                        )
                          hideAsk()
                      }}
                    >
                      {docLoading ? (
                        <div
                          className='paper'
                          style={{ display: 'grid', gap: 14 }}
                        >
                          <Sk w='40%' style={{ margin: '0 auto' }} />
                          <Sk w='55%' h={20} style={{ margin: '0 auto' }} />
                          <Sk w='50%' style={{ margin: '0 auto 18px' }} />
                          {Array.from({ length: 9 }).map((_, i) => (
                            <Sk key={i} w={i % 3 === 2 ? '70%' : '100%'} />
                          ))}
                        </div>
                      ) : docDetail ? (
                        <DocumentFile
                          url={docDetail.blobUrl}
                          contentType={docDetail.contentType}
                          name={m.docNames[curDoc] || ''}
                        />
                      ) : (
                        <Documents m={m} />
                      )}
                    </div>
                  </div>
                </div>
                <div
                  className='doc-footbar'
                  aria-label='Page and view controls'
                >
                  <div className='pager'>
                    <button
                      type='button'
                      className='icon-btn icon-btn--sm'
                      aria-label='Previous page'
                      disabled={curPage <= 1}
                      onClick={() => setPage(curPage - 1)}
                    >
                      <Ico n='chev-left' />
                    </button>
                    <span>
                      Page {curPage} of {pageCount}
                    </span>
                    <button
                      type='button'
                      className='icon-btn icon-btn--sm'
                      aria-label='Next page'
                      disabled={curPage >= pageCount}
                      onClick={() => setPage(curPage + 1)}
                    >
                      <Ico n='chev-right' />
                    </button>
                  </div>
                  <div className='doc-footbar__end'>
                    <button
                      type='button'
                      id='approve-btn'
                      className={
                        'btn btn--sm ' +
                        (approved ? 'btn--secondary' : 'btn--primary')
                      }
                      disabled={!!approveWhy}
                      title={approveWhy || undefined}
                      onClick={onApprove}
                    >
                      <Ico n='check' />
                      {approved ? 'OALD approved · Undo' : 'Approve OALD'}
                    </button>
                  </div>
                </div>
              </div>

              <aside
                className='rail review-panel'
                aria-labelledby='review-panel-title'
              >
                <div className='rail__top'>
                  <button
                    type='button'
                    className='btn btn--ghost btn--sm'
                    title='Everything opened, confirmed or rejected on this account'
                    disabled={!auditRows.length}
                    onClick={openRecord}
                  >
                    <Ico n='clock' />
                    View record
                    <span className='rail__top-count'>{auditRows.length}</span>
                  </button>
                </div>
                <div className='rail__head'>
                  <div className='review-panel__heading'>
                    <h2 className='review-panel__title' id='review-panel-title'>
                      Document checks
                    </h2>
                  </div>
                </div>
                <div className='rail__body review-panel__body'>
                  <section
                    className='review-progress'
                    aria-labelledby='review-progress-title'
                  >
                    <div className='review-progress__head'>
                      <div>
                        <h3 id='review-progress-title'>
                          {m.docNames[railDoc]}
                        </h3>
                      </div>
                    </div>
                    <ol className='review-steps' id='review-steps'>
                      {railItems.map(it => {
                        const saved = itemState(st, it.key),
                          currentStep =
                            it.key === current.key && railExpanded === it.key
                        const na = isNA(it) && saved !== 'rejected'
                        const visual = na
                          ? currentStep
                            ? 'current'
                            : 'na'
                          : saved === 'passed'
                          ? 'verified'
                          : saved === 'rejected'
                          ? 'issue'
                          : currentStep
                          ? 'current'
                          : saved === 'held'
                          ? 'held'
                          : 'not-started'
                        const pr = priorRej.filter(x => x.req === it.key)[0]
                        const isClosing = closing === it.key && !currentStep
                        return (
                          <li
                            key={it.key}
                            className={
                              currentStep || isClosing
                                ? 'is-expanded'
                                : undefined
                            }
                          >
                            <button
                              type='button'
                              className='review-step review-step--check'
                              data-review-key={it.key}
                              data-state={visual}
                              aria-expanded={currentStep}
                              aria-current={currentStep ? 'step' : undefined}
                              onClick={() => onStepClick(it.key)}
                            >
                              <span className='review-step__mark'>
                                {na
                                  ? '–'
                                  : saved === 'passed'
                                  ? '✓'
                                  : saved === 'rejected'
                                  ? '!'
                                  : String(it.n)}
                              </span>
                              <span className='review-step__copy'>
                                <strong>{it.text}</strong>
                                {pr && (
                                  <span
                                    className='review-step__prior'
                                    title={'Rejected ' + pr.d + ' · resolved'}
                                  >
                                    Rejected before · resolved
                                  </span>
                                )}
                                <small>
                                  {na
                                    ? 'Not applicable · ' + it.na
                                    : currentStep
                                    ? ''
                                    : stateCopy(it.key, currentStep)}
                                </small>
                              </span>
                              <Ico n='chev-right' />
                            </button>
                            {currentStep && (
                              <InlineDetail open>
                                {contextFor(current, false)}
                              </InlineDetail>
                            )}
                            {isClosing && (
                              <InlineDetail open={false}>
                                {contextFor(it, true)}
                              </InlineDetail>
                            )}
                          </li>
                        )
                      })}
                    </ol>
                    <div
                      className='doc-done'
                      id='doc-done'
                      hidden={readOnly || openInDoc.length > 0}
                      data-state={
                        doneNA ? 'na' : doneTally.rejected ? 'issues' : 'done'
                      }
                    >
                      <p>
                        {doneNA ? (
                          <>
                            <b>Doesn’t apply.</b> {m.docNames[doneDoc]} isn’t
                            needed for this account.
                          </>
                        ) : doneTally.rejected ? (
                          <>
                            <b>{doneTally.rejected} rejected.</b>{' '}
                            {doneTally.passed} of {doneTally.total} confirmed on{' '}
                            {m.docNames[doneDoc]}. The rest of the review can
                            carry on.
                          </>
                        ) : (
                          <>
                            <b>All {doneTally.total} checks confirmed</b> on{' '}
                            {m.docNames[doneDoc]}.
                          </>
                        )}
                      </p>
                      <button
                        type='button'
                        className='btn btn--primary btn--sm'
                        onClick={onDoneNext}
                      >
                        {doneNext ? (
                          <>
                            Next document · {m.docNames[doneNext]}
                            <Ico n='arrow-right' />
                          </>
                        ) : (
                          <>
                            <Ico n='check' />
                            {allPassed(m, st)
                              ? 'Go to approval'
                              : 'Review complete · see rejections'}
                          </>
                        )}
                      </button>
                    </div>
                  </section>
                </div>
                <div className='rail__foot'>
                  <div className='rail__foot-row'>
                    <span className='rail__foot-label'>Progress</span>
                    <span className='review-progress__count'>
                      {readOnly
                        ? 'View only'
                        : docNA
                        ? 'Not applicable'
                        : dt.passed +
                          ' of ' +
                          dt.total +
                          ' confirmed' +
                          (dt.rejected
                            ? ' · ' + dt.rejected + ' rejected'
                            : '')}
                    </span>
                  </div>
                  <div
                    className='progress'
                    role='progressbar'
                    aria-label='Checks confirmed on this document'
                    aria-valuemin={0}
                    aria-valuemax={dt.total || 1}
                    aria-valuenow={dt.passed}
                  >
                    <span
                      style={{
                        transform:
                          'scaleX(' +
                          (dt.total ? dt.passed / dt.total : 0) +
                          ')'
                      }}
                    />
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </DocCtx.Provider>

      {/* Source preview for linked values */}
      {srcPop && (
        <div
          className={'src-pop' + (srcOn ? ' is-on' : '')}
          ref={srcPopRef}
          role='dialog'
          aria-label='Source document preview'
          style={{ top: srcPos.top, left: srcPos.left }}
          onMouseEnter={() => clearTimeout(srcHideT.current)}
          onMouseLeave={() => hideSrc()}
          onBlur={e => {
            const rt = e.relatedTarget as Node | null
            if (
              !(
                rt &&
                (srcPopRef.current?.contains(rt) || rt === srcAnchor.current)
              )
            )
              hideSrc()
          }}
        >
          <div className='src-pop__head'>
            <span className='item-icon item-icon--info'>
              <Ico n='file' />
            </span>
            <div>
              <b>{m.docNames[srcPop.src] || 'Source document'}</b>
              <span>
                Page {srcPop.page} of {srcPop.of} · source for this value
              </span>
            </div>
          </div>
          <div
            className='paper src-pop__paper'
            dangerouslySetInnerHTML={{ __html: srcPop.html }}
          />
          <div className='src-pop__foot'>
            <span className='src-pop__check'>{srcPop.text}</span>
            <button
              type='button'
              className='btn btn--secondary btn--xs'
              onClick={openSrcDoc}
            >
              Open document
              <Ico n='arrow-right' />
            </button>
          </div>
        </div>
      )}

      {/* Inline AI on document passages */}
      <button
        type='button'
        className={'ask-trigger' + (trigger.visible ? ' is-visible' : '')}
        aria-label='Ask about this passage'
        style={{ left: trigger.left, top: trigger.top }}
        onClick={e => {
          e.stopPropagation()
          if (hotEl.current) openAsk(hotEl.current.getBoundingClientRect())
        }}
        onMouseLeave={e => {
          const rt = e.relatedTarget as HTMLElement | null
          if (!askPop.open && !(rt && rt.closest && rt.closest('.canvas')))
            hideAsk()
        }}
      >
        <Ico n='sparkle' />
      </button>
      <div
        className='ask-pop'
        ref={askPopRef}
        hidden={!askPop.open}
        style={{ left: askPop.left, top: askPop.top }}
      >
        <div className='ask-pop__row'>
          <label className='sr-only' htmlFor='rv-ask-input'>
            Ask about this passage
          </label>
          <input
            className='input'
            id='rv-ask-input'
            type='text'
            placeholder='Ask about this passage'
            ref={askInputRef}
            value={askPop.input}
            onChange={e => setAskPop(a => ({ ...a, input: e.target.value }))}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                e.preventDefault()
                askAnswer(askPop.input.trim() ? 'source' : 'define')
              }
            }}
          />
          <button
            type='button'
            className='icon-btn'
            aria-label='Ask'
            onClick={() => askAnswer(askPop.input.trim() ? 'source' : 'define')}
          >
            <Ico n='arrow-up' />
          </button>
        </div>
        <button
          type='button'
          className='menu__item'
          onClick={() => askAnswer('define')}
        >
          <Ico n='book' />
          <span className='menu__text'>Define this term</span>
        </button>
        <button
          type='button'
          className='menu__item'
          onClick={() => askAnswer('source')}
        >
          <Ico n='link' />
          <span className='menu__text'>Where does this come from?</span>
        </button>
        <button
          type='button'
          className='menu__item'
          onClick={() => askAnswer('verify')}
        >
          <Ico n='check' />
          <span className='menu__text'>Check against the record</span>
        </button>
        <div className='ask-answer' hidden={!askPop.answer}>
          {askPop.answer && (
            <>
              <div className='ask-answer__text'>
                {askAns?.text || 'No answer is available for this passage yet.'}
              </div>
              {askAns?.why && (
                <div className='ask-answer__why'>{askAns.why}</div>
              )}
              {askAns?.src && (
                <div className='ask-answer__src'>{askAns.src}</div>
              )}
              <div className='ask-answer__foot'>
                <button
                  type='button'
                  className='btn btn--secondary btn--xs'
                  onClick={() => {
                    toast('Marked correct')
                    hideAsk()
                  }}
                >
                  <Ico n='check' />
                  Correct
                </button>
                <button
                  type='button'
                  className='btn btn--ghost btn--xs'
                  onClick={() => {
                    toast('Flagged for review')
                    hideAsk()
                  }}
                >
                  <Ico n='flag' />
                  Flag wrong
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Sheet: one overlay reused by the record and the host checks */}
      <div
        className='sheet-scrim'
        hidden={!sheet}
        onClick={e => {
          if (e.target === e.currentTarget) setSheet(null)
        }}
      >
        {sheet && (
          <div
            className={'sheet' + (sheet.wide ? ' sheet--wide' : '')}
            role='dialog'
            aria-modal='true'
            aria-labelledby='rv-sheet-title'
          >
            <div className='sheet__head'>
              <div className='sheet__copy'>
                <div className='sheet__eyebrow'>{sheet.eyebrow}</div>
                <h2 className='sheet__title' id='rv-sheet-title'>
                  {sheet.title}
                </h2>
                {sheet.sub && <p className='sheet__sub'>{sheet.sub}</p>}
              </div>
              <button
                type='button'
                className='icon-btn'
                id='rv-sheet-close'
                aria-label='Close'
                onClick={() => setSheet(null)}
              >
                <Ico n='x' />
              </button>
            </div>
            <div className='sheet__body'>{sheet.body}</div>
            {sheet.foot && <div className='sheet__foot'>{sheet.foot}</div>}
          </div>
        )}
      </div>

      <div
        className={'toast' + (toastState.on ? ' is-on' : '')}
        role='status'
        aria-live='polite'
      >
        <Ico n='circle-check' />
        <span>{toastState.msg}</span>
        {toastState.undo && toastState.on && (
          <button
            type='button'
            className='toast__undo'
            onClick={() => {
              const u = toastState.undo
              setToastState(t => ({ ...t, undo: undefined }))
              u && u()
            }}
          >
            Undo
          </button>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------- shared assets and states ---- */
const EXTRA_CSS = `
.rv-root .review.is-doc-fullscreen .review__main{inset:0}
.rv-root .rv-skel{display:block;background:linear-gradient(90deg,var(--surface-3) 25%,var(--hover) 37%,var(--surface-3) 63%);background-size:400% 100%;animation:rv-shimmer 1.4s ease infinite;border-radius:6px}
.rv-root .rv-state{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:320px;padding:32px;text-align:center;color:var(--ink-2)}
@keyframes rv-shimmer{0%{background-position:100% 50%}100%{background-position:0 50%}}
@media (prefers-reduced-motion:reduce){.rv-root .rv-skel{animation:none}}
`
function RvAssets() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: REVIEW_CSS + EXTRA_CSS }} />
      <svg
        width='0'
        height='0'
        style={{ position: 'absolute' }}
        aria-hidden='true'
        dangerouslySetInnerHTML={{ __html: ICON_SPRITE }}
      />
    </>
  )
}
const Sk = ({
  w,
  h = 12,
  style
}: {
  w: number | string
  h?: number
  style?: React.CSSProperties
}) => <span className='rv-skel' style={{ width: w, height: h, ...style }} />
/* Same layout as the review, with placeholders while the API call runs. */
function ReviewSkeleton() {
  return (
    <div
      className='rv-root'
      style={{ height: '100%', minHeight: 'calc(100vh - 64px)' }}
      aria-busy='true'
      aria-label='Loading review'
    >
      <RvAssets />
      <section className='view view--fill' data-view='review'>
        <div className='review-wrap'>
          <div className='record record--review'>
            <div className='record__top'>
              <div
                className='page-head__text'
                style={{ display: 'grid', gap: 10 }}
              >
                <Sk w={220} />
                <Sk w={360} h={22} />
                <Sk w={200} />
                <Sk w={300} h={22} />
              </div>
              <div className='record__checks'>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {Array.from({ length: 7 }).map((_, i) => (
                    <Sk key={i} w={86} h={22} style={{ borderRadius: 999 }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className='review'>
            <div className='review__main'>
              <div className='review__scroll'>
                <div className='doc-bar'>
                  <Sk w={238} h={38} />
                  <Sk w={320} h={34} style={{ marginLeft: 12 }} />
                </div>
                <div className='canvas'>
                  <div className='paper' style={{ display: 'grid', gap: 14 }}>
                    <Sk w='40%' style={{ margin: '0 auto' }} />
                    <Sk w='55%' h={20} style={{ margin: '0 auto' }} />
                    <Sk w='50%' style={{ margin: '0 auto 18px' }} />
                    {Array.from({ length: 9 }).map((_, i) => (
                      <Sk key={i} w={i % 3 === 2 ? '70%' : '100%'} />
                    ))}
                  </div>
                </div>
              </div>
              <div className='doc-footbar'>
                <Sk w={140} h={28} />
                <Sk w={140} h={32} />
              </div>
            </div>
            <aside className='rail review-panel'>
              <div className='rail__head'>
                <Sk w={160} h={18} />
              </div>
              <div
                className='rail__body review-panel__body'
                style={{ display: 'grid', gap: 10, padding: 16 }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    style={{ display: 'flex', gap: 10, alignItems: 'center' }}
                  >
                    <Sk w={24} h={24} style={{ borderRadius: 999 }} />
                    <Sk w='80%' />
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
function EmptyState({
  text,
  onRetry,
  danger
}: {
  text: string
  onRetry?: () => void
  danger?: boolean
}) {
  return (
    <div className='rv-root' style={{ height: '100%' }}>
      <RvAssets />
      <div className='rv-state'>
        <span className={'item-icon' + (danger ? ' item-icon--danger' : '')}>
          <Ico n={danger ? 'alert' : 'file'} />
        </span>
        <p>{text}</p>
        {onRetry && (
          <button
            type='button'
            className='btn btn--secondary btn--sm'
            onClick={onRetry}
          >
            Try again
          </button>
        )}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------- container ---- */
const CodeFileForNotFound = (props: any) => {
  const { token } = useGlobal()
  const { leap_transaction_list678d4Props } = useContext(
    TotalContext
  ) as TotalContextProps
  const { review_mani_group5c4b1, setreview_mani_group5c4b1 } = useContext(
    TotalContext
  ) as TotalContextProps
  console.log('review_mani_group5c4b1 ==> ', review_mani_group5c4b1)
  /* Row clicked in the OALD list (set by Tableleap_transaction_list on row click). */
  const selectedData = leap_transaction_list678d4Props?.selectedData
  const selected: any = useMemo(() => selectedData || {}, [selectedData])

  /* ===================== Map context to the review =====================
     Set each value from context. Every field falls back to an empty value,
     so the screen renders as soon as accountNo and documents are set. */

  /* Header: account fields */
  const accountNo = String(selected?.account_no ?? '')
  const customerName = String(selected?.cust_name ?? '')
  const stateCode = String(selected?.state_code ?? '')
  const venue = String(selected?.venue_name ?? '')
  const account: AccountInfo = useMemo(
    () => ({ accountNo, customerName, stateCode, venue }),
    [accountNo, customerName, stateCode, venue]
  )
  const documentDatas = review_mani_group5c4b1?.value?.outputs?.missingDocuments

  /* ---- Document checks ----
     The checks listed in the Document checks panel come from the Document
     Checks API, read per document name and account the same way the document
     file is. Only the Bill of Sale is wired up for now; any other document
     keeps the checks set below. */
  const [checkGroups, setCheckGroups] = useState<
    Record<string, ApiDocument['groups']>
  >({})
  const reqChecks = useRef<string>('') // the document the in-flight request is for
  const fetchDocumentChecks = useCallback(
    async (docId: string, docName: string) => {
      if (!docId || !docName || !accountNo) return
      const tag = docId + '|' + accountNo
      reqChecks.current = tag
      try {
        const res: any = await AxiosService.post(
          '/UF/pagination',
          {
            key: DOC_CHECKS_KEY,
            page: 1,
            count: 10,
            searchFilter: { type: docName, account_no: accountNo }
          },
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (reqChecks.current !== tag) return // another account was opened meanwhile
        const groups = stepsToGroups(
          pickReviewSteps(res.data?.records[0]?.additional_info),
          docName
        )
        if (groups.length)
          setCheckGroups(prev => ({ ...prev, [docId]: groups }))
      } catch (err) {
        console.error('document checks failed', docId, err)
      }
    },
    [token, accountNo]
  )

  useEffect(() => {
    const bill = (documentDatas ?? []).filter((d: any) =>
      isBillOfSaleDoc({
        id: String(d?.code ?? ''),
        name: String(d?.name ?? '')
      })
    )[0]
    if (bill)
      fetchDocumentChecks(String(bill?.code ?? ''), String(bill?.name ?? ''))
  }, [documentDatas, fetchDocumentChecks])

  /* One ApiDocument per entry in documentDatas: code -> id, name -> name. */
  const document: ApiDocument[] = useMemo(
    () =>
      (documentDatas ?? []).map(
        (doc: any): ApiDocument => ({
          id: String(doc?.code ?? ''),
          name: String(doc?.name ?? ''),
          rejectRoute: 'Affidavit preparation',
          rejectReasons: [
            {
              code: 'af-data',
              label: 'Name or account mismatch',
              keywords: ['name', 'account']
            }
          ],
          /* The API's review steps, once they are in; the fallback until then. */
          groups: checkGroups[String(doc?.code ?? '')] ?? [
            {
              group: 'Data points match',
              description: 'Confirm the consumer name matches.',
              checks: [
                {
                  title: 'Confirm consumer name',
                  sys: ['System', 'Robert A. Danvers'],
                  dv: ['Affidavit', 'Robert A. Danvers'],
                  verdict: ['ok', 'Matches the system'],
                  hl: 'name'
                }
              ]
            }
          ],
          pages: [
            {
              court: ['District Court of Maryland'],
              title: ['AFFIDAVIT OF DEBT'],
              sub: ['Case No. 24-CV-114177'],
              blocks: [
                {
                  type: 'p',
                  sentences: [
                    {
                      segs: [
                        'I reviewed the records for ',
                        { t: 'fld', v: 'Robert A. Danvers', hl: 'name' },
                        '.'
                      ]
                    }
                  ]
                }
              ],
              foot: [String(doc?.name ?? ''), 'Page 1 of 1']
            }
          ]
        })
      ),
    [documentDatas, checkGroups]
  )

  useEffect(() => {
    console.log('review_mani_group5c4b111111 ==> ', review_mani_group5c4b1)
  }, [review_mani_group5c4b1])

  /* Everything else on the review (see the ReviewData interface for each shape). */
  const data: ReviewData = useMemo(
    () => ({
      stateName: selected?.state_name ?? '', // e.g. 'Maryland' (falls back to stateCode)
      asOf: selected?.as_of ?? undefined, // ISO date for the time-limit check (default: today)
      execution: selected?.execution ?? undefined, // { date: ISO, limitMonths: { MD: 6, ... }, defaultMonths? }

      hostCode: selected?.host_code ?? '', // e.g. 'LEGL'
      hostCodes: selected?.host_codes ?? {}, // { LEGL: 'Workable for legal', ... }
      hostLiveAt: selected?.host_live_at ?? '', // e.g. '09:12'
      hostChecks: selected?.host_checks ?? [], // HostCheck[]
      routeNotes: selected?.route_notes ?? [], // { label, routesTo, whatHappens }[]

      priorRejections: selected?.prior_rejections ?? [], // { d, req: 'tc-2-1', what, fix }[]
      askAnswers: selected?.ask_answers ?? {}, // { define|source|verify: { text, why, src } }

      block: selected?.block ?? null, // hard stop: { title, body, meta }
      lockedBy: selected?.locked_by ?? null, // { who, since }
      routed: selected?.routed ?? null, // { team, at }

      documents: document ?? [], // ApiDocument[]: pages + check groups
      state: selected?.review_state ?? undefined // saved ReviewState, if any
    }),
    [selected, document]
  )
  /* ===================================================================== */

  /* Reviewer name from the login token (shown in "Confirmed by" / "Approved by"). */
  const [reviewer, setReviewer] = useState('')
  useEffect(() => {
    try {
      const t: any = token ? decodeToken(token) : null
      setReviewer(t?.loginId || t?.userCode || '')
    } catch (e) {
      setReviewer('')
    }
  }, [token])

  /* Called on every attorney action (open, confirm, reject, approve, sign, value edit).
     TODO: write the action or the new review state back to context if needed. */
  const onAction = useCallback(
    (_action: string, _payload: any, _state: ReviewState) => {},
    []
  )
  const onReload = useCallback(() => {}, [])

  /* Skeleton until the account and its documents are in context. */
  if (!accountNo || !data.documents?.length) return <ReviewSkeleton />
  return (
    <ReviewView
      key={accountNo}
      data={data}
      account={account}
      reviewer={reviewer}
      onAction={onAction}
      onReload={onReload}
    />
  )
}
export default CodeFileForNotFound
