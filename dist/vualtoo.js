/*! Vualtoo v0.4.6 | development | Heirema | SPDX-License-Identifier: MPL-2.0 AND CC0-1.0
 * Corresponding source: https://vualtoo.com/downloads/vualtoo-0.4.6-source.zip (also source/README.md in the complete kit).
 */
(function() {
    const BUILD_EDITION = "development";
    const LAUNCHER_SVG = '<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path fill-rule="evenodd" clip-rule="evenodd" d="M9.29285 9.29289C9.68337 8.90237 10.3165 8.90237 10.7071 9.29289L15.1478 13.7337C17.7562 12.6798 20.7209 12 24 12C32.8659 12 39.4335 16.97 42.8736 20.8642C44.4683 22.6695 44.4683 25.3305 42.8736 27.1358C41.0337 29.2186 38.2991 31.6092 34.7966 33.3825L38.7071 37.2929C39.0976 37.6834 39.0976 38.3166 38.7071 38.7071C38.3165 39.0976 37.6834 39.0976 37.2928 38.7071L32.8521 34.2663C30.2437 35.3202 27.279 36 24 36C15.134 36 8.56639 31.03 5.12635 27.1358C3.53161 25.3305 3.53161 22.6695 5.12635 20.8642C6.96626 18.7814 9.70085 16.3908 13.2033 14.6175L9.29285 10.7071C8.90232 10.3166 8.90232 9.68342 9.29285 9.29289ZM10.0256 19C10.925 18.2984 11.9177 17.6195 12.9981 17L13 17H15.5857L17.5857 19L10.0256 19ZM7.77526 20.9747C7.35889 21.3853 6.97521 21.7921 6.62527 22.1883C6.40609 22.4364 6.23875 22.7112 6.12326 23L21.5857 23L19.5857 21L7.99996 21C7.92269 21 7.84748 20.9912 7.77526 20.9747ZM6.62527 25.8117C6.40609 25.5636 6.23875 25.2888 6.12326 25L23.5857 25L25.5857 27H7.99996C7.9227 27 7.84748 27.0088 7.77526 27.0253C7.35889 26.6147 6.97521 26.2079 6.62527 25.8117ZM10.0256 29C10.925 29.7016 11.9177 30.3805 12.9981 31L13 31L29.5857 31L27.5857 29H10.0256ZM24 34C21.6707 34 19.5094 33.6233 17.5357 33L30.4642 33C28.4905 33.6233 26.3292 34 24 34ZM28.8907 27.4765L31.7432 30.3291C34.9701 26.3907 34.7345 20.5697 31.0491 16.9071C27.3786 13.2593 21.5886 13.0467 17.6709 16.2568L20.5234 19.1092C21.5042 18.4108 22.7041 18 23.9999 18C24.9262 18 25.8035 18.2099 26.5868 18.5848C26.2243 18.9468 26 19.4472 26 20C26 21.1046 26.8954 22 28 22C28.5528 22 29.0532 21.7757 29.4152 21.4132C29.79 22.1965 29.9999 23.0737 29.9999 24C29.9999 25.2958 29.5891 26.4957 28.8907 27.4765ZM33.1633 31.7492L33.3012 31.8871C36.8093 30.2338 39.5504 27.8768 41.3746 25.8117C42.3013 24.7628 42.3013 23.2372 41.3746 22.1883C39.4757 20.0386 36.5832 17.5726 32.8664 15.9134C36.9407 20.3733 37.0444 27.17 33.1633 31.7492Z" fill="currentColor"/>\n</svg>\n';
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    /* Portage de la référence fournie. SHA-256 original: 6a223d53565f391ee033d09fc01bc4cd2ec80ceb093b4c64302175a5e694a7fc */    (function() {
        window.__VUALTOO_ENGINES = window.__VUALTOO_ENGINES || {};
        window.__VUALTOO_ENGINES.full = {
            css: ':root{--vualtoo-offset:132px}#vualtoo-bar{position:fixed!important;top:0!important;left:0!important;right:0!important;width:100vw!important;z-index:999999!important;background:#ececec!important;border-bottom:1px solid #bdbdbd!important;font-family:Arial,sans-serif!important;box-shadow:0 2px 5px rgba(0,0,0,.12)!important;display:none;box-sizing:border-box!important}\r\n#vualtoo-top{height:48px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;padding:0 12px!important;background:#f4f4f4!important;box-sizing:border-box!important}\r\n#vualtoo-left,#vualtoo-center,#vualtoo-right{display:flex!important;align-items:center!important}#vualtoo-left{gap:10px!important;min-width:200px!important;flex:0 0 auto!important}#vualtoo-center{flex:1!important;justify-content:center!important}#vualtoo-right{gap:6px!important;justify-content:flex-end!important;min-width:220px!important;flex:0 0 auto!important}\r\n#vualtoo-brand{display:flex!important;flex-direction:column!important;line-height:1.05!important}#vualtoo-logo{font-size:20px!important;font-weight:700!important;color:#333!important}#vualtoo-version{font-size:10px!important;font-weight:400!important;color:#555!important;margin-top:2px!important}.vualtoo-tabs{display:flex!important;gap:2px!important}\r\n.vualtoo-tab{height:38px!important;min-width:145px!important;background:#d5d5d5!important;border:none!important;border-radius:8px 8px 0 0!important;font-size:16px!important;font-weight:700!important;cursor:pointer!important;color:#000!important}\r\n.vualtoo-tab.active,.vualtoo-tool.active,.vualtoo-head-btn.active{background:#dce9ff!important;border-color:#4d79d8!important}.vualtoo-head-btn,.vualtoo-tool{height:32px!important;padding:0 14px!important;background:#fff!important;border:1px solid #777!important;color:#000!important;font-size:14px!important;font-weight:700!important;cursor:pointer!important;box-sizing:border-box!important}\r\n#vualtoo-panels{background:#fff!important;padding:10px!important;border-top:1px solid #cfcfcf!important;display:flex!important;justify-content:center!important;min-height:48px!important;box-sizing:border-box!important}.vualtoo-panel{display:none!important;gap:8px!important;justify-content:center!important;flex-wrap:wrap!important}.vualtoo-panel.active{display:flex!important}\r\n#vualtoo-switch{width:56px!important;height:24px!important;background:#000!important;border:1px solid #111!important;position:relative!important;cursor:pointer!important;box-sizing:border-box!important;flex:0 0 auto!important}\r\n#vualtoo-switch:before{content:\'On\';position:absolute!important;left:2px!important;top:2px!important;width:30px!important;height:18px!important;background:#0c0!important;color:#fff!important;font-size:12px!important;font-weight:700!important;display:flex!important;align-items:center!important;justify-content:center!important}\r\nbody.vualtoo-disabled #vualtoo-switch:before{content:\'Off\';left:22px!important;background:#666!important}\r\n#vualtoo-bar-style{width:22px!important;min-width:22px!important;height:22px!important;min-height:22px!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;color:transparent!important;font-size:0!important;line-height:0!important;box-shadow:none!important;display:flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;cursor:pointer!important}\r\n#vualtoo-bar-style:after{content:"";display:block!important;width:12px!important;height:12px!important;border:1px solid #000!important;border-radius:50%!important;background:#fff!important;box-sizing:border-box!important}\r\n#vualtoo-bar-style[data-vualtoo-bar-style="1"]:after{background:linear-gradient(90deg,#000 0 50%,#fff 50% 100%)!important}#vualtoo-bar-style[data-vualtoo-bar-style="2"]:after{background:#000!important}\r\n#vualtoo-bar-style:focus{outline:2px solid #1e90ff!important;outline-offset:1px!important}#vualtoo-bar-style:hover:after{box-shadow:0 0 0 2px #bbb!important}\r\n#vualtoo-bar.vualtoo-bar-style-1{background:#ececec!important;border-bottom:2px solid #777!important}#vualtoo-bar.vualtoo-bar-style-1 #vualtoo-top{height:54px!important;background:#f4f4f4!important}#vualtoo-bar.vualtoo-bar-style-1 #vualtoo-panels{min-height:56px!important;padding:12px!important}\r\n#vualtoo-bar.vualtoo-bar-style-1 #vualtoo-right,#vualtoo-bar.vualtoo-bar-style-1 .vualtoo-panel{gap:9px!important}#vualtoo-bar.vualtoo-bar-style-1 .vualtoo-tool,#vualtoo-bar.vualtoo-bar-style-1 .vualtoo-head-btn{height:38px!important;font-size:16px!important;padding:0 16px!important}#vualtoo-bar.vualtoo-bar-style-1 .vualtoo-tab{height:42px!important;min-width:155px!important;font-size:17px!important}\r\n#vualtoo-bar.vualtoo-bar-style-2{background:#fff!important;color:#000!important;border-bottom:3px solid #000!important;box-shadow:0 2px 8px rgba(0,0,0,.25)!important}#vualtoo-bar.vualtoo-bar-style-2 #vualtoo-top{height:60px!important;background:#fff!important}#vualtoo-bar.vualtoo-bar-style-2 #vualtoo-panels{background:#fff!important;border-top:2px solid #000!important;min-height:66px!important;padding:14px!important}\r\n#vualtoo-bar.vualtoo-bar-style-2 #vualtoo-right,#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-panel{gap:10px!important}#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tool,#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-head-btn{height:44px!important;font-size:18px!important;padding:0 18px!important;background:#fff!important;color:#000!important;border:2px solid #000!important}\r\n#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tab{height:48px!important;min-width:170px!important;font-size:19px!important;background:#fff!important;color:#000!important;border:2px solid #000!important;border-bottom:0!important}#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tool.active,#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-head-btn.active,#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tab.active{background:#000!important;color:#fff!important;border-color:#000!important}\r\nbody.vualtoo-dark #vualtoo-bar.vualtoo-bar-style-1,body.vualtoo-light #vualtoo-bar.vualtoo-bar-style-1{background:#ececec!important;color:#000!important;border-bottom:2px solid #777!important}body.vualtoo-dark #vualtoo-bar.vualtoo-bar-style-2,body.vualtoo-light #vualtoo-bar.vualtoo-bar-style-2{background:#fff!important;color:#000!important;border-bottom:3px solid #000!important}\r\nbody.vualtoo-dark #vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tool,body.vualtoo-light #vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tool,body.vualtoo-dark #vualtoo-bar.vualtoo-bar-style-2 .vualtoo-head-btn,body.vualtoo-light #vualtoo-bar.vualtoo-bar-style-2 .vualtoo-head-btn{background:#fff!important;color:#000!important;border:2px solid #000!important}\r\nbody.vualtoo-dark #vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tool.active,body.vualtoo-light #vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tool.active,body.vualtoo-dark #vualtoo-bar.vualtoo-bar-style-2 .vualtoo-head-btn.active,body.vualtoo-light #vualtoo-bar.vualtoo-bar-style-2 .vualtoo-head-btn.active{background:#000!important;color:#fff!important;border-color:#000!important}\r\nbody.vualtoo-disabled .vualtoo-tool{opacity:.45!important;pointer-events:none!important}body.vualtoo-open{padding-top:0!important;overflow:hidden!important}\r\nbody.vualtoo-open>[data-vualtoo-host].vualtoo-target-root{position:fixed!important;top:var(--vualtoo-offset)!important;left:0!important;right:0!important;bottom:0!important;width:100%!important;height:auto!important;max-height:none!important;margin:0!important;overflow-y:auto!important;overflow-x:hidden!important;transform:none!important;box-sizing:border-box!important;-webkit-overflow-scrolling:touch!important}#vualtoo-version-line{display:flex!important;align-items:center!important;justify-content:center!important;gap:4px!important;}\r\n#vualtoo-persist-ico{display:inline-block!important;width:14px!important;height:14px!important;min-width:14px!important;min-height:14px!important;background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCA2NCA2NCc+CiAgPGRlZnM+CiAgICA8c3R5bGU+CiAgICAgIC5ne2ZpbGw6IzBCOEEyQTtzdHJva2U6IzBCOEEyQTtzdHJva2Utd2lkdGg6MjtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmR9CiAgICAgIC5ue2ZpbGw6bm9uZTtzdHJva2U6IzBCOEEyQTtzdHJva2Utd2lkdGg6NDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmR9CiAgICA8L3N0eWxlPgogIDwvZGVmcz4KICA8cGF0aCBjbGFzcz0nbicgZD0nTTE5IDEwYTI0IDI0IDAgMCAxIDI2IDUnLz4KICA8cGF0aCBjbGFzcz0nZycgZD0nTTQ1IDEwbDYgMS0zIDZ6Jy8+CiAgPHBhdGggY2xhc3M9J24nIGQ9J001NSAyM2EyNCAyNCAwIDAgMS02IDI2Jy8+CiAgPHBhdGggY2xhc3M9J2cnIGQ9J001NiA0N2wtNSA0LTMtNnonLz4KICA8cGF0aCBjbGFzcz0nbicgZD0nTTE5IDU0YTI0IDI0IDAgMCAxLTEwLTI0Jy8+CiAgPHBhdGggY2xhc3M9J2cnIGQ9J00xMCAyNGw0LTUgNCA1eicvPgogIDxnIGNsYXNzPSdnJz4KICAgIDxjaXJjbGUgY3g9JzMyJyBjeT0nMzInIHI9JzgnIGZpbGw9J25vbmUnLz4KICAgIDxwYXRoIGQ9J00zMCAxNmg0bDEgNWExMyAxMyAwIDAgMSA0IDJsNS0yIDIgMy00IDRhMTMgMTMgMCAwIDEgMCA0bDQgNC0yIDMtNS0yYTEzIDEzIDAgMCAxLTQgMmwtMSA1aC00bC0xLTVhMTMgMTMgMCAwIDEtNC0ybC01IDItMi0zIDQtNGExMyAxMyAwIDAgMSAwLTRsLTQtNCAyLTMgNSAyYTEzIDEzIDAgMCAxIDQtMnonIGZpbGw9J25vbmUnLz4KICA8L2c+Cjwvc3ZnPgo=);background-repeat:no-repeat!important;background-position:center center!important;background-size:contain!important;visibility:hidden!important;opacity:0!important;}\r\n#vualtoo-persist-ico.vualtoo-on{visibility:visible!important;opacity:1!important;}body.vualtoo-bold .vualtoo-target-root,body.vualtoo-bold .vualtoo-target-root *{font-weight:700!important}body.vualtoo-font .vualtoo-target-root,body.vualtoo-font .vualtoo-target-root *{font-family:Verdana,sans-serif!important}body.vualtoo-line .vualtoo-target-root,body.vualtoo-line .vualtoo-target-root *{line-height:1.8!important}body.vualtoo-uppercase .vualtoo-target-root,body.vualtoo-uppercase .vualtoo-target-root *{text-transform:uppercase!important}\r\nbody.vualtoo-dark .vualtoo-target-root{background-color:#000!important;color:#fff!important;font-weight:bold!important;border-color:#fff!important}body.vualtoo-dark .vualtoo-target-root *:not(img):not(svg):not(canvas):not(video):not(iframe){background-color:#000!important;color:#fff!important;font-weight:bold!important;border-color:#fff!important}body.vualtoo-light .vualtoo-target-root{background-color:#fff!important;color:#000!important;font-weight:bold!important;border-color:#000!important}body.vualtoo-light .vualtoo-target-root *:not(img):not(svg):not(canvas):not(video):not(iframe){background-color:#fff!important;color:#000!important;font-weight:bold!important;border-color:#000!important}\r\nbody.vualtoo-dark .vualtoo-target-root img,body.vualtoo-light .vualtoo-target-root img,body.vualtoo-dark .vualtoo-target-root svg,body.vualtoo-light .vualtoo-target-root svg,body.vualtoo-dark .vualtoo-target-root canvas,body.vualtoo-light .vualtoo-target-root canvas{background-color:transparent!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-dark .vualtoo-target-root [style*="background-image"],body.vualtoo-light .vualtoo-target-root [style*="background-image"],body.vualtoo-dark .vualtoo-target-root button[style*="background-image"],body.vualtoo-light .vualtoo-target-root button[style*="background-image"],body.vualtoo-dark .vualtoo-target-root table[style*="background-image"],body.vualtoo-light .vualtoo-target-root table[style*="background-image"]{background-color:transparent!important;background-repeat:no-repeat!important;background-position:center center!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-dark .vualtoo-target-root .BTN-Defaut[style*="background-image"],body.vualtoo-light .vualtoo-target-root .BTN-Defaut[style*="background-image"],body.vualtoo-dark .vualtoo-target-root .wblien[style*="background-image"],body.vualtoo-light .vualtoo-target-root .wblien[style*="background-image"]{background-color:transparent!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-dark .vualtoo-target-root button:not([style*="background-image"]),body.vualtoo-dark .vualtoo-target-root input:not([type="hidden"]):not([type="image"]),body.vualtoo-dark .vualtoo-target-root textarea,body.vualtoo-dark .vualtoo-target-root select{background-color:#000!important;color:#fff!important;border-color:#fff!important;font-weight:bold!important}\r\nbody.vualtoo-light .vualtoo-target-root button:not([style*="background-image"]),body.vualtoo-light .vualtoo-target-root input:not([type="hidden"]):not([type="image"]),body.vualtoo-light .vualtoo-target-root textarea,body.vualtoo-light .vualtoo-target-root select{background-color:#fff!important;color:#000!important;border-color:#000!important;font-weight:bold!important}\r\nbody.vualtoo-dark .vualtoo-target-root a,body.vualtoo-dark .vualtoo-target-root a *{color:#fff!important}body.vualtoo-light .vualtoo-target-root a,body.vualtoo-light .vualtoo-target-root a *{color:#000!important}body.vualtoo-focus *:focus{outline:4px solid #f00!important;outline-offset:2px!important}\r\nbody.vualtoo-light .vualtoo-target-root img,body.vualtoo-light .vualtoo-target-root svg,body.vualtoo-light .vualtoo-target-root canvas,body.vualtoo-light .vualtoo-target-root input[type="image"],body.vualtoo-light .vualtoo-target-root button[style*="background-image"],body.vualtoo-light .vualtoo-target-root table[style*="background-image"],body.vualtoo-light .vualtoo-target-root .BTN-Defaut[style*="background-image"],body.vualtoo-light .vualtoo-target-root .wblien[style*="background-image"],body.vualtoo-light .vualtoo-target-root .vualtoo-bg-img,body.vualtoo-light .vualtoo-target-root .vualtoo-bg-profil,body.vualtoo-light .vualtoo-target-root .vualtoo-bg-watoo{border:1px solid #000!important;box-sizing:border-box!important}\r\nbody.vualtoo-dark .vualtoo-target-root img,body.vualtoo-dark .vualtoo-target-root svg,body.vualtoo-dark .vualtoo-target-root canvas,body.vualtoo-dark .vualtoo-target-root input[type="image"],body.vualtoo-dark .vualtoo-target-root button[style*="background-image"],body.vualtoo-dark .vualtoo-target-root table[style*="background-image"],body.vualtoo-dark .vualtoo-target-root .BTN-Defaut[style*="background-image"],body.vualtoo-dark .vualtoo-target-root .wblien[style*="background-image"],body.vualtoo-dark .vualtoo-target-root .vualtoo-bg-img,body.vualtoo-dark .vualtoo-target-root .vualtoo-bg-profil,body.vualtoo-dark .vualtoo-target-root .vualtoo-bg-watoo{border:1px solid #fff!important;box-sizing:border-box!important}\r\nbody.vualtoo-light #vualtoo-column-reader img,body.vualtoo-light #vualtoo-column-reader svg,body.vualtoo-light #vualtoo-column-reader canvas,body.vualtoo-light #vualtoo-column-reader input[type="image"],body.vualtoo-light #vualtoo-column-reader button[style*="background-image"],body.vualtoo-light #vualtoo-column-reader table[style*="background-image"],body.vualtoo-light #vualtoo-column-reader .BTN-Defaut[style*="background-image"],body.vualtoo-light #vualtoo-column-reader .wblien[style*="background-image"]{border:1px solid #000!important;box-sizing:border-box!important}\r\nbody.vualtoo-dark #vualtoo-column-reader img,body.vualtoo-dark #vualtoo-column-reader svg,body.vualtoo-dark #vualtoo-column-reader canvas,body.vualtoo-dark #vualtoo-column-reader input[type="image"],body.vualtoo-dark #vualtoo-column-reader button[style*="background-image"],body.vualtoo-dark #vualtoo-column-reader table[style*="background-image"],body.vualtoo-dark #vualtoo-column-reader .BTN-Defaut[style*="background-image"],body.vualtoo-dark #vualtoo-column-reader .wblien[style*="background-image"]{border:1px solid #fff!important;box-sizing:border-box!important}#vualtoo-reading-mask{position:fixed!important;left:0!important;right:0!important;top:40%;height:110px!important;background:transparent!important;border-top:4px solid #005fcc!important;border-bottom:4px solid #005fcc!important;box-shadow:0 -9999px 0 9999px rgba(0,0,0,.12),0 9999px 0 9999px rgba(0,0,0,.12),inset 0 0 0 2px rgba(255,255,255,.85),0 0 12px rgba(0,0,0,.35)!important;pointer-events:none!important;display:none;z-index:999998!important}\r\nbody.vualtoo-mask-active #vualtoo-reading-mask{display:block!important}\r\n#vualtoo-reading-ruler{position:fixed!important;left:0!important;right:0!important;height:4px!important;background:#005fcc!important;box-shadow:0 -8px 0 #fff,0 8px 0 #fff!important;pointer-events:none!important;display:none!important;z-index:999998!important}\r\nbody.vualtoo-ruler-active #vualtoo-reading-ruler{display:block!important}\r\n#vualtoo-zebra-overlay{position:fixed!important;left:0!important;right:0!important;top:0!important;bottom:0!important;pointer-events:none!important;z-index:999997!important;display:none;background:none!important}\r\nbody.vualtoo-zebra #vualtoo-zebra-overlay{display:block!important}\r\n.vualtoo-zebra-line-overlay{position:fixed!important;pointer-events:none!important;background:rgba(0,87,255,.13)!important;border-radius:2px!important}\r\nbody.vualtoo-dark .vualtoo-zebra-line-overlay{background:rgba(255,255,0,.18)!important}.vualtoo-scroll-proxy{position:fixed!important;width:44px!important;z-index:999996!important;background:#f4f4f4!important;border:2px solid #555!important;border-radius:12px!important;box-shadow:0 2px 8px rgba(0,0,0,.25)!important;touch-action:none!important;box-sizing:border-box!important}\r\n.vualtoo-scroll-proxy-track{position:absolute!important;left:7px!important;right:7px!important;top:7px!important;bottom:7px!important;background:#ddd!important;border-radius:10px!important}\r\n.vualtoo-scroll-proxy-thumb{position:absolute!important;left:7px!important;right:7px!important;background:#222!important;border-radius:9px!important;min-height:56px!important;border:2px solid #fff!important;box-sizing:border-box!important}\r\n.vualtoo-scroll-proxy-thumb:after{content:\'\\2630\';position:absolute!important;left:0!important;right:0!important;top:50%!important;transform:translateY(-50%)!important;color:#fff!important;text-align:center!important;font-weight:700!important;font-size:18px!important}#vualtoo-magnifier{position:fixed!important;width:clamp(260px,18vw,380px)!important;height:clamp(190px,13vw,280px)!important;border:3px solid #000!important;border-radius:10px!important;overflow:hidden!important;display:none;pointer-events:none!important;z-index:999998!important;background:#fff!important;box-shadow:0 2px 10px rgba(0,0,0,.35)!important;will-change:transform!important;contain:layout paint!important}\r\n#vualtoo-magnifier-content{position:absolute!important;left:0!important;top:0!important;transform-origin:0 0!important;background:#fff!important;pointer-events:none!important;min-width:100vw!important;min-height:100vh!important;will-change:transform!important}\r\n#vualtoo-magnifier-content *{pointer-events:none!important}\r\n#vualtoo-loupe-page{position:relative!important;box-sizing:border-box!important;background:#fff!important}\r\nbody.vualtoo-loupe #vualtoo-magnifier{display:block!important}\r\n[data-vualtoo-loupe-clone="1"]{pointer-events:none!important}#vualtoo-help-overlay{position:fixed!important;left:0!important;right:0!important;top:0!important;bottom:0!important;background:rgba(0,0,0,.35)!important;z-index:1000000!important;display:none;align-items:center!important;justify-content:center!important;font-family:Arial,sans-serif!important}\r\nbody.vualtoo-help-open #vualtoo-help-overlay{display:flex!important}\r\n#vualtoo-help-box{width:min(780px,92vw)!important;max-height:86vh!important;overflow:auto!important;background:#fff!important;color:#111!important;border:2px solid #333!important;box-shadow:0 8px 30px rgba(0,0,0,.4)!important;border-radius:8px!important;padding:20px 24px!important;line-height:1.35!important}\r\n#vualtoo-help-box h2{margin:0 0 14px 0!important;font-size:22px!important;color:#000!important}\r\n#vualtoo-help-box h3{margin:16px 0 6px 0!important;font-size:16px!important;color:#000!important}\r\n#vualtoo-help-box p{margin:0 0 10px 0!important}\r\n#vualtoo-help-box ul{margin:4px 0 10px 22px!important;padding:0!important}\r\n#vualtoo-help-box li{margin:4px 0!important}\r\n#vualtoo-help-close{margin-top:14px!important;height:34px!important;padding:0 18px!important;background:#fff!important;border:1px solid #555!important;font-weight:700!important;cursor:pointer!important}\r\n#vualtoo-help-content{min-height:40px!important}body.vualtoo-column.vualtoo-open>[data-vualtoo-host].vualtoo-target-root{opacity:0!important;pointer-events:none!important}\r\nbody.vualtoo-column:not(.vualtoo-open)>[data-vualtoo-host].vualtoo-target-root{opacity:1!important;pointer-events:auto!important}\r\nbody.vualtoo-column:not(.vualtoo-open) #vualtoo-column-reader{display:none!important}\r\n#vualtoo-column-reader{position:fixed!important;left:0!important;right:0!important;top:var(--vualtoo-offset)!important;bottom:0!important;z-index:999994!important;overflow-y:auto!important;overflow-x:hidden!important;box-sizing:border-box!important;padding:20px 28px!important;background:#fff!important;color:#111!important}\r\n#vualtoo-column-flow{column-count:2!important;column-gap:48px!important;column-rule:1px solid #d1d5db!important;column-fill:balance!important;width:100%!important;max-width:1280px!important;margin:0 auto!important;box-sizing:border-box!important}\r\n#vualtoo-column-reader .vualtoo-column-item{display:block!important;max-width:100%!important;box-sizing:border-box!important;margin:0 0 16px 0!important;white-space:normal!important;color:inherit!important;background:transparent!important}\r\n#vualtoo-column-reader .vualtoo-column-item *{max-width:100%!important;box-sizing:border-box!important;white-space:normal!important;position:static!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;margin-left:0!important;margin-top:0!important;transform:none!important}\r\n#vualtoo-column-reader h1,#vualtoo-column-reader h2,#vualtoo-column-reader h3,#vualtoo-column-reader h4{break-after:avoid!important;page-break-after:avoid!important}\r\n#vualtoo-column-reader table,#vualtoo-column-reader nav,#vualtoo-column-reader blockquote,#vualtoo-column-reader form{break-inside:avoid!important;page-break-inside:avoid!important}\r\n#vualtoo-column-reader table{width:100%!important;border-collapse:collapse!important;table-layout:auto!important;overflow:auto!important}\r\n#vualtoo-column-reader img,#vualtoo-column-reader svg,#vualtoo-column-reader canvas{max-width:100%!important;height:auto!important;break-inside:avoid!important}\r\n#vualtoo-column-reader input:not([type="hidden"]),#vualtoo-column-reader textarea,#vualtoo-column-reader select{width:100%!important;max-width:100%!important;box-sizing:border-box!important}\r\n#vualtoo-column-reader .vualtoo-column-table{break-inside:avoid!important;page-break-inside:avoid!important;overflow:auto!important}\r\nbody.vualtoo-bold #vualtoo-column-reader,body.vualtoo-bold #vualtoo-column-reader *{font-weight:700!important}\r\nbody.vualtoo-font #vualtoo-column-reader,body.vualtoo-font #vualtoo-column-reader *{font-family:Verdana,sans-serif!important}\r\nbody.vualtoo-line #vualtoo-column-reader,body.vualtoo-line #vualtoo-column-reader *{line-height:1.8!important}\r\nbody.vualtoo-uppercase #vualtoo-column-reader,body.vualtoo-uppercase #vualtoo-column-reader *{text-transform:uppercase!important}\r\nbody.vualtoo-dark #vualtoo-column-reader{background-color:#000!important;color:#fff!important;border-color:#fff!important}\r\nbody.vualtoo-light #vualtoo-column-reader{background-color:#fff!important;color:#000!important;border-color:#000!important}\r\nbody.vualtoo-dark #vualtoo-column-reader *:not(img):not(svg):not(canvas):not(video):not(iframe):not(object):not(embed):not(.vualtoo-bg-img):not(.vualtoo-bg-profil):not([style*="background-image"]){background-color:#000!important;color:#fff!important;border-color:#fff!important}\r\nbody.vualtoo-light #vualtoo-column-reader *:not(img):not(svg):not(canvas):not(video):not(iframe):not(object):not(embed):not(.vualtoo-bg-img):not(.vualtoo-bg-profil):not([style*="background-image"]){background-color:#fff!important;color:#000!important;border-color:#000!important}\r\nbody.vualtoo-dark #vualtoo-column-reader [style*="background-image"],body.vualtoo-light #vualtoo-column-reader [style*="background-image"],body.vualtoo-dark #vualtoo-column-reader img,body.vualtoo-light #vualtoo-column-reader img,body.vualtoo-dark #vualtoo-column-reader svg,body.vualtoo-light #vualtoo-column-reader svg,body.vualtoo-dark #vualtoo-column-reader canvas,body.vualtoo-light #vualtoo-column-reader canvas{background-color:transparent!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-dark #vualtoo-column-reader .vualtoo-bg-profil{background-color:#000!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:contain!important;border:2px solid #fff!important;border-radius:0!important;outline:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-light #vualtoo-column-reader .vualtoo-bg-profil{background-color:#fff!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:contain!important;border:2px solid #000!important;border-radius:0!important;outline:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-dark #vualtoo-column-reader button:not([style*="background-image"]):not(.vualtoo-bg-img):not(.vualtoo-bg-profil),body.vualtoo-dark #vualtoo-column-reader input:not([type="hidden"]):not([type="image"]),body.vualtoo-dark #vualtoo-column-reader textarea,body.vualtoo-dark #vualtoo-column-reader select{background-color:#000!important;color:#fff!important;border-color:#fff!important;font-weight:bold!important}\r\nbody.vualtoo-light #vualtoo-column-reader button:not([style*="background-image"]):not(.vualtoo-bg-img):not(.vualtoo-bg-profil),body.vualtoo-light #vualtoo-column-reader input:not([type="hidden"]):not([type="image"]),body.vualtoo-light #vualtoo-column-reader textarea,body.vualtoo-light #vualtoo-column-reader select{background-color:#fff!important;color:#000!important;border-color:#000!important;font-weight:bold!important}\r\nbody.vualtoo-dark #vualtoo-column-reader a,body.vualtoo-dark #vualtoo-column-reader a *{color:#fff!important}\r\nbody.vualtoo-light #vualtoo-column-reader a,body.vualtoo-light #vualtoo-column-reader a *{color:#000!important}\r\nbody.vualtoo-focus #vualtoo-column-reader:focus,body.vualtoo-focus #vualtoo-column-reader *:focus,body.vualtoo-focus #vualtoo-column-reader:focus-visible,body.vualtoo-focus #vualtoo-column-reader *:focus-visible{outline:4px solid #f00!important;outline-offset:2px!important;box-shadow:0 0 0 3px #f00!important}\r\nbody.vualtoo-focus #vualtoo-column-reader .vualtoo-col-focus{outline:4px solid #f00!important;outline-offset:2px!important;box-shadow:0 0 0 3px #f00!important;background-color:rgba(255,0,0,.12)!important}\r\nbody.vualtoo-scrollbar #vualtoo-column-reader::-webkit-scrollbar{width:24px!important;height:24px!important}\r\nbody.vualtoo-scrollbar #vualtoo-column-reader{scrollbar-width:auto!important}\r\n@media(max-width:900px){#vualtoo-column-flow{column-count:1!important;column-rule:none!important}}body.vualtoo-bold #vualtoo-bar,body.vualtoo-font #vualtoo-bar,body.vualtoo-line #vualtoo-bar,body.vualtoo-uppercase #vualtoo-bar,body.vualtoo-dark #vualtoo-bar,body.vualtoo-light #vualtoo-bar{background:#ececec!important;color:#000!important;border-bottom:1px solid #bdbdbd!important;font-family:Arial,sans-serif!important;font-weight:400!important;line-height:normal!important;text-transform:none!important;box-shadow:0 2px 5px rgba(0,0,0,.12)!important;filter:none!important;text-shadow:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-bold #vualtoo-bar *,body.vualtoo-font #vualtoo-bar *,body.vualtoo-line #vualtoo-bar *,body.vualtoo-uppercase #vualtoo-bar *,body.vualtoo-dark #vualtoo-bar *,body.vualtoo-light #vualtoo-bar *{font-family:Arial,sans-serif!important;line-height:normal!important;text-transform:none!important;filter:none!important;text-shadow:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-dark #vualtoo-bar .vualtoo-tool,body.vualtoo-light #vualtoo-bar .vualtoo-tool,body.vualtoo-dark #vualtoo-bar .vualtoo-head-btn,body.vualtoo-light #vualtoo-bar .vualtoo-head-btn{background:#fff!important;color:#000!important;border-color:#777!important;font-weight:700!important}\r\nbody.vualtoo-dark #vualtoo-bar .vualtoo-tool.active,body.vualtoo-light #vualtoo-bar .vualtoo-tool.active,body.vualtoo-dark #vualtoo-bar .vualtoo-head-btn.active,body.vualtoo-light #vualtoo-bar .vualtoo-head-btn.active{background:#dce9ff!important;color:#000!important;border-color:#4d79d8!important}\r\nbody.vualtoo-focus #vualtoo-bar *:focus{outline:3px solid #1e90ff!important;outline-offset:1px!important}\r\nhtml body #dwwC1,html body.vualtoo-dark #dwwC1,html body.vualtoo-light #dwwC1{display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;z-index:1000002!important;width:45px!important;height:45px!important;min-width:45px!important;min-height:45px!important}\r\nhtml body #dwwC1{padding:0!important;margin:0!important;border:0!important;outline:0!important;box-sizing:border-box!important;overflow:hidden!important;box-shadow:inset 0 0 0 1px #000!important;background-color:#fff!important;background-image:var(--vualtoo-btn-img)!important;background-repeat:no-repeat!important}\r\nhtml body #dwwC1{background-position:center center!important;background-size:90% 90%!important;color:transparent!important;font-size:0!important;line-height:0!important;filter:none!important;text-shadow:none!important;mix-blend-mode:normal!important}\r\nhtml body #bzC1,html body #tzC1{border:0!important;outline:0!important;box-shadow:none!important;background:transparent!important;background-color:transparent!important;background-image:none!important;color:transparent!important;font-size:0!important;line-height:0!important;filter:none!important;text-shadow:none!important;mix-blend-mode:normal!important}\r\nhtml body #dwwC1 table,html body #dwwC1 tbody,html body #dwwC1 tr,html body #dwwC1 td{background:transparent!important;background-color:transparent!important;background-image:none!important;border:0!important;outline:0!important;box-shadow:none!important;color:transparent!important}\r\nhtml body #C1,html body.vualtoo-dark #C1,html body.vualtoo-light #C1{display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;width:45px!important;height:45px!important;min-width:45px!important;min-height:45px!important;padding:0!important;margin:0!important;border:0!important;outline:0!important}\r\nhtml body #C1,html body.vualtoo-dark #C1,html body.vualtoo-light #C1{box-sizing:border-box!important;box-shadow:inset 0 0 0 1px #000!important;background-color:#fff!important;background-image:var(--vualtoo-btn-img)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:90% 90%!important;cursor:pointer!important}\r\nhtml body #C1,html body.vualtoo-dark #C1,html body.vualtoo-light #C1{color:transparent!important;font-size:0!important;line-height:0!important;text-transform:none!important;filter:none!important;text-shadow:none!important;mix-blend-mode:normal!important;-webkit-appearance:none!important;appearance:none!important}\r\nhtml body.vualtoo-open #dwwC1,html body.vualtoo-open #bzC1,html body.vualtoo-open #tzC1,html body.vualtoo-open #C1,html body .vualtoo-btn-hidden{visibility:hidden!important;opacity:0!important;pointer-events:none!important}:root{--vualtoo-img-n:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iNiIgZmlsbD0iIzAwMCIvPjwvc3ZnPg==)}\r\n:root{--vualtoo-img-c:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHJlY3QgeD0iNiIgeT0iNiIgd2lkdGg9IjEyIiBoZWlnaHQ9IjEyIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMyIvPjwvc3ZnPg==)}\r\n:root{--vualtoo-img-f:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHJlY3QgeD0iNiIgeT0iNiIgd2lkdGg9IjYiIGhlaWdodD0iMTIiIGZpbGw9IiMwMDAiLz48cmVjdCB4PSIxMiIgeT0iNiIgd2lkdGg9IjYiIGhlaWdodD0iMTIiIGZpbGw9IiNmZmYiLz48cmVjdCB4PSI2IiB5PSI2IiB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+)}\r\n#vualtoo-right{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:flex-end!important;gap:6px!important;overflow:visible!important}\r\nbody.vualtoo-body-offset #vualtoo-right{justify-content:flex-start!important;gap:6px!important;overflow:visible!important;white-space:nowrap!important}\r\n#vualtoo-contrast-cell,.vualtoo-contrast-cell{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;box-sizing:border-box!important;overflow:visible!important;flex:0 0 auto!important;margin:0!important;transform:none!important;position:relative!important;left:auto!important;right:auto!important}\r\n#vualtoo-contrast-cell{height:40px!important;min-width:90px!important;width:90px!important;max-width:90px!important}\r\n#vualtoo-contrast-cell>.vualtoo-btn,#vualtoo-contrast-cell #vualtoo-contrast{width:100%!important;height:38px!important;min-height:38px!important;box-sizing:border-box!important;margin:0!important;white-space:nowrap!important;text-align:center!important}\r\n#vualtoo-contrast-cell.vualtoo-contrast-active>.vualtoo-btn,#vualtoo-contrast-cell.vualtoo-contrast-active #vualtoo-contrast{height:22px!important;min-height:22px!important;font-size:12px!important;padding:0 4px!important;border-bottom:0!important}\r\n#vualtoo-image-options,.vualtoo-image-options{display:none!important;grid-template-columns:repeat(3,1fr)!important;width:100%!important;gap:0!important;box-sizing:border-box!important;background:#fff!important;margin:0!important;padding:0!important}\r\n#vualtoo-contrast-cell.vualtoo-contrast-active #vualtoo-image-options,.vualtoo-contrast-cell.vualtoo-contrast-active>.vualtoo-image-options{display:grid!important}\r\n.vualtoo-img-option{height:18px!important;min-height:18px!important;padding:0!important;margin:0!important;background-color:#fff!important;border:1px solid #555!important;color:transparent!important;font-size:0!important;line-height:0!important;cursor:pointer!important;box-sizing:border-box!important;background-repeat:no-repeat!important;background-position:center!important;background-size:13px 13px!important;text-decoration:none!important}\r\n.vualtoo-img-option+.vualtoo-img-option{border-left:0!important}.vualtoo-img-option.active{background-color:#dce9ff!important;border-color:#4d79d8!important;color:transparent!important;text-decoration:none!important}\r\n#vualtoo-img-contrast-0,#vualtoo-img-dark-0,#vualtoo-img-medium-0,#vualtoo-img-light-0,#vualtoo-img-0{background-image:var(--vualtoo-img-n)!important}\r\n#vualtoo-img-contrast-1,#vualtoo-img-dark-1,#vualtoo-img-medium-1,#vualtoo-img-light-1,#vualtoo-img-1{background-image:var(--vualtoo-img-c)!important}\r\n#vualtoo-img-contrast-2,#vualtoo-img-dark-2,#vualtoo-img-medium-2,#vualtoo-img-light-2,#vualtoo-img-2{background-image:var(--vualtoo-img-f)!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-1 #vualtoo-contrast-cell{min-width:104px!important;width:104px!important;max-width:104px!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-1 #vualtoo-contrast-cell:not(.vualtoo-contrast-active){height:44px!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-1 #vualtoo-contrast-cell:not(.vualtoo-contrast-active) #vualtoo-contrast{height:44px!important;min-height:44px!important;font-size:17px!important;padding:0 12px!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell{min-width:118px!important;width:118px!important;max-width:118px!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell:not(.vualtoo-contrast-active){height:50px!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell:not(.vualtoo-contrast-active) #vualtoo-contrast{height:50px!important;min-height:50px!important;font-size:19px!important;padding:0 14px!important;border:2px solid #000!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell.vualtoo-contrast-active{height:50px!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell.vualtoo-contrast-active #vualtoo-contrast{height:30px!important;min-height:30px!important;font-size:13px!important;padding:0 5px!important;border:2px solid #000!important;border-bottom:0!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell.vualtoo-contrast-active .vualtoo-image-options{height:20px!important}\r\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell.vualtoo-contrast-active .vualtoo-img-option{height:20px!important;min-height:20px!important;background-size:14px 14px!important}\r\n#vualtoo-dark-cell,#vualtoo-medium-cell,#vualtoo-light-cell{height:34px!important;min-width:170px!important;flex:0 0 auto!important}\r\n#vualtoo-medium-cell{min-width:190px!important}\r\n#vualtoo-dark-cell>.vualtoo-tool,#vualtoo-medium-cell>.vualtoo-tool,#vualtoo-light-cell>.vualtoo-tool{height:32px!important;min-height:32px!important}\r\n#vualtoo-dark-cell.vualtoo-contrast-active>.vualtoo-tool,#vualtoo-medium-cell.vualtoo-contrast-active>.vualtoo-tool,#vualtoo-light-cell.vualtoo-contrast-active>.vualtoo-tool{height:18px!important;min-height:18px!important;font-size:11px!important;padding:0 5px!important;border-bottom:0!important}\r\nbody.vualtoo-medium .vualtoo-target-root{background-color:#eeeeee!important;color:#1a1a1a!important;font-weight:bold!important;border-color:#444!important}\r\nbody.vualtoo-medium .vualtoo-target-root *:not(img):not(svg):not(canvas):not(video):not(iframe){background-color:#eeeeee!important;color:#1a1a1a!important;font-weight:bold!important;border-color:#444!important}\r\nbody.vualtoo-medium .vualtoo-target-root a,body.vualtoo-medium .vualtoo-target-root a *{color:#1a1a1a!important}\r\nbody.vualtoo-medium .vualtoo-target-root button:not([style*="background-image"]),body.vualtoo-medium .vualtoo-target-root input:not([type="hidden"]):not([type="image"]),body.vualtoo-medium .vualtoo-target-root textarea,body.vualtoo-medium .vualtoo-target-root select{background-color:#eeeeee!important;color:#1a1a1a!important;border-color:#444!important;font-weight:bold!important}\r\nbody.vualtoo-medium .vualtoo-target-root img,body.vualtoo-medium .vualtoo-target-root svg,body.vualtoo-medium .vualtoo-target-root canvas{background-color:#eeeeee!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-medium .vualtoo-target-root [style*="background-image"]{background-color:#eeeeee!important;background-repeat:no-repeat!important;background-position:center center!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-medium #vualtoo-column-reader{background-color:#eeeeee!important;color:#1a1a1a!important;border-color:#444!important}\r\nbody.vualtoo-medium #vualtoo-column-reader *:not(img):not(svg):not(canvas):not(video):not(iframe):not([style*="background-image"]){background-color:#eeeeee!important;color:#1a1a1a!important;border-color:#444!important}\r\nbody.vualtoo-medium #vualtoo-column-reader a,body.vualtoo-medium #vualtoo-column-reader a *{color:#1a1a1a!important}\r\nbody.vualtoo-medium #vualtoo-column-reader button:not([style*="background-image"]),body.vualtoo-medium #vualtoo-column-reader input:not([type="hidden"]):not([type="image"]),body.vualtoo-medium #vualtoo-column-reader textarea,body.vualtoo-medium #vualtoo-column-reader select{background-color:#eeeeee!important;color:#1a1a1a!important;border-color:#444!important;font-weight:bold!important}\r\nbody.vualtoo-medium #vualtoo-column-reader img,body.vualtoo-medium #vualtoo-column-reader svg,body.vualtoo-medium #vualtoo-column-reader canvas,body.vualtoo-medium #vualtoo-column-reader [style*="background-image"]{background-color:#eeeeee!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-medium #vualtoo-magnifier{border:3px solid #444!important;background:#eeeeee!important;box-shadow:0 2px 10px rgba(0,0,0,.35)!important}\r\nbody.vualtoo-medium #vualtoo-magnifier-content,body.vualtoo-medium #vualtoo-loupe-page{background:#eeeeee!important;color:#1a1a1a!important}\r\nbody.vualtoo-medium #vualtoo-zebra-overlay .vualtoo-zebra-line-overlay,body.vualtoo-medium .vualtoo-zebra-line-overlay{background:rgba(0,87,255,.18)!important;background-color:rgba(0,87,255,.18)!important;mix-blend-mode:multiply!important}\r\nbody.vualtoo-dark #vualtoo-bar .vualtoo-img-option,body.vualtoo-medium #vualtoo-bar .vualtoo-img-option,body.vualtoo-light #vualtoo-bar .vualtoo-img-option{background-color:#fff!important;color:transparent!important;border-color:#555!important;font-size:0!important;line-height:0!important;filter:none!important;box-shadow:none!important;text-decoration:none!important}\r\nbody.vualtoo-dark #vualtoo-bar .vualtoo-img-option.active,body.vualtoo-medium #vualtoo-bar .vualtoo-img-option.active,body.vualtoo-light #vualtoo-bar .vualtoo-img-option.active{background-color:#dce9ff!important;border-color:#4d79d8!important;color:transparent!important;text-decoration:none!important}\r\nbody.vualtoo-contraste-1.vualtoo-img-mode-0 img:not(.vualtoo-ignore-img),body.vualtoo-contraste-2.vualtoo-img-mode-0 img:not(.vualtoo-ignore-img){background:#fff!important;border:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-img-mode-0.vualtoo-dark img:not(.vualtoo-ignore-img),body.vualtoo-img-mode-0.vualtoo-light img:not(.vualtoo-ignore-img){background:#fff!important;border:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-img-mode-0.vualtoo-medium img:not(.vualtoo-ignore-img){background:#eeeeee!important;border:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-img-mode-1.vualtoo-medium img:not(.vualtoo-ignore-img){background:#eeeeee!important;border:2px solid #1a1a1a!important;box-shadow:0 0 0 2px #eeeeee!important;box-sizing:border-box!important;filter:none!important;object-fit:contain!important}\r\nbody.vualtoo-img-mode-2.vualtoo-medium img:not(.vualtoo-ignore-img){background:#eeeeee!important;border:0!important;box-shadow:none!important;filter:grayscale(.85) contrast(1.08)!important;object-fit:contain!important}\r\nbody.vualtoo-contraste-3 #vualtoo-bar{background:#ececec!important;color:#000!important;border-bottom:1px solid #9a9a9a!important;font-family:Arial,sans-serif!important;font-weight:400!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-left,body.vualtoo-contraste-3 #vualtoo-right,body.vualtoo-contraste-3 #vualtoo-logo-wrap{background:transparent!important;color:#000!important;border:0!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-logo{background:transparent!important;color:#000!important;font-weight:bold!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-version,body.vualtoo-contraste-3 #vualtoo-version-line{background:transparent!important;color:#555!important;font-weight:bold!important;border:0!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-persist-ico{background-color:transparent!important;color:transparent!important;border:0!important;box-shadow:none!important;filter:none!important;font-size:0!important;line-height:0!important}\r\nbody.vualtoo-contraste-3 #vualtoo-right .vualtoo-btn{background:#fff!important;color:#000!important;border:1px solid #555!important;font-size:15px!important;font-weight:bold!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-right .vualtoo-btn:hover{background:#fff!important;color:#000!important;border-color:#000!important}\r\nbody.vualtoo-contraste-3 #vualtoo-right .vualtoo-btn:focus{outline:3px solid #1e90ff!important;outline-offset:1px!important}\r\nbody.vualtoo-contraste-3 #vualtoo-right .vualtoo-btn.active{background:#dce9ff!important;color:#000!important;border-color:#4d79d8!important;font-weight:bold!important}\r\nbody.vualtoo-contraste-3 #vualtoo-switch{background:#000!important;border:1px solid #333!important;color:#000!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-switch.active:before{background:#2ecc40!important;color:#fff!important;font-weight:bold!important}\r\nbody.vualtoo-contraste-3 #vualtoo-switch:not(.active):before{background:#bbb!important;color:#000!important;font-weight:bold!important}\r\nbody.vualtoo-contraste-3 #vualtoo-bar-style{background:transparent!important;color:transparent!important;border:0!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-bar-style:after{border-color:#000!important;box-shadow:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-contrast-cell .vualtoo-image-options{background:#fff!important;color:transparent!important;font-weight:400!important;border:0!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-contrast-cell .vualtoo-img-option{background-color:#fff!important;color:transparent!important;border:1px solid #555!important;box-shadow:none!important;filter:none!important;font-size:0!important;line-height:0!important}\r\nbody.vualtoo-contraste-3 #vualtoo-contrast-cell .vualtoo-img-option.active{background-color:#dce9ff!important;color:transparent!important;border-color:#4d79d8!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-contrast-cell .vualtoo-img-option+.vualtoo-img-option{border-left:0!important}\r\nbody.vualtoo-contraste-3 #vualtoo-left .vualtoo-btn{background:transparent!important;color:transparent!important;border:0!important;box-shadow:none!important;filter:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-bar.vualtoo-bar-style-1{background:#ececec!important;color:#000!important;border-bottom:2px solid #777!important}\r\nbody.vualtoo-contraste-3 #vualtoo-bar.vualtoo-bar-style-2{background:#fff!important;color:#000!important;border-bottom:3px solid #000!important}\r\nbody.vualtoo-contraste-3 #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-right .vualtoo-fn-btn{background:#fff!important;color:#000!important;border:2px solid #000!important}\r\nbody.vualtoo-contraste-3 #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-right .vualtoo-fn-btn.active{background:#000!important;color:#fff!important;border-color:#000!important}\r\nbody.vualtoo-help-open.vualtoo-contraste-3 #vualtoo-help-overlay{background:rgba(0,0,0,.35)!important;color:#111!important;font-weight:400!important}\r\nbody.vualtoo-help-open.vualtoo-contraste-3 #vualtoo-help-box{background:#fff!important;color:#111!important;border:2px solid #333!important;box-shadow:0 8px 30px rgba(0,0,0,.4)!important;font-weight:400!important}\r\nbody.vualtoo-help-open.vualtoo-contraste-3 #vualtoo-help-box *{background:transparent!important;color:#111!important;font-weight:inherit!important}\r\nbody.vualtoo-help-open.vualtoo-contraste-3 #vualtoo-help-close{background:#fff!important;color:#111!important;border:1px solid #555!important;font-weight:700!important}\r\nbody.vualtoo-contraste-3 #vualtoo-zebra-overlay{background:transparent!important;background-color:transparent!important;color:inherit!important;font-weight:inherit!important;mix-blend-mode:normal!important}\r\nbody.vualtoo-contraste-3 #vualtoo-zebra-overlay *{color:inherit!important;font-weight:inherit!important;text-shadow:none!important;border-color:transparent!important;box-shadow:none!important}\r\nbody.vualtoo-contraste-3 #vualtoo-zebra-overlay .vualtoo-zebra-line-overlay{background:rgba(0,87,255,.18)!important;background-color:rgba(0,87,255,.18)!important;mix-blend-mode:multiply!important}\r\nbody.vualtoo-contraste-3 #vualtoo-ruler{background:transparent!important}\r\nbody.vualtoo-contraste-3 #vualtoo-contrast.vualtoo-btn,body.vualtoo-contraste-3 #vualtoo-contrast.vualtoo-btn.active,body.vualtoo-contraste-3 #vualtoo-contrast.vualtoo-btn:focus{background:#dce9ff!important;color:#000!important;border-color:#4d79d8!important}\r\nbody.vualtoo-contraste-3 #vualtoo-table-focus-overlay{background:transparent!important;border-color:#0057ff!important;box-shadow:0 0 0 2px #fff,0 0 0 4px #00308f!important}\r\nbody.vualtoo-contraste-3 .vualtoo-btn-picto,body.vualtoo-contraste-3 .vualtoo-btn-picto:hover,body.vualtoo-contraste-3 .vualtoo-btn-picto:focus-within,body.vualtoo-contraste-3 .vualtoo-btn-picto:active{display:block!important;width:45px!important;height:45px!important;min-width:45px!important;min-height:45px!important;padding:0!important;margin:0!important;border:0!important;outline:0!important}\r\nbody.vualtoo-contraste-3 .vualtoo-btn-picto,body.vualtoo-contraste-3 .vualtoo-btn-picto:hover,body.vualtoo-contraste-3 .vualtoo-btn-picto:focus-within,body.vualtoo-contraste-3 .vualtoo-btn-picto:active{box-shadow:inset 0 0 0 1px #000!important;background-color:#fff!important;background-image:var(--vualtoo-btn-img)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:90% 90%!important;background-origin:border-box!important}\r\nbody.vualtoo-contraste-3 .vualtoo-btn-picto{background-clip:border-box!important;color:transparent!important;font-size:0!important;line-height:0!important;font-weight:400!important;text-transform:none!important;overflow:hidden!important;filter:none!important}\r\nbody.vualtoo-contraste-3 .vualtoo-btn-picto *{border:0!important;outline:0!important;box-shadow:none!important;background:none!important;background-color:transparent!important;background-image:none!important;color:transparent!important;font-size:0!important;line-height:0!important;filter:none!important}\r\n#vualtoo-bar img,#vualtoo-bar svg,#vualtoo-bar canvas,#vualtoo-help-overlay img,#vualtoo-aria-overlay img,#vualtoo-magnifier img,.vualtoo-btn-picto{filter:none!important;mix-blend-mode:normal!important}.vualtoo-tab.vualtoo-tab-has-active{background:#ffd966!important;color:#000!important;border-color:#000!important}\r\n.vualtoo-tab.vualtoo-tab-has-active:after{content:"\\2605";display:inline-block!important;margin-left:8px!important;font-size:.9em!important;line-height:1!important;color:#000!important;vertical-align:baseline!important}\r\n#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tab.vualtoo-tab-has-active,#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-tab.vualtoo-tab-has-active.active{background:#ffd966!important;color:#000!important;border-color:#000!important}\n\n#vualtoo-aria-overlay{position:fixed;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,.35);z-index:1000001;display:none;align-items:center;justify-content:center;font-family:Arial,sans-serif}\nbody.vualtoo-aria-open #vualtoo-aria-overlay{display:flex}\n#vualtoo-aria-box{width:min(900px,94vw);max-height:88vh;overflow:auto;background:#fff;color:#111;border:2px solid #333;box-shadow:0 8px 30px rgba(0,0,0,.4);border-radius:8px;padding:18px 22px;line-height:1.36;box-sizing:border-box;font-weight:400}\n#vualtoo-aria-box h2{margin:0 0 10px 0;font-size:22px;color:#000}\n#vualtoo-aria-box p{margin:0 0 8px 0}\n#vualtoo-aria-box table{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px;background:#fff;color:#111}\n#vualtoo-aria-box th,#vualtoo-aria-box td{border:1px solid #999;padding:5px;vertical-align:top;text-align:left;background:#fff;color:#111}\n#vualtoo-aria-box th{font-weight:bold;background:#eee;color:#000}\n#vualtoo-aria-actions{display:flex;gap:8px;margin-top:12px;align-items:center;flex-wrap:wrap;position:sticky;bottom:0;background:#fff;padding-top:8px}\n#vualtoo-aria-close,#vualtoo-aria-copy{height:34px;padding:0 16px;background:#fff;border:1px solid #555;color:#111;font-weight:700;cursor:pointer}\n#vualtoo-aria-close:focus,#vualtoo-aria-copy:focus{outline:3px solid #1e90ff;outline-offset:1px}\n#vualtoo-aria-status{font-size:12px;color:#333;font-weight:bold}\nbody.vualtoo-aria-open #vualtoo-aria-overlay,body.vualtoo-aria-open #vualtoo-aria-box,body.vualtoo-aria-open #vualtoo-aria-box *{color:#111!important;filter:none!important;text-shadow:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-aria-open #vualtoo-aria-box{background:#fff!important;font-weight:400!important}\nbody.vualtoo-aria-open #vualtoo-aria-box h2,body.vualtoo-aria-open #vualtoo-aria-box th{font-weight:700!important;color:#000!important;background:#eee!important}\nbody.vualtoo-aria-open #vualtoo-aria-box td{background:#fff!important;border-color:#999!important}\n\n\n:root{--vualtoo-btn-img:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3NCA3NCI+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTcxLjg2MTY5IDM2Ljg4N2MtNy4xNjgtMTEuOTQ3LTIwLjYzNi0xOS4zMzItMzQuOTcyLTE5LjMzMmgtLjY1MkwzMy42MzA2MiA2LjQ3N2wtMy45MS44NjkgMi4zOSAxMC40MjZhMTAuOTA0NzcgMTAuOTA0NzcgMCAwIDAtMi42MDcwNi40MzVjLTEuMzAwMDUuMjE3LTIuNjA3MDYuNjUxLTMuOTEuODY5YTcuNzc1MjkgNy43NzUyOSAwIDAgMC0yLjM5Ljg2OSAyOS4wMjI3MyAyOS4wMjI3MyAwIDAgMC0zLjkxIDEuNTIgMjMuNzA5NzIgMjMuNzA5NzIgMCAwIDEtMi4zOSAxLjMgMzUuMzM5NjcgMzUuMzM5NjcgMCAwIDAtMy42OTMgMi4zODkgMTguOTkwMzMgMTguOTkwMzMgMCAwIDAtMi4xNzIgMS43MzhBMjMuMjQyNTUgMjMuMjQyNTUgMCAwIDAgNy41NjI1IDI5LjkzM2gwYy0uODY5Ljg2OS0xLjUyMSAxLjczOC0yLjE3MiAyLjM5TDIuMTMyNDUgMzYuODg1aDBhNDIuNDM4IDQyLjQzOCAwIDAgMCA2LjA4MiA3LjZsLTEuNTIxLTYuM2EzLjMzNyAzLjMzNyAwIDAgMS0uODY5LTEuMyAyLjk5ODc2IDIuOTk4NzYgMCAwIDAgLjY1Mi0uODY5IDI0LjU2NzE1IDI0LjU2NzE1IDAgMCAxIDIuMTcyLTIuODI0bDIuMTczIDkuMzQgMS4wODYwNiA1aDBhMjQuNjQ2NTggMjQuNjQ2NTggMCAwIDAgNSAzLjI1OGwtMS4wODYwNi00LjEyNy0zLjkxLTE2LjcyNmExNS4yMDQzOCAxNS4yMDQzOCAwIDAgMSAyLjE3Mi0xLjczN2w0Ljc3OTA2IDIwLjYzNi44NjkgMy45MWEzOS4yMTQ1MiAzOS4yMTQ1MiAwIDAgMCA0LjU2MiAxLjczOGwtLjg2OS0zLjQ3Ni01LjY0Ny0yNS4yYy44NjktLjQzNCAxLjUyMS0uODY5IDIuMzktMS4zbDYuMyAyNy4zNjkuODY4IDMuNDc2YTMwLjgwMjYxIDMwLjgwMjYxIDAgMCAwIDQuMzQ0Ljg2OWwtLjY1Mi0zLjI1OC0xLjMtNS42NDhhMTMuMjc3MDUgMTMuMjc3MDUgMCAwIDAgMy4wNDEgMS41MjFsMS4wODYwNiA0LjU2Mi42NTIgMy4wNDFoNC4xMjdhMTAuNTczOTIgMTAuNTczOTIgMCAwIDAgMi42MDYtLjIxN2wyLjYwNzA2IDExLjMgMy45MS0uODY5TDQ1LjE0OTU0IDU1Ljc5M2E0MS4xODQxNSA0MS4xODQxNSAwIDAgMCAyNi43MTgtMTguOXptLTQ2LjA1LTUuODY1LTEuOTU1LTguMDM3Yy44NjktLjIxNyAxLjczOC0uNjUyIDIuMzg5LS44NjlsMS41MjEgNi4zYTEwLjE5ODkzIDEwLjE5ODkzIDAgMCAwLTEuOTU1MDcgMi42MDR6bTUuNjQ3LTUtMS4wODYwNi00Ljc3OWMuODY5LS4yMTcgMS43MzgtLjIxNyAyLjYwNzA1LS40MzRsMS4wODYwNiA0LjM0NGE3LjMzMzM1IDcuMzMzMzUgMCAwIDAtMi42MDYwOC44NzN6bTYuMzAwMDUgMjcuMzctLjg2OS00LjEyN2ExMC45MDg0IDEwLjkwODQgMCAwIDAgMi42MDctLjQzNGwxLjA4NjA2IDQuMzQ0Yy0xLjA4NjE4LjAwMy0xLjk1NTA3LjIyLTIuODI0MDkuMjJ6bTYuMy0xLjk1NUw0Mi45NzI2NiA0Ny4zMWExMi4xIDEyLjEgMCAwIDAtNS4yMTMtMjEuOTM5bC0xLjA4NjA2LTQuMTI3YTE2LjI0NSAxNi4yNDUgMCAwIDEgMTUuNDIyIDE2LjI5MSAxNC44MTUxIDE0LjgxNTEgMCAwIDEtOC4wMzggMTMuOTA1em01LjQzMDA1LS4yMThBMTkuMjE1IDE5LjIxNSAwIDAgMCA1NS41NzA4IDM3LjFhMTkuNzM2MjEgMTkuNzM2MjEgMCAwIDAtNi43MzQtMTQuNzcxIDM2Ljk2MTU3IDM2Ljk2MTU3IDAgMCAxIDE5LjMzMyAxNC41NTRBMzYuMTM4MjEgMzYuMTM4MjEgMCAwIDEgNDkuNDg3NjcgNTEuMjJ6Ii8+PC9zdmc+Cg==);}\n.vualtoo-btn-picto,[data-webdev-class-usr*="vualtoo-btn-picto"],.vualtoo-bg-watoo{display:block!important;width:45px!important;height:45px!important;min-width:45px!important;min-height:45px!important;padding:0!important;margin:0!important;border:0!important;outline:0!important;box-shadow:inset 0 0 0 1px #000!important;background-color:#fff!important;background-image:var(--vualtoo-btn-img)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:90% 90%!important;background-origin:border-box!important;background-clip:border-box!important;overflow:hidden!important;color:transparent!important;font-size:0!important;line-height:0!important;text-transform:none!important;filter:none!important;mix-blend-mode:normal!important;text-shadow:none!important}\n.vualtoo-btn-picto table,.vualtoo-btn-picto tbody,.vualtoo-btn-picto tr,.vualtoo-btn-picto td,.vualtoo-btn-picto button,[data-webdev-class-usr*="vualtoo-btn-picto"] table,[data-webdev-class-usr*="vualtoo-btn-picto"] tbody,[data-webdev-class-usr*="vualtoo-btn-picto"] tr,[data-webdev-class-usr*="vualtoo-btn-picto"] td,[data-webdev-class-usr*="vualtoo-btn-picto"] button{border:0!important;outline:0!important;box-shadow:none!important;background:none!important;background-color:transparent!important;background-image:none!important;color:transparent!important;font-size:0!important;line-height:0!important;text-transform:none!important;filter:none!important;mix-blend-mode:normal!important;text-shadow:none!important}\n.vualtoo-btn-picto button,[data-webdev-class-usr*="vualtoo-btn-picto"] button{-webkit-appearance:none!important;appearance:none!important;display:block!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;overflow:hidden!important;cursor:pointer!important}\n.vualtoo-btn-picto:hover,.vualtoo-btn-picto:focus-within,.vualtoo-btn-picto:active,[data-webdev-class-usr*="vualtoo-btn-picto"]:hover,[data-webdev-class-usr*="vualtoo-btn-picto"]:focus-within,[data-webdev-class-usr*="vualtoo-btn-picto"]:active{border:0!important;outline:0!important;box-shadow:inset 0 0 0 1px #000!important;background-color:#fff!important;background-image:var(--vualtoo-btn-img)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:90% 90%!important}\nbody.vualtoo-open .vualtoo-btn-picto,body.vualtoo-open [data-webdev-class-usr*="vualtoo-btn-picto"],body.vualtoo-body-offset .vualtoo-btn-picto,body.vualtoo-body-offset [data-webdev-class-usr*="vualtoo-btn-picto"]{visibility:hidden!important;opacity:0!important;pointer-events:none!important}\n',
            help: "\n# Aide Watoo - Accessibilité visuelle\n\nWatoo est une barre d'outils d'accessibilité permettant d'adapter l'affichage de la page à vos besoins de lecture.\n\nLes réglages modifient uniquement l'affichage. Ils ne modifient pas les données de l'application.\n\n## Commandes générales\n- **On / Off** : active ou neutralise les outils Watoo sans fermer la barre.\n- **Style de barre** : petit bouton rond placé à côté de l'interrupteur. Il fait défiler trois styles : standard, lisible, blanc.\n- **Normale** : réinitialise les réglages d'affichage, sans modifier l'état On / Off.\n- **Aide** : ouvre cette aide.\n- **X** : ferme la barre Watoo.\n\n## Configuration et persistance\nLorsque la persistance Watoo est active, les réglages sont enregistrés automatiquement.\n\nIls peuvent alors être restaurés après le rechargement, le changement de page ou une nouvelle ouverture de la barre.\n\nUne petite icône verte affichée à côté de la version indique que la persistance est active.\n\n## Onglet Texte\n- **A+** : augmente progressivement la taille des textes.\n- **A-** : réduit progressivement la taille des textes.\n- **Gras** : renforce l'épaisseur des textes.\n- **Police** : applique une police plus lisible.\n- **Interligne** : augmente l'espace entre les lignes.\n- **Majuscules** : affiche les textes en majuscules sans modifier les données.\n\n## Onglet Affichage\n- **Contraste clair** : applique un affichage fond blanc et texte noir.\n- **Contraste intermédiaire** : applique un affichage fond gris clair et texte sombre.\n- **Contraste sombre** : applique un affichage fond noir et texte clair.\n\nQuand un contraste est actif, trois **Options Images** apparaissent sous le bouton de contraste actif :\n- **Images normales** : conserve les images.\n- **Cadre image** : conserve l'emplacement de l'image avec un cadre renforcé.\n- **Filtre léger** : conserve l'image et lui applique un filtre léger en nuances de gris.\n\nLe changement ou la désactivation du contraste remet automatiquement les Options Images en mode normal.\n\n## Onglet Lecture\n- **Masque lecture** : affiche une zone horizontale de lecture.\n- **Colonne** : présente le contenu principal dans une lecture en deux colonnes.\n- **Règle lecture** : affiche une règle horizontale de repérage.\n- **Lignes alternées** : ajoute un lignage visuel alterné pour guider la lecture.\n\nLa règle et le masque peuvent être déplacés avec la souris. Ils peuvent aussi être déplacés au clavier avec les flèches haut et bas.\n\n## Onglet Navigation\n- **Focus clavier** : renforce visuellement le contour de l'élément actif lors de la navigation au clavier.\n- **Défilement** : élargit les ascenseurs et ajoute une aide de défilement lorsque c'est utile.\n\n## Onglet Outils\n- **Loupe** : affiche une loupe autour du pointeur de la souris.\n- La loupe peut être déplacée au clavier avec les flèches.\n- La touche **Échap** ferme la loupe si elle est active.\n\n## Touches de secours\n- **Ctrl + Alt + Maj + B** : tente de rouvrir la barre Watoo.\n- **Ctrl + Alt + Maj + W** : réinitialise complètement la configuration Watoo.\n- Lorsque Watoo gère la persistance, cette configuration réinitialisée est immédiatement enregistrée.\n\n## Diagnostic ARIA développeur\nLe diagnostic ARIA est destiné au développeur de la page hôte.\nIl ne modifie pas automatiquement la page.\n\nPour le lancer :\n- depuis la console navigateur : **VUALTOO_ARIA_Diag()**\n- ou en ajoutant **?vualtoo_aria_diag=1** à l'URL de test.\n\nLa fenêtre de diagnostic affiche une synthèse. La console du navigateur contient le tableau détaillé.\n",
            factory: function() {
                window.WATOO_VERSION = "v4.00";
                window.Watoo = {
                    version: "",
                    enabled: true,
                    zoom: 0,
                    roots: [],
                    textNodes: [],
                    fontSaved: false,
                    loupeOn: false,
                    loupeScale: 1.8,
                    lastActions: [],
                    loupeReady: false,
                    loupePairs: [],
                    observer: null,
                    rebuildTimer: null,
                    scrollSyncTimer: null,
                    lastMouse: null,
                    pendingX: 0,
                    pendingY: 0,
                    moveRaf: 0,
                    maskTop: null,
                    maskMoveBound: null,
                    overlayShifts: [],
                    bottomSpacers: [],
                    configApplied: false,
                    rulerMoveBound: null,
                    openerButton: null,
                    zebraMoveBound: null,
                    zebraRaf: 0,
                    markRoots: function() {
                        var self = this;
                        self.roots = [];
                        [].slice.call(document.body.children).forEach(function(e) {
                            if (!e || !e.tagName) return;
                            if (e.id === "vualtoo-bar" || e.id === "vualtoo-reading-mask" || e.id === "vualtoo-reading-ruler" || e.id === "vualtoo-zebra-overlay" || e.id === "vualtoo-magnifier" || e.id === "vualtoo-help-overlay" || e.id === "vualtoo-help-md" || e.id === "vualtoo-column-reader" || e.classList && e.classList.contains("vualtoo-bottom-spacer")) return;
                            if (/^(SCRIPT|STYLE|LINK|META)$/i.test(e.tagName)) return;
                            e.classList.add("vualtoo-target-root");
                            self.roots.push(e);
                        });
                    },
                    scanText: function() {
                        var a = [];
                        document.querySelectorAll(".vualtoo-target-root,.vualtoo-target-root *").forEach(function(e) {
                            if (!e || !e.tagName) return;
                            if (e.closest("#vualtoo-bar") || e.closest("#vualtoo-magnifier") || e.closest("#vualtoo-help-overlay")) return;
                            if (/^(SCRIPT|STYLE|LINK|META|IMG|SVG|CANVAS)$/i.test(e.tagName)) return;
                            a.push(e);
                        });
                        this.textNodes = a;
                    },
                    saveFonts: function() {
                        if (this.fontSaved) return;
                        this.scanText();
                        this.textNodes.forEach(function(e) {
                            if (!e.hasAttribute("data-vualtoo-style-fs")) e.setAttribute("data-vualtoo-style-fs", e.style.fontSize || "");
                            if (!e.hasAttribute("data-vualtoo-computed-fs")) e.setAttribute("data-vualtoo-computed-fs", window.getComputedStyle(e).fontSize || "");
                        });
                        this.fontSaved = true;
                    },
                    applyZoom: function() {
                        this.saveFonts();
                        var scale = 1 + this.zoom * .1;
                        this.textNodes.forEach(function(e) {
                            var base = parseFloat(e.getAttribute("data-vualtoo-computed-fs"));
                            if (!isNaN(base)) {
                                e.style.fontSize = base * scale + "px";
                            }
                        });
                        var p = document.getElementById("vualtoo-a-plus"), m = document.getElementById("vualtoo-a-moins");
                        if (p) p.classList.toggle("active", this.zoom > 0);
                        if (m) m.classList.toggle("active", this.zoom < 0);
                    },
                    restoreFonts: function() {
                        this.scanText();
                        this.textNodes.forEach(function(e) {
                            if (e.hasAttribute("data-vualtoo-style-fs")) e.style.fontSize = e.getAttribute("data-vualtoo-style-fs"); else e.style.fontSize = "";
                        });
                        this.zoom = 0;
                        var p = document.getElementById("vualtoo-a-plus"), m = document.getElementById("vualtoo-a-moins");
                        if (p) p.classList.remove("active");
                        if (m) m.classList.remove("active");
                    },
                    updateOffset: function() {
                        var b = document.getElementById("vualtoo-bar");
                        if (b) document.documentElement.style.setProperty("--vualtoo-offset", b.offsetHeight + "px");
                    },
                    remember: function(id, on) {
                        this.lastActions = this.lastActions.filter(function(x) {
                            return x !== id;
                        });
                        if (on) this.lastActions.push(id);
                    },
                    isWatooNode: function(n) {
                        if (!n) return false;
                        if (n.nodeType === 3) n = n.parentNode;
                        if (!n || n.nodeType !== 1) return false;
                        if (n.id === "vualtoo-bar" || n.id === "vualtoo-reading-mask" || n.id === "vualtoo-reading-ruler" || n.id === "vualtoo-zebra-overlay" || n.id === "vualtoo-magnifier" || n.id === "vualtoo-help-overlay" || n.id === "vualtoo-help-md" || n.id === "vualtoo-column-reader" || n.classList && n.classList.contains("vualtoo-bottom-spacer")) return true;
                        if (n.closest && (n.closest("#vualtoo-bar") || n.closest("#vualtoo-reading-mask") || n.closest("#vualtoo-reading-ruler") || n.closest("#vualtoo-zebra-overlay") || n.closest("#vualtoo-magnifier") || n.closest("#vualtoo-help-overlay") || n.closest("#vualtoo-help-md") || n.closest("#vualtoo-column-reader") || n.closest(".vualtoo-bottom-spacer"))) return true;
                        return false;
                    },
                    scheduleLoupeRebuild: function(delay) {
                        if (!this.loupeOn) return;
                        if (this.rebuildTimer) clearTimeout(this.rebuildTimer);
                        this.rebuildTimer = setTimeout(function() {
                            if (Watoo.loupeOn) {
                                Watoo.buildLoupe();
                                if (Watoo.lastMouse) Watoo.moveLoupe(Watoo.lastMouse);
                            }
                        }, delay || 900);
                    },
                    scheduleScrollSync: function(delay) {
                        if (!this.loupeOn) return;
                        if (this.scrollSyncTimer) clearTimeout(this.scrollSyncTimer);
                        this.scrollSyncTimer = setTimeout(function() {
                            if (Watoo.loupeOn) {
                                Watoo.syncCloneScrolls();
                                if (Watoo.lastMouse) Watoo.moveLoupe(Watoo.lastMouse);
                            }
                        }, delay || 80);
                    },
                    startLoupeObserver: function() {
                        return;
                    },
                    stopLoupeObserver: function() {
                        if (this.observer) {
                            this.observer.disconnect();
                            this.observer = null;
                        }
                        if (this.rebuildTimer) {
                            clearTimeout(this.rebuildTimer);
                            this.rebuildTimer = null;
                        }
                        if (this.scrollSyncTimer) {
                            clearTimeout(this.scrollSyncTimer);
                            this.scrollSyncTimer = null;
                        }
                    },
                    disableLoupe: function() {
                        this.loupeOn = false;
                        this.loupeReady = false;
                        this.loupePairs = [];
                        this.lastMouse = null;
                        if (this.moveRaf) {
                            cancelAnimationFrame(this.moveRaf);
                            this.moveRaf = 0;
                        }
                        document.body.classList.remove("vualtoo-loupe");
                        document.removeEventListener("mousemove", this.moveLoupe);
                        if (this.loupeKeyBound) document.removeEventListener("keydown", this.loupeKeyBound, true);
                        window.removeEventListener("scroll", this.scrollLoupeBound, true);
                        window.removeEventListener("resize", this.resizeLoupeBound);
                        document.removeEventListener("click", this.clickLoupeBound, true);
                        this.stopLoupeObserver();
                        var m = document.getElementById("vualtoo-magnifier");
                        if (m) m.remove();
                        var b = document.getElementById("vualtoo-loupe");
                        if (b) b.classList.remove("active");
                        this.remember("vualtoo-loupe", false);
                    },
                    toggleEnabled: function() {
                        this.enabled = !this.enabled;
                        document.body.classList.toggle("vualtoo-disabled", !this.enabled);
                        if (!this.enabled && this.loupeOn) this.disableLoupe();
                    },
                    bindTabs: function() {
                        document.querySelectorAll(".vualtoo-tab").forEach(function(t) {
                            t.onclick = function() {
                                document.querySelectorAll(".vualtoo-tab").forEach(function(a) {
                                    a.classList.remove("active");
                                });
                                document.querySelectorAll(".vualtoo-panel").forEach(function(p) {
                                    p.classList.remove("active");
                                });
                                t.classList.add("active");
                                var p = document.getElementById("panel-" + t.getAttribute("data-panel"));
                                if (p) p.classList.add("active");
                                Watoo.updateOffset();
                            };
                        });
                    },
                    copyStyles: function(src, dst) {
                        try {
                            var cs = window.getComputedStyle(src);
                            var p = [ "display", "position", "box-sizing", "width", "height", "min-width", "min-height", "max-width", "max-height", "margin", "padding", "border", "border-radius", "background", "background-color", "color", "font", "font-size", "font-family", "font-weight", "font-style", "line-height", "text-align", "vertical-align", "white-space", "overflow", "border-collapse", "opacity" ];
                            for (var i = 0; i < p.length; i++) {
                                var n = p[i], v = cs.getPropertyValue(n);
                                if (v) dst.style.setProperty(n, v, cs.getPropertyPriority(n));
                            }
                        } catch (e) {}
                    },
                    cloneStyled: function(src) {
                        if (!src) return document.createTextNode("");
                        if (src.nodeType === 3) return document.createTextNode(src.nodeValue || "");
                        if (src.nodeType !== 1) return document.createTextNode("");
                        if (this.isWatooNode(src)) return document.createTextNode("");
                        if (/^(SCRIPT|STYLE|LINK|META|NOSCRIPT|IFRAME)$/i.test(src.tagName)) return document.createTextNode("");
                        var d = src.cloneNode(false), tag = src.tagName.toUpperCase();
                        this.copyStyles(src, d);
                        d.removeAttribute("id");
                        d.removeAttribute("name");
                        d.removeAttribute("for");
                        d.removeAttribute("aria-hidden");
                        if (tag !== "OPTION" && tag !== "OPTGROUP") d.setAttribute("tabindex", "-1");
                        d.setAttribute("data-vualtoo-loupe-clone", "1");
                        d.style.pointerEvents = "none";
                        try {
                            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
                                d.value = src.value;
                                if (tag === "SELECT") d.selectedIndex = src.selectedIndex;
                            }
                        } catch (x) {}
                        this.loupePairs.push({
                            real: src,
                            clone: d
                        });
                        var ch = src.childNodes;
                        for (var i = 0; i < ch.length; i++) {
                            var cc = this.cloneStyled(ch.item(i));
                            if (cc) d.appendChild(cc);
                        }
                        return d;
                    },
                    syncCloneScrolls: function() {
                        if (!this.loupePairs) return;
                        this.loupePairs.forEach(function(p) {
                            try {
                                if (p.real && p.clone) {
                                    p.clone.scrollTop = p.real.scrollTop || 0;
                                    p.clone.scrollLeft = p.real.scrollLeft || 0;
                                }
                            } catch (e) {}
                        });
                    },
                    loupeRootNode: function() {
                        var r = document.getElementById("vualtoo-column-reader");
                        if (document.body.classList.contains("vualtoo-column") && r) return r;
                        return this.getAppForm && this.getAppForm() ? this.getAppForm() : document.body;
                    },
                    buildLoupe: function() {
                        var old = document.getElementById("vualtoo-magnifier"), m = null, c = null, root = null, cl = null, rr = null, rw = 0, rh = 0;
                        if (old && old.parentNode) old.parentNode.removeChild(old);
                        this.loupePairs = [];
                        root = this.loupeRootNode();
                        if (!root) return false;
                        this.loupeRoot = root;
                        m = document.createElement("div");
                        m.id = "vualtoo-magnifier";
                        m.setAttribute("aria-hidden", "true");
                        m.style.left = "0px";
                        m.style.top = "0px";
                        m.style.transform = "translate3d(-9999px,-9999px,0)";
                        c = document.createElement("div");
                        c.id = "vualtoo-magnifier-content";
                        c.style.left = "0px";
                        c.style.top = "0px";
                        c.style.transformOrigin = "0 0";
                        cl = this.cloneStyled(root);
                        rr = root.getBoundingClientRect();
                        rw = Math.max(root.scrollWidth || 0, root.clientWidth || 0, rr.width || 0, window.innerWidth);
                        rh = Math.max(root.scrollHeight || 0, root.clientHeight || 0, rr.height || 0, window.innerHeight);
                        cl.style.setProperty("position", "absolute", "important");
                        cl.style.setProperty("left", "0", "important");
                        cl.style.setProperty("top", "0", "important");
                        cl.style.setProperty("right", "auto", "important");
                        cl.style.setProperty("bottom", "auto", "important");
                        cl.style.setProperty("width", rw + "px", "important");
                        cl.style.setProperty("height", rh + "px", "important");
                        cl.style.setProperty("max-width", "none", "important");
                        cl.style.setProperty("max-height", "none", "important");
                        cl.style.setProperty("overflow", "visible", "important");
                        cl.setAttribute("data-vualtoo-loupe-root", "1");
                        c.appendChild(cl);
                        m.appendChild(c);
                        document.body.appendChild(m);
                        this.loupeReady = true;
                        this.syncCloneScrolls();
                        return true;
                    },
                    paintLoupe: function() {
                        Watoo.moveRaf = 0;
                        var m = document.getElementById("vualtoo-magnifier"), c = document.getElementById("vualtoo-magnifier-content"), root = Watoo.loupeRootNode();
                        if (!m || !c || !root) return;
                        if (!Watoo.loupeReady || !c.firstChild) Watoo.buildLoupe();
                        var scale = Watoo.loupeScale || 1.8, x = Watoo.pendingX, y = Watoo.pendingY, mr = m.getBoundingClientRect(), rr = root.getBoundingClientRect(), w = mr.width || m.offsetWidth || 320, h = mr.height || m.offsetHeight || 230, ecart = 18, l = x + ecart, t = y + ecart, lx = 0, ly = 0;
                        if (l + w > window.innerWidth) l = x - w - ecart;
                        if (t + h > window.innerHeight) t = y - h - ecart;
                        if (l < 0) l = 0;
                        if (t < 0) t = 0;
                        lx = x - rr.left + (root.scrollLeft || 0);
                        ly = y - rr.top + (root.scrollTop || 0);
                        m.style.transform = "translate3d(" + Math.round(l) + "px," + Math.round(t) + "px,0)";
                        c.style.transform = "translate3d(" + Math.round(w / 2 - lx * scale) + "px," + Math.round(h / 2 - ly * scale) + "px,0) scale(" + scale + ")";
                    },
                    moveLoupe: function(ev) {
                        if (!Watoo.loupeOn) return;
                        Watoo.lastMouse = ev;
                        Watoo.pendingX = ev.clientX;
                        Watoo.pendingY = ev.clientY;
                        if (!Watoo.moveRaf) Watoo.moveRaf = requestAnimationFrame(Watoo.paintLoupe);
                    },
                    moveLoupeTo: function(x, y) {
                        if (!this.loupeOn) return;
                        x = Math.max(0, Math.min(window.innerWidth - 1, x));
                        y = Math.max(0, Math.min(window.innerHeight - 1, y));
                        this.pendingX = x;
                        this.pendingY = y;
                        this.lastMouse = {
                            clientX: x,
                            clientY: y
                        };
                        if (!this.moveRaf) this.moveRaf = requestAnimationFrame(this.paintLoupe);
                    },
                    moveLoupeByKeyboard: function(dx, dy) {
                        if (!this.loupeOn) return;
                        var x = this.lastMouse ? this.lastMouse.clientX : Math.round(window.innerWidth / 2);
                        var y = this.lastMouse ? this.lastMouse.clientY : Math.round(window.innerHeight / 2);
                        this.moveLoupeTo(x + dx, y + dy);
                    },
                    handleLoupeKey: function(e) {
                        if (!Watoo.loupeOn) return;
                        var t = e.target;
                        if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
                        var step = e.shiftKey ? 60 : 20, dx = 0, dy = 0;
                        if (e.key === "ArrowLeft") dx = -step; else if (e.key === "ArrowRight") dx = step; else if (e.key === "ArrowUp") dy = -step; else if (e.key === "ArrowDown") dy = step; else return;
                        e.preventDefault();
                        Watoo.moveLoupeByKeyboard(dx, dy);
                    },
                    toggleLoupe: function(btn) {
                        if (!this.enabled) return;
                        this.loupeOn = !this.loupeOn;
                        document.body.classList.toggle("vualtoo-loupe", this.loupeOn);
                        btn.classList.toggle("active", this.loupeOn);
                        this.remember("vualtoo-loupe", this.loupeOn);
                        if (this.loupeOn) {
                            this.buildLoupe();
                            this.scrollLoupeBound = this.scrollLoupeBound || function(e) {
                                if (Watoo.loupeOn && !Watoo.isWatooNode(e.target)) Watoo.scheduleScrollSync(80);
                            };
                            this.resizeLoupeBound = this.resizeLoupeBound || function() {
                                if (Watoo.loupeOn) Watoo.scheduleLoupeRebuild(300);
                            };
                            this.clickLoupeBound = this.clickLoupeBound || function(e) {
                                if (Watoo.loupeOn && !Watoo.isWatooNode(e.target)) Watoo.scheduleLoupeRebuild(500);
                            };
                            window.addEventListener("scroll", this.scrollLoupeBound, true);
                            window.addEventListener("resize", this.resizeLoupeBound);
                            document.addEventListener("click", this.clickLoupeBound, true);
                            this.startLoupeObserver();
                            document.addEventListener("mousemove", this.moveLoupe);
                            this.loupeKeyBound = this.loupeKeyBound || this.handleLoupeKey;
                            document.addEventListener("keydown", this.loupeKeyBound, true);
                            if (!this.lastMouse) this.moveLoupeTo(Math.round(window.innerWidth / 2), Math.round(window.innerHeight / 2));
                        } else {
                            this.disableLoupe();
                        }
                    },
                    getBarHeight: function() {
                        var b = document.getElementById("vualtoo-bar");
                        return b && document.body.classList.contains("vualtoo-open") ? b.offsetHeight : 0;
                    },
                    getAppForm: function() {
                        var f = document.querySelector("body>[data-vualtoo-host].vualtoo-target-root") || document.querySelector("body>form[name]") || document.querySelector("body>form");
                        return f && !this.isWatooNode(f) ? f : null;
                    },
                    collectScrollDistances: function() {
                        var f = this.getAppForm();
                        if (!f) return [];
                        return [ {
                            e: f,
                            d: Math.max(0, f.scrollHeight - f.clientHeight - f.scrollTop)
                        } ];
                    },
                    restoreScrollDistances: function(list) {
                        if (!list) return;
                        list.forEach(function(o) {
                            if (!o || !o.e) return;
                            if (o.d <= Watoo.getBarHeight() + 180) o.e.scrollTop = Math.max(0, o.e.scrollHeight - o.e.clientHeight - o.d);
                        });
                    },
                    clearLegacyLayout: function() {
                        document.querySelectorAll(".vualtoo-bottom-spacer,#vualtoo-scroll-spacer,.vualtoo-scroll-spacer").forEach(function(s) {
                            if (s && s.parentNode) s.parentNode.removeChild(s);
                        });
                        document.querySelectorAll("[data-vualtoo-transform]").forEach(function(e) {
                            if (e && e.hasAttribute("data-vualtoo-transform")) {
                                e.style.transform = e.getAttribute("data-vualtoo-transform") || "";
                                e.removeAttribute("data-vualtoo-transform");
                            }
                        });
                    },
                    applyLayout: function(keep) {
                        this.clearLegacyLayout();
                        var f = this.getAppForm();
                        if (f) f.classList.add("vualtoo-target-root");
                        requestAnimationFrame(function() {
                            Watoo.restoreScrollDistances(keep);
                        });
                    },
                    clearLayout: function() {
                        this.clearLegacyLayout();
                    },
                    addBottomSpacer: function() {
                        this.fixOverlayCollisions();
                    },
                    addBottomSpacers: function() {
                        return this.addBottomSpacer();
                    },
                    updateBottomSpacer: function() {
                        this.fixOverlayCollisions();
                    },
                    fixOverlayCollisions: function() {
                        this.updateOffset();
                        var f = this.getAppForm && this.getAppForm();
                        if (f) f.classList.add("vualtoo-target-root");
                        return true;
                    },
                    removeBottomSpacer: function() {
                        this.clearLegacyLayout();
                    },
                    ensureSingleMask: function() {
                        var a = [].slice.call(document.querySelectorAll('[id="vualtoo-reading-mask"]')), m = null;
                        if (!a.length) {
                            m = document.createElement("div");
                            m.id = "vualtoo-reading-mask";
                            document.body.appendChild(m);
                            return m;
                        }
                        m = a[0];
                        a.slice(1).forEach(function(x) {
                            if (x && x.parentNode) x.parentNode.removeChild(x);
                        });
                        return m;
                    },
                    showMask: function() {
                        var m = this.ensureSingleMask();
                        if (!m) return;
                        m.style.setProperty("position", "fixed", "important");
                        m.style.setProperty("left", "0", "important");
                        m.style.setProperty("right", "0", "important");
                        m.style.setProperty("display", "block", "important");
                        m.style.setProperty("pointer-events", "none", "important");
                        m.style.setProperty("z-index", "999998", "important");
                    },
                    hideMask: function() {
                        var a = [].slice.call(document.querySelectorAll('[id="vualtoo-reading-mask"]')), m = null;
                        if (!a.length) return;
                        m = a[0];
                        a.slice(1).forEach(function(x) {
                            if (x && x.parentNode) x.parentNode.removeChild(x);
                        });
                        m.style.setProperty("display", "none", "important");
                    },
                    positionMask: function(y) {
                        var m = this.ensureSingleMask();
                        if (!m) return;
                        y = parseFloat(y);
                        if (isNaN(y)) y = window.innerHeight * .45;
                        var h = m.offsetHeight || 110, bar = document.getElementById("vualtoo-bar"), min = bar && document.body.classList.contains("vualtoo-open") ? bar.offsetHeight + 8 : 8, max = window.innerHeight - h - 8, top = 0;
                        if (max < min) max = min;
                        top = Math.max(min, Math.min(max, y - h / 2));
                        this.maskTop = top;
                        this.lectureY = y;
                        this.maskY = y;
                        m.style.setProperty("top", top + "px", "important");
                    },
                    bindMaskMove: function() {
                        if (this.maskMoveBound) return;
                        this.maskMoveBound = function(e) {
                            if (!document.body.classList.contains("vualtoo-mask-active")) return;
                            var y = e && typeof e.clientY === "number" ? e.clientY : NaN;
                            if (isNaN(y) && e && e.touches && e.touches.length) y = e.touches[0].clientY;
                            Watoo.positionMask(y);
                        };
                        document.addEventListener("mousemove", this.maskMoveBound, true);
                        document.addEventListener("pointermove", this.maskMoveBound, true);
                        document.addEventListener("touchmove", this.maskMoveBound, true);
                    },
                    unbindMaskMove: function() {
                        if (this.maskMoveBound) {
                            document.removeEventListener("mousemove", this.maskMoveBound, true);
                            document.removeEventListener("pointermove", this.maskMoveBound, true);
                            document.removeEventListener("touchmove", this.maskMoveBound, true);
                            this.maskMoveBound = null;
                        }
                    },
                    markWideScrollables: function() {
                        document.querySelectorAll(".vualtoo-scrollable-wide").forEach(function(e) {
                            e.classList.remove("vualtoo-scrollable-wide");
                        });
                        if (!document.body.classList.contains("vualtoo-scrollbar")) return;
                        document.querySelectorAll("body *").forEach(function(e) {
                            if (Watoo.isWatooNode && Watoo.isWatooNode(e)) return;
                            var cs = window.getComputedStyle(e), oy = cs.overflowY;
                            if (/(auto|scroll|overlay)/.test(oy) && e.scrollHeight > e.clientHeight + 8) e.classList.add("vualtoo-scrollable-wide");
                        });
                    },
                    positionRuler: function(y) {
                        var r = document.getElementById("vualtoo-reading-ruler");
                        if (!r) return;
                        var bar = document.getElementById("vualtoo-bar");
                        var min = bar && document.body.classList.contains("vualtoo-open") ? bar.offsetHeight + 8 : 8;
                        var max = window.innerHeight - 8;
                        if (max < min) max = min;
                        r.style.top = Math.max(min, Math.min(max, y)) + "px";
                    },
                    bindRulerMove: function() {
                        if (this.rulerMoveBound) return;
                        this.rulerMoveBound = function(e) {
                            if (document.body.classList.contains("vualtoo-ruler-active")) Watoo.positionRuler(e.clientY);
                        };
                        document.addEventListener("mousemove", this.rulerMoveBound);
                    },
                    unbindRulerMove: function() {
                        if (this.rulerMoveBound) {
                            document.removeEventListener("mousemove", this.rulerMoveBound);
                            this.rulerMoveBound = null;
                        }
                    },
                    ensureZebraOverlay: function() {
                        var z = document.getElementById("vualtoo-zebra-overlay");
                        if (!z) {
                            z = document.createElement("div");
                            z.id = "vualtoo-zebra-overlay";
                            document.body.appendChild(z);
                        }
                        return z;
                    },
                    clearZebraOverlays: function() {
                        var z = document.getElementById("vualtoo-zebra-overlay");
                        if (z) z.innerHTML = "";
                        document.querySelectorAll(".vualtoo-zebra-line").forEach(function(e) {
                            e.classList.remove("vualtoo-zebra-line");
                        });
                    },
                    isZebraExcluded: function(e) {
                        return !e || e.closest && e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-magnifier,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-zebra-overlay,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui]");
                    },
                    zebraRoot: function() {
                        var r = document.getElementById("vualtoo-column-reader");
                        if (document.body.classList.contains("vualtoo-column") && r) return r;
                        var f = this.getAppForm && this.getAppForm();
                        return f || document.body;
                    },
                    zebraColorVisible: function(e) {
                        var c = "", cc = "";
                        try {
                            c = window.getComputedStyle(e).color || "";
                        } catch (x) {
                            return true;
                        }
                        cc = c.split(" ").join("");
                        if (cc.indexOf("rgba") === 0 && cc.lastIndexOf(",0)") === cc.length - 3) return false;
                        if (cc === "transparent") return false;
                        return true;
                    },
                    zebraHitOk: function(e, r) {
                        var x = 0, y = 0, h = null;
                        if (!e || !r) return false;
                        y = Math.max(0, Math.min(window.innerHeight - 1, (r.top + r.bottom) / 2));
                        x = Math.max(0, Math.min(window.innerWidth - 1, (r.left + r.right) / 2));
                        try {
                            h = document.elementFromPoint(x, y);
                        } catch (a) {
                            h = null;
                        }
                        if (h && (h === e || e.contains(h) || h.contains(e))) return true;
                        x = Math.max(0, Math.min(window.innerWidth - 1, r.left + Math.min(12, r.width / 2)));
                        try {
                            h = document.elementFromPoint(x, y);
                        } catch (b) {
                            h = null;
                        }
                        if (h && (h === e || e.contains(h) || h.contains(e))) return true;
                        x = Math.max(0, Math.min(window.innerWidth - 1, r.right - Math.min(12, r.width / 2)));
                        try {
                            h = document.elementFromPoint(x, y);
                        } catch (c) {
                            h = null;
                        }
                        return !!(h && (h === e || e.contains(h) || h.contains(e)));
                    },
                    isZebraVisibleNode: function(e, minTop) {
                        var n = e, cs = null, pr = null;
                        if (!e || !e.tagName) return false;
                        if (this.isZebraExcluded(e)) return false;
                        if (!this.zebraColorVisible(e)) return false;
                        while (n && n !== document.documentElement) {
                            if (n.nodeType === 1) {
                                if (this.isZebraExcluded(n)) return false;
                                try {
                                    cs = window.getComputedStyle(n);
                                    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") === 0) return false;
                                } catch (x) {}
                            }
                            if (n.id === "vualtoo-column-reader") break;
                            n = n.parentNode;
                        }
                        try {
                            pr = e.getBoundingClientRect();
                            if (pr.bottom < minTop || pr.top > window.innerHeight || pr.right < 0 || pr.left > window.innerWidth) return false;
                        } catch (y) {
                            return false;
                        }
                        return true;
                    },
                    zebraRectOk: function(p, r, minTop) {
                        var pr = null;
                        if (!p || !r) return false;
                        if (r.width < 8 || r.height < 6) return false;
                        if (r.bottom <= minTop || r.top >= window.innerHeight) return false;
                        if (r.right <= 0 || r.left >= window.innerWidth) return false;
                        try {
                            pr = p.getBoundingClientRect();
                        } catch (x) {
                            return false;
                        }
                        if (pr.width < 2 || pr.height < 2) return false;
                        if (r.bottom < pr.top - 3 || r.top > pr.bottom + 3) return false;
                        if (r.right < pr.left - 3 || r.left > pr.right + 3) return false;
                        if (r.width > Math.max(pr.width + 12, window.innerWidth * .9)) return false;
                        if (!this.zebraHitOk(p, r)) return false;
                        return true;
                    },
                    collectZebraRects: function() {
                        var rects = [], root = this.zebraRoot(), bar = document.getElementById("vualtoo-bar"), minTop = bar && document.body.classList.contains("vualtoo-open") ? bar.offsetHeight : 0;
                        if (!root) return rects;
                        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
                            acceptNode: function(n) {
                                var s = (n.nodeValue || "").replace(/\s+/g, " ").trim();
                                if (s.length < 2) return NodeFilter.FILTER_REJECT;
                                var p = n.parentElement;
                                if (!p || !Watoo.isZebraVisibleNode(p, minTop)) return NodeFilter.FILTER_REJECT;
                                return NodeFilter.FILTER_ACCEPT;
                            }
                        }, false);
                        var n, cnt = 0;
                        while ((n = walker.nextNode()) && cnt < 1600) {
                            cnt++;
                            try {
                                var p = n.parentElement;
                                var r = document.createRange();
                                r.selectNodeContents(n);
                                Array.prototype.forEach.call(r.getClientRects(), function(x) {
                                    if (Watoo.zebraRectOk(p, x, minTop)) {
                                        rects.push({
                                            top: x.top,
                                            bottom: x.bottom,
                                            left: x.left,
                                            right: x.right,
                                            height: x.height
                                        });
                                    }
                                });
                                r.detach && r.detach();
                            } catch (e) {}
                        }
                        return rects;
                    },
                    updateZebraLines: function() {
                        if (!document.body.classList.contains("vualtoo-zebra")) return;
                        var z = this.ensureZebraOverlay();
                        z.style.display = "block";
                        z.innerHTML = "";
                        this.bindColumnZebraScroll();
                        var rects = this.collectZebraRects();
                        rects.sort(function(a, b) {
                            return a.top === b.top ? a.left - b.left : a.top - b.top;
                        });
                        var grp = [];
                        rects.forEach(function(r) {
                            var g = grp.length ? grp[grp.length - 1] : null;
                            if (g && Math.abs(g.top - r.top) < 4) {
                                g.top = Math.min(g.top, r.top);
                                g.bottom = Math.max(g.bottom, r.bottom);
                                g.part.push(r);
                            } else grp.push({
                                top: r.top,
                                bottom: r.bottom,
                                part: [ r ]
                            });
                        });
                        grp.forEach(function(g, i) {
                            if (i % 2 !== 1) return;
                            g.part.forEach(function(p) {
                                var d = document.createElement("div");
                                d.className = "vualtoo-zebra-line-overlay";
                                d.style.left = Math.max(0, Math.floor(p.left) - 2) + "px";
                                d.style.top = Math.max(0, Math.floor(g.top) - 1) + "px";
                                d.style.width = Math.ceil(Math.min(window.innerWidth, p.right) - Math.max(0, p.left) + 4) + "px";
                                d.style.height = Math.ceil(g.bottom - g.top + 2) + "px";
                                z.appendChild(d);
                            });
                        });
                    },
                    scheduleZebraUpdate: function() {
                        if (this.zebraRaf) return;
                        this.zebraRaf = requestAnimationFrame(function() {
                            Watoo.zebraRaf = 0;
                            Watoo.updateZebraLines();
                        });
                    },
                    bindColumnZebraScroll: function() {
                        var r = document.getElementById("vualtoo-column-reader");
                        if (this.zebraColumnScrollTarget === r) return;
                        if (this.zebraColumnScrollTarget && this.zebraColumnScrollBound) this.zebraColumnScrollTarget.removeEventListener("scroll", this.zebraColumnScrollBound);
                        this.zebraColumnScrollTarget = null;
                        if (!r) return;
                        this.zebraColumnScrollBound = this.zebraColumnScrollBound || function() {
                            Watoo.scheduleZebraUpdate();
                        };
                        r.addEventListener("scroll", this.zebraColumnScrollBound, {
                            passive: true
                        });
                        this.zebraColumnScrollTarget = r;
                    },
                    bindZebraUpdate: function() {
                        if (!this.zebraMoveBound) {
                            this.zebraMoveBound = function() {
                                Watoo.scheduleZebraUpdate();
                            };
                            window.addEventListener("resize", this.zebraMoveBound);
                            window.addEventListener("scroll", this.zebraMoveBound, true);
                        }
                        this.bindColumnZebraScroll();
                    },
                    unbindZebraUpdate: function() {
                        if (this.zebraMoveBound) {
                            window.removeEventListener("resize", this.zebraMoveBound);
                            window.removeEventListener("scroll", this.zebraMoveBound, true);
                            this.zebraMoveBound = null;
                        }
                        if (this.zebraColumnScrollTarget && this.zebraColumnScrollBound) this.zebraColumnScrollTarget.removeEventListener("scroll", this.zebraColumnScrollBound);
                        this.zebraColumnScrollTarget = null;
                        if (this.zebraRaf) {
                            cancelAnimationFrame(this.zebraRaf);
                            this.zebraRaf = 0;
                        }
                    },
                    applyZebraLines: function(on) {
                        document.body.classList.toggle("vualtoo-zebra", !!on);
                        var z = this.ensureZebraOverlay();
                        var b = document.getElementById("vualtoo-zebra");
                        if (b) b.classList.toggle("active", !!on);
                        if (on) {
                            z.style.display = "block";
                            this.updateZebraLines();
                            this.bindZebraUpdate();
                        } else {
                            this.unbindZebraUpdate();
                            this.clearZebraOverlays();
                            z.style.display = "none";
                        }
                    },
                    hideOpener: function(btn) {
                        if (btn && btn.nodeType === 1 && btn.id !== "vualtoo-bar" && !btn.closest("#vualtoo-bar")) {
                            this.openerButton = btn;
                            if (!btn.hasAttribute("data-vualtoo-btn-display")) btn.setAttribute("data-vualtoo-btn-display", btn.style.display || "");
                            if (!btn.hasAttribute("data-vualtoo-btn-visibility")) btn.setAttribute("data-vualtoo-btn-visibility", btn.style.visibility || "");
                            btn.style.visibility = "hidden";
                        }
                    },
                    showOpener: function() {
                        var b = this.openerButton;
                        if (b && b.nodeType === 1) {
                            if (b.hasAttribute("data-vualtoo-btn-display")) {
                                b.style.display = b.getAttribute("data-vualtoo-btn-display");
                                b.removeAttribute("data-vualtoo-btn-display");
                            }
                            if (b.hasAttribute("data-vualtoo-btn-visibility")) {
                                b.style.visibility = b.getAttribute("data-vualtoo-btn-visibility");
                                b.removeAttribute("data-vualtoo-btn-visibility");
                            } else b.style.visibility = "";
                        }
                        this.openerButton = null;
                    },
                    getAppForm: function() {
                        var f = document.querySelector("body>[data-vualtoo-host].vualtoo-target-root") || document.querySelector("body>form[name]") || document.querySelector("body>form");
                        return f && !this.isWatooNode(f) ? f : null;
                    },
                    removeColumnReader: function() {
                        var e = document.getElementById("vualtoo-column-reader");
                        if (e && e.parentNode) e.parentNode.removeChild(e);
                    },
                    clearColumnLayout: function() {
                        this.stopColumnWatch && this.stopColumnWatch();
                        this.removeColumnReader();
                        window.WATOO_COLUMN_MODE = "off";
                    },
                    isColumnExcluded: function(e) {
                        if (!e || !e.tagName) return true;
                        if (this.isWatooNode && this.isWatooNode(e)) return true;
                        if (e.closest && e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-magnifier,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-zebra-overlay,#vualtoo-column-reader,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui],[data-webdev-class-usr*='vualtoo-btn-picto']")) return true;
                        if (/^(SCRIPT|STYLE|LINK|META|NOSCRIPT|TEMPLATE|OPTION|OPTGROUP)$/i.test(e.tagName)) return true;
                        if (e.tagName.toUpperCase() === "INPUT" && e.type && e.type.toLowerCase() === "hidden") return true;
                        return false;
                    },
                    isColumnVisible: function(e) {
                        var cs = null, r = null;
                        if (this.isColumnExcluded(e)) return false;
                        try {
                            cs = window.getComputedStyle(e);
                            if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") === 0) return false;
                            r = e.getBoundingClientRect();
                            if (r.width < 4 || r.height < 4) return false;
                        } catch (x) {
                            return false;
                        }
                        return true;
                    },
                    columnText: function(e) {
                        var s = "";
                        try {
                            s = e ? e.innerText || e.textContent || "" : "";
                        } catch (x) {
                            s = "";
                        }
                        return s.replace(/\s+/g, " ").trim();
                    },
                    columnRawText: function(e) {
                        var s = "";
                        try {
                            s = e ? e.innerText || e.textContent || "" : "";
                        } catch (x) {
                            s = "";
                        }
                        return s.replace(/\r/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
                    },
                    columnNormText: function(s) {
                        return String(s || "").replace(/\s+/g, " ").trim();
                    },
                    columnTextLen: function(e) {
                        return this.columnText(e).length;
                    },
                    columnOrdre: function(e, inc) {
                        var r = null, o = 0;
                        if (!e) return inc || 0;
                        if (e.getAttribute && e.getAttribute("data-vualtoo-col-ordre")) return parseFloat(e.getAttribute("data-vualtoo-col-ordre")) || 0;
                        try {
                            r = e.getBoundingClientRect();
                            o = Math.max(0, Math.round(r.top)) * 1e5 + Math.max(0, Math.round(r.left));
                        } catch (x) {
                            o = 0;
                        }
                        return o + (inc || 0);
                    },
                    isColumnDataTable: function(e) {
                        var id = "";
                        if (!e || !e.tagName) return false;
                        if (e.tagName.toUpperCase() !== "TABLE") return false;
                        id = e.id || "";
                        if (id.indexOf("ctz") === 0) return true;
                        if (id.indexOf("_TB") > 0) return true;
                        if (id.indexOf("_TITRES_POS") > 0) return true;
                        if (e.classList && e.classList.contains("cellpadding0")) return true;
                        if (e.querySelector && e.querySelector('[id$="_TITRES"]')) return true;
                        return false;
                    },
                    columnCleanClone: function(c) {
                        if (!c) return c;
                        if (c.querySelectorAll) {
                            [].slice.call(c.querySelectorAll("*")).forEach(function(e) {
                                var i = 0, a = null;
                                if (e.id) e.removeAttribute("id");
                                if (e.name) e.removeAttribute("name");
                                if (e.htmlFor) e.removeAttribute("for");
                                if (e.removeAttribute) e.removeAttribute("aria-hidden");
                                for (i = e.attributes.length - 1; i >= 0; i--) {
                                    a = e.attributes[i];
                                    if (a && /^on/i.test(a.name)) e.removeAttribute(a.name);
                                }
                                if (e.tagName === "INPUT" || e.tagName === "TEXTAREA") e.value = e.defaultValue || e.value || "";
                            });
                        }
                        if (c.id) c.removeAttribute("id");
                        if (c.name) c.removeAttribute("name");
                        if (c.removeAttribute) c.removeAttribute("aria-hidden");
                        c.style.removeProperty("position");
                        c.style.removeProperty("left");
                        c.style.removeProperty("top");
                        c.style.removeProperty("right");
                        c.style.removeProperty("bottom");
                        c.style.removeProperty("width");
                        c.style.removeProperty("height");
                        c.style.removeProperty("min-width");
                        c.style.removeProperty("min-height");
                        c.style.removeProperty("transform");
                        return c;
                    },
                    columnMakeText: function(s, tag, src, inc) {
                        var e = null, o = 0;
                        s = this.columnNormText(s);
                        if (s.length < 2) return null;
                        e = document.createElement(tag || "div");
                        e.className = "vualtoo-column-texte";
                        e.textContent = s;
                        o = this.columnOrdre(src, inc || 0);
                        e.setAttribute("data-vualtoo-col-ordre", String(o));
                        return e;
                    },
                    columnTextDejaPris: function(a, s) {
                        var i = 0, t = "", n = "";
                        n = this.columnNormText(s);
                        if (n.length < 2) return true;
                        for (i = 0; i < a.length; i++) {
                            t = this.columnNormText(a[i] ? a[i].textContent : "");
                            if (!t) continue;
                            if (t === n) return true;
                            if (n.length > 40 && t.indexOf(n) >= 0) return true;
                            if (t.length > 40 && n.indexOf(t) >= 0) return true;
                        }
                        return false;
                    },
                    columnSplitText: function(e) {
                        var raw = "", p = null, a = [], i = 0, s = "", part = "", cut = null, idx = 0;
                        if (!e) return a;
                        raw = this.columnRawText(e);
                        if (!raw) return a;
                        raw = raw.replace(/\t/g, " ");
                        p = raw.split(/\n\s*\n|\n(?=[A-Z��������������0-9])/);
                        if (p.length < 2) p = raw.split(/\n/);
                        for (i = 0; i < p.length; i++) {
                            s = (p[i] || "").replace(/\s+/g, " ").trim();
                            if (s.length < 18) continue;
                            if (s.length > 900) {
                                cut = s.match(/[^.!?;:]+[.!?;:]*/g);
                                if (cut && cut.length > 1) {
                                    part = "";
                                    cut.forEach(function(x) {
                                        x = (x || "").trim();
                                        if (!x) return;
                                        if ((part + " " + x).length > 700) {
                                            a.push(Watoo.columnMakeText(part, "p", e, idx++));
                                            part = x;
                                        } else part = (part ? part + " " : "") + x;
                                    });
                                    if (part) a.push(this.columnMakeText(part, "p", e, idx++));
                                } else a.push(this.columnMakeText(s, "p", e, idx++));
                            } else a.push(this.columnMakeText(s, "p", e, idx++));
                        }
                        return a.filter(function(x) {
                            return !!x;
                        });
                    },
                    columnAddNode: function(a, e) {
                        var i = 0;
                        if (!e || !this.isColumnVisible(e)) return;
                        if (this.columnTextLen(e) < 2 && !this.isColumnDataTable(e)) return;
                        for (i = 0; i < a.length; i++) {
                            if (a[i] === e) return;
                            if (a[i].contains && a[i].contains(e)) return;
                            if (e.contains && e.contains(a[i])) a.splice(i--, 1);
                        }
                        if (e.setAttribute && !e.getAttribute("data-vualtoo-col-ordre")) e.setAttribute("data-vualtoo-col-ordre", String(this.columnOrdre(e, 0)));
                        a.push(e);
                    },
                    columnAddTextNode: function(a, e) {
                        var t = "", n = null;
                        if (!e || !this.isColumnVisible(e)) return;
                        t = this.columnText(e);
                        if (t.length < 18) return;
                        if (this.columnTextDejaPris(a, t)) return;
                        n = this.columnMakeText(t, "p", e, 0);
                        if (n) a.push(n);
                    },
                    columnRoot: function() {
                        var f = this.getAppForm && this.getAppForm(), a1 = null;
                        if (!f) return null;
                        a1 = f.querySelector("#A1");
                        if (a1 && this.isColumnVisible(a1)) return a1;
                        return f;
                    },
                    columnFindGroup: function(e, root) {
                        var p = e, g = null, t = "", l = 0;
                        while (p && p !== root && p !== document.body) {
                            t = p.tagName ? p.tagName.toUpperCase() : "";
                            l = this.columnTextLen(p);
                            if ((t === "TABLE" || t === "DIV" || t === "SECTION" || t === "ARTICLE" || t === "MAIN" || t === "TD") && p.id && l >= 20) g = p;
                            p = p.parentNode;
                        }
                        return g || e;
                    },
                    columnHasInteractive: function(e) {
                        var q = 'a[href],area[href],button,input:not([type="hidden"]),textarea,select,summary,[contenteditable="true"],[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="switch"],[role="tab"],[role="menuitem"],[role="option"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="combobox"],iframe,object,embed,audio[controls],video[controls]';
                        return !!(e && (e.matches && e.matches(q) || e.querySelector && e.querySelector(q)));
                    },
                    columnInSelected: function(a, e) {
                        var i = 0;
                        for (i = 0; i < a.length; i++) {
                            if (a[i] === e) return true;
                            if (a[i].contains && a[i].contains(e)) return true;
                        }
                        return false;
                    },
                    columnHasReadableChild: function(e) {
                        var q = "", a = null, i = 0, x = null, t = "";
                        if (!e || !e.querySelectorAll) return false;
                        q = "article,main,section,nav,blockquote,h1,h2,h3,h4,h5,h6,p,li,ul,ol,td,th,div,span";
                        a = e.querySelectorAll(q);
                        for (i = 0; i < a.length; i++) {
                            x = a[i];
                            if (x === e) continue;
                            if (!this.isColumnVisible(x)) continue;
                            t = this.columnText(x);
                            if (t.length >= 18) return true;
                        }
                        return false;
                    },
                    columnAddFallbackNode: function(a, e) {
                        var tag = "", l = 0;
                        if (!e || this.columnInSelected(a, e)) return;
                        if (!this.isColumnVisible(e)) return;
                        if (this.isColumnDataTable(e)) {
                            this.columnAddNode(a, e);
                            return;
                        }
                        tag = e.tagName ? e.tagName.toUpperCase() : "";
                        l = this.columnTextLen(e);
                        if (l < 18) return;
                        if (/^(H1|H2|H3|H4|H5|H6|P|LI|BLOCKQUOTE|LABEL)$/i.test(tag)) {
                            this.columnAddTextNode(a, e);
                            return;
                        }
                        if (/^(TD|TH)$/i.test(tag) && !this.columnHasReadableChild(e)) {
                            this.columnAddTextNode(a, e);
                            return;
                        }
                        if (/^(DIV|SPAN|ARTICLE|SECTION|MAIN|NAV)$/i.test(tag) && !this.columnHasReadableChild(e)) {
                            this.columnAddTextNode(a, e);
                            return;
                        }
                    },
                    columnRichScore: function(e) {
                        var l = 0, h = 0, p = 0, a = 0, s = 0, m = 0;
                        if (!e || !this.isColumnVisible(e) || this.isColumnDataTable(e)) return -1;
                        if (e.querySelector && e.querySelector('input:not([type="hidden"]),textarea,select,table[id^="ctz"],table.cellpadding0')) return -1;
                        l = this.columnTextLen(e);
                        if (l < 200 || l > 2e4) return -1;
                        h = e.querySelectorAll("h1,h2,h3,h4,h5,h6").length;
                        p = e.querySelectorAll("p,li,blockquote").length;
                        a = e.querySelectorAll("a[href]").length;
                        s = e.querySelectorAll("section,article,nav").length;
                        m = e.querySelectorAll("img,svg,canvas,video").length;
                        if (h + p + s < 3) return -1;
                        if (a < 1 && h < 1 && s < 2 && p < 4) return -1;
                        return a * 80 + h * 40 + s * 30 + p * 5 + m * 10 - Math.min(50, l / 400);
                    },
                    columnRichDepth: function(e) {
                        var d = 0;
                        while (e && e !== document.body) {
                            d++;
                            e = e.parentElement;
                        }
                        return d;
                    },
                    columnFindRich: function(root) {
                        var q = "main,article,section,nav,div,td", best = null, bs = -1, bd = -1;
                        if (!root || !root.querySelectorAll) return null;
                        [].slice.call(root.querySelectorAll(q)).forEach(function(e) {
                            var s = Watoo.columnRichScore(e), d = 0;
                            if (s < 0) return;
                            d = Watoo.columnRichDepth(e);
                            if (s > bs + 5 || Math.abs(s - bs) <= 5 && d > bd) {
                                best = e;
                                bs = s;
                                bd = d;
                            }
                        });
                        return best;
                    },
                    columnCollectStrict: function(root, a) {
                        var z = null;
                        if (!root) return;
                        z = this.columnFindRich(root);
                        if (z) this.columnAddNode(a, z);
                        [].slice.call(root.querySelectorAll('table[id^="ctz"],table.cellpadding0')).forEach(function(e) {
                            Watoo.columnAddNode(a, e);
                        });
                        [].slice.call(root.querySelectorAll('input:not([type="hidden"]),textarea,select')).forEach(function(e) {
                            var g = null;
                            if (Watoo.isColumnExcluded && Watoo.isColumnExcluded(e)) return;
                            g = Watoo.columnFindGroup(e, root);
                            if (g) Watoo.columnAddNode(a, g);
                        });
                        [].slice.call(root.querySelectorAll("article,main,section,nav,blockquote,table[id],td[id],p,ul,ol,h1,h2,h3,h4,h5,h6,li")).forEach(function(e) {
                            var l = 0, t = "";
                            if (Watoo.columnInSelected(a, e)) return;
                            if (!Watoo.isColumnVisible(e)) return;
                            if (Watoo.isColumnDataTable(e)) return;
                            l = Watoo.columnTextLen(e);
                            if (l < 18) return;
                            t = e.tagName ? e.tagName.toUpperCase() : "";
                            if (e.querySelector && e.querySelector('input:not([type="hidden"]),textarea,select')) return;
                            if (e.querySelector && e.querySelector('table[id^="ctz"],table.cellpadding0')) return;
                            if (l > 1400 && !("SECTION|ARTICLE|MAIN|NAV|BLOCKQUOTE|TD|P".indexOf(t) >= 0)) return;
                            Watoo.columnAddTextNode(a, e);
                        });
                    },
                    columnCollectFallback: function(root, a) {
                        var q = "";
                        if (!root) return;
                        q = 'article,main,section,nav,blockquote,h1,h2,h3,h4,h5,h6,p,li,td,th,div,span,label,[role="article"],[role="main"],[contenteditable="true"]';
                        [].slice.call(root.querySelectorAll(q)).forEach(function(e) {
                            Watoo.columnAddFallbackNode(a, e);
                        });
                    },
                    columnCollectIframe: function(root, a) {
                        if (!root) return;
                        [].slice.call(root.querySelectorAll("iframe")).forEach(function(e) {
                            var d = null, b = null, l = [];
                            if (!Watoo.isColumnVisible(e)) return;
                            try {
                                d = e.contentDocument || (e.contentWindow ? e.contentWindow.document : null);
                                b = d ? d.body : null;
                            } catch (x) {
                                b = null;
                            }
                            if (!b) return;
                            l = Watoo.columnSplitText(b);
                            l.forEach(function(x) {
                                if (x && !Watoo.columnTextDejaPris(a, x.textContent || "")) a.push(x);
                            });
                        });
                    },
                    columnNeedSplit: function(a) {
                        var n = null;
                        if (!a || a.length !== 1) return false;
                        n = a[0];
                        if (!n) return false;
                        if (this.isColumnDataTable(n)) return false;
                        if (n.classList && n.classList.contains("vualtoo-column-texte")) return false;
                        if (this.columnHasInteractive(n)) return false;
                        return this.columnTextLen(n) > 500;
                    },
                    columnExplode: function(a) {
                        var n = null, l = [], i = 0;
                        if (!this.columnNeedSplit(a)) return a;
                        n = a[0];
                        l = this.columnSplitText(n);
                        if (l.length > 1) {
                            for (i = 0; i < l.length; i++) l[i].setAttribute("data-vualtoo-col-ordre", String(this.columnOrdre(n, i)));
                            return l;
                        }
                        return a;
                    },
                    columnFallbackGlobalText: function(root, a) {
                        var l = [], i = 0;
                        if (!root) return;
                        if (a.length) return;
                        l = this.columnSplitText(root);
                        for (i = 0; i < l.length; i++) {
                            if (!this.columnTextDejaPris(a, l[i].textContent || "")) a.push(l[i]);
                        }
                    },
                    columnTrier: function(a) {
                        a.sort(function(x, y) {
                            var ox = 0, oy = 0;
                            try {
                                ox = parseFloat(x.getAttribute ? x.getAttribute("data-vualtoo-col-ordre") : "") || 0;
                            } catch (e) {
                                ox = 0;
                            }
                            try {
                                oy = parseFloat(y.getAttribute ? y.getAttribute("data-vualtoo-col-ordre") : "") || 0;
                            } catch (e) {
                                oy = 0;
                            }
                            if (ox !== oy) return ox - oy;
                            if (x.compareDocumentPosition && y.compareDocumentPosition && x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
                            return 1;
                        });
                        return a;
                    },
                    collectColumnTarget: function() {
                        var f = this.getAppForm && this.getAppForm(), root = null, a = [], b = [];
                        if (!f) return a;
                        root = this.columnRoot();
                        if (!root) return a;
                        this.columnCollectStrict(root, a);
                        a = this.columnExplode(a);
                        if (a.length <= 1 && !this.isColumnDataTable(a[0])) {
                            b = [];
                            this.columnCollectFallback(root, b);
                            if (b.length > 1) a = b;
                        }
                        if (a.length <= 1 && root !== f && !this.isColumnDataTable(a[0])) {
                            b = [];
                            this.columnCollectFallback(f, b);
                            if (b.length > 1) a = b;
                        }
                        if (a.length <= 1 && !this.isColumnDataTable(a[0])) {
                            b = [];
                            this.columnFallbackGlobalText(root, b);
                            if (b.length > 1) a = b;
                        }
                        if (a.length <= 1 && root !== f && !this.isColumnDataTable(a[0])) {
                            b = [];
                            this.columnFallbackGlobalText(f, b);
                            if (b.length > 1) a = b;
                        }
                        if (!a.length) this.columnCollectIframe(root, a);
                        if (!a.length && root !== f) this.columnCollectIframe(f, a);
                        return this.columnTrier(a);
                    },
                    buildColumnReader: function() {
                        var f = this.getAppForm && this.getAppForm(), a = [], r = null, flow = null, bg = "", i = 0, c = null, n = null;
                        if (!f) return;
                        this.removeColumnReader();
                        a = this.collectColumnTarget();
                        r = document.createElement("div");
                        r.id = "vualtoo-column-reader";
                        try {
                            bg = window.getComputedStyle(f).backgroundColor;
                            if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") r.style.backgroundColor = bg;
                        } catch (x) {}
                        flow = document.createElement("div");
                        flow.id = "vualtoo-column-flow";
                        r.appendChild(flow);
                        for (i = 0; i < a.length; i++) {
                            n = a[i];
                            c = n.cloneNode(true);
                            if (!(n.classList && n.classList.contains("vualtoo-column-texte"))) c = this.columnCleanClone(c);
                            c.classList.add("vualtoo-column-item");
                            if (this.isColumnDataTable(n)) c.classList.add("vualtoo-column-table");
                            flow.appendChild(c);
                        }
                        if (!a.length) {
                            c = document.createElement("div");
                            c.className = "vualtoo-column-item";
                            c.textContent = "Aucun contenu lisible d�tect�.";
                            flow.appendChild(c);
                        }
                        document.body.appendChild(r);
                        if (this.zoom !== 0) this.applyZoom();
                    },
                    applyColumnDuoNow: function() {
                        this.buildColumnReader();
                    },
                    scheduleColumnApply: function() {
                        if (this.columnTimer) clearTimeout(this.columnTimer);
                        this.columnTimer = setTimeout(function() {
                            if (document.body.classList.contains("vualtoo-column")) Watoo.buildColumnReader();
                        }, 120);
                    },
                    installColumnWatch: function() {
                        if (this.columnResizeBound) return;
                        this.columnResizeBound = function() {
                            Watoo.scheduleColumnApply();
                        };
                        window.addEventListener("resize", this.columnResizeBound);
                    },
                    stopColumnWatch: function() {
                        if (this.columnResizeBound) {
                            window.removeEventListener("resize", this.columnResizeBound);
                            this.columnResizeBound = null;
                        }
                        if (this.columnTimer) {
                            clearTimeout(this.columnTimer);
                            this.columnTimer = null;
                        }
                    },
                    applyColumnLayout: function(on) {
                        if (!on) {
                            this.clearColumnLayout();
                            if (this.refreshScrollbar) this.refreshScrollbar();
                            return;
                        }
                        window.WATOO_COLUMN_MODE = "reader-two-column";
                        this.buildColumnReader();
                        this.installColumnWatch();
                        if (this.refreshScrollbar) this.refreshScrollbar();
                    },
                    destroyColumnReader: function() {
                        this.removeColumnReader();
                        document.body.classList.remove("vualtoo-column-reader-active");
                    },
                    refreshScrollbar: function() {
                        if (document.body.classList.contains("vualtoo-scrollbar")) setTimeout(function() {
                            Watoo.toolScrollbar(true);
                        }, 0);
                    },
                    collectZoomText: function() {
                        var a = [], q = "";
                        q = ".vualtoo-target-root,.vualtoo-target-root *,#vualtoo-column-reader,#vualtoo-column-reader *";
                        document.querySelectorAll(q).forEach(function(e) {
                            if (!e || !e.tagName) return;
                            if (e.closest("#vualtoo-bar,#vualtoo-magnifier,#vualtoo-help-overlay,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-zebra-overlay,.vualtoo-scroll-proxy")) return;
                            if (/^(SCRIPT|STYLE|LINK|META|IMG|SVG|CANVAS|NOSCRIPT|TEMPLATE|OPTION|OPTGROUP)$/i.test(e.tagName)) return;
                            a.push(e);
                        });
                        return a;
                    },
                    saveFonts: function() {
                        var a = this.collectZoomText ? this.collectZoomText() : [];
                        this.textNodes = a;
                        a.forEach(function(e) {
                            if (!e.hasAttribute("data-vualtoo-style-fs")) e.setAttribute("data-vualtoo-style-fs", e.style.fontSize || "");
                            if (!e.hasAttribute("data-vualtoo-computed-fs")) e.setAttribute("data-vualtoo-computed-fs", window.getComputedStyle(e).fontSize || "");
                        });
                        this.fontSaved = true;
                    },
                    applyZoom: function() {
                        this.saveFonts();
                        var scale = 1 + this.zoom * .1;
                        this.textNodes.forEach(function(e) {
                            var base = parseFloat(e.getAttribute("data-vualtoo-computed-fs"));
                            if (!isNaN(base)) e.style.fontSize = base * scale + "px";
                        });
                        var p = document.getElementById("vualtoo-a-plus"), m = document.getElementById("vualtoo-a-moins");
                        if (p) p.classList.toggle("active", this.zoom > 0);
                        if (m) m.classList.toggle("active", this.zoom < 0);
                    },
                    restoreFonts: function() {
                        var a = this.collectZoomText ? this.collectZoomText() : [];
                        this.textNodes = a;
                        a.forEach(function(e) {
                            if (e.hasAttribute("data-vualtoo-style-fs")) e.style.fontSize = e.getAttribute("data-vualtoo-style-fs"); else e.style.fontSize = "";
                        });
                        this.zoom = 0;
                        var p = document.getElementById("vualtoo-a-plus"), m = document.getElementById("vualtoo-a-moins");
                        if (p) p.classList.remove("active");
                        if (m) m.classList.remove("active");
                    },
                    toolUppercase: function(e) {
                        document.body.classList.toggle("vualtoo-uppercase", !!e);
                        var o = function(e) {
                            return !e || e.closest && e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-magnifier,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-zebra-overlay,#vualtoo-column-reader,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui],[data-webdev-class-usr*='vualtoo-btn-picto']") || /^(SCRIPT|STYLE|LINK|META|NOSCRIPT|TEMPLATE|OPTION|OPTGROUP)$/i.test(e.tagName || "");
                        };
                        document.querySelectorAll("body *").forEach(function(t) {
                            if (!o(t)) {
                                if (e) {
                                    if (!t.hasAttribute("data-vualtoo-tt")) t.setAttribute("data-vualtoo-tt", t.style.getPropertyValue("text-transform") || "");
                                    if (!t.hasAttribute("data-vualtoo-tt-prio")) t.setAttribute("data-vualtoo-tt-prio", t.style.getPropertyPriority("text-transform") || "");
                                    t.style.setProperty("text-transform", "uppercase", "important");
                                } else if (t.hasAttribute("data-vualtoo-tt")) {
                                    var n = t.getAttribute("data-vualtoo-tt"), r = t.getAttribute("data-vualtoo-tt-prio") || "";
                                    n ? t.style.setProperty("text-transform", n, r) : t.style.removeProperty("text-transform");
                                    t.removeAttribute("data-vualtoo-tt");
                                    t.removeAttribute("data-vualtoo-tt-prio");
                                }
                            }
                        });
                        var t = document.getElementById("vualtoo-uppercase");
                        if (t) t.classList.toggle("active", !!e);
                    },
                    destroyScrollProxies: function() {
                        if (this.scrollProxyResizeBound) {
                            window.removeEventListener("resize", this.scrollProxyResizeBound);
                            window.removeEventListener("scroll", this.scrollProxyResizeBound, true);
                            this.scrollProxyResizeBound = null;
                        }
                        document.querySelectorAll(".vualtoo-scroll-proxy").forEach(function(e) {
                            if (e && e.parentNode) e.parentNode.removeChild(e);
                        });
                    },
                    getScrollTop: function(t) {
                        if (t === window) {
                            var se = document.scrollingElement || document.documentElement;
                            return window.pageYOffset || se.scrollTop || 0;
                        }
                        return t.scrollTop;
                    },
                    setScrollTop: function(t, v) {
                        if (t === window) window.scrollTo(window.pageXOffset || 0, v); else t.scrollTop = v;
                    },
                    getScrollMax: function(t) {
                        if (t === window) {
                            var se = document.scrollingElement || document.documentElement;
                            return Math.max(0, Math.max(se.scrollHeight, document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight);
                        }
                        return Math.max(0, t.scrollHeight - t.clientHeight);
                    },
                    getScrollRect: function(t) {
                        var bar = document.getElementById("vualtoo-bar");
                        var topMin = bar && document.body.classList.contains("vualtoo-open") ? bar.offsetHeight : 0;
                        if (t === window) return {
                            top: topMin,
                            bottom: window.innerHeight,
                            right: window.innerWidth,
                            height: Math.max(0, window.innerHeight - topMin)
                        };
                        var r = t.getBoundingClientRect();
                        var top = Math.max(r.top, topMin), bottom = Math.min(r.bottom, window.innerHeight);
                        return {
                            top: top,
                            bottom: bottom,
                            right: Math.min(r.right, window.innerWidth),
                            height: Math.max(0, bottom - top)
                        };
                    },
                    ensureColumnScroll: function() {
                        var r = null, d = null, m = 0;
                        if (!document.body.classList.contains("vualtoo-column")) return;
                        r = document.getElementById("vualtoo-column-reader");
                        if (!r) return;
                        r.style.setProperty("overflow-y", "scroll", "important");
                        r.style.setProperty("overflow-x", "auto", "important");
                        r.style.setProperty("scrollbar-width", "auto", "important");
                        r.style.setProperty("padding-right", "44px", "important");
                        d = document.getElementById("vualtoo-column-scroll-spacer");
                        if (!d) {
                            d = document.createElement("div");
                            d.id = "vualtoo-column-scroll-spacer";
                            r.appendChild(d);
                        }
                        d.style.setProperty("display", "block", "important");
                        d.style.setProperty("height", "96px", "important");
                        d.style.setProperty("min-height", "96px", "important");
                        d.style.setProperty("background", "transparent", "important");
                        d.style.setProperty("break-before", "auto", "important");
                        m = this.getScrollMax(r);
                        if (m <= 8) {
                            d.style.setProperty("height", "220px", "important");
                            d.style.setProperty("min-height", "220px", "important");
                        }
                    },
                    clearColumnScroll: function() {
                        var r = null, d = null;
                        r = document.getElementById("vualtoo-column-reader");
                        d = document.getElementById("vualtoo-column-scroll-spacer");
                        if (d && d.parentNode) d.parentNode.removeChild(d);
                        if (!r) return;
                        r.style.removeProperty("overflow-y");
                        r.style.removeProperty("overflow-x");
                        r.style.removeProperty("scrollbar-width");
                        r.style.removeProperty("padding-right");
                    },
                    findScrollableTargets: function() {
                        var a = [], seen = [], cr = null, bForce = false;
                        function add(t, force) {
                            if (!t || seen.indexOf(t) >= 0) return;
                            seen.push(t);
                            if (force || Watoo.getScrollMax(t) > 8) a.push(t);
                        }
                        cr = document.getElementById("vualtoo-column-reader");
                        if (document.body.classList.contains("vualtoo-column") && cr) {
                            bForce = document.body.classList.contains("vualtoo-scrollbar") || document.documentElement.classList.contains("vualtoo-scrollbar");
                            if (bForce) Watoo.ensureColumnScroll();
                            add(cr, bForce);
                            return a;
                        }
                        document.querySelectorAll("body *").forEach(function(e) {
                            if (Watoo.isWatooNode && Watoo.isWatooNode(e)) return;
                            if (e.closest && e.closest("#vualtoo-bar,#vualtoo-help-overlay,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui]")) return;
                            try {
                                var r = e.getBoundingClientRect(), cs = window.getComputedStyle(e);
                                if (r.width > 250 && r.height > 140 && r.bottom > 0 && r.top < window.innerHeight && /(auto|scroll|overlay)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 8) add(e, false);
                            } catch (x) {}
                        });
                        if (!a.length) add(window, false);
                        a.sort(function(x, y) {
                            var rx = Watoo.getScrollRect(x), ry = Watoo.getScrollRect(y);
                            return ry.height * ry.right - rx.height * rx.right;
                        });
                        return a.slice(0, 3);
                    },
                    buildScrollProxies: function() {
                        this.destroyScrollProxies();
                        var target = this.findScrollableTargets();
                        target.forEach(function(t) {
                            var r = Watoo.getScrollRect(t);
                            if (r.height < 90) return;
                            var p = document.createElement("div"), tr = document.createElement("div"), th = document.createElement("div");
                            p.className = "vualtoo-scroll-proxy";
                            tr.className = "vualtoo-scroll-proxy-track";
                            th.className = "vualtoo-scroll-proxy-thumb";
                            p.appendChild(tr);
                            p.appendChild(th);
                            document.body.appendChild(p);
                            function sync() {
                                var rr = Watoo.getScrollRect(t), max = Watoo.getScrollMax(t), st = Watoo.getScrollTop(t);
                                p.style.top = rr.top + "px";
                                p.style.left = Math.max(0, rr.right - 44) + "px";
                                p.style.width = "44px";
                                p.style.height = rr.height + "px";
                                var ratio = max > 0 ? rr.height / (rr.height + max) : 1;
                                var hh = Math.max(56, Math.min(rr.height, Math.floor(rr.height * ratio)));
                                var travel = Math.max(1, rr.height - hh - 8);
                                var y = max > 0 ? Math.floor(4 + st / max * travel) : 4;
                                th.style.height = hh + "px";
                                th.style.top = y + "px";
                            }
                            sync();
                            var dragging = false, startY = 0, startTop = 0;
                            th.addEventListener("pointerdown", function(e) {
                                dragging = true;
                                startY = e.clientY;
                                startTop = Watoo.getScrollTop(t);
                                if (th.setPointerCapture) th.setPointerCapture(e.pointerId);
                                e.preventDefault();
                            });
                            document.addEventListener("pointermove", function(e) {
                                if (!dragging) return;
                                var rr = Watoo.getScrollRect(t), max = Watoo.getScrollMax(t), hh = th.offsetHeight || 56, travel = Math.max(1, rr.height - hh - 8);
                                Watoo.setScrollTop(t, startTop + (e.clientY - startY) / travel * max);
                                sync();
                                e.preventDefault();
                            });
                            document.addEventListener("pointerup", function() {
                                dragging = false;
                            });
                            tr.addEventListener("pointerdown", function(e) {
                                if (e.target === th) return;
                                var rr = Watoo.getScrollRect(t), max = Watoo.getScrollMax(t), hh = th.offsetHeight || 56, travel = Math.max(1, rr.height - hh - 8), y = e.clientY - rr.top - hh / 2;
                                Watoo.setScrollTop(t, Math.max(0, Math.min(max, y / travel * max)));
                                sync();
                                e.preventDefault();
                            });
                            if (t === window) window.addEventListener("scroll", sync, {
                                passive: true
                            }); else t.addEventListener("scroll", sync, {
                                passive: true
                            });
                        });
                        this.scrollProxyResizeBound = function() {
                            if (document.body.classList.contains("vualtoo-scrollbar")) Watoo.buildScrollProxies();
                        };
                        window.addEventListener("resize", this.scrollProxyResizeBound);
                        window.addEventListener("scroll", this.scrollProxyResizeBound, true);
                    },
                    toolScrollbar: function(on) {
                        document.body.classList.toggle("vualtoo-scrollbar", !!on);
                        document.documentElement.classList.toggle("vualtoo-scrollbar", !!on);
                        this.destroyScrollProxies();
                        var st = document.getElementById("vualtoo-scrollbar-style");
                        if (st) st.remove();
                        if (on) {
                            st = document.createElement("style");
                            st.id = "vualtoo-scrollbar-style";
                            st.textContent = "html,body,*{scrollbar-width:auto!important;scrollbar-color:#222 #f4f4f4!important}html::-webkit-scrollbar,body::-webkit-scrollbar,*::-webkit-scrollbar{width:44px!important;height:44px!important}html::-webkit-scrollbar-track,body::-webkit-scrollbar-track,*::-webkit-scrollbar-track{background:#f4f4f4!important;border:2px solid #555!important}html::-webkit-scrollbar-thumb,body::-webkit-scrollbar-thumb,*::-webkit-scrollbar-thumb{background:#222!important;border:8px solid #f4f4f4!important;border-radius:22px!important;min-height:80px!important}";
                            document.head.appendChild(st);
                            this.ensureColumnScroll();
                            this.buildScrollProxies();
                            setTimeout(function() {
                                if (document.body.classList.contains("vualtoo-scrollbar")) {
                                    Watoo.ensureColumnScroll();
                                    Watoo.buildScrollProxies();
                                }
                            }, 80);
                            setTimeout(function() {
                                if (document.body.classList.contains("vualtoo-scrollbar")) {
                                    Watoo.ensureColumnScroll();
                                    Watoo.buildScrollProxies();
                                }
                            }, 250);
                        } else this.clearColumnScroll();
                        var b = document.getElementById("vualtoo-scrollbar");
                        if (b) b.classList.toggle("active", !!on);
                    },
                    toolPositionRuler: function(y) {
                        var r = document.getElementById("vualtoo-reading-ruler");
                        if (!r) return;
                        var bar = document.getElementById("vualtoo-bar");
                        var min = bar && document.body.classList.contains("vualtoo-open") ? bar.offsetHeight + 8 : 8;
                        var max = window.innerHeight - 8;
                        if (max < min) max = min;
                        r.style.top = Math.max(min, Math.min(max, y)) + "px";
                    },
                    toolBindRuler: function() {
                        if (this.rulerMoveBound) return;
                        this.rulerMoveBound = function(e) {
                            if (document.body.classList.contains("vualtoo-ruler-active")) Watoo.toolPositionRuler(e.clientY);
                        };
                        document.addEventListener("mousemove", this.rulerMoveBound);
                    },
                    toolUnbindRuler: function() {
                        if (this.rulerMoveBound) {
                            document.removeEventListener("mousemove", this.rulerMoveBound);
                            this.rulerMoveBound = null;
                        }
                    },
                    toolRuler: function(on) {
                        document.body.classList.toggle("vualtoo-ruler-active", !!on);
                        var b = document.getElementById("vualtoo-ruler");
                        if (b) b.classList.toggle("active", !!on);
                        if (on) {
                            this.toolPositionRuler(window.innerHeight * .5);
                            this.toolBindRuler();
                        } else this.toolUnbindRuler();
                    },
                    toolZebra: function(on) {
                        this.applyZebraLines(!!on);
                    },
                    deactivate: function(id) {
                        if (id === "vualtoo-uppercase") {
                            this.toolUppercase(false);
                            return true;
                        }
                        if (id === "vualtoo-scrollbar") {
                            this.toolScrollbar(false);
                            return true;
                        }
                        if (id === "vualtoo-ruler") {
                            this.toolRuler(false);
                            return true;
                        }
                        if (id === "vualtoo-zebra") {
                            this.applyZebraLines(false);
                            return true;
                        }
                        var b = document.getElementById(id);
                        if (id === "vualtoo-dark") {
                            document.body.classList.remove("vualtoo-dark");
                            if (b) b.classList.remove("active");
                            return true;
                        }
                        if (id === "vualtoo-light") {
                            document.body.classList.remove("vualtoo-light");
                            if (b) b.classList.remove("active");
                            return true;
                        }
                        if (id === "vualtoo-maskbtn") {
                            this.toolMask(false);
                            return true;
                        }
                        if (id === "vualtoo-column") {
                            this.applyColumnLayout(false);
                            document.body.classList.remove("vualtoo-column");
                            if (b) b.classList.remove("active");
                            return true;
                        }
                        if (id === "vualtoo-focusbtn") {
                            document.body.classList.remove("vualtoo-focus");
                            if (b) b.classList.remove("active");
                            return true;
                        }
                        return false;
                    },
                    escapeLast: function() {
                        if (document.body.classList.contains("vualtoo-help-open")) {
                            this.closeHelp();
                            return;
                        }
                        if (this.loupeOn) {
                            this.disableLoupe();
                            return;
                        }
                        while (this.lastActions.length > 0) {
                            var id = this.lastActions.pop();
                            if (this.deactivate(id)) return;
                        }
                    },
                    reset: function() {
                        this.destroyColumnReader();
                        this.destroyScrollProxies && this.destroyScrollProxies();
                        this.applyColumnLayout(false);
                        this.applyZebraLines(false);
                        this.hideMask();
                        this.toolUppercase(false);
                        this.toolScrollbar(false);
                        this.toolRuler(false);
                        this.toolZebra(false);
                        var wasEnabled = this.enabled;
                        this.restoreFonts();
                        document.body.classList.remove("vualtoo-bold", "vualtoo-font", "vualtoo-line", "vualtoo-uppercase", "vualtoo-dark", "vualtoo-medium", "vualtoo-light", "vualtoo-column", "vualtoo-focus", "vualtoo-mask", "vualtoo-mask-active", "vualtoo-loupe");
                        document.body.style.zoom = "";
                        this.disableLoupe();
                        this.clearLayout();
                        this.unbindMaskMove();
                        this.closeHelp();
                        this.enabled = wasEnabled;
                        document.body.classList.toggle("vualtoo-disabled", !this.enabled);
                        this.lastActions = [];
                        document.querySelectorAll(".vualtoo-tool").forEach(function(b) {
                            b.classList.remove("active");
                        });
                    },
                    cloneConfigBase: function() {
                        var o = {}, b = this.configBase;
                        if (b && typeof b === "object") {
                            Object.keys(b).forEach(function(k) {
                                o[k] = b[k];
                            });
                        }
                        return o;
                    },
                    storeConfigBase: function(c) {
                        var o = {};
                        if (c && typeof c === "object") {
                            Object.keys(c).forEach(function(k) {
                                o[k] = c[k];
                            });
                        }
                        this.configBase = o;
                    },
                    getCfgBool: function(c, k1, k2, k3) {
                        if (typeof c[k1] === "boolean") return c[k1];
                        if (k2 && typeof c[k2] === "boolean") return c[k2];
                        if (k3 && typeof c[k3] === "boolean") return c[k3];
                        return false;
                    },
                    htmlEsc: function(s) {
                        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
                    },
                    mdInline: function(s) {
                        return this.htmlEsc(s).replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");
                    },
                    renderHelp: function() {
                        var src = document.getElementById("vualtoo-help-md"), dst = document.getElementById("vualtoo-help-content"), md = "", lines = [], html = "", ul = false;
                        if (!dst) return;
                        if (src) {
                            if (src.tagName && src.tagName.toUpperCase() === "TEMPLATE" && src.content) md = src.content.textContent || ""; else md = src.textContent || "";
                        }
                        lines = md.replace(/\r/g, "").split("\n");
                        function closeUl() {
                            if (ul) {
                                html += "</ul>";
                                ul = false;
                            }
                        }
                        for (var i = 0; i < lines.length; i++) {
                            var line = lines[i].trim();
                            if (line === "") {
                                closeUl();
                                continue;
                            }
                            if (line.indexOf("# ") === 0) {
                                closeUl();
                                html += "<h2>" + Watoo.mdInline(line.substring(2)) + "</h2>";
                                continue;
                            }
                            if (line.indexOf("## ") === 0) {
                                closeUl();
                                html += "<h3>" + Watoo.mdInline(line.substring(3)) + "</h3>";
                                continue;
                            }
                            if (line.indexOf("- ") === 0) {
                                if (!ul) {
                                    html += "<ul>";
                                    ul = true;
                                }
                                html += "<li>" + Watoo.mdInline(line.substring(2)) + "</li>";
                                continue;
                            }
                            closeUl();
                            html += "<p>" + this.mdInline(line) + "</p>";
                        }
                        closeUl();
                        dst.innerHTML = html || "<p>Aucune aide disponible.</p>";
                    },
                    openHelp: function() {
                        this.renderHelp();
                        document.body.classList.add("vualtoo-help-open");
                    },
                    closeHelp: function() {
                        document.body.classList.remove("vualtoo-help-open");
                    },
                    ensureConfigField: function() {
                        var e = document.getElementById("vualtoo-config-json");
                        if (!e) {
                            e = document.createElement("input");
                            e.type = "hidden";
                            e.id = "vualtoo-config-json";
                            document.body.appendChild(e);
                        }
                        return e;
                    },
                    notifyConfigChange: function() {
                        var s = this.getConfigJSON(), e = this.ensureConfigField();
                        if (e) e.value = s;
                        if (typeof window.WATOO_OnConfigChange === "function") {
                            try {
                                window.WATOO_OnConfigChange(s);
                            } catch (x) {}
                        }
                        return s;
                    },
                    activePanel: function() {
                        var t = document.querySelector(".vualtoo-tab.active");
                        return t ? t.getAttribute("data-panel") : "texte";
                    },
                    setPanel: function(p) {
                        document.querySelectorAll(".vualtoo-tab").forEach(function(t) {
                            if (t.getAttribute("data-panel") === p) t.click();
                        });
                    },
                    setBtnState: function(id, on) {
                        var b = document.getElementById(id);
                        if (b) b.classList.toggle("active", !!on);
                    },
                    getConfig: function() {
                        var c = this.cloneConfigBase(), nContraste = 0, nBarStyle = 0;
                        nBarStyle = this.clampBarStyle ? this.clampBarStyle(this.barStyle) : 0;
                        c.schema = "WATOO_RUNTIME_V1";
                        c.sSchema = c.schema;
                        c.schemaVersion = 1;
                        c.nSchemaVersion = 1;
                        c.version = this.version || window.WATOO_VERSION || "";
                        c.sVersion = c.version;
                        c.mode = "full";
                        c.branch = "full";
                        c.sMode = c.mode;
                        c.sBranch = c.branch;
                        c.enabled = this.enabled;
                        c.bEnabled = this.enabled;
                        c.bActif = this.enabled;
                        c.barStyle = nBarStyle;
                        c.nBarStyle = nBarStyle;
                        c.zoom = this.zoom || 0;
                        c.nZoom = c.zoom;
                        c.textSize = 100 + (this.zoom || 0) * 10;
                        c.nTextSize = c.textSize;
                        nContraste = document.body.classList.contains("vualtoo-medium") ? 3 : document.body.classList.contains("vualtoo-dark") ? 2 : document.body.classList.contains("vualtoo-light") ? 1 : 0;
                        c.contrast = nContraste === 3 ? "medium" : nContraste === 2 ? "dark" : nContraste === 1 ? "light" : "";
                        c.sContraste = c.contrast;
                        c.contrastLevel = nContraste;
                        c.nContraste = nContraste;
                        c.light = nContraste === 1;
                        c.medium = nContraste === 3;
                        c.dark = nContraste === 2;
                        c.bLight = c.light;
                        c.bMedium = c.medium;
                        c.bDark = c.dark;
                        c.bContrasteClair = c.light;
                        c.bContrasteIntermediaire = c.medium;
                        c.bContrasteSombre = c.dark;
                        c.bold = document.body.classList.contains("vualtoo-bold");
                        c.bBold = c.bold;
                        c.bGras = c.bold;
                        c.font = document.body.classList.contains("vualtoo-font");
                        c.bFont = c.font;
                        c.bPolice = c.font;
                        c.line = document.body.classList.contains("vualtoo-line");
                        c.bLine = c.line;
                        c.bInterligne = c.line;
                        c.uppercase = document.body.classList.contains("vualtoo-uppercase");
                        c.bUppercase = c.uppercase;
                        c.bMajuscules = c.uppercase;
                        c.mask = document.body.classList.contains("vualtoo-mask-active");
                        c.bMask = c.mask;
                        c.bMasqueLecture = c.mask;
                        c.column = document.body.classList.contains("vualtoo-column");
                        c.bColumn = c.column;
                        c.bColonne = c.column;
                        c.focus = document.body.classList.contains("vualtoo-focus");
                        c.bFocus = c.focus;
                        c.bFocusClavier = c.focus;
                        c.scrollbar = document.body.classList.contains("vualtoo-scrollbar");
                        c.bScrollbar = c.scrollbar;
                        c.bDefilementLarge = c.scrollbar;
                        c.ruler = document.body.classList.contains("vualtoo-ruler-active");
                        c.bRuler = c.ruler;
                        c.bRegleLecture = c.ruler;
                        c.zebra = document.body.classList.contains("vualtoo-zebra");
                        c.bZebra = c.zebra;
                        c.bLignesAlternees = c.zebra;
                        c.loupe = this.loupeOn;
                        c.bLoupe = c.loupe;
                        c.tab = this.activePanel();
                        c.sTab = c.tab;
                        c.sOngletActif = c.tab;
                        return c;
                    },
                    getConfigJSON: function() {
                        var s = JSON.stringify(this.getConfig()), e = document.getElementById("vualtoo-config-json");
                        if (e) e.value = s;
                        return s;
                    },
                    applyConfigJSON: function(s) {
                        if (!s) return;
                        try {
                            this.applyConfig(typeof s === "string" ? JSON.parse(s) : s);
                        } catch (e) {}
                    },
                    applyConfig: function(c) {
                        if (!c) return;
                        this.storeConfigBase(c);
                        var z = 0, nBarStyle = 0, nContraste = 0;
                        if (typeof c.zoom === "number") z = c.zoom; else if (typeof c.nZoom === "number") z = c.nZoom; else if (typeof c.textSize === "number") z = Math.round((c.textSize - 100) / 10); else if (typeof c.nTextSize === "number") z = Math.round((c.nTextSize - 100) / 10); else z = parseInt(c.zoom, 10);
                        if (isNaN(z)) z = 0;
                        if (z < -2) z = -2;
                        if (z > 4) z = 4;
                        this.restoreFonts();
                        this.zoom = z;
                        if (z !== 0) this.applyZoom();
                        if (typeof c.barStyle === "number" || typeof c.barStyle === "string") nBarStyle = parseInt(c.barStyle, 10); else if (typeof c.nBarStyle === "number" || typeof c.nBarStyle === "string") nBarStyle = parseInt(c.nBarStyle, 10);
                        if (isNaN(nBarStyle)) nBarStyle = 0;
                        if (this.applyBarStyle) this.applyBarStyle(nBarStyle);
                        var bBold = this.getCfgBool(c, "bold", "bBold", "bGras"), bFont = this.getCfgBool(c, "font", "bFont", "bPolice"), bLine = this.getCfgBool(c, "line", "bLine", "bInterligne"), bUppercase = this.getCfgBool(c, "uppercase", "bUppercase", "bMajuscules"), bColumn = this.getCfgBool(c, "column", "bColumn", "bColonne"), bFocus = this.getCfgBool(c, "focus", "bFocus", "bFocusClavier"), bScrollbar = this.getCfgBool(c, "scrollbar", "bScrollbar", "bDefilementLarge"), bRuler = this.getCfgBool(c, "ruler", "bRuler", "bRegleLecture"), bZebra = this.getCfgBool(c, "zebra", "bZebra", "bLignesAlternees"), bMask = this.getCfgBool(c, "mask", "bMask", "bMasqueLecture"), bLoupe = this.getCfgBool(c, "loupe", "bLoupe", "");
                        document.body.classList.toggle("vualtoo-bold", bBold);
                        this.setBtnState("vualtoo-bold", bBold);
                        document.body.classList.toggle("vualtoo-font", bFont);
                        this.setBtnState("vualtoo-font", bFont);
                        document.body.classList.toggle("vualtoo-line", bLine);
                        this.setBtnState("vualtoo-line", bLine);
                        this.toolUppercase(bUppercase);
                        document.body.classList.remove("vualtoo-dark", "vualtoo-medium", "vualtoo-light");
                        this.setBtnState("vualtoo-dark", false);
                        this.setBtnState("vualtoo-medium", false);
                        this.setBtnState("vualtoo-light", false);
                        var sContraste = typeof c.contrast === "string" ? c.contrast : typeof c.sContraste === "string" ? c.sContraste : "";
                        sContraste = String(sContraste || "").toLowerCase();
                        if (!sContraste && (typeof c.contrastLevel === "number" || typeof c.contrastLevel === "string")) nContraste = parseInt(c.contrastLevel, 10); else if (!sContraste && (typeof c.nContraste === "number" || typeof c.nContraste === "string")) nContraste = parseInt(c.nContraste, 10);
                        if (!sContraste && nContraste === 3) sContraste = "medium";
                        if (!sContraste && nContraste === 2) sContraste = "dark";
                        if (!sContraste && nContraste === 1) sContraste = "light";
                        if (!sContraste && (c.medium || c.bMedium || c.bContrasteIntermediaire)) sContraste = "medium";
                        if (!sContraste && (c.dark || c.bDark || c.bContrasteSombre)) sContraste = "dark";
                        if (!sContraste && (c.light || c.bLight || c.bContrasteClair)) sContraste = "light";
                        if (sContraste === "medium") {
                            document.body.classList.add("vualtoo-medium");
                            this.setBtnState("vualtoo-medium", true);
                        } else if (sContraste === "dark") {
                            document.body.classList.add("vualtoo-dark");
                            this.setBtnState("vualtoo-dark", true);
                        } else if (sContraste === "light") {
                            document.body.classList.add("vualtoo-light");
                            this.setBtnState("vualtoo-light", true);
                        }
                        if (this.applyBarStyle) this.applyBarStyle(this.barStyle);
                        document.body.classList.toggle("vualtoo-column", bColumn);
                        this.setBtnState("vualtoo-column", bColumn);
                        this.applyColumnLayout(bColumn);
                        document.body.classList.toggle("vualtoo-focus", bFocus);
                        this.setBtnState("vualtoo-focusbtn", bFocus);
                        this.toolScrollbar(bScrollbar);
                        this.applyZebraLines(bZebra);
                        this.toolRuler(bRuler);
                        if (bMask) {
                            document.body.classList.add("vualtoo-mask", "vualtoo-mask-active");
                            this.setBtnState("vualtoo-maskbtn", true);
                            this.showMask();
                            this.positionMask(window.innerHeight * .45);
                            this.bindMaskMove();
                        } else {
                            document.body.classList.remove("vualtoo-mask", "vualtoo-mask-active");
                            this.setBtnState("vualtoo-maskbtn", false);
                            this.hideMask();
                            this.unbindMaskMove();
                        }
                        if (typeof c.enabled === "boolean") this.enabled = c.enabled; else if (typeof c.bEnabled === "boolean") this.enabled = c.bEnabled; else if (typeof c.bActif === "boolean") this.enabled = c.bActif;
                        document.body.classList.toggle("vualtoo-disabled", !this.enabled);
                        var sTab = c.tab || c.sTab || c.sOngletActif;
                        if (sTab) this.setPanel(sTab);
                        if (bLoupe && !this.loupeOn) {
                            var lb = document.getElementById("vualtoo-loupe");
                            if (lb) this.toggleLoupe(lb);
                        }
                    },
                    show: function(opener) {
                        this.hideOpener(opener);
                        var keep = this.collectScrollDistances();
                        this.markRoots();
                        var b = document.getElementById("vualtoo-bar");
                        if (!b) return;
                        b.style.display = "block";
                        document.body.classList.add("vualtoo-open");
                        if (this.applyBarStyle) this.applyBarStyle(this.barStyle);
                        this.updateOffset();
                        this.fixOverlayCollisions();
                        if (!document.body.classList.contains("vualtoo-mask-active")) {
                            document.body.classList.remove("vualtoo-mask");
                            this.hideMask();
                            this.unbindMaskMove();
                        }
                        this.applyLayout(keep);
                        if (!this.configApplied) {
                            this.configApplied = true;
                            this.applyConfigJSON(window.WATOO_CONFIG_JSON || "");
                            this.notifyConfigChange();
                        }
                        if (this.applyBarStyle) this.applyBarStyle(this.barStyle);
                        if (document.body.classList.contains("vualtoo-mask-active")) this.positionMask(this.maskTop || window.innerHeight * .45);
                        if (document.body.classList.contains("vualtoo-zebra")) this.scheduleZebraUpdate();
                    },
                    close: function() {
                        if (this.destroyColumnReader) this.destroyColumnReader();
                        this.showOpener();
                        var keep = this.collectScrollDistances();
                        this.clearLayout();
                        var b = document.getElementById("vualtoo-bar");
                        if (b) b.style.display = "none";
                        document.body.classList.remove("vualtoo-open");
                        requestAnimationFrame(function() {
                            Watoo.restoreScrollDistances(keep);
                        });
                        if (document.body.classList.contains("vualtoo-mask-active")) this.positionMask(this.maskTop || window.innerHeight * .45);
                        if (document.body.classList.contains("vualtoo-column")) setTimeout(function() {
                            Watoo.applyColumnLayout(true);
                        }, 0);
                    },
                    secuHost: function() {
                        var f = document.querySelector("body>[data-vualtoo-host].vualtoo-target-root") || document.querySelector("body>form[name]") || document.querySelector("body>form");
                        return f ? f : null;
                    },
                    secuColReader: function() {
                        var r = document.getElementById("vualtoo-column-reader");
                        return document.body.classList.contains("vualtoo-column") && r ? r : null;
                    },
                    secuEstWatoo: function(e) {
                        return !!(e && e.closest && e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-magnifier,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-zebra-overlay,#vualtoo-column-reader,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui],.vualtoo-btn-host,[data-webdev-class-usr*='vualtoo-btn-picto']"));
                    },
                    secuEstTech: function(e) {
                        var t = "", c = null, r = null, o = "", txt = "";
                        if (!e || !e.tagName) return false;
                        t = e.tagName.toUpperCase();
                        if (t !== "DIV" && t !== "SPAN") return false;
                        if (e.hasAttribute("role") || e.hasAttribute("aria-label") || e.hasAttribute("aria-labelledby") || e.hasAttribute("title")) return false;
                        txt = (e.innerText || e.textContent || "").replace(/\s+/g, "");
                        if (txt) return false;
                        try {
                            c = getComputedStyle(e);
                            r = e.getBoundingClientRect();
                        } catch (x) {
                            return false;
                        }
                        o = (c.overflow || "") + " " + (c.overflowX || "") + " " + (c.overflowY || "");
                        if (!/(auto|scroll|overlay)/.test(o)) return false;
                        if (!(e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2)) return false;
                        if (c.position !== "absolute" && c.position !== "fixed") return false;
                        return r.width <= 32 || r.height <= 32;
                    },
                    secuVisible: function(e) {
                        var n = e, c = null, r = null;
                        if (!e || e.disabled || e.hidden || e.inert || e.getAttribute("aria-hidden") === "true" || e.getAttribute("aria-disabled") === "true" || this.secuEstWatoo(e) || this.secuEstTech(e) || e.tabIndex < 0) return false;
                        while (n && n !== document.documentElement) {
                            if (n.nodeType === 1) {
                                if (n.hidden || n.inert || n.getAttribute("aria-hidden") === "true") return false;
                                if (n !== e && n.tagName === "DETAILS" && !n.open) {
                                    var summary = n.querySelector(":scope > summary");
                                    if (!summary || !summary.contains(e)) return false;
                                }
                                try {
                                    c = getComputedStyle(n);
                                    if (c.display === "none" || c.visibility === "hidden" || parseFloat(c.opacity || "1") === 0) return false;
                                } catch (x) {
                                    return false;
                                }
                            }
                            n = n.parentElement;
                        }
                        try {
                            r = e.getBoundingClientRect();
                        } catch (y) {
                            return false;
                        }
                        return r.width > 0 && r.height > 0;
                    },
                    secuHostCible: function() {
                        var f = this.secuHost(), q = 'a[href],area[href],button,input:not([type="hidden"]),textarea,select,summary,[contenteditable="true"],[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="switch"],[role="tab"],[role="menuitem"],[role="option"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="combobox"],[tabindex],iframe,object,embed,audio[controls],video[controls]';
                        if (!f) return [];
                        return [].slice.call(f.querySelectorAll(q)).filter(function(e) {
                            return Watoo.secuVisible(e);
                        });
                    },
                    secuHostTab: function(e) {
                        var a = [], cur = null, i = -1, j = -1, t = null;
                        if (!e || e.key !== "Tab" || e.altKey || e.ctrlKey || e.metaKey) return false;
                        if (!document.body.classList.contains("vualtoo-focus") || document.body.classList.contains("vualtoo-column")) return false;
                        a = this.secuHostCible();
                        if (!a.length) return false;
                        cur = document.activeElement;
                        i = a.indexOf(cur);
                        if (i < 0) {
                            for (j = 0; j < a.length; j++) {
                                if (cur && a[j].contains && a[j].contains(cur)) {
                                    i = j;
                                    break;
                                }
                            }
                        }
                        if (i < 0) {
                            if (!(cur && cur.closest && cur.closest("#vualtoo-bar"))) return false;
                            t = e.shiftKey ? a[a.length - 1] : a[0];
                        } else {
                            j = i + (e.shiftKey ? -1 : 1);
                            if (j < 0 || j >= a.length) return false;
                            t = a[j];
                        }
                        if (!t) return false;
                        e.preventDefault();
                        e.stopPropagation();
                        try {
                            t.focus({
                                preventScroll: false
                            });
                        } catch (x) {
                            try {
                                t.focus();
                            } catch (y) {}
                        }
                        return true;
                    },
                    secuHostFocusNettoie: function() {
                        document.querySelectorAll(".vualtoo-host-focus").forEach(function(e) {
                            e.classList.remove("vualtoo-host-focus");
                            e.style.removeProperty("outline");
                            e.style.removeProperty("outline-offset");
                            e.style.removeProperty("box-shadow");
                        });
                    },
                    secuHostFocusMarque: function(t) {
                        if (!document.body.classList.contains("vualtoo-focus") || document.body.classList.contains("vualtoo-column")) {
                            this.secuHostFocusNettoie();
                            return;
                        }
                        if (!t || !t.closest || this.secuEstWatoo(t) || !t.closest(".vualtoo-target-root")) return;
                        this.secuHostFocusNettoie();
                        t.classList.add("vualtoo-host-focus");
                        t.style.setProperty("outline", "4px solid #f00", "important");
                        t.style.setProperty("outline-offset", "2px", "important");
                        t.style.setProperty("box-shadow", "0 0 0 3px #fff", "important");
                    },
                    secuRestaureLegacy: function() {
                        var f = this.secuHost();
                        if (!f) return;
                        f.querySelectorAll("[data-vualtoo-col-ti]").forEach(function(e) {
                            var v = e.getAttribute("data-vualtoo-col-ti");
                            if (v === "" || v === "__NONE__") e.removeAttribute("tabindex"); else e.setAttribute("tabindex", v);
                            e.removeAttribute("data-vualtoo-col-ti");
                        });
                        f.querySelectorAll("[data-vualtoo-focus-tech]").forEach(function(e) {
                            var v = e.getAttribute("data-vualtoo-focus-tech");
                            if (v === "" || v === "__NONE__") e.removeAttribute("tabindex"); else e.setAttribute("tabindex", v);
                            e.removeAttribute("data-vualtoo-focus-tech");
                        });
                    },
                    secuHostInert: function(on) {
                        var f = this.secuHost(), old = "";
                        if (!f) return;
                        if (on) {
                            if (!f.hasAttribute("data-vualtoo-inert-old")) f.setAttribute("data-vualtoo-inert-old", f.hasAttribute("inert") ? "1" : "0");
                            f.setAttribute("inert", "");
                            try {
                                f.inert = true;
                            } catch (x) {}
                        } else if (f.hasAttribute("data-vualtoo-inert-old")) {
                            old = f.getAttribute("data-vualtoo-inert-old");
                            if (old === "1") {
                                f.setAttribute("inert", "");
                                try {
                                    f.inert = true;
                                } catch (x) {}
                            } else {
                                f.removeAttribute("inert");
                                try {
                                    f.inert = false;
                                } catch (x) {}
                            }
                            f.removeAttribute("data-vualtoo-inert-old");
                        }
                    },
                    secuSauveScroll: function() {
                        var f = this.secuHost();
                        if (!f || this.__watooColScrollSaved) return;
                        this.__watooColScrollSaved = true;
                        this.__watooColScrollTop = f.scrollTop || 0;
                        this.__watooColScrollLeft = f.scrollLeft || 0;
                        this.__watooColWindowX = window.pageXOffset || 0;
                        this.__watooColWindowY = window.pageYOffset || 0;
                    },
                    secuRestaureScroll: function() {
                        var f = this.secuHost(), st = 0, sl = 0, x = 0, y = 0;
                        if (!f || !this.__watooColScrollSaved) return;
                        st = this.__watooColScrollTop || 0;
                        sl = this.__watooColScrollLeft || 0;
                        x = this.__watooColWindowX || 0;
                        y = this.__watooColWindowY || 0;
                        function go() {
                            try {
                                window.scrollTo(x, y);
                            } catch (a) {}
                            try {
                                f.scrollTop = st;
                                f.scrollLeft = sl;
                            } catch (b) {}
                        }
                        requestAnimationFrame(go);
                        setTimeout(go, 0);
                        setTimeout(go, 100);
                        this.__watooColScrollSaved = false;
                    },
                    secuColFocusAvantSuppression: function() {
                        var a = document.activeElement, b = document.getElementById("vualtoo-column");
                        if (a && a.closest && a.closest("#vualtoo-column-reader")) {
                            try {
                                if (b) b.focus({
                                    preventScroll: true
                                }); else a.blur();
                            } catch (x) {
                                try {
                                    a.blur();
                                } catch (y) {}
                            }
                        }
                    },
                    secuDel: function(e) {
                        if (e && e.parentNode) e.parentNode.removeChild(e);
                    },
                    secuHide: function(sID) {
                        var e = document.getElementById(sID);
                        if (!e) return;
                        if (sID === "vualtoo-zebra-overlay") e.innerHTML = "";
                        e.style.display = "none";
                        e.style.top = "";
                    },
                    secuBtn: function() {
                        var bOpen = document.body.classList.contains("vualtoo-open");
                        document.querySelectorAll(".vualtoo-btn-picto,[data-webdev-class-usr*='vualtoo-btn-picto']").forEach(function(e) {
                            if (bOpen) {
                                if (!e.hasAttribute("data-vualtoo-secu-display")) e.setAttribute("data-vualtoo-secu-display", e.style.display || "");
                                if (!e.hasAttribute("data-vualtoo-secu-visibility")) e.setAttribute("data-vualtoo-secu-visibility", e.style.visibility || "");
                                e.style.visibility = "hidden";
                                e.style.opacity = "";
                                e.style.pointerEvents = "";
                                return;
                            }
                            if (e.hasAttribute("data-vualtoo-secu-display")) {
                                e.style.display = e.getAttribute("data-vualtoo-secu-display");
                                e.removeAttribute("data-vualtoo-secu-display");
                            } else e.style.display = "";
                            if (e.hasAttribute("data-vualtoo-secu-visibility")) {
                                e.style.visibility = e.getAttribute("data-vualtoo-secu-visibility");
                                e.removeAttribute("data-vualtoo-secu-visibility");
                            } else e.style.visibility = "";
                            e.style.opacity = "";
                            e.style.pointerEvents = "";
                        });
                    },
                    secuOffset: function() {
                        var b = document.getElementById("vualtoo-bar"), h = 0;
                        if (document.body.classList.contains("vualtoo-open") && b && getComputedStyle(b).display !== "none") {
                            h = b.offsetHeight || 0;
                            document.documentElement.style.setProperty("--vualtoo-offset", h + "px");
                            return;
                        }
                        document.documentElement.style.removeProperty("--vualtoo-offset");
                    },
                    secuColFerme: function() {
                        var b = null;
                        if (document.body.classList.contains("vualtoo-open")) return;
                        this.secuColFocusAvantSuppression();
                        this.secuHostInert(false);
                        this.secuDel(document.getElementById("vualtoo-column-reader"));
                        document.body.classList.remove("vualtoo-column");
                        window.WATOO_COLUMN_MODE = "off";
                        b = document.getElementById("vualtoo-column");
                        if (b) b.classList.remove("active");
                        this.secuRestaureLegacy();
                        this.secuRestaureScroll();
                        this.secuHostFocusNettoie();
                        try {
                            if (typeof this.showOpener === "function") this.showOpener();
                        } catch (e) {}
                        this.secuBtn();
                        this.secuOffset();
                    },
                    secuClean: function() {
                        this.secuColFocusAvantSuppression();
                        this.secuHostInert(false);
                        this.secuRestaureLegacy();
                        this.secuDel(document.getElementById("vualtoo-column-reader"));
                        this.secuDel(document.getElementById("vualtoo-magnifier"));
                        document.querySelectorAll(".vualtoo-scroll-proxy").forEach(function(e) {
                            Watoo.secuDel(e);
                        });
                        this.secuDel(document.getElementById("vualtoo-scrollbar-style"));
                        this.secuHide("vualtoo-reading-mask");
                        this.secuHide("vualtoo-reading-ruler");
                        this.secuHide("vualtoo-zebra-overlay");
                        document.body.classList.remove("vualtoo-column", "vualtoo-bold", "vualtoo-font", "vualtoo-line", "vualtoo-uppercase", "vualtoo-dark", "vualtoo-light", "vualtoo-mask", "vualtoo-mask-active", "vualtoo-focus", "vualtoo-scrollbar", "vualtoo-ruler-active", "vualtoo-zebra", "vualtoo-loupe");
                        document.documentElement.classList.remove("vualtoo-scrollbar");
                        document.body.style.overflow = "";
                        document.body.style.zoom = "";
                        document.querySelectorAll(".vualtoo-tool,.vualtoo-head-btn").forEach(function(e) {
                            e.classList.remove("active");
                        });
                        this.secuRestaureScroll();
                        this.secuHostFocusNettoie();
                        this.secuBtn();
                        this.secuOffset();
                    },
                    secuCfg: function() {
                        return JSON.stringify({
                            version: "v4.00",
                            sVersion: "v4.00",
                            mode: "full",
                            branch: "full",
                            sMode: "full",
                            sBranch: "full",
                            enabled: true,
                            bEnabled: true,
                            bActif: true,
                            zoom: 0,
                            nZoom: 0,
                            textSize: 100,
                            nTextSize: 100,
                            bold: false,
                            bBold: false,
                            bGras: false,
                            font: false,
                            bFont: false,
                            bPolice: false,
                            line: false,
                            bLine: false,
                            bInterligne: false,
                            uppercase: false,
                            bUppercase: false,
                            bMajuscules: false,
                            contrast: "",
                            sContraste: "",
                            contrastLevel: 0,
                            nContraste: 0,
                            light: false,
                            dark: false,
                            bLight: false,
                            bDark: false,
                            bContrasteClair: false,
                            bContrasteSombre: false,
                            mask: false,
                            bMask: false,
                            bMasqueLecture: false,
                            column: false,
                            bColumn: false,
                            bColonne: false,
                            focus: false,
                            bFocus: false,
                            bFocusClavier: false,
                            scrollbar: false,
                            bScrollbar: false,
                            bDefilementLarge: false,
                            ruler: false,
                            bRuler: false,
                            bRegleLecture: false,
                            zebra: false,
                            bZebra: false,
                            bLignesAlternees: false,
                            loupe: false,
                            bLoupe: false,
                            tab: "texte",
                            sTab: "texte",
                            sOngletActif: "texte"
                        });
                    },
                    secuSave: function(sJSON, bSave) {
                        var h = null;
                        window.WATOO_CONFIG_JSON = sJSON;
                        window.WATOO_SAVE_LAST_JSON = sJSON;
                        window.WATOO_SUPPRESS_SAVE = false;
                        h = document.getElementById("vualtoo-config-json");
                        if (h) h.value = sJSON;
                        try {
                            if (window.WATOO_V4_PAGE_KEY) localStorage.removeItem(window.WATOO_V4_PAGE_KEY);
                        } catch (e) {}
                        if (bSave && typeof window.WATOO_OnConfigChange === "function") window.WATOO_OnConfigChange(sJSON);
                        if (bSave && typeof window.WatooClickSaveButton === "function") setTimeout(function() {
                            window.WatooClickSaveButton();
                        }, 100);
                    },
                    fullResetSecu: function(bSave) {
                        var sJSON = this.secuCfg();
                        try {
                            if (typeof this.reset === "function") this.reset();
                        } catch (e) {}
                        this.secuHostInert(false);
                        this.secuRestaureLegacy();
                        this.secuRestaureScroll();
                        this.secuClean();
                        this.secuSave(sJSON, !!bSave);
                        return sJSON;
                    },
                    fullOuvreSecu: function() {
                        var b = null, src = null;
                        this.secuColFerme();
                        b = document.getElementById("vualtoo-bar");
                        try {
                            if (!b && typeof this.init === "function") this.init();
                        } catch (e) {}
                        src = window.WATOO_V4_OPENER || document.activeElement;
                        try {
                            if (typeof this.show === "function") this.show(src);
                        } catch (e) {}
                        this.secuOffset();
                        return true;
                    },
                    secuColEstFocus: function(e) {
                        var q = 'a[href],area[href],button,input:not([type="hidden"]),textarea,select,summary,[contenteditable="true"],[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="switch"],[role="tab"],[role="menuitem"],[role="option"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="combobox"],[tabindex],iframe,object,embed,audio[controls],video[controls]';
                        return !!(e && e.matches && e.matches(q) && !e.disabled);
                    },
                    secuColVisible: function(e) {
                        var r = this.secuColReader(), n = e, c = null, rr = null;
                        if (!r || !e || !e.tagName || e.disabled || e.hidden || e.inert || e.getAttribute("aria-hidden") === "true" || e.getAttribute("aria-disabled") === "true") return false;
                        if (e.closest && e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-magnifier,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-zebra-overlay,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui],.vualtoo-btn-host,[data-webdev-class-usr*='vualtoo-btn-picto']")) return false;
                        while (n && n !== r.parentElement) {
                            if (n.nodeType === 1) {
                                if (n.hidden || n.inert || n.getAttribute("aria-hidden") === "true") return false;
                                try {
                                    c = getComputedStyle(n);
                                    if (c.display === "none" || c.visibility === "hidden" || parseFloat(c.opacity || "1") === 0) return false;
                                } catch (x) {
                                    return false;
                                }
                            }
                            if (n === r) break;
                            n = n.parentElement;
                        }
                        try {
                            rr = e.getBoundingClientRect();
                        } catch (y) {
                            return false;
                        }
                        return rr.width > 0 && rr.height > 0;
                    },
                    secuColPrepare: function() {
                        var r = this.secuColReader(), q = 'a[href],area[href],button,input:not([type="hidden"]),textarea,select,summary,[contenteditable="true"],[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="switch"],[role="tab"],[role="menuitem"],[role="option"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="combobox"],[tabindex],iframe,object,embed,audio[controls],video[controls]';
                        if (!r) return;
                        r.setAttribute("tabindex", "0");
                        r.querySelectorAll(q).forEach(function(e) {
                            if (e.disabled) return;
                            e.removeAttribute("aria-hidden");
                            e.setAttribute("tabindex", "0");
                        });
                        r.querySelectorAll(".vualtoo-column-item").forEach(function(e) {
                            if (e.querySelector(q)) return;
                            if ((e.innerText || e.textContent || "").replace(/\s+/g, " ").trim().length > 1) e.setAttribute("tabindex", "0");
                        });
                    },
                    secuColCible: function() {
                        var r = this.secuColReader(), a = [], q = 'a[href],area[href],button,input:not([type="hidden"]),textarea,select,summary,[contenteditable="true"],[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="switch"],[role="tab"],[role="menuitem"],[role="option"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="combobox"],[tabindex="0"],iframe,object,embed,audio[controls],video[controls],.vualtoo-column-item[tabindex="0"]';
                        if (!r) return a;
                        this.secuColPrepare();
                        r.querySelectorAll(q).forEach(function(e) {
                            if (!Watoo.secuColVisible(e)) return;
                            if (e.classList && e.classList.contains("vualtoo-column-item") && e.querySelector('a[href],area[href],button,input:not([type="hidden"]),textarea,select,summary,[contenteditable="true"],[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="switch"],[role="tab"],[role="menuitem"],[role="option"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="combobox"],[tabindex="0"],iframe,object,embed,audio[controls],video[controls]')) return;
                            a.push(e);
                        });
                        return a;
                    },
                    secuColPremier: function() {
                        var a = this.secuColCible(), r = this.secuColReader();
                        return a.length ? a[0] : r;
                    },
                    secuColMark: function(e) {
                        var t = e || document.activeElement;
                        document.querySelectorAll("#vualtoo-column-reader .vualtoo-col-focus").forEach(function(x) {
                            x.classList.remove("vualtoo-col-focus");
                            x.style.removeProperty("outline");
                            x.style.removeProperty("outline-offset");
                            x.style.removeProperty("box-shadow");
                        });
                        if (!document.body.classList.contains("vualtoo-focus")) return;
                        if (!t || !t.closest || !t.closest("#vualtoo-column-reader")) return;
                        if (!this.secuColEstFocus(t)) t = t.closest(".vualtoo-column-item") || t;
                        t.classList.add("vualtoo-col-focus");
                        t.style.setProperty("outline", "4px solid #f00", "important");
                        t.style.setProperty("outline-offset", "2px", "important");
                    },
                    secuColMaj: function() {
                        var bOn = document.body.classList.contains("vualtoo-uppercase"), a = document.querySelectorAll("#vualtoo-column-reader,#vualtoo-column-reader *"), i = 0, e = null, v = "", p = "";
                        for (i = 0; i < a.length; i++) {
                            e = a[i];
                            if (!e || !e.style) continue;
                            if (bOn) {
                                if (!e.hasAttribute("data-vualtoo-col-tt")) e.setAttribute("data-vualtoo-col-tt", e.style.getPropertyValue("text-transform") || "");
                                if (!e.hasAttribute("data-vualtoo-col-tt-prio")) e.setAttribute("data-vualtoo-col-tt-prio", e.style.getPropertyPriority("text-transform") || "");
                                e.style.setProperty("text-transform", "uppercase", "important");
                            } else if (e.hasAttribute("data-vualtoo-col-tt")) {
                                v = e.getAttribute("data-vualtoo-col-tt");
                                p = e.getAttribute("data-vualtoo-col-tt-prio") || "";
                                if (v) e.style.setProperty("text-transform", v, p); else e.style.removeProperty("text-transform");
                                e.removeAttribute("data-vualtoo-col-tt");
                                e.removeAttribute("data-vualtoo-col-tt-prio");
                            }
                        }
                    },
                    secuColFocus: function() {
                        var r = this.secuColReader();
                        if (!r) return;
                        this.secuColPrepare();
                        this.secuColMark(document.activeElement);
                    },
                    secuColTab: function() {
                        return false;
                    },
                    secuColFocusEtat: function(e) {
                        var t = e ? e.target : null;
                        this.secuHostFocusMarque(t);
                        this.secuColMark(t);
                    },
                    secuColScroll: function() {
                        var r = this.secuColReader(), bOn = document.body.classList.contains("vualtoo-scrollbar"), sH = "";
                        if (!r) return;
                        r.classList.toggle("vualtoo-col-scroll", bOn);
                        if (bOn) {
                            sH = "calc(100vh - var(--vualtoo-offset,0px) - 8px)";
                            r.style.setProperty("overflow-y", "scroll", "important");
                            r.style.setProperty("overflow-x", "auto", "important");
                            r.style.setProperty("height", sH, "important");
                            r.style.setProperty("max-height", sH, "important");
                            r.style.setProperty("min-height", "240px", "important");
                            r.style.setProperty("padding-right", "28px", "important");
                        } else {
                            r.style.removeProperty("overflow-y");
                            r.style.removeProperty("overflow-x");
                            r.style.removeProperty("height");
                            r.style.removeProperty("max-height");
                            r.style.removeProperty("min-height");
                            r.style.removeProperty("padding-right");
                        }
                    },
                    secuColSync: function() {
                        this.secuColPrepare();
                        this.secuColMaj();
                        this.secuColFocus();
                        this.secuColScroll();
                        if (document.body.classList.contains("vualtoo-zebra") && typeof this.updateZebraLines === "function") setTimeout(function() {
                            Watoo.updateZebraLines();
                        }, 0);
                        this.secuOffset();
                    },
                    secuBind: function() {
                        var f = null;
                        if (this.__watooSecuOK) return;
                        this.__watooSecuOK = true;
                        window.WatooFullResetSecu = function(bSave) {
                            if (!window.Watoo) return "";
                            return Watoo.fullResetSecu(!!bSave);
                        };
                        window.WatooFullOuvreSecu = function() {
                            if (!window.Watoo) return false;
                            return Watoo.fullOuvreSecu();
                        };
                        window.WatooResetSecu = window.WatooFullResetSecu;
                        window.WatooOuvreSecu = window.WatooFullOuvreSecu;
                        f = this.applyColumnLayout;
                        if (typeof f === "function" && !f.__watooSecu) {
                            this.__watooSecuApplyCol = f;
                            this.applyColumnLayout = function(on) {
                                var r = null, h = Watoo.secuHost(), a = document.activeElement, wasHost = !!(h && a && h.contains(a)), p = null;
                                if (on) {
                                    if (!document.body.classList.contains("vualtoo-open")) {
                                        Watoo.secuHostInert(false);
                                        Watoo.secuRestaureLegacy();
                                        return;
                                    }
                                    Watoo.secuSauveScroll();
                                    r = Watoo.__watooSecuApplyCol.apply(this, arguments);
                                    Watoo.secuHostInert(true);
                                    Watoo.secuColSync();
                                    if (wasHost) {
                                        p = Watoo.secuColPremier();
                                        if (p) setTimeout(function() {
                                            try {
                                                p.focus({
                                                    preventScroll: true
                                                });
                                            } catch (x) {
                                                try {
                                                    p.focus();
                                                } catch (y) {}
                                            }
                                        }, 0);
                                    }
                                    return r;
                                }
                                Watoo.secuColFocusAvantSuppression();
                                Watoo.secuHostInert(false);
                                r = Watoo.__watooSecuApplyCol.apply(this, arguments);
                                document.body.classList.remove("vualtoo-column");
                                window.WATOO_COLUMN_MODE = "off";
                                document.querySelectorAll("#vualtoo-column-reader,#vualtoo-column-scroll-spacer").forEach(function(e) {
                                    if (e && e.parentNode) e.parentNode.removeChild(e);
                                });
                                Watoo.secuRestaureLegacy();
                                Watoo.secuRestaureScroll();
                                Watoo.secuHostFocusNettoie();
                                Watoo.secuOffset();
                                return r;
                            };
                            this.applyColumnLayout.__watooSecu = true;
                        }
                        f = this.close;
                        if (typeof f === "function" && !f.__watooSecu) {
                            this.__watooSecuClose = f;
                            this.close = function() {
                                var r = null;
                                Watoo.secuColFocusAvantSuppression();
                                Watoo.secuHostInert(false);
                                Watoo.secuRestaureLegacy();
                                r = Watoo.__watooSecuClose.apply(this, arguments);
                                Watoo.secuRestaureScroll();
                                Watoo.secuHostFocusNettoie();
                                Watoo.secuColFerme();
                                setTimeout(function() {
                                    Watoo.secuColFerme();
                                }, 0);
                                setTimeout(function() {
                                    Watoo.secuColFerme();
                                }, 80);
                                return r;
                            };
                            this.close.__watooSecu = true;
                        }
                        f = this.show;
                        if (typeof f === "function" && !f.__watooSecu) {
                            this.__watooSecuShow = f;
                            this.show = function() {
                                var r = Watoo.__watooSecuShow.apply(this, arguments);
                                if (document.body.classList.contains("vualtoo-column") && document.body.classList.contains("vualtoo-open")) {
                                    Watoo.secuSauveScroll();
                                    Watoo.secuHostInert(true);
                                    Watoo.secuColSync();
                                } else Watoo.secuHostInert(false);
                                return r;
                            };
                            this.show.__watooSecu = true;
                        }
                        f = this.applyConfig;
                        if (typeof f === "function" && !f.__watooSecu) {
                            this.__watooSecuApply = f;
                            this.applyConfig = function() {
                                var r = Watoo.__watooSecuApply.apply(this, arguments);
                                function sync() {
                                    if (document.body.classList.contains("vualtoo-column") && document.body.classList.contains("vualtoo-open")) {
                                        Watoo.secuSauveScroll();
                                        Watoo.secuHostInert(true);
                                        Watoo.secuColSync();
                                    } else if (!document.body.classList.contains("vualtoo-open")) Watoo.secuColFerme(); else Watoo.secuHostInert(false);
                                }
                                setTimeout(sync, 0);
                                setTimeout(sync, 80);
                                return r;
                            };
                            this.applyConfig.__watooSecu = true;
                        }
                        f = this.reset;
                        if (typeof f === "function" && !f.__watooSecu) {
                            this.__watooSecuReset = f;
                            this.reset = function() {
                                var r = Watoo.__watooSecuReset.apply(this, arguments);
                                Watoo.secuHostInert(false);
                                Watoo.secuRestaureLegacy();
                                Watoo.secuRestaureScroll();
                                Watoo.secuClean();
                                if (typeof Watoo.notifyConfigChange === "function") Watoo.notifyConfigChange();
                                return r;
                            };
                            this.reset.__watooSecu = true;
                        }
                        f = this.buildColumnReader;
                        if (typeof f === "function" && !f.__watooSecu) {
                            this.__watooSecuBuildCol = f;
                            this.buildColumnReader = function() {
                                var r = Watoo.__watooSecuBuildCol.apply(this, arguments);
                                if (document.body.classList.contains("vualtoo-column") && document.body.classList.contains("vualtoo-open")) Watoo.secuHostInert(true);
                                Watoo.secuColSync();
                                setTimeout(function() {
                                    Watoo.secuColSync();
                                }, 80);
                                return r;
                            };
                            this.buildColumnReader.__watooSecu = true;
                        }
                        f = this.toolUppercase;
                        if (typeof f === "function" && !f.__watooSecu) {
                            this.__watooSecuMaj = f;
                            this.toolUppercase = function() {
                                var r = Watoo.__watooSecuMaj.apply(this, arguments);
                                Watoo.secuColMaj();
                                Watoo.secuColSync();
                                return r;
                            };
                            this.toolUppercase.__watooSecu = true;
                        }
                        f = this.toolScrollbar;
                        if (typeof f === "function" && !f.__watooSecu) {
                            this.__watooSecuScroll = f;
                            this.toolScrollbar = function() {
                                var r = Watoo.__watooSecuScroll.apply(this, arguments);
                                Watoo.secuColScroll();
                                Watoo.secuColSync();
                                return r;
                            };
                            this.toolScrollbar.__watooSecu = true;
                        }
                        f = this.applyZebraLines;
                        if (typeof f === "function" && !f.__watooSecu) {
                            this.__watooSecuZebra = f;
                            this.applyZebraLines = function() {
                                var r = Watoo.__watooSecuZebra.apply(this, arguments);
                                Watoo.secuColSync();
                                return r;
                            };
                            this.applyZebraLines.__watooSecu = true;
                        }
                        document.addEventListener("focusin", function(e) {
                            if (window.Watoo) Watoo.secuColFocusEtat(e);
                        }, true);
                        document.addEventListener("focusout", function(e) {
                            var t = e.target;
                            if (t && t.classList) {
                                if (t.classList.contains("vualtoo-host-focus")) {
                                    t.classList.remove("vualtoo-host-focus");
                                    t.style.removeProperty("outline");
                                    t.style.removeProperty("outline-offset");
                                    t.style.removeProperty("box-shadow");
                                }
                                t.classList.remove("vualtoo-col-focus");
                            }
                        }, true);
                        document.addEventListener("click", function(e) {
                            var t = e.target && e.target.closest ? e.target.closest("#vualtoo-focusbtn") : null;
                            if (!t) return;
                            setTimeout(function() {
                                if (!window.Watoo) return;
                                if (document.body.classList.contains("vualtoo-column")) Watoo.secuColFocus(); else if (!document.body.classList.contains("vualtoo-focus")) Watoo.secuHostFocusNettoie();
                            }, 0);
                        }, true);
                        document.addEventListener("keydown", function(e) {
                            if (window.Watoo && Watoo.secuHostTab(e)) return;
                            if (e.ctrlKey && e.altKey && e.shiftKey && (e.key === "W" || e.key === "w" || e.code === "KeyW")) {
                                e.preventDefault();
                                e.stopPropagation();
                                window.WatooFullResetSecu(true);
                                return;
                            }
                            if (e.ctrlKey && e.altKey && e.shiftKey && (e.key === "B" || e.key === "b" || e.code === "KeyB")) {
                                e.preventDefault();
                                e.stopPropagation();
                                window.WatooFullOuvreSecu();
                            }
                        }, true);
                        document.addEventListener("keyup", function(e) {
                            if (e.ctrlKey && e.altKey && e.shiftKey && (e.key === "B" || e.key === "b" || e.code === "KeyB")) {
                                e.preventDefault();
                                e.stopPropagation();
                                window.WatooFullOuvreSecu();
                            }
                        }, true);
                        function initSync() {
                            if (document.body.classList.contains("vualtoo-column") && document.body.classList.contains("vualtoo-open")) {
                                Watoo.secuSauveScroll();
                                Watoo.secuHostInert(true);
                                Watoo.secuColSync();
                            } else if (!document.body.classList.contains("vualtoo-open")) Watoo.secuColFerme(); else Watoo.secuHostInert(false);
                        }
                        setTimeout(initSync, 0);
                        setTimeout(initSync, 120);
                        setTimeout(initSync, 500);
                    },
                    bindNewTools: function() {},
                    barStyle: 0,
                    clampBarStyle: function(v) {
                        v = parseInt(v, 10);
                        if (isNaN(v) || v < 0 || v > 2) v = 0;
                        return v;
                    },
                    barStyleText: function() {
                        return this.barStyle === 2 ? "blanc" : this.barStyle === 1 ? "lisible" : "standard";
                    },
                    tagBarFnBtn: function() {
                        document.querySelectorAll("#vualtoo-bar .vualtoo-tool,#vualtoo-bar .vualtoo-head-btn,#vualtoo-bar .vualtoo-tab").forEach(function(b) {
                            b.classList.add("vualtoo-fn-btn");
                        });
                    },
                    applyBarStyle: function(v) {
                        var b = document.getElementById("vualtoo-bar"), t = document.getElementById("vualtoo-bar-style"), s = "";
                        this.barStyle = this.clampBarStyle(v);
                        this.tagBarFnBtn();
                        if (b) {
                            b.classList.remove("vualtoo-bar-style-1", "vualtoo-bar-style-2");
                            if (this.barStyle > 0) b.classList.add("vualtoo-bar-style-" + this.barStyle);
                        }
                        if (t) {
                            s = "Style de barre Watoo : " + this.barStyleText();
                            t.setAttribute("data-vualtoo-bar-style", String(this.barStyle));
                            t.setAttribute("aria-label", s);
                            t.setAttribute("aria-pressed", this.barStyle > 0 ? "true" : "false");
                            t.title = s;
                            t.textContent = "";
                        }
                        this.updateOffset();
                        if (document.body.classList.contains("vualtoo-zebra") && this.scheduleZebraUpdate) this.scheduleZebraUpdate();
                    },
                    cycleBarStyle: function() {
                        this.applyBarStyle((this.barStyle || 0) + 1);
                        this.notifyConfigChange();
                    },
                    toggleContrast: function(kind) {
                        var s = this, list = [ "light", "medium", "dark" ], id = "vualtoo-" + kind, on = !document.body.classList.contains(id);
                        list.forEach(function(x) {
                            document.body.classList.remove("vualtoo-" + x);
                            var b = document.getElementById("vualtoo-" + x);
                            if (b) b.classList.remove("active");
                            s.remember("vualtoo-" + x, false);
                        });
                        if (on) {
                            document.body.classList.add(id);
                            var b = document.getElementById(id);
                            if (b) b.classList.add("active");
                            s.remember(id, true);
                        }
                        s.applyBarStyle(s.barStyle);
                        s.notifyConfigChange();
                    },
                    init: function() {
                        if (document.getElementById("vualtoo-bar")) return;
                        this.version = window.WATOO_VERSION || "v4.00";
                        var h = "";
                        h += '<div id="vualtoo-bar" style="position:fixed!important;top:0!important;left:0!important;right:0!important;width:100vw!important"><div id="vualtoo-top"><div id="vualtoo-left"><div id="vualtoo-brand"><div id="vualtoo-logo">Watoo</div><div id="vualtoo-version">' + this.version + '</div></div><div id="vualtoo-switch"></div><button id="vualtoo-bar-style" type="button" title="Style de barre Watoo" aria-label="Style de barre Watoo : standard" aria-pressed="false"></button></div>';
                        h += '<div id="vualtoo-center"><div class="vualtoo-tabs"><button class="vualtoo-tab active" data-panel="texte">Texte</button><button class="vualtoo-tab" data-panel="affichage">Affichage</button><button class="vualtoo-tab" data-panel="lecture">Lecture</button><button class="vualtoo-tab" data-panel="navigation">Navigation</button><button class="vualtoo-tab" data-panel="outils">Outils</button></div></div>';
                        h += '<div id="vualtoo-right"><button class="vualtoo-head-btn" id="vualtoo-normal">Normale</button><button class="vualtoo-head-btn" id="vualtoo-aide">Aide</button><button class="vualtoo-head-btn" id="vualtoo-close">X</button></div></div>';
                        h += '<div id="vualtoo-panels"><div class="vualtoo-panel active" id="panel-texte"><button class="vualtoo-tool" id="vualtoo-a-plus">A+</button><button class="vualtoo-tool" id="vualtoo-a-moins">A-</button><button class="vualtoo-tool" id="vualtoo-bold">Gras</button><button class="vualtoo-tool" id="vualtoo-font">Police</button><button class="vualtoo-tool" id="vualtoo-line">Interligne</button><button class="vualtoo-tool" id="vualtoo-uppercase">Majuscules</button></div>';
                        h += '<div class="vualtoo-panel" id="panel-affichage"><button class="vualtoo-tool" id="vualtoo-light">Contraste clair</button><button class="vualtoo-tool" id="vualtoo-medium">Contraste intermediaire</button><button class="vualtoo-tool" id="vualtoo-dark">Contraste sombre</button></div>';
                        h += '<div class="vualtoo-panel" id="panel-lecture"><button class="vualtoo-tool" id="vualtoo-maskbtn">Masque lecture</button><button class="vualtoo-tool" id="vualtoo-column">Colonne</button><button class="vualtoo-tool" id="vualtoo-ruler">Regle lecture</button><button class="vualtoo-tool" id="vualtoo-zebra">Lignes alternees</button></div>';
                        h += '<div class="vualtoo-panel" id="panel-navigation"><button class="vualtoo-tool" id="vualtoo-focusbtn">Focus clavier</button><button class="vualtoo-tool" id="vualtoo-scrollbar">Defilement</button></div><div class="vualtoo-panel" id="panel-outils"><button class="vualtoo-tool" id="vualtoo-loupe">Loupe</button></div></div></div>';
                        h += '<div id="vualtoo-reading-mask"></div><div id="vualtoo-reading-ruler"></div><div id="vualtoo-zebra-overlay"></div><div id="vualtoo-help-overlay"><div id="vualtoo-help-box" role="dialog" aria-modal="true"><div id="vualtoo-help-content"></div><button id="vualtoo-help-close">Fermer</button></div></div>';
                        document.body.insertAdjacentHTML("afterbegin", h);
                        document.body.classList.remove("vualtoo-mask", "vualtoo-mask-active");
                        this.unbindMaskMove();
                        this.markRoots();
                        this.bindTabs();
                        this.tagBarFnBtn();
                        this.applyBarStyle(this.barStyle);
                        var s = this;
                        document.addEventListener("keydown", function(e) {
                            if (e.key === "Escape") s.escapeLast();
                        });
                        window.addEventListener("resize", function() {
                            if (document.body.classList.contains("vualtoo-open")) s.updateBottomSpacer();
                            if (document.body.classList.contains("vualtoo-open")) {
                                s.fixOverlayCollisions();
                                s.addBottomSpacers();
                                s.applyBarStyle(s.barStyle);
                            }
                            if (document.body.classList.contains("vualtoo-ruler-active")) s.positionRuler(window.innerHeight * .5);
                            if (document.body.classList.contains("vualtoo-mask-active")) s.positionMask(s.maskTop || window.innerHeight * .45);
                        });
                        document.getElementById("vualtoo-switch").onclick = function() {
                            s.toggleEnabled();
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-bar-style").onclick = function(e) {
                            if (e) {
                                e.preventDefault();
                                e.stopPropagation();
                            }
                            s.cycleBarStyle();
                            return false;
                        };
                        document.getElementById("vualtoo-close").onclick = function() {
                            s.close();
                        };
                        document.getElementById("vualtoo-normal").onclick = function() {
                            s.reset();
                            s.applyBarStyle(s.barStyle);
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-aide").onclick = function() {
                            s.openHelp();
                        };
                        document.getElementById("vualtoo-help-close").onclick = function() {
                            s.closeHelp();
                        };
                        document.getElementById("vualtoo-help-overlay").onclick = function(e) {
                            if (e.target.id === "vualtoo-help-overlay") s.closeHelp();
                        };
                        document.getElementById("vualtoo-a-plus").onclick = function() {
                            if (!s.enabled) return;
                            if (s.zoom < 4) s.zoom++;
                            s.applyZoom();
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-a-moins").onclick = function() {
                            if (!s.enabled) return;
                            if (s.zoom > -2) s.zoom--;
                            s.applyZoom();
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-bold").onclick = function() {
                            if (!s.enabled) return;
                            document.body.classList.toggle("vualtoo-bold");
                            this.classList.toggle("active");
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-font").onclick = function() {
                            if (!s.enabled) return;
                            document.body.classList.toggle("vualtoo-font");
                            this.classList.toggle("active");
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-line").onclick = function() {
                            if (!s.enabled) return;
                            document.body.classList.toggle("vualtoo-line");
                            this.classList.toggle("active");
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-uppercase").onclick = function() {
                            if (!s.enabled) return;
                            document.body.classList.toggle("vualtoo-uppercase");
                            this.classList.toggle("active");
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-light").onclick = function() {
                            if (!s.enabled) return;
                            s.toggleContrast("light");
                        };
                        document.getElementById("vualtoo-medium").onclick = function() {
                            if (!s.enabled) return;
                            s.toggleContrast("medium");
                        };
                        document.getElementById("vualtoo-dark").onclick = function() {
                            if (!s.enabled) return;
                            s.toggleContrast("dark");
                        };
                        document.getElementById("vualtoo-maskbtn").onclick = function() {
                            if (!s.enabled) return;
                            var on = !document.body.classList.contains("vualtoo-mask-active");
                            document.body.classList.toggle("vualtoo-mask", on);
                            document.body.classList.toggle("vualtoo-mask-active", on);
                            this.classList.toggle("active", on);
                            s.remember("vualtoo-maskbtn", on);
                            if (on) {
                                s.showMask();
                                s.positionMask(window.innerHeight * .45);
                                s.bindMaskMove();
                            } else {
                                document.body.classList.remove("vualtoo-mask", "vualtoo-mask-active");
                                s.hideMask();
                                s.unbindMaskMove();
                            }
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-column").onclick = function() {
                            if (!s.enabled) return;
                            document.body.classList.toggle("vualtoo-column");
                            this.classList.toggle("active");
                            s.applyColumnLayout(document.body.classList.contains("vualtoo-column"));
                            s.refreshScrollbar();
                            s.remember("vualtoo-column", this.classList.contains("active"));
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-focusbtn").onclick = function() {
                            if (!s.enabled) return;
                            document.body.classList.toggle("vualtoo-focus");
                            this.classList.toggle("active");
                            s.remember("vualtoo-focusbtn", this.classList.contains("active"));
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-loupe").onclick = function() {
                            s.toggleLoupe(this);
                            s.notifyConfigChange();
                        };
                        document.getElementById("vualtoo-bar").addEventListener("click", function() {
                            setTimeout(function() {
                                Watoo.notifyConfigChange();
                            }, 0);
                        });
                        this.bindNewTools();
                    }
                };
                Watoo.bindNewTools = function() {
                    function q(id) {
                        return document.getElementById(id);
                    }
                    var b;
                    b = q("vualtoo-uppercase");
                    if (b) b.onclick = function(e) {
                        if (e) {
                            e.preventDefault();
                            e.stopPropagation();
                        }
                        if (!Watoo.enabled) return false;
                        var on = !document.body.classList.contains("vualtoo-uppercase");
                        Watoo.toolUppercase(on);
                        Watoo.remember && Watoo.remember("vualtoo-uppercase", on);
                        Watoo.notifyConfigChange && Watoo.notifyConfigChange();
                        return false;
                    };
                    b = q("vualtoo-scrollbar");
                    if (b) b.onclick = function(e) {
                        if (e) {
                            e.preventDefault();
                            e.stopPropagation();
                        }
                        if (!Watoo.enabled) return false;
                        var on = !document.body.classList.contains("vualtoo-scrollbar");
                        Watoo.toolScrollbar(on);
                        Watoo.remember && Watoo.remember("vualtoo-scrollbar", on);
                        Watoo.notifyConfigChange && Watoo.notifyConfigChange();
                        return false;
                    };
                    b = q("vualtoo-ruler");
                    if (b) b.onclick = function(e) {
                        if (e) {
                            e.preventDefault();
                            e.stopPropagation();
                        }
                        if (!Watoo.enabled) return false;
                        var on = !document.body.classList.contains("vualtoo-ruler-active");
                        Watoo.toolRuler(on);
                        Watoo.remember && Watoo.remember("vualtoo-ruler", on);
                        Watoo.notifyConfigChange && Watoo.notifyConfigChange();
                        return false;
                    };
                    b = q("vualtoo-zebra");
                    if (b) b.onclick = function(e) {
                        if (e) {
                            e.preventDefault();
                            e.stopPropagation();
                        }
                        if (!Watoo.enabled) return false;
                        var on = !document.body.classList.contains("vualtoo-zebra");
                        Watoo.toolZebra(on);
                        Watoo.remember && Watoo.remember("vualtoo-zebra", on);
                        Watoo.notifyConfigChange && Watoo.notifyConfigChange();
                        return false;
                    };
                };
                window.WATOO_READY_JS = "1";
                window.WatooOpen = function(src) {
                    if (window.Watoo) {
                        if (!document.getElementById("vualtoo-bar")) Watoo.init();
                        Watoo.show(src || document.activeElement);
                    }
                };
                window.WatooClose = function() {
                    if (window.Watoo) Watoo.close();
                };
                (function() {
                    function P() {
                        if (!window.Watoo || Watoo.__watooImgAriaV4Fix16) return;
                        Watoo.__watooImgAriaV4Fix16 = true;
                        Watoo.imageMode = 0;
                        Watoo.__lastContrastKind = "";
                        function q(id) {
                            return document.getElementById(id);
                        }
                        function imp(e, n, v) {
                            try {
                                if (v === null) e.style.removeProperty(n); else e.style.setProperty(n, v, "important");
                            } catch (x) {}
                        }
                        function k() {
                            if (document.body.classList.contains("vualtoo-medium")) return "medium";
                            if (document.body.classList.contains("vualtoo-dark")) return "dark";
                            if (document.body.classList.contains("vualtoo-light")) return "light";
                            return "";
                        }
                        function m(v) {
                            v = parseInt(v, 10);
                            if (isNaN(v) || v < 0 || v > 2) v = 0;
                            return v;
                        }
                        function bs(c) {
                            var v = 0, s = "";
                            if (c && (typeof c.barStyle === "number" || typeof c.barStyle === "string")) v = parseInt(c.barStyle, 10); else if (c && (typeof c.nBarStyle === "number" || typeof c.nBarStyle === "string")) v = parseInt(c.nBarStyle, 10); else if (c && typeof c.sBarStyle === "string") {
                                s = c.sBarStyle.toLowerCase();
                                v = s === "blanc" ? 2 : s === "lisible" ? 1 : 0;
                            }
                            if (isNaN(v) || v < 0 || v > 2) v = 0;
                            return v;
                        }
                        function mt(v) {
                            v = m(v);
                            return v === 2 ? "Filtre leger" : v === 1 ? "Cadre image" : "Images normales";
                        }
                        function txt(v) {
                            v = String(v || "").replace(/\s+/g, " ").trim().toLowerCase();
                            return v !== "" && v !== "none" && v !== "null" && v !== "undefined";
                        }
                        function sem(e) {
                            return e.getAttribute("role") === "img" || txt(e.getAttribute("alt")) || txt(e.getAttribute("title")) || txt(e.getAttribute("aria-label"));
                        }
                        function host(e) {
                            return !!(e && e.closest && e.closest(".vualtoo-target-root,#vualtoo-column-reader"));
                        }
                        function out(e) {
                            return !e || !e.tagName || !!e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-magnifier,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-zebra-overlay,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui],script,style,link,meta,noscript");
                        }
                        function size(e) {
                            var r = null;
                            try {
                                r = e.getBoundingClientRect();
                            } catch (x) {
                                return null;
                            }
                            if (!r || r.width < 1 || r.height < 1) return null;
                            return {
                                w: r.width,
                                h: r.height
                            };
                        }
                        function isMedia(e) {
                            var t = e.tagName.toUpperCase(), tp = String(e.getAttribute("type") || "").toLowerCase();
                            return t === "IMG" || t === "INPUT" && tp === "image";
                        }
                        function bg(e) {
                            try {
                                var b = window.getComputedStyle(e).backgroundImage || "";
                                return b && b !== "none";
                            } catch (x) {
                                return false;
                            }
                        }
                        function cand(e) {
                            var z = null, t = "", s = "";
                            if (!host(e) || out(e) || e.closest(".vualtoo-ignore-img")) return false;
                            z = size(e);
                            if (!z) return false;
                            if (isMedia(e)) return sem(e) || z.w >= 18 && z.h >= 18;
                            if (!bg(e)) return false;
                            t = e.tagName.toUpperCase();
                            if (/^(HTML|BODY|FORM|TABLE|THEAD|TBODY|TFOOT|TR|TH|TD|COL|COLGROUP|CAPTION|UL|OL|LI)$/i.test(t)) return false;
                            if (!sem(e) && e.closest("thead,th,[role='columnheader'],[aria-sort]")) return false;
                            try {
                                s = String(e.innerText || e.textContent || "").replace(/\s+/g, " ").trim();
                            } catch (x) {
                                s = "";
                            }
                            if (s) return false;
                            return sem(e) || z.w >= 18 && z.h >= 18;
                        }
                        function markIgnored() {
                            document.querySelectorAll(".vualtoo-target-root img,.vualtoo-target-root input[type='image'],#vualtoo-column-reader img,#vualtoo-column-reader input[type='image']").forEach(function(e) {
                                var a = e.hasAttribute("data-vualtoo-img-auto-ignore");
                                if (!host(e) || out(e)) return;
                                if (a) {
                                    e.classList.remove("vualtoo-ignore-img");
                                    e.removeAttribute("data-vualtoo-img-auto-ignore");
                                }
                                if (e.classList.contains("vualtoo-ignore-img")) return;
                                if (cand(e)) return;
                                e.classList.add("vualtoo-ignore-img");
                                e.setAttribute("data-vualtoo-img-auto-ignore", "1");
                            });
                        }
                        function collect() {
                            var a = [], s = ".vualtoo-target-root img,.vualtoo-target-root input[type='image'],.vualtoo-target-root [role='img'],.vualtoo-target-root [style*='background-image'],.vualtoo-target-root button,.vualtoo-target-root a,.vualtoo-target-root span,.vualtoo-target-root div,.vualtoo-target-root figure,.vualtoo-target-root picture,#vualtoo-column-reader img,#vualtoo-column-reader input[type='image'],#vualtoo-column-reader [role='img'],#vualtoo-column-reader [style*='background-image'],#vualtoo-column-reader button,#vualtoo-column-reader a,#vualtoo-column-reader span,#vualtoo-column-reader div,#vualtoo-column-reader figure,#vualtoo-column-reader picture";
                            document.querySelectorAll(s).forEach(function(e) {
                                if (a.indexOf(e) < 0 && cand(e)) a.push(e);
                            });
                            return a;
                        }
                        Watoo.contrastKind = k;
                        Watoo.clampImageMode = m;
                        Watoo.imageModeText = mt;
                        function baseStyle(e) {
                            var b = document.body, cls = [ "vualtoo-dark", "vualtoo-medium", "vualtoo-light", "vualtoo-contraste-1", "vualtoo-contraste-2", "vualtoo-contraste-3", "vualtoo-img-mode-0", "vualtoo-img-mode-1", "vualtoo-img-mode-2" ], on = [], cs = null, o = {
                                image: "none",
                                pos: "0% 0%",
                                rep: "repeat",
                                size: "auto",
                                color: "transparent"
                            };
                            cls.forEach(function(c) {
                                if (b.classList.contains(c)) {
                                    on.push(c);
                                    b.classList.remove(c);
                                }
                            });
                            try {
                                cs = window.getComputedStyle(e);
                                o.image = cs.backgroundImage || "none";
                                o.pos = cs.backgroundPosition || "0% 0%";
                                o.rep = cs.backgroundRepeat || "repeat";
                                o.size = cs.backgroundSize || "auto";
                                o.color = cs.backgroundColor || "transparent";
                            } catch (x) {} finally {
                                on.forEach(function(c) {
                                    b.classList.add(c);
                                });
                            }
                            return o;
                        }
                        function store(e) {
                            var r = null, n = null;
                            if (!e || e.getAttribute("data-vualtoo-img-saved") === "1") return;
                            e.setAttribute("data-vualtoo-img-saved", "1");
                            e.setAttribute("data-vualtoo-img-css", e.style.cssText || "");
                            e.setAttribute("data-vualtoo-img-src", e.getAttribute("src") || "");
                            e.setAttribute("data-vualtoo-img-srcset", e.getAttribute("srcset") || "");
                            try {
                                r = e.getBoundingClientRect();
                                e.setAttribute("data-vualtoo-img-w", String(Math.round(r.width || 0)));
                                e.setAttribute("data-vualtoo-img-h", String(Math.round(r.height || 0)));
                                if (!isMedia(e) && bg(e)) {
                                    n = baseStyle(e);
                                    e.setAttribute("data-vualtoo-img-bg", e.style.backgroundImage || n.image || "none");
                                    e.setAttribute("data-vualtoo-img-pos", e.style.backgroundPosition || n.pos || "0% 0%");
                                    e.setAttribute("data-vualtoo-img-rep", e.style.backgroundRepeat || n.rep || "repeat");
                                    e.setAttribute("data-vualtoo-img-size", e.style.backgroundSize || n.size || "auto");
                                    e.setAttribute("data-vualtoo-img-color", e.style.backgroundColor || n.color || "transparent");
                                    e.setAttribute("data-vualtoo-img-kind", "bg");
                                } else e.setAttribute("data-vualtoo-img-kind", "media");
                            } catch (x) {}
                            e.classList.add("vualtoo-host-image");
                        }
                        function prime() {
                            if (k()) return;
                            markIgnored();
                            collect().forEach(store);
                        }
                        function restore(e, forget) {
                            if (!e || e.getAttribute("data-vualtoo-img-saved") !== "1") return;
                            var css = e.getAttribute("data-vualtoo-img-css") || "", s = e.getAttribute("data-vualtoo-img-src") || "", ss = e.getAttribute("data-vualtoo-img-srcset") || "", tp = String(e.getAttribute("type") || "").toLowerCase();
                            e.style.cssText = css;
                            if (e.tagName === "IMG" || tp === "image") {
                                if (s) e.setAttribute("src", s); else e.removeAttribute("src");
                                if (ss) e.setAttribute("srcset", ss); else e.removeAttribute("srcset");
                            }
                            e.classList.remove("vualtoo-host-image");
                            if (forget) [ "data-vualtoo-img-saved", "data-vualtoo-img-css", "data-vualtoo-img-src", "data-vualtoo-img-srcset", "data-vualtoo-img-w", "data-vualtoo-img-h", "data-vualtoo-img-bg", "data-vualtoo-img-pos", "data-vualtoo-img-rep", "data-vualtoo-img-size", "data-vualtoo-img-color", "data-vualtoo-img-kind" ].forEach(function(a) {
                                e.removeAttribute(a);
                            });
                        }
                        function restoreSaved(forget) {
                            document.querySelectorAll("[data-vualtoo-img-saved='1']").forEach(function(e) {
                                if (host(e) && !out(e)) restore(e, forget);
                            });
                        }
                        function dims(e) {
                            var w = parseInt(e.getAttribute("data-vualtoo-img-w") || "0", 10), h = parseInt(e.getAttribute("data-vualtoo-img-h") || "0", 10);
                            if (w > 1) imp(e, "width", w + "px");
                            if (h > 1) imp(e, "height", h + "px");
                        }
                        function medium() {
                            return k() === "medium";
                        }
                        function applyBg(e, f) {
                            store(e);
                            restore(e, false);
                            imp(e, "background-image", e.getAttribute("data-vualtoo-img-bg") || "none");
                            imp(e, "background-position", e.getAttribute("data-vualtoo-img-pos") || "0% 0%");
                            imp(e, "background-repeat", e.getAttribute("data-vualtoo-img-rep") || "repeat");
                            imp(e, "background-size", e.getAttribute("data-vualtoo-img-size") || "auto");
                            imp(e, "background-color", e.getAttribute("data-vualtoo-img-color") || "transparent");
                            imp(e, "filter", f || "none");
                            imp(e, "opacity", "1");
                            imp(e, "mix-blend-mode", "normal");
                        }
                        function applyMedia(e, f) {
                            store(e);
                            restore(e, false);
                            imp(e, "background-color", medium() ? "#eeeeee" : "#fff");
                            imp(e, "border", "0");
                            imp(e, "box-shadow", "none");
                            imp(e, "box-sizing", "border-box");
                            imp(e, "filter", f || "none");
                            imp(e, "opacity", "1");
                            imp(e, "mix-blend-mode", "normal");
                            imp(e, "object-fit", "contain");
                        }
                        function normal(e) {
                            if ((e.getAttribute("data-vualtoo-img-kind") || "") === "bg" || !isMedia(e)) applyBg(e, "none"); else applyMedia(e, "none");
                        }
                        function cadre(e) {
                            var p = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==", tp = String(e.getAttribute("type") || "").toLowerCase(), kk = k(), fond = kk === "dark" ? "#000" : kk === "medium" ? "#eeeeee" : "#fff", trait = kk === "dark" ? "#fff" : kk === "medium" ? "#1a1a1a" : "#000";
                            store(e);
                            restore(e, false);
                            if (e.tagName === "IMG" || tp === "image") {
                                if (e.hasAttribute("srcset")) e.setAttribute("srcset", "");
                                e.setAttribute("src", p);
                            }
                            imp(e, "background-image", "none");
                            imp(e, "background-color", fond);
                            imp(e, "border", "2px solid " + trait);
                            imp(e, "box-shadow", "0 0 0 2px " + fond);
                            imp(e, "box-sizing", "border-box");
                            imp(e, "filter", "none");
                            imp(e, "opacity", "1");
                            imp(e, "mix-blend-mode", "normal");
                            dims(e);
                        }
                        function filtre(e) {
                            if ((e.getAttribute("data-vualtoo-img-kind") || "") === "bg" || !isMedia(e)) applyBg(e, "grayscale(.85) contrast(1.08)"); else applyMedia(e, "grayscale(.85) contrast(1.08)");
                        }
                        Watoo.applyHostImages = function() {
                            var kk = k(), mm = m(this.imageMode), a = [];
                            restoreSaved(false);
                            markIgnored();
                            if (!kk) {
                                restoreSaved(false);
                                prime();
                                this.__watooHostImageCount = 0;
                                return;
                            }
                            a = collect();
                            a.forEach(store);
                            if (mm === 0) a.forEach(normal); else if (mm === 1) a.forEach(cadre); else a.forEach(filtre);
                            this.__watooHostImageCount = a.length;
                        };
                        Watoo.updateImageButtons = function() {
                            var kk = k(), i = 0, b = null, on = false, d = q("vualtoo-dark-cell"), md = q("vualtoo-medium-cell"), l = q("vualtoo-light-cell");
                            if (d) d.classList.toggle("vualtoo-contrast-active", kk === "dark");
                            if (md) md.classList.toggle("vualtoo-contrast-active", kk === "medium");
                            if (l) l.classList.toggle("vualtoo-contrast-active", kk === "light");
                            [ "light", "medium", "dark" ].forEach(function(x) {
                                var box = q("vualtoo-image-options-" + x);
                                if (box) box.setAttribute("aria-hidden", kk === x ? "false" : "true");
                                for (i = 0; i < 3; i++) {
                                    b = q("vualtoo-img-" + x + "-" + i);
                                    on = !!kk && kk === x && Watoo.imageMode === i;
                                    if (b) {
                                        b.classList.toggle("active", on);
                                        b.setAttribute("aria-pressed", on ? "true" : "false");
                                        b.setAttribute("title", mt(i));
                                        b.setAttribute("aria-label", mt(i));
                                    }
                                }
                            });
                        };
                        Watoo.applyImageMode = function(v) {
                            this.imageMode = m(v);
                            document.body.classList.remove("vualtoo-img-mode-0", "vualtoo-img-mode-1", "vualtoo-img-mode-2");
                            if (k()) document.body.classList.add("vualtoo-img-mode-" + this.imageMode); else this.imageMode = 0;
                            this.applyHostImages();
                            this.updateImageButtons();
                        };
                        Watoo.setImageMode = function(v) {
                            if (!this.enabled || !k()) return false;
                            this.__lastContrastKind = k();
                            this.applyImageMode(v);
                            this.notifyConfigChange();
                            return false;
                        };
                        Watoo.syncContrastImages = function() {
                            var now = k(), old = this.__lastContrastKind || "";
                            if (now !== old) this.imageMode = 0;
                            this.__lastContrastKind = now;
                            this.applyImageMode(this.imageMode);
                        };
                        Watoo.ensureContrastCells = function() {
                            function wrap(id, kk) {
                                var b = q(id), p = null, c = null, box = null, i = 0, bt = null;
                                if (!b || b.closest(".vualtoo-contrast-cell")) return;
                                p = b.parentNode;
                                c = document.createElement("div");
                                c.id = "vualtoo-" + kk + "-cell";
                                c.className = "vualtoo-contrast-cell";
                                p.insertBefore(c, b);
                                c.appendChild(b);
                                box = document.createElement("div");
                                box.id = "vualtoo-image-options-" + kk;
                                box.className = "vualtoo-image-options";
                                box.setAttribute("aria-hidden", "true");
                                for (i = 0; i < 3; i++) {
                                    bt = document.createElement("button");
                                    bt.type = "button";
                                    bt.id = "vualtoo-img-" + kk + "-" + i;
                                    bt.className = "vualtoo-img-option";
                                    bt.onclick = function(n) {
                                        return function(e) {
                                            if (e) {
                                                e.preventDefault();
                                                e.stopPropagation();
                                            }
                                            return Watoo.setImageMode(n);
                                        };
                                    }(i);
                                    box.appendChild(bt);
                                }
                                c.appendChild(box);
                            }
                            wrap("vualtoo-light", "light");
                            wrap("vualtoo-medium", "medium");
                            wrap("vualtoo-dark", "dark");
                        };
                        Watoo.updateNativeAria = function() {
                            var kk = k();
                            document.querySelectorAll("#vualtoo-bar button,#vualtoo-help-overlay button,#vualtoo-aria-overlay button").forEach(function(b) {
                                b.setAttribute("type", "button");
                            });
                            document.querySelectorAll(".vualtoo-tab").forEach(function(t) {
                                var on = t.classList.contains("active");
                                t.setAttribute("role", "tab");
                                t.setAttribute("aria-selected", on ? "true" : "false");
                            });
                            [ "light", "medium", "dark" ].forEach(function(x) {
                                var b = q("vualtoo-" + x), on = kk === x;
                                if (b) {
                                    b.setAttribute("aria-pressed", on ? "true" : "false");
                                    b.setAttribute("aria-expanded", on ? "true" : "false");
                                    b.setAttribute("aria-controls", "vualtoo-image-options-" + x);
                                }
                            });
                            this.updateImageButtons && this.updateImageButtons();
                        };
                        function later() {
                            setTimeout(function() {
                                if (window.Watoo) {
                                    Watoo.applyHostImages();
                                    Watoo.updateNativeAria();
                                }
                            }, 0);
                            setTimeout(function() {
                                if (window.Watoo) Watoo.applyHostImages();
                            }, 120);
                            setTimeout(function() {
                                if (window.Watoo) Watoo.applyHostImages();
                            }, 300);
                        }
                        var oi = Watoo.init;
                        Watoo.init = function() {
                            var r = oi.apply(this, arguments);
                            this.ensureContrastCells();
                            prime();
                            this.__lastContrastKind = k();
                            this.imageMode = 0;
                            this.applyImageMode(0);
                            this.updateNativeAria();
                            return r;
                        };
                        var od = Watoo.deactivate;
                        Watoo.deactivate = function(id) {
                            if (id === "vualtoo-medium") {
                                document.body.classList.remove("vualtoo-medium");
                                this.setBtnState && this.setBtnState("vualtoo-medium", false);
                                this.remember && this.remember("vualtoo-medium", false);
                                this.syncContrastImages && this.syncContrastImages();
                                return true;
                            }
                            return typeof od === "function" ? od.apply(this, arguments) : false;
                        };
                        var on = Watoo.notifyConfigChange;
                        Watoo.notifyConfigChange = function() {
                            var now = k();
                            if (now !== this.__lastContrastKind) this.syncContrastImages(); else this.updateImageButtons();
                            return on.apply(this, arguments);
                        };
                        var og = Watoo.getConfig;
                        Watoo.getConfig = function() {
                            var c = og.apply(this, arguments), im = k() ? this.imageMode : 0;
                            c.imageMode = im;
                            c.nImageMode = im;
                            c.barStyle = this.barStyle || 0;
                            c.nBarStyle = c.barStyle;
                            c.sBarStyle = this.barStyleText ? this.barStyleText() : "standard";
                            return c;
                        };
                        var oa = Watoo.applyConfig;
                        Watoo.applyConfig = function(c) {
                            var r = oa.apply(this, arguments), im = 0, st = bs(c);
                            if (this.applyBarStyle) this.applyBarStyle(st);
                            if (c && (typeof c.imageMode === "number" || typeof c.imageMode === "string")) im = m(c.imageMode); else if (c && (typeof c.nImageMode === "number" || typeof c.nImageMode === "string")) im = m(c.nImageMode);
                            this.__lastContrastKind = k();
                            this.imageMode = k() ? im : 0;
                            this.applyImageMode(this.imageMode);
                            this.updateNativeAria();
                            later();
                            return r;
                        };
                        var or = Watoo.reset;
                        Watoo.reset = function() {
                            var r = or.apply(this, arguments);
                            document.body.classList.remove("vualtoo-medium");
                            this.setBtnState && this.setBtnState("vualtoo-medium", false);
                            this.imageMode = 0;
                            this.__lastContrastKind = "";
                            this.applyImageMode(0);
                            this.updateNativeAria();
                            return r;
                        };
                        if (typeof Watoo.buildColumnReader === "function") {
                            var ob = Watoo.buildColumnReader;
                            Watoo.buildColumnReader = function() {
                                var im = this.imageMode, kk = k(), r = null;
                                restoreSaved(false);
                                r = ob.apply(this, arguments);
                                this.imageMode = im;
                                this.__lastContrastKind = kk;
                                later();
                                return r;
                            };
                        }
                        if (typeof Watoo.applyColumnLayout === "function") {
                            var oc = Watoo.applyColumnLayout;
                            Watoo.applyColumnLayout = function() {
                                var r = oc.apply(this, arguments);
                                later();
                                return r;
                            };
                        }
                        if (document.getElementById("vualtoo-bar")) {
                            Watoo.ensureContrastCells();
                            prime();
                            Watoo.__lastContrastKind = k();
                            Watoo.imageMode = 0;
                            Watoo.applyImageMode(0);
                            Watoo.updateNativeAria();
                            later();
                        }
                    }
                    if (window.Watoo) P(); else setTimeout(P, 0);
                })();
                (function() {
                    var observer = null, timer = 0;
                    function update() {
                        var bar = document.getElementById("vualtoo-bar");
                        if (!bar || !bar.querySelector(".vualtoo-tabs")) return false;
                        bar.querySelectorAll(".vualtoo-tab[data-panel]").forEach(function(tab) {
                            var key = tab.getAttribute("data-panel") || "", panel = document.getElementById("panel-" + key), active = !!(panel && panel.querySelector(".vualtoo-tool.active,.vualtoo-img-option.active")), selected = tab.classList.contains("active"), label = tab.getAttribute("data-vualtoo-tab-label") || tab.textContent || key || "Watoo", aria = "";
                            label = String(label).replace(/\s*\u2605?\s*$/, "").trim();
                            if (!tab.hasAttribute("data-vualtoo-tab-label")) tab.setAttribute("data-vualtoo-tab-label", label);
                            tab.classList.toggle("vualtoo-tab-has-active", active);
                            aria = "Onglet " + label + (active ? " : fonctions actives" : " : aucune fonction active");
                            tab.setAttribute("aria-selected", selected ? "true" : "false");
                            tab.setAttribute("aria-label", aria);
                            tab.title = aria;
                        });
                        return true;
                    }
                    function plan() {
                        if (timer) return;
                        timer = setTimeout(function() {
                            timer = 0;
                            update();
                        }, 0);
                    }
                    function install() {
                        var bar = document.getElementById("vualtoo-bar");
                        if (!bar || !bar.querySelector(".vualtoo-tabs")) return false;
                        if (window.Watoo) Watoo.updateTabActiveMarkers = update;
                        window.WatooUpdateOngletActif = update;
                        if (bar.getAttribute("data-vualtoo-tab-marker") === "1") {
                            update();
                            return true;
                        }
                        bar.setAttribute("data-vualtoo-tab-marker", "1");
                        observer = new MutationObserver(function(list) {
                            var i = 0, m = null;
                            for (i = 0; i < list.length; i++) {
                                m = list[i];
                                if (m.type === "childList" || m.type === "attributes" && (m.attributeName === "class" || m.attributeName === "hidden" || m.attributeName === "style")) {
                                    plan();
                                    break;
                                }
                            }
                        });
                        observer.observe(bar, {
                            subtree: true,
                            childList: true,
                            attributes: true,
                            attributeFilter: [ "class", "hidden", "style" ]
                        });
                        update();
                        return true;
                    }
                    document.addEventListener("click", function() {
                        setTimeout(install, 0);
                    }, true);
                    document.addEventListener("keydown", function(e) {
                        if (e.key === "Escape") plan();
                    }, true);
                    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install); else setTimeout(install, 0);
                    setTimeout(install, 80);
                    setTimeout(install, 250);
                    setTimeout(install, 600);
                })();
                function WatooFull95EstBoutonSource(n) {
                    if (!n) return false;
                    if (n.nodeType === 3) n = n.parentNode;
                    if (!n || n.nodeType !== 1) return false;
                    return !!(n.classList && n.classList.contains("vualtoo-btn-picto") || n.closest && n.closest(".vualtoo-btn-picto"));
                }
                function WatooFull95GetConteneurWebDev(e) {
                    var p = e, d = null;
                    if (!p) return null;
                    if (p.id) {
                        d = document.getElementById("dww" + p.id);
                        if (d) return d;
                    }
                    while (p && p !== document.body && p !== document.documentElement) {
                        if (p.id && p.id.substring(0, 3) === "dww") return p;
                        p = p.parentNode;
                    }
                    return e;
                }
                function WatooFull95GetSource(src) {
                    var n = null, e = null;
                    if (typeof src === "string") {
                        n = document.getElementsByName(src);
                        e = document.getElementById(src) || (n && n.length ? n.item(0) : null);
                    } else e = src;
                    if (!e || !e.nodeType || e === document.body || e === document.documentElement) e = window.WATOO_V4_OPENER || document.activeElement;
                    if (!e || !e.nodeType || e === document.body || e === document.documentElement) return null;
                    if (e.closest && e.closest("#vualtoo-bar")) return null;
                    return WatooFull95GetConteneurWebDev(e);
                }
                function WatooFull95StopScrollbar() {
                    var b = document.getElementById("vualtoo-scrollbar");
                    document.body.classList.remove("vualtoo-scrollbar");
                    document.documentElement.classList.remove("vualtoo-scrollbar");
                    if (b) b.classList.remove("active");
                    document.querySelectorAll("#vualtoo-scrollbar-style,.vualtoo-scroll-proxy").forEach(function(e) {
                        if (e && e.parentNode) e.parentNode.removeChild(e);
                    });
                    if (window.Watoo && Watoo.scrollProxyResizeBound) {
                        window.removeEventListener("resize", Watoo.scrollProxyResizeBound);
                        window.removeEventListener("scroll", Watoo.scrollProxyResizeBound, true);
                        Watoo.scrollProxyResizeBound = null;
                    }
                }
                function WatooFull95RefreshScrollbar() {
                    if (!window.Watoo) return;
                    if (!document.body.classList.contains("vualtoo-scrollbar")) return;
                    if (typeof Watoo.toolScrollbar === "function") setTimeout(function() {
                        if (document.body.classList.contains("vualtoo-scrollbar")) Watoo.toolScrollbar(true);
                    }, 0);
                }
                function WatooFull95Patch() {
                    var oldIs = null, oldShow = null, oldClose = null, oldReset = null, oldToolScrollbar = null;
                    if (!window.Watoo) return;
                    if (Watoo.__watooFull95Patch) return;
                    Watoo.__watooFull95Patch = true;
                    oldIs = Watoo.isWatooNode;
                    oldShow = Watoo.show;
                    oldClose = Watoo.close;
                    oldReset = Watoo.reset;
                    oldToolScrollbar = Watoo.toolScrollbar;
                    Watoo.isWatooNode = function(n) {
                        if (WatooFull95EstBoutonSource(n)) return true;
                        if (oldIs) return oldIs.call(this, n);
                        return false;
                    };
                    Watoo.hideOpener = function(src) {
                        var e = WatooFull95GetSource(src);
                        if (!e) return;
                        this.openerButton = e;
                        if (!e.hasAttribute("data-vualtoo-btn-display")) e.setAttribute("data-vualtoo-btn-display", e.style.display || "");
                        if (!e.hasAttribute("data-vualtoo-btn-visibility")) e.setAttribute("data-vualtoo-btn-visibility", e.style.visibility || "");
                        e.style.visibility = "hidden";
                    };
                    Watoo.showOpener = function() {
                        var b = this.openerButton;
                        if (b && b.nodeType === 1) {
                            if (b.hasAttribute("data-vualtoo-btn-display")) {
                                b.style.display = b.getAttribute("data-vualtoo-btn-display");
                                b.removeAttribute("data-vualtoo-btn-display");
                            }
                            if (b.hasAttribute("data-vualtoo-btn-visibility")) {
                                b.style.visibility = b.getAttribute("data-vualtoo-btn-visibility");
                                b.removeAttribute("data-vualtoo-btn-visibility");
                            } else b.style.visibility = "";
                        }
                        this.openerButton = null;
                    };
                    Watoo.toolScrollbar = function(on) {
                        if (!on) {
                            WatooFull95StopScrollbar();
                            return;
                        }
                        if (typeof oldToolScrollbar === "function") oldToolScrollbar.call(this, true);
                    };
                    Watoo.refreshScrollbar = function() {
                        WatooFull95RefreshScrollbar();
                    };
                    Watoo.reset = function() {
                        WatooFull95StopScrollbar();
                        try {
                            if (typeof oldReset === "function") oldReset.call(this);
                        } finally {
                            WatooFull95StopScrollbar();
                            setTimeout(WatooFull95StopScrollbar, 0);
                            setTimeout(WatooFull95StopScrollbar, 80);
                            setTimeout(WatooFull95StopScrollbar, 250);
                            if (typeof this.notifyConfigChange === "function") this.notifyConfigChange();
                        }
                    };
                    Watoo.show = function(src) {
                        var e = WatooFull95GetSource(src), r = null;
                        if (typeof oldShow === "function") r = oldShow.call(this, e || src);
                        WatooFull95RefreshScrollbar();
                        return r;
                    };
                    Watoo.close = function() {
                        var r = null;
                        if (typeof oldClose === "function") r = oldClose.apply(this, arguments);
                        WatooFull95RefreshScrollbar();
                        return r;
                    };
                    if (!window.WATOO_FULL95_NORMAL_BIND) {
                        window.WATOO_FULL95_NORMAL_BIND = true;
                        document.addEventListener("click", function(e) {
                            var t = e.target;
                            if (t && t.closest && t.closest("#vualtoo-normal")) setTimeout(WatooFull95StopScrollbar, 0);
                        }, true);
                    }
                    window.WatooOpen = function(src) {
                        if (window.Watoo) {
                            if (!document.getElementById("vualtoo-bar")) Watoo.init();
                            Watoo.show(src || document.activeElement);
                        }
                    };
                    window.WatooClose = function() {
                        if (window.Watoo) Watoo.close();
                    };
                }
                WatooFull95Patch();
                (function() {
                    function WatooColRoot() {
                        var r = document.getElementById("vualtoo-column-reader");
                        if (document.body.classList.contains("vualtoo-column") && r) return r;
                        return null;
                    }
                    function WatooFixStyleOff() {
                        var s = document.getElementById("vualtoo-v4-full-fix-style");
                        if (s) s.textContent = "";
                    }
                    function WatooZebraRootFix() {
                        var r = WatooColRoot();
                        if (r) return r;
                        var f = window.Watoo && Watoo.getAppForm && Watoo.getAppForm();
                        return f || document.body;
                    }
                    function WatooZebraExcludedFix(e) {
                        var s = "#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-magnifier,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-zebra-overlay,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui],[data-webdev-class-usr*='vualtoo-btn-picto']";
                        if (!e || !e.closest) return !e;
                        return !!e.closest(s);
                    }
                    function WatooFixZebraCore() {
                        if (!window.Watoo) return;
                        Watoo.zebraRoot = WatooZebraRootFix;
                        Watoo.isZebraExcluded = WatooZebraExcludedFix;
                    }
                    function WatooLineH(root) {
                        var e = null, c = null, h = 0, r = null;
                        if (root && root.querySelector) e = root.querySelector(".vualtoo-column-item,p,div,span,li,td");
                        if (e) {
                            try {
                                c = getComputedStyle(e);
                                h = parseFloat(c.lineHeight);
                                if (isNaN(h) || h < 12) {
                                    r = e.getBoundingClientRect();
                                    h = r.height || 0;
                                }
                            } catch (x) {}
                        }
                        if (!h || h < 12) h = 24;
                        if (h > 42) h = 28;
                        return Math.round(h);
                    }
                    function WatooClearFallback() {
                        var z = document.getElementById("vualtoo-zebra-overlay");
                        if (!z) return;
                        z.style.removeProperty("left");
                        z.style.removeProperty("top");
                        z.style.removeProperty("width");
                        z.style.removeProperty("height");
                        z.style.removeProperty("background-image");
                        z.style.removeProperty("background-size");
                        z.style.removeProperty("background-position");
                    }
                    function WatooColumnFallback() {
                        var root = WatooColRoot(), z = document.getElementById("vualtoo-zebra-overlay"), rr = null, h = 0, step = 0, y = 0, col = "";
                        if (!root || !z || !document.body.classList.contains("vualtoo-zebra")) {
                            WatooClearFallback();
                            return;
                        }
                        if (z.children && z.children.length > 0) {
                            z.style.removeProperty("background-image");
                            return;
                        }
                        rr = root.getBoundingClientRect();
                        h = WatooLineH(root);
                        step = h * 2;
                        y = -(root.scrollTop % step);
                        col = document.body.classList.contains("vualtoo-dark") ? "rgba(255,255,0,.16)" : "rgba(0,87,255,.11)";
                        z.style.setProperty("display", "block", "important");
                        z.style.setProperty("visibility", "visible", "important");
                        z.style.setProperty("opacity", "1", "important");
                        z.style.setProperty("position", "fixed", "important");
                        z.style.setProperty("left", Math.round(rr.left) + "px", "important");
                        z.style.setProperty("top", Math.round(rr.top) + "px", "important");
                        z.style.setProperty("width", Math.round(rr.width) + "px", "important");
                        z.style.setProperty("height", Math.round(rr.height) + "px", "important");
                        z.style.setProperty("z-index", "999997", "important");
                        z.style.setProperty("pointer-events", "none", "important");
                        z.style.setProperty("background-image", "repeating-linear-gradient(to bottom," + col + " 0," + col + " " + h + "px,transparent " + h + "px,transparent " + step + "px)", "important");
                        z.style.setProperty("background-size", "100% " + step + "px", "important");
                        z.style.setProperty("background-position", "0 " + y + "px", "important");
                    }
                    function WatooBindColumnScroll() {
                        var r = WatooColRoot();
                        if (!r || r.__watooZebraColScroll) return;
                        if (r.__watooZebraColScrollOK) return;
                        r.__watooZebraColScrollOK = true;
                        r.addEventListener("scroll", function() {
                            if (document.body.classList.contains("vualtoo-zebra")) WatooColumnFallback();
                        }, {
                            passive: true
                        });
                    }
                    function WatooNativeZebra() {
                        if (!window.Watoo) return;
                        if (typeof Watoo.bindColumnZebraScroll === "function") try {
                            Watoo.bindColumnZebraScroll();
                        } catch (e) {}
                        if (typeof Watoo.scheduleZebraUpdate === "function") {
                            Watoo.scheduleZebraUpdate();
                            return;
                        }
                        if (typeof Watoo.updateZebraLines === "function") Watoo.updateZebraLines();
                    }
                    function WatooRecalcZebra() {
                        WatooFixStyleOff();
                        WatooFixZebraCore();
                        WatooBindColumnScroll();
                        if (!window.Watoo) return;
                        if (!document.body.classList.contains("vualtoo-zebra")) {
                            WatooClearFallback();
                            return;
                        }
                        setTimeout(WatooNativeZebra, 0);
                        setTimeout(WatooNativeZebra, 80);
                        setTimeout(WatooNativeZebra, 250);
                        setTimeout(WatooColumnFallback, 120);
                        setTimeout(WatooColumnFallback, 320);
                    }
                    function WatooWrapZebra(nom) {
                        var f = null;
                        if (!window.Watoo) return;
                        f = Watoo[nom];
                        if (typeof f !== "function") return;
                        if (f.__watooZebraWrapFinal) return;
                        Watoo[nom] = function() {
                            var r = f.apply(this, arguments);
                            WatooRecalcZebra();
                            return r;
                        };
                        Watoo[nom].__watooZebraWrapFinal = true;
                    }
                    function WatooInstallZebraRecalc() {
                        if (!window.Watoo) return;
                        WatooFixStyleOff();
                        WatooFixZebraCore();
                        WatooWrapZebra("applyZoom");
                        WatooWrapZebra("restoreFonts");
                        WatooWrapZebra("toolUppercase");
                        WatooWrapZebra("toolScrollbar");
                        WatooWrapZebra("toolRuler");
                        WatooWrapZebra("toolZebra");
                        WatooWrapZebra("applyColumnLayout");
                        WatooWrapZebra("buildColumnReader");
                        WatooWrapZebra("reset");
                        WatooWrapZebra("show");
                        WatooWrapZebra("close");
                        WatooWrapZebra("applyConfig");
                        if (!window.WATOO_ZEBRA_CLICK_WRAP_FINAL) {
                            window.WATOO_ZEBRA_CLICK_WRAP_FINAL = true;
                            document.addEventListener("click", function(e) {
                                if (e.target && e.target.closest && e.target.closest("#vualtoo-bar")) WatooRecalcZebra();
                            }, true);
                            window.addEventListener("resize", WatooRecalcZebra);
                        }
                        WatooRecalcZebra();
                    }
                    if (window.Watoo) WatooInstallZebraRecalc(); else setTimeout(WatooInstallZebraRecalc, 0);
                })();
                (function() {
                    function WatooColumnReader() {
                        var r = document.getElementById("vualtoo-column-reader");
                        if (document.body.classList.contains("vualtoo-column") && r) return r;
                        return null;
                    }
                    function WatooCleanClone(e) {
                        var q = 'a[href],area[href],button,input:not([type="hidden"]),textarea,select,summary,[contenteditable="true"],[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="switch"],[role="tab"],[role="menuitem"],[role="option"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="combobox"],[tabindex],iframe,object,embed,audio[controls],video[controls]';
                        if (!e || !e.querySelectorAll) return;
                        e.removeAttribute("aria-hidden");
                        e.querySelectorAll("[aria-hidden]").forEach(function(x) {
                            x.removeAttribute("aria-hidden");
                        });
                        e.querySelectorAll(q).forEach(function(x) {
                            x.setAttribute("tabindex", "-1");
                            x.setAttribute("data-vualtoo-loupe-clone", "1");
                        });
                    }
                    function WatooStyleColumnLoupeClone(cl, src) {
                        var rr = src.getBoundingClientRect(), w = Math.max(src.scrollWidth, src.clientWidth, rr.width, window.innerWidth), h = Math.max(src.scrollHeight, src.clientHeight, rr.height, window.innerHeight);
                        cl.style.setProperty("position", "absolute", "important");
                        cl.style.setProperty("left", "0", "important");
                        cl.style.setProperty("top", "0", "important");
                        cl.style.setProperty("right", "auto", "important");
                        cl.style.setProperty("bottom", "auto", "important");
                        cl.style.setProperty("width", w + "px", "important");
                        cl.style.setProperty("height", h + "px", "important");
                        cl.style.setProperty("min-width", w + "px", "important");
                        cl.style.setProperty("min-height", h + "px", "important");
                        cl.style.setProperty("max-width", "none", "important");
                        cl.style.setProperty("max-height", "none", "important");
                        cl.style.setProperty("overflow", "visible", "important");
                        cl.style.setProperty("transform", "none", "important");
                        cl.style.setProperty("z-index", "0", "important");
                        cl.style.setProperty("pointer-events", "none", "important");
                    }
                    function WatooForceColumnFlow(cl) {
                        var f = null;
                        if (!cl || !cl.querySelector) return;
                        f = cl.querySelector("#vualtoo-column-flow");
                        if (!f) return;
                        f.style.setProperty("column-count", "2", "important");
                        f.style.setProperty("column-gap", "48px", "important");
                        f.style.setProperty("column-rule", "1px solid #d1d5db", "important");
                        f.style.setProperty("column-fill", "balance", "important");
                        f.style.setProperty("width", "100%", "important");
                        f.style.setProperty("max-width", "1280px", "important");
                        f.style.setProperty("margin", "0 auto", "important");
                        f.style.setProperty("box-sizing", "border-box", "important");
                        f.style.setProperty("overflow", "visible", "important");
                    }
                    function WatooBuildColumnLoupe() {
                        var r = WatooColumnReader(), m = null, c = null, cl = null;
                        if (!r || !window.Watoo) return false;
                        if (typeof Watoo.__watooOldBuildLoupe === "function") Watoo.__watooOldBuildLoupe();
                        m = document.getElementById("vualtoo-magnifier");
                        c = document.getElementById("vualtoo-magnifier-content");
                        if (!m || !c) return false;
                        c.innerHTML = "";
                        c.style.position = "absolute";
                        c.style.left = "0";
                        c.style.top = "0";
                        c.style.transformOrigin = "0 0";
                        c.style.overflow = "visible";
                        c.style.width = Math.max(r.scrollWidth, r.clientWidth, window.innerWidth) + "px";
                        c.style.height = Math.max(r.scrollHeight, r.clientHeight, window.innerHeight) + "px";
                        cl = r.cloneNode(true);
                        WatooCleanClone(cl);
                        WatooStyleColumnLoupeClone(cl, r);
                        WatooForceColumnFlow(cl);
                        c.appendChild(cl);
                        Watoo.loupeReady = true;
                        return true;
                    }
                    function WatooPatchLoupeColonne() {
                        if (!window.Watoo) return;
                        if (Watoo.__watooLoupeColonnePatchV3) return;
                        Watoo.__watooLoupeColonnePatchV3 = true;
                        Watoo.__watooOldBuildLoupe = Watoo.buildLoupe;
                        Watoo.buildLoupe = function() {
                            if (WatooColumnReader()) return WatooBuildColumnLoupe();
                            if (typeof Watoo.__watooOldBuildLoupe === "function") return Watoo.__watooOldBuildLoupe.apply(this, arguments);
                            return false;
                        };
                        var oldMarkRoots = Watoo.markRoots;
                        Watoo.markRoots = function() {
                            var r = WatooColumnReader();
                            if (r) {
                                this.roots = [ r ];
                                r.classList.add("vualtoo-target-root");
                                return;
                            }
                            if (typeof oldMarkRoots === "function") return oldMarkRoots.apply(this, arguments);
                        };
                        var oldIsWatooNode = Watoo.isWatooNode;
                        Watoo.isWatooNode = function(n) {
                            var e = n, r = WatooColumnReader();
                            if (e && e.nodeType === 3) e = e.parentNode;
                            if (r && e && e.closest && e.closest("#vualtoo-column-reader")) return false;
                            if (typeof oldIsWatooNode === "function") return oldIsWatooNode.call(this, n);
                            return false;
                        };
                        var oldPaintLoupe = Watoo.paintLoupe;
                        Watoo.paintLoupe = function() {
                            var r = WatooColumnReader();
                            if (!r) {
                                if (typeof oldPaintLoupe === "function") return oldPaintLoupe.apply(this, arguments);
                                return;
                            }
                            Watoo.moveRaf = 0;
                            var m = document.getElementById("vualtoo-magnifier"), c = document.getElementById("vualtoo-magnifier-content");
                            if (!m || !c) return;
                            if (!Watoo.loupeReady || !c.firstElementChild) WatooBuildColumnLoupe();
                            var scale = Watoo.loupeScale || 2, x = Watoo.pendingX, y = Watoo.pendingY, rr = r.getBoundingClientRect(), mr = m.getBoundingClientRect(), w = mr.width || m.offsetWidth || 320, h = mr.height || m.offsetHeight || 230, ecart = 18, l = x + ecart, t = y + ecart, lx = 0, ly = 0, tx = 0, ty = 0;
                            if (l + w > window.innerWidth) l = x - w - ecart;
                            if (t + h > window.innerHeight) t = y - h - ecart;
                            if (l < 0) l = 0;
                            if (t < 0) t = 0;
                            m.style.transform = "translate3d(" + l + "px," + t + "px,0)";
                            lx = x - rr.left + r.scrollLeft;
                            ly = y - rr.top + r.scrollTop;
                            tx = w / 2 - lx * scale;
                            ty = h / 2 - ly * scale;
                            c.style.transform = "translate3d(" + tx + "px," + ty + "px,0) scale(" + scale + ")";
                        };
                        function reloupe(d) {
                            setTimeout(function() {
                                if (Watoo.loupeOn && WatooColumnReader()) {
                                    WatooBuildColumnLoupe();
                                    if (Watoo.lastMouse && typeof Watoo.moveLoupe === "function") Watoo.moveLoupe(Watoo.lastMouse);
                                }
                            }, d || 80);
                        }
                        var oldApplyColumnLayout = Watoo.applyColumnLayout;
                        Watoo.applyColumnLayout = function(on) {
                            var r = null;
                            if (typeof oldApplyColumnLayout === "function") r = oldApplyColumnLayout.apply(this, arguments);
                            reloupe(80);
                            reloupe(250);
                            return r;
                        };
                        var oldBuildColumnReader = Watoo.buildColumnReader;
                        if (typeof oldBuildColumnReader === "function") Watoo.buildColumnReader = function() {
                            var r = oldBuildColumnReader.apply(this, arguments);
                            reloupe(80);
                            return r;
                        };
                        var oldRemoveColumnReader = Watoo.removeColumnReader;
                        if (typeof oldRemoveColumnReader === "function") Watoo.removeColumnReader = function() {
                            var r = oldRemoveColumnReader.apply(this, arguments);
                            reloupe(80);
                            return r;
                        };
                        document.addEventListener("scroll", function() {
                            if (Watoo.loupeOn && WatooColumnReader() && Watoo.lastMouse && typeof Watoo.moveLoupe === "function") Watoo.moveLoupe(Watoo.lastMouse);
                        }, true);
                    }
                    if (window.Watoo) WatooPatchLoupeColonne(); else setTimeout(WatooPatchLoupeColonne, 0);
                })();
                (function() {
                    function WatooPatchClavierLecture() {
                        if (!window.Watoo) return;
                        if (Watoo.__watooLectureKeyPatchV3) return;
                        Watoo.__watooLectureKeyPatchV3 = true;
                        var oldPositionRuler = Watoo.positionRuler, oldToolPositionRuler = Watoo.toolPositionRuler, oldPositionMask = Watoo.positionMask, oldColMark = Watoo.secuColMark;
                        function WatooNettoieMarqueFocus(e) {
                            if (!e || !e.style) return;
                            e.classList && e.classList.remove("vualtoo-col-focus");
                            e.removeAttribute && e.removeAttribute("data-vualtoo-col-focus-mark");
                            e.style.removeProperty("outline");
                            e.style.removeProperty("outline-offset");
                            e.style.removeProperty("box-shadow");
                            e.style.removeProperty("background-color");
                        }
                        function WatooNettoieFocusColonne() {
                            document.querySelectorAll('#vualtoo-column-reader .vualtoo-col-focus,#vualtoo-column-reader [data-vualtoo-col-focus-mark="1"]').forEach(WatooNettoieMarqueFocus);
                        }
                        if (typeof oldColMark === "function" && !oldColMark.__watooFocusClean) {
                            Watoo.secuColMark = function() {
                                WatooNettoieFocusColonne();
                                var r = oldColMark.apply(this, arguments), m = document.querySelector("#vualtoo-column-reader .vualtoo-col-focus");
                                if (m) m.setAttribute("data-vualtoo-col-focus-mark", "1");
                                return r;
                            };
                            Watoo.secuColMark.__watooFocusClean = true;
                        }
                        document.addEventListener("focusout", function(e) {
                            var t = e.target;
                            if (t && t.closest && t.closest("#vualtoo-column-reader")) WatooNettoieMarqueFocus(t);
                            setTimeout(function() {
                                var a = document.activeElement;
                                if (!a || !a.closest || !a.closest("#vualtoo-column-reader")) WatooNettoieFocusColonne();
                            }, 0);
                        }, true);
                        if (typeof oldPositionRuler === "function") {
                            Watoo.positionRuler = function(y) {
                                this.lectureY = y;
                                this.rulerY = y;
                                return oldPositionRuler.apply(this, arguments);
                            };
                        }
                        if (typeof oldToolPositionRuler === "function") {
                            Watoo.toolPositionRuler = function(y) {
                                this.lectureY = y;
                                this.rulerY = y;
                                return oldToolPositionRuler.apply(this, arguments);
                            };
                        }
                        if (typeof oldPositionMask === "function") {
                            Watoo.positionMask = function(y) {
                                this.lectureY = y;
                                this.maskY = y;
                                return oldPositionMask.apply(this, arguments);
                            };
                        }
                        function WatooNotif() {
                            try {
                                if (window.Watoo && typeof Watoo.notifyConfigChange === "function") Watoo.notifyConfigChange();
                            } catch (e) {}
                        }
                        function WatooChampActif(e) {
                            var t = e && e.target ? e.target : null;
                            if (!t) return false;
                            return !!(t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
                        }
                        function WatooMoveLecture(dy) {
                            var hasRuler = document.body.classList.contains("vualtoo-ruler-active"), hasMask = document.body.classList.contains("vualtoo-mask-active"), y = 0, bar = null, min = 8, max = 0;
                            if (!hasRuler && !hasMask) return false;
                            y = Watoo.lectureY;
                            if (typeof y !== "number") y = Watoo.rulerY;
                            if (typeof y !== "number") y = Watoo.maskY;
                            if (typeof y !== "number") y = Math.round(window.innerHeight * .5);
                            bar = document.getElementById("vualtoo-bar");
                            min = bar && document.body.classList.contains("vualtoo-open") ? bar.offsetHeight + 8 : 8;
                            max = window.innerHeight - 8;
                            if (max < min) max = min;
                            y = Math.max(min, Math.min(max, y + dy));
                            Watoo.lectureY = y;
                            if (hasRuler && typeof Watoo.positionRuler === "function") Watoo.positionRuler(y); else if (hasRuler && typeof Watoo.toolPositionRuler === "function") Watoo.toolPositionRuler(y);
                            if (hasMask && typeof Watoo.positionMask === "function") Watoo.positionMask(y);
                            return true;
                        }
                        function WatooDeactive(id) {
                            try {
                                if (id === "vualtoo-maskbtn") {
                                    document.body.classList.remove("vualtoo-mask", "vualtoo-mask-active");
                                    var b = document.getElementById("vualtoo-maskbtn");
                                    if (b) b.classList.remove("active");
                                    if (typeof Watoo.hideMask === "function") Watoo.hideMask();
                                    if (typeof Watoo.unbindMaskMove === "function") Watoo.unbindMaskMove();
                                    if (typeof Watoo.remember === "function") Watoo.remember("vualtoo-maskbtn", false);
                                    return true;
                                }
                                return Watoo.deactivate && Watoo.deactivate(id);
                            } catch (e) {
                                return false;
                            }
                        }
                        function WatooEscapeCore() {
                            var id = "", i = 0, list = [];
                            if (document.body.classList.contains("vualtoo-help-open")) {
                                if (typeof Watoo.closeHelp === "function") Watoo.closeHelp();
                                return true;
                            }
                            if (Watoo.loupeOn) {
                                if (typeof Watoo.disableLoupe === "function") Watoo.disableLoupe();
                                return true;
                            }
                            if (Watoo.lastActions && Watoo.lastActions.length) {
                                while (Watoo.lastActions.length > 0) {
                                    id = Watoo.lastActions.pop();
                                    if (WatooDeactive(id)) return true;
                                }
                            }
                            list = [ "vualtoo-ruler", "vualtoo-maskbtn", "vualtoo-zebra", "vualtoo-column", "vualtoo-focusbtn", "vualtoo-scrollbar", "vualtoo-dark", "vualtoo-light", "vualtoo-uppercase" ];
                            for (i = 0; i < list.length; i++) {
                                id = list[i];
                                if (id === "vualtoo-ruler" && !document.body.classList.contains("vualtoo-ruler-active")) continue;
                                if (id === "vualtoo-maskbtn" && !document.body.classList.contains("vualtoo-mask-active")) continue;
                                if (id === "vualtoo-zebra" && !document.body.classList.contains("vualtoo-zebra")) continue;
                                if (id === "vualtoo-column" && !document.body.classList.contains("vualtoo-column")) continue;
                                if (id === "vualtoo-focusbtn" && !document.body.classList.contains("vualtoo-focus")) continue;
                                if (id === "vualtoo-scrollbar" && !document.body.classList.contains("vualtoo-scrollbar")) continue;
                                if (id === "vualtoo-dark" && !document.body.classList.contains("vualtoo-dark")) continue;
                                if (id === "vualtoo-light" && !document.body.classList.contains("vualtoo-light")) continue;
                                if (id === "vualtoo-uppercase" && !document.body.classList.contains("vualtoo-uppercase")) continue;
                                if (WatooDeactive(id)) return true;
                            }
                            return false;
                        }
                        Watoo.escapeLast = function() {
                            var ok = WatooEscapeCore();
                            if (ok) WatooNotif();
                            return ok;
                        };
                        document.addEventListener("keydown", function(e) {
                            var step = 0;
                            if (WatooChampActif(e) && e.key !== "Escape") return;
                            if (e.key === "Escape") {
                                if (WatooEscapeCore()) {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    WatooNotif();
                                }
                                return;
                            }
                            if (Watoo.loupeOn) return;
                            if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
                            step = e.shiftKey ? 60 : 20;
                            if (WatooMoveLecture(e.key === "ArrowUp" ? -step : step)) {
                                e.preventDefault();
                                e.stopPropagation();
                            }
                        }, true);
                    }
                    if (window.Watoo) WatooPatchClavierLecture(); else setTimeout(WatooPatchClavierLecture, 0);
                })();
                (function() {
                    window.WATOO_PERSIST_FIELD_ID = "C7";
                    window.WATOO_PERSIST_ACTIVE = false;
                    function lirePersist() {
                        var e = null, v = "";
                        if (window.WATOO_PERSIST_FIELD_ID) e = document.getElementById(window.WATOO_PERSIST_FIELD_ID);
                        if (!e) e = document.getElementById("SAI_WATOO_PersistActif");
                        if (!e) return false;
                        v = (e.value || e.getAttribute("value") || "").toString().toLowerCase();
                        return v === "1" || v === "true" || v === "vrai" || v === "yes" || v === "oui";
                    }
                    function ensureIco() {
                        var v = document.getElementById("vualtoo-version"), l = document.getElementById("vualtoo-version-line"), i = document.getElementById("vualtoo-persist-ico");
                        if (!v) return null;
                        if (!l) {
                            l = document.createElement("div");
                            l.id = "vualtoo-version-line";
                            if (v.parentNode) v.parentNode.insertBefore(l, v);
                            l.appendChild(v);
                        }
                        if (!i) {
                            i = document.createElement("span");
                            i.id = "vualtoo-persist-ico";
                            i.setAttribute("aria-hidden", "true");
                            i.setAttribute("title", "Persistance active");
                            l.appendChild(i);
                        }
                        return i;
                    }
                    window.WatooSetPersistActif = function(bActif) {
                        window.WATOO_PERSIST_ACTIVE = !!bActif;
                        var e = ensureIco();
                        if (!e) return;
                        if (window.WATOO_PERSIST_ACTIVE) e.classList.add("vualtoo-on"); else e.classList.remove("vualtoo-on");
                    };
                    window.WatooRefreshPersistActif = function() {
                        window.WatooSetPersistActif(lirePersist());
                    };
                    function patchSchemaLight() {
                        var f = null;
                        if (typeof window.WatooGetConfigJSON !== "function" || window.WATOO_RUNTIME_SCHEMA_LIGHT_PATCH) return;
                        window.WATOO_RUNTIME_SCHEMA_LIGHT_PATCH = true;
                        f = window.WatooGetConfigJSON;
                        window.WatooGetConfigJSON = function() {
                            var s = String(f.apply(this, arguments) || ""), c = null, e = null;
                            try {
                                c = JSON.parse(s || "{}");
                            } catch (x) {
                                return s;
                            }
                            if (!c || typeof c !== "object") c = {};
                            c.sSchema = "WATOO_RUNTIME_V1";
                            c.nSchemaVersion = 1;
                            s = JSON.stringify(c);
                            e = document.getElementById("vualtoo-config-json");
                            if (e) e.value = s;
                            return s;
                        };
                    }
                    function patchSchemaFull() {
                        var f = null;
                        if (!window.Watoo || typeof window.Watoo.getConfig !== "function" || window.Watoo.__runtimeSchemaPatch) return;
                        window.Watoo.__runtimeSchemaPatch = true;
                        f = window.Watoo.getConfig;
                        window.Watoo.getConfig = function() {
                            var c = f.apply(this, arguments);
                            if (!c || typeof c !== "object") c = {};
                            c.sSchema = "WATOO_RUNTIME_V1";
                            c.nSchemaVersion = 1;
                            return c;
                        };
                    }
                    function patchInitLight() {
                        if (typeof window.WatooInitialise !== "function" || window.WATOO_PERSIST_INIT_PATCH_LIGHT) return;
                        window.WATOO_PERSIST_INIT_PATCH_LIGHT = true;
                        var f = window.WatooInitialise;
                        window.WatooInitialise = function() {
                            var r = f.apply(this, arguments);
                            window.WatooRefreshPersistActif();
                            return r;
                        };
                    }
                    function patchInitFull() {
                        if (!window.Watoo || typeof window.Watoo.init !== "function" || window.Watoo.__persistInitPatch) return;
                        window.Watoo.__persistInitPatch = true;
                        var f = window.Watoo.init;
                        window.Watoo.init = function() {
                            var r = f.apply(this, arguments);
                            window.WatooRefreshPersistActif();
                            return r;
                        };
                    }
                    window.WATOO_PERSIST_ACTIVE = lirePersist();
                    patchSchemaLight();
                    patchSchemaFull();
                    patchInitLight();
                    patchInitFull();
                    setTimeout(function() {
                        patchSchemaLight();
                        patchSchemaFull();
                        patchInitLight();
                        patchInitFull();
                        window.WatooRefreshPersistActif();
                    }, 0);
                })();
                if (window.Watoo && typeof Watoo.secuBind === "function") Watoo.secuBind();
                (function() {
                    if (window.VUALTOO_ARIA_DIAG_READY) return;
                    window.VUALTOO_ARIA_DIAG_READY = true;
                    function WAE(s) {
                        return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
                    }
                    function WANow() {
                        var d = new Date, p = function(n) {
                            return n < 10 ? "0" + n : String(n);
                        };
                        return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p(d.getHours()) + ":" + p(d.getMinutes());
                    }
                    function WAOwn(e) {
                        if (e && e.closest && e.closest("[data-vualtoo-ui]")) return true;
                        return !!(e && e.closest && e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-magnifier,#vualtoo-column-reader,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui],#vualtoo-test-copy-panel,#vualtoo-test-progress"));
                    }
                    function WAVisible(e) {
                        var n = e, cs = null;
                        if (!e || !e.tagName || WAOwn(e)) return false;
                        while (n && n.nodeType === 1) {
                            try {
                                cs = window.getComputedStyle(n);
                                if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") === 0) return false;
                            } catch (x) {}
                            if (n.hidden || n.inert) return false;
                            if (n === document.body) break;
                            n = n.parentElement;
                        }
                        return true;
                    }
                    function WAName(e) {
                        if (typeof window.VUALTOO_ARIA_HTML_NAME === "function") {
                            var htmlName = window.VUALTOO_ARIA_HTML_NAME(e);
                            if (htmlName !== null) return htmlName;
                        }
                        var s = "", ids = [], i = 0, x = null;
                        if (!e) return "";
                        s = e.getAttribute("aria-label") || "";
                        if (s.trim()) return s.trim();
                        s = e.getAttribute("title") || "";
                        if (s.trim()) return s.trim();
                        s = e.getAttribute("alt") || "";
                        if (s.trim()) return s.trim();
                        s = e.getAttribute("aria-labelledby") || "";
                        if (s.trim()) {
                            ids = s.split(/\s+/);
                            s = "";
                            for (i = 0; i < ids.length; i++) {
                                x = document.getElementById(ids[i]);
                                if (x) s += " " + (x.textContent || x.innerText || "");
                            }
                            if (s.trim()) return s.trim();
                        }
                        s = (e.value || e.textContent || e.innerText || "").trim();
                        return s;
                    }
                    function WAFocusable(e) {
                        var t = "";
                        if (!e || !e.tagName) return false;
                        t = e.tagName.toLowerCase();
                        if (e.disabled) return false;
                        if (e.tabIndex >= 0) return true;
                        if (t === "a" && e.hasAttribute("href")) return true;
                        if (t === "button" || t === "select" || t === "textarea") return true;
                        if (t === "input" && e.type !== "hidden") return true;
                        return false;
                    }
                    function WARoleOK(r) {
                        var s = "alert alertdialog application article banner button cell checkbox columnheader combobox complementary contentinfo definition dialog document feed figure form grid gridcell group heading img link list listbox listitem log main marquee math menu menubar menuitem menuitemcheckbox menuitemradio navigation none note option presentation progressbar radio radiogroup region row rowgroup rowheader scrollbar search searchbox separator slider spinbutton status switch tab table tablist tabpanel term textbox timer toolbar tooltip tree treegrid treeitem";
                        return !r || s.split(" ").indexOf(String(r).toLowerCase()) >= 0;
                    }
                    function WANorm(s) {
                        return String(s || "").toUpperCase();
                    }
                    function WAAddKey(m, k, info) {
                        k = String(k || "");
                        if (!k || !info) return;
                        m[WANorm(k)] = info;
                    }
                    function WABuildMap() {
                        var a = window.VUALTOO_ARIA_FIELDS || [], m = Object.create(null), i = 0, x = null;
                        for (i = 0; i < a.length; i++) {
                            x = a[i] || {};
                            WAAddKey(m, x.id, x);
                            WAAddKey(m, x.nom, x);
                        }
                        window.VUALTOO_ARIA_FIELD_MAP = m;
                        return m;
                    }
                    function WAKeyPush(a, id) {
                        var p = [ "dww", "bz", "tz", "dz" ], i = 0, k = "";
                        id = String(id || "");
                        if (!id) return;
                        a.push(id);
                        for (i = 0; i < p.length; i++) {
                            k = p[i];
                            if (id.toLowerCase().indexOf(k) === 0 && id.length > k.length) a.push(id.substring(k.length));
                        }
                    }
                    function WAKeyList(e, direct) {
                        var a = [], n = e, id = "";
                        while (n && n !== document.body) {
                            id = n.id || n.name || "";
                            WAKeyPush(a, id);
                            if (direct) break;
                            n = n.parentElement;
                        }
                        return a;
                    }
                    function WAChampInfo(e, direct) {
                        if (typeof window.VUALTOO_ARIA_HTML_FIELD_INFO === "function") {
                            var htmlInfo = window.VUALTOO_ARIA_HTML_FIELD_INFO(e);
                            if (htmlInfo) return htmlInfo;
                        }
                        var m = window.VUALTOO_ARIA_FIELD_MAP || WABuildMap(), a = WAKeyList(e, !!direct), i = 0, k = "";
                        for (i = 0; i < a.length; i++) {
                            k = WANorm(a[i]);
                            if (m[k]) return m[k];
                        }
                        return null;
                    }
                    function WAChamp(e) {
                        var x = WAChampInfo(e, false);
                        return x && (x.nom || x.id) || "";
                    }
                    function WAIsTable(n) {
                        var s = String(n || "").toUpperCase();
                        return s.indexOf(".TABLE_") >= 0 || s.indexOf("TABLE_") === 0;
                    }
                    function WAIsLayoutInfo(x) {
                        var t = String(x && x.type || ""), n = String(x && (x.nom || x.id) || "").toUpperCase(), p = n.substring(n.lastIndexOf(".") + 1);
                        return "|40|43|84|126|127|139|147|50014|".indexOf("|" + t + "|") >= 0 || p.indexOf("ZONE_") === 0 || p.indexOf("CELL_") === 0 || p.indexOf("CMOD_") === 0;
                    }
                    function WAHasDataMark(e) {
                        var r = String(e.getAttribute("role") || "").toLowerCase(), q = null, i = 0;
                        if (r === "table" || r === "grid" || r === "treegrid") return true;
                        q = e.querySelectorAll("caption,th,[scope],[headers]");
                        for (i = 0; i < q.length; i++) if (q[i].closest("table") === e) return true;
                        return false;
                    }
                    function WAClassLayout(e, info) {
                        var role = String(e && e.getAttribute ? e.getAttribute("role") || "" : "").toLowerCase();
                        if (!e || String(e.tagName || "").toLowerCase() !== "table" || !WAIsLayoutInfo(info) || role === "presentation" || role === "none") return "NONE";
                        return WAHasDataMark(e) ? "DATA" : "LAYOUT";
                    }
                    function WAClickIssue(e) {
                        var t = e && e.tagName ? e.tagName.toLowerCase() : "";
                        return !!(e && e.getAttribute("onclick") && !WAFocusable(e) && t !== "button" && t !== "a");
                    }
                    function WATag(e) {
                        var t = e && e.tagName ? e.tagName.toLowerCase() : "element", id = e && e.getAttribute ? e.getAttribute("id") || "" : "";
                        return "<" + t + (id ? ' id="' + id + '"' : "") + ">";
                    }
                    function WAAdd(a, e, besoin, attr, champForce, raw) {
                        var champ = champForce || WAChamp(e), k = "";
                        if (!champ) return;
                        if (!raw && WAIsTable(champ)) {
                            besoin = "Table Webdev avec elements internes interactifs detectes. Verifier les libelles et l acces clavier si necessaire.";
                            attr = "Verifier la table et ses boutons internes.";
                            k = champ + "|TABLE";
                        } else k = champ + "|" + besoin + "|" + attr;
                        if (!window.VUALTOO_ARIA_SEEN) window.VUALTOO_ARIA_SEEN = Object.create(null);
                        if (window.VUALTOO_ARIA_SEEN[k]) return;
                        window.VUALTOO_ARIA_SEEN[k] = 1;
                        a.push({
                            champ: champ,
                            besoin: besoin,
                            attribut: attr
                        });
                    }
                    function WAAddID(a, list, id) {
                        var seen = Object.create(null), i = 0, e = null, champ = "", besoin = "", attr = "";
                        for (i = 0; i < list.length; i++) {
                            e = list[i];
                            champ = WAChamp(e) || "Document HTML";
                            if (seen[champ]) continue;
                            seen[champ] = 1;
                            besoin = 'Identifiant HTML duplique : "' + id + '" (' + list.length + " occurrences dans le document). Element reel concerne : " + WATag(e) + ".";
                            attr = 'Rendre unique chaque attribut id="' + id + '".';
                            WAAdd(a, e, besoin, attr, champ, true);
                        }
                    }
                    function WAFindAjax() {
                        var keys = Object.keys(window), i = 0, k = "", u = "", suf = "WATOO_NAV_ARIACHARGECHAMPS", nom = "WATOO_Nav_ARIAChargeChamps", txt = "", m = null, fn = null, re = /DeclareTraitement\(\s*["']([^"']+)["']\s*,\s*(?:false|true)\s*,\s*\[\s*["']WATOO_Nav_ARIAChargeChamps["']/;
                        for (i = 0; i < keys.length; i++) {
                            k = keys[i];
                            u = k.toUpperCase();
                            if ((u === suf || u.substring(u.length - suf.length - 1) === "_" + suf) && typeof window[k] === "function") return {
                                name: k,
                                fn: window[k]
                            };
                        }
                        if (typeof window.clWDUtil !== "undefined" && window.clWDUtil && typeof window.clWDUtil.pfGetTraitement === "function") {
                            for (i = 0; i < document.scripts.length; i++) {
                                txt = document.scripts[i].textContent || "";
                                m = txt.match(re);
                                if (!m) continue;
                                try {
                                    fn = window.clWDUtil.pfGetTraitement(m[1], nom, void 0);
                                } catch (e) {
                                    fn = null;
                                }
                                if (typeof fn === "function") return {
                                    name: m[1] + "." + nom,
                                    fn: fn
                                };
                            }
                        }
                        return {
                            name: "",
                            fn: null
                        };
                    }
                    window.WatooARIASetChampJSON = function(s) {
                        var a = [];
                        if (window.VUALTOO_ARIA_AJAX_TIMER) {
                            clearTimeout(window.VUALTOO_ARIA_AJAX_TIMER);
                            window.VUALTOO_ARIA_AJAX_TIMER = null;
                        }
                        try {
                            a = typeof s === "string" ? JSON.parse(s || "[]") : s || [];
                        } catch (e) {
                            a = [];
                        }
                        window.VUALTOO_ARIA_FIELDS = a;
                        window.VUALTOO_ARIA_FIELDS_READY = true;
                        window.VUALTOO_ARIA_FIELDS_COUNT = a.length;
                        window.VUALTOO_ARIA_FIELDS_STATUS = a.length > 0 ? "OK" : "LISTE_CHAMPS_VIDE";
                        WABuildMap();
                        if (typeof window.VUALTOO_ARIA_PENDING === "function") {
                            var f = window.VUALTOO_ARIA_PENDING;
                            window.VUALTOO_ARIA_PENDING = null;
                            f();
                        }
                    };
                    function WAEnsureFields(cb) {
                        var r = null, nb = window.VUALTOO_ARIA_FIELDS && window.VUALTOO_ARIA_FIELDS.length || 0;
                        if (window.VUALTOO_ARIA_FIELDS_READY && nb > 0) {
                            cb();
                            return;
                        }
                        if (window.VUALTOO_ARIA_AJAX_ASKED && !window.VUALTOO_ARIA_FIELDS_READY) {
                            window.VUALTOO_ARIA_PENDING = cb;
                            return;
                        }
                        window.VUALTOO_ARIA_AJAX_ASKED = true;
                        window.VUALTOO_ARIA_PENDING = cb;
                        r = WAFindAjax();
                        window.VUALTOO_ARIA_AJAX_FUNCTION = r.name;
                        if (typeof r.fn === "function") {
                            window.VUALTOO_ARIA_FIELDS_STATUS = "AJAX_APPELE:" + r.name;
                            try {
                                r.fn();
                                window.VUALTOO_ARIA_AJAX_TIMER = setTimeout(function() {
                                    if (typeof window.VUALTOO_ARIA_PENDING === "function") {
                                        window.VUALTOO_ARIA_FIELDS_STATUS = "TIMEOUT_AJAX";
                                        window.WatooARIASetChampJSON("[]");
                                    }
                                }, 3500);
                                return;
                            } catch (e) {
                                window.VUALTOO_ARIA_FIELDS_STATUS = "ERREUR_APPEL_AJAX";
                            }
                        } else {
                            window.VUALTOO_ARIA_FIELDS_STATUS = "FONCTION_AJAX_INTROUVABLE";
                        }
                        window.WatooARIASetChampJSON("[]");
                    }
                    function WAAnalyse() {
                        var a = [], idMap = Object.create(null), all = Array.prototype.slice.call(document.querySelectorAll("body *"));
                        window.VUALTOO_ARIA_SEEN = Object.create(null);
                        WABuildMap();
                        all.forEach(function(e) {
                            var id = "", k = "";
                            if (WAOwn(e)) return;
                            id = e.getAttribute("id");
                            if (id === null || id === "") return;
                            k = "$" + id;
                            if (!idMap[k]) idMap[k] = [];
                            if (idMap[k].indexOf(e) < 0) idMap[k].push(e);
                        });
                        Object.keys(idMap).forEach(function(k) {
                            var list = idMap[k];
                            if (list.length > 1) WAAddID(a, list, list[0].getAttribute("id"));
                        });
                        all.forEach(function(e) {
                            var info = null, kind = "", lb = "", db = "", role = "", t = "", hasClick = false;
                            if (!WAVisible(e)) return;
                            t = e.tagName.toLowerCase();
                            if (t === "table") {
                                info = WAChampInfo(e, true);
                                kind = WAClassLayout(e, info);
                                if (kind === "LAYOUT") WAAdd(a, e, "Table HTML de positionnement generee par un champ conteneur Webdev. Les lignes et cellules ne representent pas des donnees tabulaires.", 'role="presentation"'); else if (kind === "DATA") WAAdd(a, e, "Table HTML generee par un champ conteneur Webdev mais comportant des marqueurs de donnees tabulaires. Verification humaine necessaire.", 'Ne pas affecter role="presentation" avant d avoir confirme que la table sert uniquement au positionnement.');
                            }
                            lb = e.getAttribute("aria-label");
                            if (lb !== null && lb.trim() === "") WAAdd(a, e, "aria-label vide. Le controle peut devenir muet pour un lecteur d ecran.", 'aria-label="Libelle utile"');
                            lb = e.getAttribute("aria-labelledby");
                            if (lb) {
                                lb.split(/\s+/).forEach(function(x) {
                                    if (x && !document.getElementById(x)) WAAdd(a, e, "aria-labelledby pointe vers un identifiant absent : " + x, 'aria-label="Libelle utile" ou aria-labelledby="ID_libelle_existant"');
                                });
                            }
                            db = e.getAttribute("aria-describedby");
                            if (db) {
                                db.split(/\s+/).forEach(function(x) {
                                    if (x && !document.getElementById(x)) WAAdd(a, e, "aria-describedby pointe vers un identifiant absent : " + x, 'aria-describedby="ID_description_existante" ou supprimer l attribut');
                                });
                            }
                            if (e.getAttribute("aria-hidden") === "true" && WAFocusable(e)) WAAdd(a, e, "Element focusable avec aria-hidden=true. Le clavier peut atteindre un element cache aux aides techniques.", 'Retirer aria-hidden="true" ou empecher le focus');
                            role = e.getAttribute("role") || "";
                            if (role && !WARoleOK(role)) WAAdd(a, e, "Role ARIA manifestement invalide : " + role, 'role="Valeur ARIA valide" ou supprimer role');
                            hasClick = !!e.getAttribute("onclick");
                            if ((t === "button" || role === "button") && !WAName(e)) WAAdd(a, e, "Bouton sans nom accessible. Le controle n est pas comprehensible par lecteur d ecran.", 'aria-label="Libelle du bouton"');
                            if ((t === "img" || t === "input" && e.type === "image") && hasClick && !WAName(e)) WAAdd(a, e, "Image cliquable sans nom accessible. L action n est pas annoncee.", 'aria-label="Libelle de l action"');
                            if ((t === "input" || t === "textarea" || t === "select") && e.type !== "hidden" && !WAName(e)) {
                                var found = false;
                                if (e.id && document.querySelector('label[for="' + e.id.replace(/"/g, '\\"') + '"]')) found = true;
                                if (!found && e.closest("label")) found = true;
                                if (!found) WAAdd(a, e, "Champ de saisie sans libelle detectable. Le champ peut etre difficile a identifier.", 'aria-label="Libelle du champ"');
                            }
                            if (WAClickIssue(e)) WAAdd(a, e, "Element avec onclick non focusable au clavier. L action peut etre inaccessible.", 'tabindex="0" role="button" aria-label="Libelle de l action"');
                        });
                        return a;
                    }
                    function WASelfTest() {
                        var oldMap = window.VUALTOO_ARIA_FIELD_MAP, oldSeen = window.VUALTOO_ARIA_SEEN, m = Object.create(null), p1 = document.createElement("div"), p2 = document.createElement("div"), e1 = document.createElement("span"), e2 = document.createElement("span"), a = [], z = document.createElement("table"), c = document.createElement("table"), d = document.createElement("div"), cm = document.createElement("table"), dt = document.createElement("table"), rp = document.createElement("table"), click = document.createElement("span"), focus = document.createElement("span"), r = {};
                        try {
                            dt.appendChild(document.createElement("caption"));
                            rp.setAttribute("role", "presentation");
                            r.zoneTable = WAClassLayout(z, {
                                nom: "ZONE_TEST",
                                type: "84"
                            }) === "LAYOUT";
                            r.cellTable = WAClassLayout(c, {
                                nom: "CELL_TEST",
                                type: "43"
                            }) === "LAYOUT";
                            r.cellDiv = WAClassLayout(d, {
                                nom: "CELL_TEST",
                                type: "43"
                            }) === "NONE";
                            r.cmodTable = WAClassLayout(cm, {
                                nom: "CMOD_TEST",
                                type: "50014"
                            }) === "LAYOUT";
                            r.dataTable = WAClassLayout(dt, {
                                nom: "ZONE_TEST",
                                type: "84"
                            }) === "DATA";
                            r.presentation = WAClassLayout(rp, {
                                nom: "ZONE_TEST",
                                type: "84"
                            }) === "NONE";
                            p1.id = "PARENT_UN";
                            p2.id = "PARENT_DEUX";
                            e1.id = "ID_DUP";
                            e2.id = "ID_DUP";
                            p1.appendChild(e1);
                            p2.appendChild(e2);
                            m.PARENT_UN = {
                                nom: "ZONE_UN",
                                id: "PARENT_UN",
                                type: "84"
                            };
                            m.PARENT_DEUX = {
                                nom: "ZONE_DEUX",
                                id: "PARENT_DEUX",
                                type: "84"
                            };
                            window.VUALTOO_ARIA_FIELD_MAP = m;
                            window.VUALTOO_ARIA_SEEN = Object.create(null);
                            WAAddID(a, [ e1, e2 ], "ID_DUP");
                            r.duplicate = a.length === 2 && a.every(function(x) {
                                return x.besoin.indexOf("(2 occurrences") >= 0 && x.besoin.indexOf('<span id="ID_DUP">') >= 0;
                            });
                            click.setAttribute("onclick", "x()");
                            focus.setAttribute("onclick", "x()");
                            focus.setAttribute("tabindex", "0");
                            r.click = WAClickIssue(click) && !WAClickIssue(focus);
                            r.role = WARoleOK("button") && !WARoleOK("role-invalide");
                        } finally {
                            window.VUALTOO_ARIA_FIELD_MAP = oldMap;
                            window.VUALTOO_ARIA_SEEN = oldSeen;
                        }
                        return r;
                    }
                    window.VUALTOO_ARIA_SEMANTIC = {
                        layout: WAIsLayoutInfo,
                        data: WAHasDataMark,
                        classify: WAClassLayout,
                        click: WAClickIssue,
                        selfTest: WASelfTest
                    };
                    function WAEnsure() {
                        var o = document.getElementById("vualtoo-aria-overlay");
                        if (o) return o;
                        var h = "";
                        h += "<div id='vualtoo-aria-overlay'><div id='vualtoo-aria-box' role='dialog' aria-modal='true' aria-label='Diagnostic ARIA Watoo'>";
                        h += "<h2>Diagnostic ARIA Watoo</h2><div id='vualtoo-aria-content'></div><div id='vualtoo-aria-actions'>";
                        h += "<button type='button' id='vualtoo-aria-copy' onclick='WatooARIACopy()'>Copier le diagnostic</button>";
                        h += "<button type='button' id='vualtoo-aria-close' onclick='WatooARIAFerme()'>Fermer</button><span id='vualtoo-aria-status'></span></div></div></div>";
                        document.body.insertAdjacentHTML("beforeend", h);
                        o = document.getElementById("vualtoo-aria-overlay");
                        o.onclick = function(e) {
                            if (e && e.target && e.target.id === "vualtoo-aria-overlay") WatooARIAFerme();
                        };
                        return o;
                    }
                    function WAFocusClose() {
                        var b = document.getElementById("vualtoo-aria-close");
                        setTimeout(function() {
                            try {
                                if (b && b.isConnected) b.focus();
                            } catch (x) {}
                        }, 0);
                    }
                    function WAToHTML(a) {
                        var h = "", d = window.VUALTOO_ARIA_LAST_DATE || WANow(), nb = window.VUALTOO_ARIA_FIELDS_COUNT || 0, st = window.VUALTOO_ARIA_FIELDS_STATUS || "", fn = window.VUALTOO_ARIA_AJAX_FUNCTION || "";
                        h += "<p><b>Date :</b> " + WAE(d) + "</p>";
                        h += "<p><b>Page :</b> " + WAE(location.href) + "</p>";
                        h += "<p><b>Fonction AJAX :</b> " + WAE(fn) + "</p>";
                        h += "<p><b>Champs Webdev charges :</b> " + nb + " " + WAE(st) + "</p>";
                        h += "<p><b>Total :</b> " + a.length + "</p>";
                        h += "<p><b>Console :</b> consulter aussi la console du navigateur pour le tableau détaillé.</p>";
                        if (!nb) {
                            h += "<p>La liste des champs Webdev est vide. Aucun champ non resolu n est liste.</p>";
                            return h;
                        }
                        if (!a.length) {
                            h += "<p>Aucune recommandation ARIA detectee pour les champs Webdev resolus.</p>";
                            return h;
                        }
                        h += "<table><thead><tr><th>N</th><th>Nom du champ</th><th>Besoin ARIA</th><th>Attribut ARIA a affecter</th></tr></thead><tbody>";
                        a.forEach(function(x, i) {
                            h += "<tr><td>" + (i + 1) + "</td><td>" + WAE(x.champ) + "</td><td>" + WAE(x.besoin) + "</td><td><code>" + WAE(x.attribut) + "</code></td></tr>";
                        });
                        h += "</tbody></table>";
                        return h;
                    }
                    function WAToText(a) {
                        var out = [], d = window.VUALTOO_ARIA_LAST_DATE || WANow(), nb = window.VUALTOO_ARIA_FIELDS_COUNT || 0, st = window.VUALTOO_ARIA_FIELDS_STATUS || "", fn = window.VUALTOO_ARIA_AJAX_FUNCTION || "";
                        out.push("Diagnostic ARIA Watoo");
                        out.push("Date : " + d);
                        out.push("Page : " + location.href);
                        out.push("Fonction AJAX : " + fn);
                        out.push("Champs Webdev charges : " + nb + " " + st);
                        out.push("Total : " + a.length);
                        out.push("Console : consulter aussi la console du navigateur pour le tableau détaillé.");
                        if (!nb) out.push("La liste des champs Webdev est vide. Aucun champ non resolu n est liste.");
                        a.forEach(function(x, i) {
                            out.push("");
                            out.push(String(i + 1));
                            out.push("Nom du champ : " + x.champ);
                            out.push("Besoin ARIA : " + x.besoin);
                            out.push("Attribut ARIA a affecter : " + x.attribut);
                        });
                        return out.join("\n");
                    }
                    function WAToConsole(a) {
                        var t = [], d = window.VUALTOO_ARIA_LAST_DATE || WANow(), nb = window.VUALTOO_ARIA_FIELDS_COUNT || 0, st = window.VUALTOO_ARIA_FIELDS_STATUS || "", fn = window.VUALTOO_ARIA_AJAX_FUNCTION || "";
                        a.forEach(function(x, i) {
                            t.push({
                                N: i + 1,
                                Date: d,
                                "Nom du champ": x.champ,
                                "Besoin ARIA": x.besoin,
                                "Attribut ARIA a affecter": x.attribut
                            });
                        });
                        if (window.console && console.log) console.log("Diagnostic ARIA Watoo - Date : " + d + " - Ajax : " + fn + " - Champs Webdev : " + nb + " - Statut : " + st + " - Total : " + a.length);
                        if (window.console && console.table) console.table(t); else if (window.console && console.log) console.log(WAToText(a));
                    }
                    function WARun() {
                        var a = [], c = null;
                        window.VUALTOO_ARIA_LAST_DATE = WANow();
                        a = WAAnalyse();
                        window.VUALTOO_ARIA_LAST = a;
                        window.VUALTOO_ARIA_LAST_TEXT = WAToText(a);
                        if (window.Watoo && typeof Watoo.closeHelp === "function") Watoo.closeHelp();
                        if (typeof window.WatooFermeAide === "function") window.WatooFermeAide();
                        c = document.getElementById("vualtoo-aria-content");
                        if (c) c.innerHTML = WAToHTML(a);
                        document.body.classList.add("vualtoo-aria-open");
                        if (window.Watoo && Watoo.updateNativeAria) Watoo.updateNativeAria();
                        WAFocusClose();
                        WAToConsole(a);
                        return a;
                    }
                    window.WatooARIAFerme = function() {
                        var f = window.VUALTOO_ARIA_PREV_FOCUS;
                        document.body.classList.remove("vualtoo-aria-open");
                        window.VUALTOO_ARIA_PREV_FOCUS = null;
                        if (window.Watoo && Watoo.updateNativeAria) Watoo.updateNativeAria();
                        setTimeout(function() {
                            try {
                                if (f && f.isConnected && typeof f.focus === "function") f.focus();
                            } catch (x) {}
                        }, 0);
                    };
                    window.VUALTOO_ARIA_Diag = window.WatooARIADiag = window.WatooARIA_Diag = function() {
                        var c = null;
                        if (!document.body.classList.contains("vualtoo-aria-open")) window.VUALTOO_ARIA_PREV_FOCUS = document.activeElement;
                        WAEnsure();
                        c = document.getElementById("vualtoo-aria-content");
                        if (c) c.innerHTML = "<p>Chargement de la liste des champs Webdev...</p>";
                        document.body.classList.add("vualtoo-aria-open");
                        WAFocusClose();
                        WAEnsureFields(WARun);
                        return window.VUALTOO_ARIA_LAST || [];
                    };
                    window.WatooARIACopy = function() {
                        var txt = window.VUALTOO_ARIA_LAST_TEXT || "", s = document.getElementById("vualtoo-aria-status");
                        function ok(m) {
                            if (s) s.textContent = m;
                        }
                        if (!txt) {
                            ok("Aucun diagnostic a copier");
                            return;
                        }
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                            navigator.clipboard.writeText(txt).then(function() {
                                ok("Diagnostic copie");
                            }).catch(function() {
                                WACopyFallback(txt, ok);
                            });
                        } else WACopyFallback(txt, ok);
                    };
                    function WACopyFallback(txt, ok) {
                        var ta = document.createElement("textarea"), done = false;
                        ta.value = txt;
                        ta.style.position = "fixed";
                        ta.style.left = "-9999px";
                        document.body.appendChild(ta);
                        ta.focus();
                        ta.select();
                        try {
                            done = document.execCommand("copy");
                        } catch (e) {
                            done = false;
                        }
                        if (ta.parentNode) ta.parentNode.removeChild(ta);
                        ok(done ? "Diagnostic copie" : "Copie manuelle necessaire");
                    }
                    document.addEventListener("keydown", function(e) {
                        if (e.key !== "Escape" || !document.body.classList.contains("vualtoo-aria-open")) return;
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        window.WatooARIAFerme();
                    }, true);
                    function WAAuto() {
                        if (String(location.href || "").indexOf("vualtoo_aria_diag=1") < 0) return;
                        function run() {
                            if (window.VUALTOO_ARIA_AUTO_DONE) return;
                            if (typeof window.VUALTOO_ARIA_Diag === "function") {
                                window.VUALTOO_ARIA_AUTO_DONE = true;
                                window.VUALTOO_ARIA_Diag();
                            }
                        }
                        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
                        setTimeout(run, 100);
                        setTimeout(run, 450);
                        setTimeout(run, 1e3);
                    }
                })();
                (function() {
                    if (window.WATOO_V4_BOOTSTRAP_FIX_READY) return;
                    window.WATOO_V4_BOOTSTRAP_FIX_READY = true;
                    function WatooV4BarType() {
                        var b = document.getElementById("vualtoo-bar");
                        if (!b) return "";
                        if (b.querySelector(".vualtoo-tabs,.vualtoo-tab,#vualtoo-top,#vualtoo-panels")) return "full";
                        if (b.querySelector("#vualtoo-contrast,#vualtoo-a-plus,#vualtoo-line,#vualtoo-ruler-btn")) return "light";
                        return "";
                    }
                    function WatooV4SetBranch(b) {
                        if (b !== "full" && b !== "light") return "";
                        window.WATOO_V4_BRANCH = b;
                        window.WATOO_V4_BRANCH_LOADED = b;
                        window.WATOO_V4_PAYLOAD_LOADED = "1";
                        try {
                            document.WATOO_V4_BRANCH = b;
                            document.WATOO_V4_PAYLOAD_LOADED = "1";
                        } catch (e) {}
                        return b;
                    }
                    function WatooV4ForcedBranch() {
                        var m = String(window.WATOO_MODE || "").toLowerCase(), fid = window.WATOO_MODE_FORCE_FIELD_ID || "", f = null;
                        if (fid) {
                            f = document.getElementById(fid);
                            if (f && f.value) m = String(f.value).toLowerCase();
                        }
                        return /^(full|light)$/.test(m) ? m : "";
                    }
                    function WatooV4CurrentBranch() {
                        var t = WatooV4BarType(), b = "";
                        if (t) return WatooV4SetBranch(t);
                        b = String(window.WATOO_V4_BRANCH_LOADED || window.WATOO_V4_BRANCH || "").toLowerCase();
                        if (!/^(full|light)$/.test(b)) b = WatooV4ForcedBranch();
                        if (!b && window.Watoo && typeof window.Watoo.show === "function" && typeof window.WatooAffiche !== "function") b = "full";
                        if (!b && typeof window.WatooAffiche === "function") b = "light";
                        if (b) window.WATOO_V4_BRANCH = b;
                        return b;
                    }
                    function WatooV4SignaleEchec(etape, b, detail) {
                        document.body.classList.remove("vualtoo-v4-loading");
                        if (window.console && typeof window.console.error === "function") window.console.error("Watoo V4 : " + etape, {
                            branche: b || "",
                            detail: detail || ""
                        });
                        return false;
                    }
                    function WatooV4EchecChargement(b, detail) {
                        if (!WatooV4BarType()) {
                            window.WATOO_V4_PAYLOAD_LOADED = "0";
                            window.WATOO_V4_BRANCH_LOADED = "";
                            window.watooLoaded = false;
                        }
                        return WatooV4SignaleEchec("échec du chargement AJAX de la barre", b, detail);
                    }
                    function WatooV4GetSource(src) {
                        var n = null, e = null;
                        if (typeof src === "string") {
                            n = document.getElementsByName(src);
                            e = document.getElementById(src) || (n && n.length ? n.item(0) : null);
                        } else e = src;
                        if (!e || !e.nodeType || e === document.body || e === document.documentElement) e = window.WATOO_V4_OPENER || document.activeElement;
                        if (!e || !e.nodeType || e === document.body || e === document.documentElement) return null;
                        if (e.closest && e.closest("#vualtoo-bar")) return null;
                        return e;
                    }
                    function WatooV4OpenExact(src) {
                        var b = WatooV4CurrentBranch(), e = WatooV4GetSource(src) || window.WATOO_V4_OPENER || document.activeElement, bar = null;
                        document.body.classList.remove("vualtoo-v4-loading");
                        if (e) window.WATOO_V4_OPENER = e;
                        if (b === "full") {
                            if (!window.Watoo || typeof window.Watoo.show !== "function") return false;
                            if (!document.getElementById("vualtoo-bar") && typeof window.Watoo.init === "function") window.Watoo.init();
                            bar = document.getElementById("vualtoo-bar");
                            if (!bar) return false;
                            window.Watoo.show(e);
                            return true;
                        }
                        if (b === "light") {
                            if (typeof window.WatooAffiche !== "function") return false;
                            if (!document.getElementById("vualtoo-bar")) {
                                window.watooLoaded = true;
                                if (typeof window.WatooInitialise === "function") window.WatooInitialise();
                            } else window.watooLoaded = true;
                            if (!document.getElementById("vualtoo-bar")) return false;
                            window.WatooAffiche(e);
                            return true;
                        }
                        return false;
                    }
                    function WatooV4SyncEtSave() {
                        var s = "", old = !!window.WATOO_SUPPRESS_SAVE;
                        window.WATOO_SUPPRESS_SAVE = true;
                        try {
                            if (typeof window.WatooSyncConfigNow === "function") s = window.WatooSyncConfigNow() || "";
                        } catch (e) {
                            s = "";
                        }
                        window.WATOO_SUPPRESS_SAVE = old;
                        if (!s) s = window.WATOO_SAVE_LAST_JSON || window.WATOO_CONFIG_JSON || "";
                        if (!s) {
                            if (typeof window.WatooSetSaveError === "function") window.WatooSetSaveError("Configuration Watoo vide");
                            return "";
                        }
                        if (typeof window.WatooSaveConfigNow === "function") return window.WatooSaveConfigNow(s) || s;
                        if (typeof window.WATOO_OnConfigChange === "function") window.WATOO_OnConfigChange(s);
                        if (typeof window.WatooClickSaveButton === "function") window.WatooClickSaveButton();
                        return s;
                    }
                    function WatooV4ResetSecu() {
                        var b = WatooV4CurrentBranch(), old = !!window.WATOO_SUPPRESS_SAVE, s = "";
                        window.WATOO_RESET_SAVE_PENDING = "1";
                        window.WATOO_SUPPRESS_SAVE = true;
                        try {
                            if (b === "full" && window.Watoo) {
                                if (typeof Watoo.applyBarStyle === "function") Watoo.applyBarStyle(0);
                                if (typeof Watoo.setPanel === "function") Watoo.setPanel("texte");
                                if (typeof Watoo.fullResetSecu === "function") {
                                    Watoo.fullResetSecu(true);
                                    if (window.WATOO_SAVE_TIMER) {
                                        clearTimeout(window.WATOO_SAVE_TIMER);
                                        window.WATOO_SAVE_TIMER = null;
                                    }
                                    window.WATOO_SUPPRESS_SAVE = old;
                                    return true;
                                }
                                if (typeof Watoo.reset === "function") Watoo.reset();
                                window.WATOO_SUPPRESS_SAVE = old;
                                s = WatooV4SyncEtSave();
                                return !!s;
                            }
                            if (b === "light" && typeof window.WatooReset === "function") {
                                if (window.WatooState && window.WatooState.active === false && typeof window.WatooToggle === "function") window.WatooToggle();
                                window.WatooReset();
                                if (typeof window.WatooLightApplyBarStyle === "function") window.WatooLightApplyBarStyle(0);
                                window.WATOO_SUPPRESS_SAVE = old;
                                s = WatooV4SyncEtSave();
                                return !!s;
                            }
                            throw new Error("Branche Watoo indisponible");
                        } catch (e) {
                            window.WATOO_SUPPRESS_SAVE = old;
                            if (typeof window.WatooSetSaveError === "function") window.WatooSetSaveError(e && e.message ? e.message : String(e)); else window.WATOO_RESET_SAVE_PENDING = "0";
                            return false;
                        }
                    }
                    function WatooV4ChampActif(e) {
                        var t = e && e.target ? e.target : null;
                        return !!(t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable));
                    }
                    function WatooV4ToucheSecu(e) {
                        if (WatooV4ChampActif(e) || !e.ctrlKey || !e.altKey || !e.shiftKey) return;
                        if (e.key === "W" || e.key === "w" || e.code === "KeyW") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            WatooV4ResetSecu();
                            return;
                        }
                        if (e.key === "B" || e.key === "b" || e.code === "KeyB") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            WatooV4OpenExact(e.target);
                        }
                    }
                    function WatooV4ToucheSecuUp(e) {
                        if (WatooV4ChampActif(e) || !e.ctrlKey || !e.altKey || !e.shiftKey) return;
                        if (e.key === "B" || e.key === "b" || e.code === "KeyB") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                        }
                    }
                    if (!window.WATOO_V4_BOOT_ORIG_PREPARE && typeof window.WatooV4PrepareOpen === "function") window.WATOO_V4_BOOT_ORIG_PREPARE = window.WatooV4PrepareOpen;
                    if (!window.WATOO_V4_BOOT_ORIG_RECEIVE && typeof window.WatooV4ReceivePayload === "function") window.WATOO_V4_BOOT_ORIG_RECEIVE = window.WatooV4ReceivePayload;
                    window.WatooV4PrepareOpen = function(src) {
                        var e = WatooV4GetSource(src), r = "";
                        if (e) window.WATOO_V4_OPENER = e;
                        if (typeof window.WATOO_V4_BOOT_ORIG_PREPARE === "function") r = window.WATOO_V4_BOOT_ORIG_PREPARE.apply(this, arguments);
                        return WatooV4CurrentBranch() || r;
                    };
                    window.WatooV4OpenLoaded = function(src) {
                        if (WatooV4OpenExact(src)) return true;
                        return WatooV4SignaleEchec("impossible d'ouvrir la barre", window.WATOO_V4_BRANCH);
                    };
                    if (typeof window.WATOO_V4_BOOT_ORIG_RECEIVE === "function") window.WatooV4ReceivePayload = function(payload) {
                        var b = window.WATOO_V4_BRANCH, r;
                        if (typeof payload !== "string" || !payload.trim()) return WatooV4EchecChargement(b, "réponse vide");
                        try {
                            r = window.WATOO_V4_BOOT_ORIG_RECEIVE.apply(this, arguments);
                        } catch (e) {
                            return WatooV4EchecChargement(b, e);
                        }
                        setTimeout(function() {
                            var t = WatooV4BarType();
                            if (t) {
                                WatooV4SetBranch(t);
                                return;
                            }
                            WatooV4EchecChargement(b, "barre absente après réception");
                        }, 0);
                        return r;
                    };
                    document.WatooV4PrepareOpen = window.WatooV4PrepareOpen;
                    document.WatooV4OpenLoaded = window.WatooV4OpenLoaded;
                    document.WatooV4ReceivePayload = window.WatooV4ReceivePayload;
                    window.WatooV4ResetSecu = WatooV4ResetSecu;
                    window.WatooV4OuvreSecu = WatooV4OpenExact;
                    window.WatooResetSecu = WatooV4ResetSecu;
                    window.WatooOuvreSecu = WatooV4OpenExact;
                    if (window.WATOO_V4_BOOTSTRAP_KEY_HANDLER) document.removeEventListener("keydown", window.WATOO_V4_BOOTSTRAP_KEY_HANDLER, true);
                    window.WATOO_V4_BOOTSTRAP_KEY_HANDLER = WatooV4ToucheSecu;
                    document.addEventListener("keydown", window.WATOO_V4_BOOTSTRAP_KEY_HANDLER, true);
                    if (window.WATOO_V4_BOOTSTRAP_KEYUP_HANDLER) document.removeEventListener("keyup", window.WATOO_V4_BOOTSTRAP_KEYUP_HANDLER, true);
                    window.WATOO_V4_BOOTSTRAP_KEYUP_HANDLER = WatooV4ToucheSecuUp;
                    document.addEventListener("keyup", window.WATOO_V4_BOOTSTRAP_KEYUP_HANDLER, true);
                    var initialType = WatooV4BarType();
                    if (initialType) WatooV4SetBranch(initialType);
                })();
                if (typeof Watoo_RecupConfig !== "undefined") window.Watoo_RecupConfig = Watoo_RecupConfig;
                if (typeof WatooV4BootstrapReady !== "undefined") window.WatooV4BootstrapReady = WatooV4BootstrapReady;
                if (typeof WatooV4PrepareOpen !== "undefined") window.WatooV4PrepareOpen = WatooV4PrepareOpen;
                if (typeof WatooV4ReceivePayload !== "undefined") window.WatooV4ReceivePayload = WatooV4ReceivePayload;
                if (typeof WatooV4OpenLoaded !== "undefined") window.WatooV4OpenLoaded = WatooV4OpenLoaded;
                if (typeof WatooV4GetResolvedMode !== "undefined") window.WatooV4GetResolvedMode = WatooV4GetResolvedMode;
                if (typeof WatooV4GetDetectionDetails !== "undefined") window.WatooV4GetDetectionDetails = WatooV4GetDetectionDetails;
                if (typeof WatooV4ForgetPageMode !== "undefined") window.WatooV4ForgetPageMode = WatooV4ForgetPageMode;
                if (typeof WatooV4ResetSecu !== "undefined") window.WatooV4ResetSecu = WatooV4ResetSecu;
                if (typeof WatooV4OuvreSecu !== "undefined") window.WatooV4OuvreSecu = WatooV4OuvreSecu;
                if (typeof WatooResetSecu !== "undefined") window.WatooResetSecu = WatooResetSecu;
                if (typeof WatooOuvreSecu !== "undefined") window.WatooOuvreSecu = WatooOuvreSecu;
                if (typeof WatooResetSaveMessage !== "undefined") window.WatooResetSaveMessage = WatooResetSaveMessage;
                if (typeof WatooSetSaveResult !== "undefined") window.WatooSetSaveResult = WatooSetSaveResult;
                if (typeof WatooSetSaveError !== "undefined") window.WatooSetSaveError = WatooSetSaveError;
                if (typeof WatooGetSaveButton !== "undefined") window.WatooGetSaveButton = WatooGetSaveButton;
                if (typeof WatooGetSaveFunction !== "undefined") window.WatooGetSaveFunction = WatooGetSaveFunction;
                if (typeof WatooPersistCanSave !== "undefined") window.WatooPersistCanSave = WatooPersistCanSave;
                if (typeof WatooClickSaveButton !== "undefined") window.WatooClickSaveButton = WatooClickSaveButton;
                if (typeof WatooPlanSaveConfig !== "undefined") window.WatooPlanSaveConfig = WatooPlanSaveConfig;
                if (typeof WatooSyncConfigNow !== "undefined") window.WatooSyncConfigNow = WatooSyncConfigNow;
                if (typeof WatooSaveConfigNow !== "undefined") window.WatooSaveConfigNow = WatooSaveConfigNow;
                if (typeof WatooConfigAutoApply !== "undefined") window.WatooConfigAutoApply = WatooConfigAutoApply;
                if (typeof WatooFull95EstBoutonSource !== "undefined") window.WatooFull95EstBoutonSource = WatooFull95EstBoutonSource;
                if (typeof WatooFull95GetConteneurWebDev !== "undefined") window.WatooFull95GetConteneurWebDev = WatooFull95GetConteneurWebDev;
                if (typeof WatooFull95GetSource !== "undefined") window.WatooFull95GetSource = WatooFull95GetSource;
                if (typeof WatooFull95StopScrollbar !== "undefined") window.WatooFull95StopScrollbar = WatooFull95StopScrollbar;
                if (typeof WatooFull95RefreshScrollbar !== "undefined") window.WatooFull95RefreshScrollbar = WatooFull95RefreshScrollbar;
                if (typeof WatooFull95Patch !== "undefined") window.WatooFull95Patch = WatooFull95Patch;
                if (typeof WatooOpen !== "undefined") window.WatooOpen = WatooOpen;
                if (typeof WatooClose !== "undefined") window.WatooClose = WatooClose;
                if (typeof WatooSetPersistActif !== "undefined") window.WatooSetPersistActif = WatooSetPersistActif;
                if (typeof WatooRefreshPersistActif !== "undefined") window.WatooRefreshPersistActif = WatooRefreshPersistActif;
                if (typeof WatooFullResetSecu !== "undefined") window.WatooFullResetSecu = WatooFullResetSecu;
                if (typeof WatooFullOuvreSecu !== "undefined") window.WatooFullOuvreSecu = WatooFullOuvreSecu;
                if (typeof WatooARIASetChampJSON !== "undefined") window.WatooARIASetChampJSON = WatooARIASetChampJSON;
                if (typeof WatooARIAFerme !== "undefined") window.WatooARIAFerme = WatooARIAFerme;
                if (typeof WatooARIA_Diag !== "undefined") window.WatooARIA_Diag = WatooARIA_Diag;
                if (typeof WatooARIADiag !== "undefined") window.WatooARIADiag = WatooARIADiag;
                if (typeof WatooARIACopy !== "undefined") window.WatooARIACopy = WatooARIACopy;
                if (typeof WatooUpdateOngletActif !== "undefined") window.WatooUpdateOngletActif = WatooUpdateOngletActif;
            }
        };
    })();
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    /* Portage de la référence fournie. SHA-256 original: 80ccc050a920897df66addc2ad196ceeae9e98d23bbb9a824b5cd88fa7edafc4 */    (function() {
        window.__VUALTOO_ENGINES = window.__VUALTOO_ENGINES || {};
        window.__VUALTOO_ENGINES.light = {
            css: ':root{--vualtoo-offset:64px}\n#vualtoo-bar{position:fixed;top:0;left:0;right:0;height:64px;display:none;align-items:center;justify-content:space-between;padding:0 10px;background:#ececec;border-bottom:1px solid #9a9a9a;z-index:99999;font-family:Arial,sans-serif;box-sizing:border-box}\n#vualtoo-left{display:flex;align-items:center;gap:8px;min-width:165px;flex:0 0 auto}\n#vualtoo-right{display:flex;align-items:center;gap:6px;margin-left:auto;flex-wrap:nowrap}.vualtoo-body-offset{padding-top:64px!important}\nbody.vualtoo-body-offset.vualtoo-bar-style-1{padding-top:72px!important}body.vualtoo-body-offset.vualtoo-bar-style-2{padding-top:82px!important}\n#vualtoo-logo-wrap{display:flex;flex-direction:column;line-height:1}#vualtoo-logo{font-size:24px;font-weight:bold;color:#000}\n#vualtoo-version{font-size:10px;font-weight:bold;color:#555;margin-top:2px}\n#vualtoo-switch{width:54px;height:30px;position:relative;background:#000;border:1px solid #333;cursor:pointer;flex:0 0 auto}\n#vualtoo-switch.active:before{content:"On";position:absolute;left:2px;top:2px;width:34px;height:24px;background:#2ecc40;color:#fff;font-weight:bold;display:flex;align-items:center;justify-content:center;font-size:16px}\n#vualtoo-switch:not(.active):before{content:"Off";position:absolute;right:2px;top:2px;width:34px;height:24px;background:#bbb;color:#000;font-weight:bold;display:flex;align-items:center;justify-content:center;font-size:14px}\n#vualtoo-bar-style{width:22px;min-width:22px;height:22px;min-height:22px;padding:0;margin:0;border:0;background:transparent;color:transparent;font-size:0;line-height:0;box-shadow:none;display:flex;align-items:center;justify-content:center;flex:0 0 auto;cursor:pointer}\n#vualtoo-bar-style:after{content:"";display:block;width:12px;height:12px;border:1px solid #000;border-radius:50%;background:#fff;box-sizing:border-box}\n#vualtoo-bar-style[data-vualtoo-bar-style="1"]:after{background:linear-gradient(90deg,#000 0 50%,#fff 50% 100%)}\n#vualtoo-bar-style[data-vualtoo-bar-style="2"]:after{background:#000}\n#vualtoo-bar-style:focus{outline:2px solid #1e90ff;outline-offset:1px}#vualtoo-bar-style:hover:after{box-shadow:0 0 0 2px #bbb}\n.vualtoo-btn{min-width:50px;min-height:38px;padding:0 10px;background:#fff;border:1px solid #555;color:#000;font-size:15px;cursor:pointer;font-weight:bold;white-space:nowrap}\n.vualtoo-btn:hover{border-color:#000}.vualtoo-btn:focus{outline:3px solid #1e90ff;outline-offset:1px}.vualtoo-btn.active{background:#dce9ff!important;border-color:#4d79d8!important}\n#vualtoo-bar.vualtoo-bar-style-1{height:72px;background:#ececec;border-bottom:2px solid #777}\n#vualtoo-bar.vualtoo-bar-style-1 .vualtoo-btn{min-height:44px;font-size:17px;padding:0 13px;border:2px solid #333}\n#vualtoo-bar.vualtoo-bar-style-1 #vualtoo-switch{width:60px;height:34px}\n#vualtoo-bar.vualtoo-bar-style-1 #vualtoo-switch:before{height:28px}\n#vualtoo-bar.vualtoo-bar-style-2{height:82px;background:#fff;color:#000;border-bottom:3px solid #000;box-shadow:0 2px 8px rgba(0,0,0,.25)}\n#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-btn{min-height:52px;font-size:20px;padding:0 16px;background:#fff;color:#000;border:2px solid #000}\n#vualtoo-bar.vualtoo-bar-style-2 .vualtoo-btn.active{background:#000!important;color:#fff!important;border-color:#000!important}\n#vualtoo-bar.vualtoo-bar-style-2 #vualtoo-switch{width:66px;height:38px}\n#vualtoo-bar.vualtoo-bar-style-2 #vualtoo-switch:before{height:32px;font-size:17px}\nbody.vualtoo-disabled #vualtoo-bar{opacity:.45}body.vualtoo-disabled #vualtoo-right .vualtoo-btn{pointer-events:none}#vualtoo-version-line{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:4px!important;height:14px!important;min-height:14px!important;margin:2px 0 0 0!important;padding:0!important;background:transparent!important;color:#555!important;border:0!important;box-shadow:none!important;filter:none!important;line-height:14px!important;font-size:10px!important;font-weight:bold!important;text-transform:none!important;}\n#vualtoo-version-line #vualtoo-version{display:inline-block!important;margin:0!important;padding:0!important;background:transparent!important;color:#555!important;border:0!important;box-shadow:none!important;filter:none!important;line-height:14px!important;font-size:10px!important;font-weight:bold!important;text-transform:none!important;}\n#vualtoo-persist-ico{display:inline-block!important;width:14px!important;height:14px!important;min-width:14px!important;min-height:14px!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background-color:transparent!important;background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCA2NCA2NCc+CiAgPGRlZnM+CiAgICA8c3R5bGU+CiAgICAgIC5ne2ZpbGw6IzBCOEEyQTtzdHJva2U6IzBCOEEyQTtzdHJva2Utd2lkdGg6MjtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmR9CiAgICAgIC5ue2ZpbGw6bm9uZTtzdHJva2U6IzBCOEEyQTtzdHJva2Utd2lkdGg6NDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmR9CiAgICA8L3N0eWxlPgogIDwvZGVmcz4KICA8cGF0aCBjbGFzcz0nbicgZD0nTTE5IDEwYTI0IDI0IDAgMCAxIDI2IDUnLz4KICA8cGF0aCBjbGFzcz0nZycgZD0nTTQ1IDEwbDYgMS0zIDZ6Jy8+CiAgPHBhdGggY2xhc3M9J24nIGQ9J001NSAyM2EyNCAyNCAwIDAgMS02IDI2Jy8+CiAgPHBhdGggY2xhc3M9J2cnIGQ9J001NiA0N2wtNSA0LTMtNnonLz4KICA8cGF0aCBjbGFzcz0nbicgZD0nTTE5IDU0YTI0IDI0IDAgMCAxLTEwLTI0Jy8+CiAgPHBhdGggY2xhc3M9J2cnIGQ9J00xMCAyNGw0LTUgNCA1eicvPgogIDxnIGNsYXNzPSdnJz4KICAgIDxjaXJjbGUgY3g9JzMyJyBjeT0nMzInIHI9JzgnIGZpbGw9J25vbmUnLz4KICAgIDxwYXRoIGQ9J00zMCAxNmg0bDEgNWExMyAxMyAwIDAgMSA0IDJsNS0yIDIgMy00IDRhMTMgMTMgMCAwIDEgMCA0bDQgNC0yIDMtNS0yYTEzIDEzIDAgMCAxLTQgMmwtMSA1aC00bC0xLTVhMTMgMTMgMCAwIDEtNC0ybC01IDItMi0zIDQtNGExMyAxMyAwIDAgMSAwLTRsLTQtNCAyLTMgNSAyYTEzIDEzIDAgMCAxIDQtMnonIGZpbGw9J25vbmUnLz4KICA8L2c+Cjwvc3ZnPgo=)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:contain!important;visibility:hidden!important;opacity:0!important;vertical-align:middle!important;filter:none!important;}\n#vualtoo-persist-ico.vualtoo-on{visibility:visible!important;opacity:1!important;}\nhtml body.vualtoo-contraste-1 #vualtoo-version-line #vualtoo-persist-ico,html body.vualtoo-contraste-2 #vualtoo-version-line #vualtoo-persist-ico{display:inline-block!important;width:14px!important;height:14px!important;min-width:14px!important;min-height:14px!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background-color:transparent!important;background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCA2NCA2NCc+CiAgPGRlZnM+CiAgICA8c3R5bGU+CiAgICAgIC5ne2ZpbGw6IzBCOEEyQTtzdHJva2U6IzBCOEEyQTtzdHJva2Utd2lkdGg6MjtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmR9CiAgICAgIC5ue2ZpbGw6bm9uZTtzdHJva2U6IzBCOEEyQTtzdHJva2Utd2lkdGg6NDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmR9CiAgICA8L3N0eWxlPgogIDwvZGVmcz4KICA8cGF0aCBjbGFzcz0nbicgZD0nTTE5IDEwYTI0IDI0IDAgMCAxIDI2IDUnLz4KICA8cGF0aCBjbGFzcz0nZycgZD0nTTQ1IDEwbDYgMS0zIDZ6Jy8+CiAgPHBhdGggY2xhc3M9J24nIGQ9J001NSAyM2EyNCAyNCAwIDAgMS02IDI2Jy8+CiAgPHBhdGggY2xhc3M9J2cnIGQ9J001NiA0N2wtNSA0LTMtNnonLz4KICA8cGF0aCBjbGFzcz0nbicgZD0nTTE5IDU0YTI0IDI0IDAgMCAxLTEwLTI0Jy8+CiAgPHBhdGggY2xhc3M9J2cnIGQ9J00xMCAyNGw0LTUgNCA1eicvPgogIDxnIGNsYXNzPSdnJz4KICAgIDxjaXJjbGUgY3g9JzMyJyBjeT0nMzInIHI9JzgnIGZpbGw9J25vbmUnLz4KICAgIDxwYXRoIGQ9J00zMCAxNmg0bDEgNWExMyAxMyAwIDAgMSA0IDJsNS0yIDIgMy00IDRhMTMgMTMgMCAwIDEgMCA0bDQgNC0yIDMtNS0yYTEzIDEzIDAgMCAxLTQgMmwtMSA1aC00bC0xLTVhMTMgMTMgMCAwIDEtNC0ybC01IDItMi0zIDQtNGExMyAxMyAwIDAgMSAwLTRsLTQtNCAyLTMgNSAyYTEzIDEzIDAgMCAxIDQtMnonIGZpbGw9J25vbmUnLz4KICA8L2c+Cjwvc3ZnPgo=)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:contain!important;filter:none!important;}\nhtml body.vualtoo-contraste-1 #vualtoo-version-line #vualtoo-persist-ico.vualtoo-on,html body.vualtoo-contraste-2 #vualtoo-version-line #vualtoo-persist-ico.vualtoo-on{visibility:visible!important;opacity:1!important;}.vualtoo-contraste-1{background-color:#fff!important;color:#000!important;font-weight:bold!important}\n.vualtoo-contraste-1 *:not(#vualtoo-bar):not(#vualtoo-bar *):not(#vualtoo-table-focus-overlay):not(img):not(svg):not(canvas):not(video):not(iframe):not([data-vualtoo-bg-saved="1"]):not([data-vualtoo-img-saved="1"]):not(.vualtoo-host-image){background-color:#fff!important;color:#000!important;font-weight:bold!important;border-color:#000!important}\n.vualtoo-contraste-2{background-color:#000!important;color:#fff!important;font-weight:bold!important}\n.vualtoo-contraste-2 *:not(#vualtoo-bar):not(#vualtoo-bar *):not(#vualtoo-table-focus-overlay):not(img):not(svg):not(canvas):not(video):not(iframe):not([data-vualtoo-bg-saved="1"]):not([data-vualtoo-img-saved="1"]):not(.vualtoo-host-image){background-color:#000!important;color:#fff!important;font-weight:bold!important;border-color:#fff!important}\n.vualtoo-contraste-3{background-color:#eeeeee!important;color:#1a1a1a!important;font-weight:bold!important}\n.vualtoo-contraste-3 *:not(#vualtoo-bar):not(#vualtoo-bar *):not(#vualtoo-table-focus-overlay):not(img):not(svg):not(canvas):not(video):not(iframe):not([data-vualtoo-bg-saved="1"]):not([data-vualtoo-img-saved="1"]):not(.vualtoo-host-image){background-color:#eeeeee!important;color:#1a1a1a!important;font-weight:bold!important;border-color:#444!important}\nbody.vualtoo-contraste-1 button:not(#vualtoo-bar *):not([style*="background-image"]),body.vualtoo-contraste-1 input:not(#vualtoo-bar *):not([type="hidden"]):not([type="image"]),body.vualtoo-contraste-1 textarea:not(#vualtoo-bar *),body.vualtoo-contraste-1 select:not(#vualtoo-bar *){background-color:#fff!important;color:#000!important;border-color:#000!important;font-weight:bold!important}\nbody.vualtoo-contraste-2 button:not(#vualtoo-bar *):not([style*="background-image"]),body.vualtoo-contraste-2 input:not(#vualtoo-bar *):not([type="hidden"]):not([type="image"]),body.vualtoo-contraste-2 textarea:not(#vualtoo-bar *),body.vualtoo-contraste-2 select:not(#vualtoo-bar *){background-color:#000!important;color:#fff!important;border-color:#fff!important;font-weight:bold!important}\nbody.vualtoo-contraste-3 button:not(#vualtoo-bar *):not([style*="background-image"]):not([data-vualtoo-img-saved="1"]):not(.vualtoo-host-image),body.vualtoo-contraste-3 input:not(#vualtoo-bar *):not([type="hidden"]):not([type="image"]),body.vualtoo-contraste-3 textarea:not(#vualtoo-bar *),body.vualtoo-contraste-3 select:not(#vualtoo-bar *){background-color:#eeeeee!important;color:#1a1a1a!important;border-color:#444!important;font-weight:bold!important}\nbody.vualtoo-contraste-1 a:not(#vualtoo-bar *),body.vualtoo-contraste-1 a:not(#vualtoo-bar *) *{color:#000!important}\nbody.vualtoo-contraste-2 a:not(#vualtoo-bar *),body.vualtoo-contraste-2 a:not(#vualtoo-bar *) *{color:#fff!important}\nbody.vualtoo-contraste-3 a:not(#vualtoo-bar *),body.vualtoo-contraste-3 a:not(#vualtoo-bar *) *{color:#1a1a1a!important}\nbody.vualtoo-img-mode-0.vualtoo-contraste-1 img:not(.vualtoo-ignore-img),body.vualtoo-img-mode-0.vualtoo-contraste-2 img:not(.vualtoo-ignore-img),body.vualtoo-img-mode-0.vualtoo-contraste-1 input[type="image"]:not(.vualtoo-ignore-img),body.vualtoo-img-mode-0.vualtoo-contraste-2 input[type="image"]:not(.vualtoo-ignore-img){background:#fff!important;background-color:#fff!important;border:0!important;outline:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-img-mode-0.vualtoo-contraste-3 img:not(.vualtoo-ignore-img),body.vualtoo-img-mode-0.vualtoo-contraste-3 input[type="image"]:not(.vualtoo-ignore-img){background:#eeeeee!important;background-color:#eeeeee!important;border:0!important;outline:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-img-mode-0.vualtoo-contraste-1 [data-vualtoo-bg-saved="1"]:not(.vualtoo-ignore-img),body.vualtoo-img-mode-0.vualtoo-contraste-2 [data-vualtoo-bg-saved="1"]:not(.vualtoo-ignore-img){background-repeat:no-repeat!important;background-position:center center!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-contraste-1 #vualtoo-bar,body.vualtoo-contraste-2 #vualtoo-bar,body.vualtoo-contraste-3 #vualtoo-bar,body.vualtoo-contraste-1 #vualtoo-bar *,body.vualtoo-contraste-2 #vualtoo-bar *,body.vualtoo-contraste-3 #vualtoo-bar *{font-family:Arial,sans-serif!important;text-transform:none!important;letter-spacing:normal!important;text-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-contraste-1 #vualtoo-bar-style,body.vualtoo-contraste-2 #vualtoo-bar-style,body.vualtoo-contraste-3 #vualtoo-bar-style{background:transparent!important;background-color:transparent!important;background-image:none!important;border:0!important;outline:0!important;box-shadow:none!important;color:transparent!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-contraste-1 #vualtoo-bar-style:after,body.vualtoo-contraste-2 #vualtoo-bar-style:after,body.vualtoo-contraste-3 #vualtoo-bar-style:after{filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-contraste-1 #vualtoo-table-focus-overlay,body.vualtoo-contraste-2 #vualtoo-table-focus-overlay,body.vualtoo-contraste-3 #vualtoo-table-focus-overlay{background:transparent!important;background-color:transparent!important;color:transparent!important;font-weight:400!important;filter:none!important;mix-blend-mode:normal!important}\n#vualtoo-help-overlay,#vualtoo-help-overlay *,#vualtoo-ruler,#vualtoo-zebra-overlay,.vualtoo-btn-picto,.vualtoo-btn-picto *{filter:none!important;mix-blend-mode:normal!important}#vualtoo-ruler{position:fixed;left:0;right:0;top:50%;height:0;border-top:5px solid #0057ff;border-bottom:2px solid #fff;box-shadow:0 0 0 1px #00308f,0 2px 6px rgba(0,0,0,.45);pointer-events:none;z-index:99998;display:none;background:transparent}body.vualtoo-ruler-active #vualtoo-ruler{display:block}#vualtoo-zebra-overlay{position:fixed;left:0;right:0;top:0;bottom:0;display:none;pointer-events:none;z-index:99997;background:none!important}.vualtoo-zebra-line-overlay{position:fixed;pointer-events:none;background:rgba(0,87,255,.13);border-radius:2px}.vualtoo-contraste-2 .vualtoo-zebra-line-overlay{background:rgba(255,255,0,.18)}#vualtoo-help-overlay{position:fixed;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,.35);z-index:100000;display:none;align-items:center;justify-content:center;font-family:Arial,sans-serif}body.vualtoo-help-open #vualtoo-help-overlay{display:flex}#vualtoo-help-box{width:min(760px,92vw);max-height:86vh;overflow:auto;background:#fff;color:#111;border:2px solid #333;box-shadow:0 8px 30px rgba(0,0,0,.4);border-radius:8px;padding:20px 24px;line-height:1.38;box-sizing:border-box}#vualtoo-help-box h2{margin:0 0 12px 0;font-size:22px;color:#000}#vualtoo-help-box h3{margin:15px 0 6px 0;font-size:16px;color:#000}#vualtoo-help-box p{margin:0 0 9px 0}#vualtoo-help-box ul{margin:4px 0 10px 22px;padding:0}#vualtoo-help-box li{margin:4px 0}#vualtoo-help-close{margin-top:12px;height:34px;padding:0 18px;background:#fff;border:1px solid #555;font-weight:700;cursor:pointer}#vualtoo-help-content h2{margin:0 0 12px 0;font-size:22px;color:#000}#vualtoo-help-content h3{margin:15px 0 6px 0;font-size:16px;color:#000}#vualtoo-help-content p{margin:0 0 9px 0}#vualtoo-help-content ul{margin:4px 0 10px 22px;padding:0}#vualtoo-help-content li{margin:4px 0}\nbody.vualtoo-disabled #vualtoo-bar{opacity:1!important}body.vualtoo-disabled #vualtoo-right .vualtoo-btn{pointer-events:none!important;opacity:.45!important;color:#555!important;filter:grayscale(1)!important}body.vualtoo-disabled #vualtoo-switch,body.vualtoo-disabled #vualtoo-help-btn,body.vualtoo-disabled #vualtoo-normal,body.vualtoo-disabled #vualtoo-close,body.vualtoo-disabled #vualtoo-help-close{pointer-events:auto!important;opacity:1!important;color:#000!important;filter:none!important;cursor:pointer!important}body.vualtoo-disabled #vualtoo-right .vualtoo-btn#vualtoo-help-btn,body.vualtoo-disabled #vualtoo-right .vualtoo-btn#vualtoo-normal,body.vualtoo-disabled #vualtoo-right .vualtoo-btn#vualtoo-close{pointer-events:auto!important;opacity:1!important;color:#000!important;filter:none!important}body.vualtoo-help-open.vualtoo-contraste-1 #vualtoo-help-overlay{background:rgba(0,0,0,.35)!important;color:#111!important;font-weight:400!important}body.vualtoo-help-open.vualtoo-contraste-1 #vualtoo-help-box{background:#fff!important;color:#111!important;border:2px solid #333!important;box-shadow:0 8px 30px rgba(0,0,0,.4)!important;font-weight:400!important}body.vualtoo-help-open.vualtoo-contraste-1 #vualtoo-help-box *{background:transparent!important;color:#111!important;font-weight:inherit!important}body.vualtoo-help-open.vualtoo-contraste-1 #vualtoo-help-box h2,body.vualtoo-help-open.vualtoo-contraste-1 #vualtoo-help-box h3,body.vualtoo-help-open.vualtoo-contraste-1 #vualtoo-help-box b,body.vualtoo-help-open.vualtoo-contraste-1 #vualtoo-help-box strong{font-weight:700!important}body.vualtoo-help-open.vualtoo-contraste-1 #vualtoo-help-close{background:#fff!important;color:#111!important;border:1px solid #555!important;font-weight:700!important}.vualtoo-contraste-1 #vualtoo-zebra-overlay{background:transparent!important;color:inherit!important;font-weight:inherit!important}.vualtoo-contraste-1 .vualtoo-zebra-line-overlay{background:rgba(0,87,255,.13)!important;color:inherit!important;font-weight:inherit!important;mix-blend-mode:multiply!important}.vualtoo-contraste-1 #vualtoo-ruler{background:transparent!important}\nbody.vualtoo-contraste-2 #vualtoo-contrast.vualtoo-btn,body.vualtoo-contraste-2 #vualtoo-contrast.vualtoo-btn.active,body.vualtoo-contraste-2 #vualtoo-contrast.vualtoo-btn:focus{background:#dce9ff!important;color:#000!important;border-color:#4d79d8!important}\n\nbody.vualtoo-contraste-1 #vualtoo-bar,body.vualtoo-contraste-2 #vualtoo-bar{color:#000!important;font-family:Arial,sans-serif!important;font-weight:400!important;filter:none!important;text-transform:none!important;line-height:normal!important}\nbody.vualtoo-contraste-1 #vualtoo-bar:not(.vualtoo-bar-style-1):not(.vualtoo-bar-style-2),body.vualtoo-contraste-2 #vualtoo-bar:not(.vualtoo-bar-style-1):not(.vualtoo-bar-style-2){background:#ececec!important;border-bottom-color:#9a9a9a!important;box-shadow:none!important}\nbody.vualtoo-contraste-1 #vualtoo-bar.vualtoo-bar-style-1,body.vualtoo-contraste-2 #vualtoo-bar.vualtoo-bar-style-1{background:#ececec!important;border-bottom-color:#777!important;box-shadow:none!important}\nbody.vualtoo-contraste-1 #vualtoo-bar.vualtoo-bar-style-2,body.vualtoo-contraste-2 #vualtoo-bar.vualtoo-bar-style-2{background:#fff!important;color:#000!important;border-bottom-color:#000!important;box-shadow:0 2px 8px rgba(0,0,0,.25)!important}\nbody.vualtoo-contraste-1 #vualtoo-bar *,body.vualtoo-contraste-2 #vualtoo-bar *{font-family:Arial,sans-serif!important;text-transform:none!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-contraste-1 #vualtoo-left,body.vualtoo-contraste-2 #vualtoo-left,body.vualtoo-contraste-1 #vualtoo-right,body.vualtoo-contraste-2 #vualtoo-right,body.vualtoo-contraste-1 #vualtoo-logo-wrap,body.vualtoo-contraste-2 #vualtoo-logo-wrap{background:transparent!important;color:#000!important;border-color:transparent!important;filter:none!important}\nbody.vualtoo-contraste-1 #vualtoo-logo,body.vualtoo-contraste-2 #vualtoo-logo{background:transparent!important;color:#000!important;font-weight:bold!important;filter:none!important;line-height:1!important;text-transform:none!important}\nbody.vualtoo-contraste-1 #vualtoo-version-line,body.vualtoo-contraste-2 #vualtoo-version-line{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:4px!important;height:12px!important;min-height:12px!important;margin:2px 0 0 0!important;padding:0!important;background:transparent!important;color:#555!important;border:0!important;box-shadow:none!important;filter:none!important;line-height:12px!important;font-size:10px!important;font-weight:bold!important;text-transform:none!important}\nbody.vualtoo-contraste-1 #vualtoo-version,body.vualtoo-contraste-2 #vualtoo-version,body.vualtoo-contraste-1 #vualtoo-version-line #vualtoo-version,body.vualtoo-contraste-2 #vualtoo-version-line #vualtoo-version{display:inline-block!important;margin:0!important;padding:0!important;background:transparent!important;color:#555!important;border:0!important;box-shadow:none!important;filter:none!important;line-height:12px!important;font-size:10px!important;font-weight:bold!important;text-transform:none!important}\nbody.vualtoo-contraste-1 #vualtoo-persist-ico,body.vualtoo-contraste-2 #vualtoo-persist-ico{display:inline-block!important;width:12px!important;height:12px!important;min-width:12px!important;min-height:12px!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background-color:transparent!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:contain!important;filter:none!important}\nbody.vualtoo-contraste-1 #vualtoo-persist-ico.vualtoo-on,body.vualtoo-contraste-2 #vualtoo-persist-ico.vualtoo-on{visibility:visible!important;opacity:1!important}\nbody.vualtoo-contraste-1 #vualtoo-right .vualtoo-btn,body.vualtoo-contraste-2 #vualtoo-right .vualtoo-btn{background-color:#fff!important;color:#000!important;border-color:#555!important;box-shadow:none!important;filter:none!important;text-transform:none!important}\nbody.vualtoo-contraste-1 #vualtoo-right .vualtoo-btn:hover,body.vualtoo-contraste-2 #vualtoo-right .vualtoo-btn:hover{background-color:#fff!important;color:#000!important;border-color:#000!important}\nbody.vualtoo-contraste-1 #vualtoo-right .vualtoo-btn:focus,body.vualtoo-contraste-2 #vualtoo-right .vualtoo-btn:focus{outline:3px solid #1e90ff!important;outline-offset:1px!important}\nbody.vualtoo-contraste-1 #vualtoo-right .vualtoo-btn.active,body.vualtoo-contraste-2 #vualtoo-right .vualtoo-btn.active{background-color:#dce9ff!important;color:#000!important;border-color:#4d79d8!important}\nbody.vualtoo-contraste-1 #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-right .vualtoo-btn.active,body.vualtoo-contraste-2 #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-right .vualtoo-btn.active{background-color:#000!important;color:#fff!important;border-color:#000!important}\nbody.vualtoo-contraste-1 #vualtoo-switch,body.vualtoo-contraste-2 #vualtoo-switch{background:#000!important;border-color:#333!important;color:#000!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-1 #vualtoo-switch.active:before,body.vualtoo-contraste-2 #vualtoo-switch.active:before{background:#2ecc40!important;color:#fff!important;font-weight:bold!important}\nbody.vualtoo-contraste-1 #vualtoo-switch:not(.active):before,body.vualtoo-contraste-2 #vualtoo-switch:not(.active):before{background:#bbb!important;color:#000!important;font-weight:bold!important}\nbody.vualtoo-contraste-1 .vualtoo-btn-picto,body.vualtoo-contraste-2 .vualtoo-btn-picto,body.vualtoo-contraste-1 .vualtoo-btn-picto:hover,body.vualtoo-contraste-2 .vualtoo-btn-picto:hover,body.vualtoo-contraste-1 .vualtoo-btn-picto:focus-within,body.vualtoo-contraste-2 .vualtoo-btn-picto:focus-within,body.vualtoo-contraste-1 .vualtoo-btn-picto:active,body.vualtoo-contraste-2 .vualtoo-btn-picto:active{display:block!important;width:45px!important;height:45px!important;min-width:45px!important;min-height:45px!important;padding:0!important;margin:0!important;border:0!important;outline:0!important;box-shadow:inset 0 0 0 1px #000!important;background-color:#fff!important;background-image:var(--vualtoo-btn-img)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:90% 90%!important;background-origin:border-box!important;background-clip:border-box!important;color:transparent!important;font-size:0!important;line-height:0!important;font-weight:400!important;text-transform:none!important;overflow:hidden!important;filter:none!important}\nbody.vualtoo-contraste-1 .vualtoo-btn-picto *,body.vualtoo-contraste-2 .vualtoo-btn-picto *{border:0!important;outline:0!important;box-shadow:none!important;background:none!important;background-color:transparent!important;background-image:none!important;color:transparent!important;font-size:0!important;line-height:0!important;filter:none!important;text-transform:none!important}\n\n\n:root{--vualtoo-img-n:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iNiIgZmlsbD0iIzAwMCIvPjwvc3ZnPg==)}\n:root{--vualtoo-img-c:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHJlY3QgeD0iNiIgeT0iNiIgd2lkdGg9IjEyIiBoZWlnaHQ9IjEyIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMyIvPjwvc3ZnPg==)}\n:root{--vualtoo-img-f:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHJlY3QgeD0iNiIgeT0iNiIgd2lkdGg9IjYiIGhlaWdodD0iMTIiIGZpbGw9IiMwMDAiLz48cmVjdCB4PSIxMiIgeT0iNiIgd2lkdGg9IjYiIGhlaWdodD0iMTIiIGZpbGw9IiNmZmYiLz48cmVjdCB4PSI2IiB5PSI2IiB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+)}\n#vualtoo-right{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:flex-end!important;gap:6px!important;overflow:visible!important}\nbody.vualtoo-body-offset #vualtoo-right{justify-content:flex-start!important;gap:6px!important;overflow:visible!important;white-space:nowrap!important}\n#vualtoo-contrast-cell,.vualtoo-contrast-cell{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;box-sizing:border-box!important;overflow:visible!important;flex:0 0 auto!important;margin:0!important;transform:none!important;position:relative!important;left:auto!important;right:auto!important}\n#vualtoo-contrast-cell{height:40px!important;min-width:90px!important;width:90px!important;max-width:90px!important}\n#vualtoo-contrast-cell>.vualtoo-btn,#vualtoo-contrast-cell #vualtoo-contrast{width:100%!important;height:38px!important;min-height:38px!important;box-sizing:border-box!important;margin:0!important;white-space:nowrap!important;text-align:center!important}\n#vualtoo-contrast-cell.vualtoo-contrast-active>.vualtoo-btn,#vualtoo-contrast-cell.vualtoo-contrast-active #vualtoo-contrast{height:22px!important;min-height:22px!important;font-size:12px!important;padding:0 4px!important;border-bottom:0!important}\n#vualtoo-image-options,.vualtoo-image-options{display:none!important;grid-template-columns:repeat(3,1fr)!important;width:100%!important;gap:0!important;box-sizing:border-box!important;background:#fff!important;margin:0!important;padding:0!important}\n#vualtoo-contrast-cell.vualtoo-contrast-active #vualtoo-image-options,.vualtoo-contrast-cell.vualtoo-contrast-active>.vualtoo-image-options{display:grid!important}\n.vualtoo-img-option{height:18px!important;min-height:18px!important;padding:0!important;margin:0!important;background-color:#fff!important;border:1px solid #555!important;color:transparent!important;font-size:0!important;line-height:0!important;cursor:pointer!important;box-sizing:border-box!important;background-repeat:no-repeat!important;background-position:center!important;background-size:13px 13px!important;text-decoration:none!important}\n.vualtoo-img-option+.vualtoo-img-option{border-left:0!important}.vualtoo-img-option.active{background-color:#dce9ff!important;border-color:#4d79d8!important;color:transparent!important;text-decoration:none!important}\n#vualtoo-img-contrast-0,#vualtoo-img-dark-0,#vualtoo-img-medium-0,#vualtoo-img-light-0,#vualtoo-img-0{background-image:var(--vualtoo-img-n)!important}\n#vualtoo-img-contrast-1,#vualtoo-img-dark-1,#vualtoo-img-medium-1,#vualtoo-img-light-1,#vualtoo-img-1{background-image:var(--vualtoo-img-c)!important}\n#vualtoo-img-contrast-2,#vualtoo-img-dark-2,#vualtoo-img-medium-2,#vualtoo-img-light-2,#vualtoo-img-2{background-image:var(--vualtoo-img-f)!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-1 #vualtoo-contrast-cell{min-width:104px!important;width:104px!important;max-width:104px!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-1 #vualtoo-contrast-cell:not(.vualtoo-contrast-active){height:44px!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-1 #vualtoo-contrast-cell:not(.vualtoo-contrast-active) #vualtoo-contrast{height:44px!important;min-height:44px!important;font-size:17px!important;padding:0 12px!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell{min-width:118px!important;width:118px!important;max-width:118px!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell:not(.vualtoo-contrast-active){height:50px!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell:not(.vualtoo-contrast-active) #vualtoo-contrast{height:50px!important;min-height:50px!important;font-size:19px!important;padding:0 14px!important;border:2px solid #000!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell.vualtoo-contrast-active{height:50px!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell.vualtoo-contrast-active #vualtoo-contrast{height:30px!important;min-height:30px!important;font-size:13px!important;padding:0 5px!important;border:2px solid #000!important;border-bottom:0!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell.vualtoo-contrast-active .vualtoo-image-options{height:20px!important}\nbody.vualtoo-body-offset #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-contrast-cell.vualtoo-contrast-active .vualtoo-img-option{height:20px!important;min-height:20px!important;background-size:14px 14px!important}\n#vualtoo-dark-cell,#vualtoo-medium-cell,#vualtoo-light-cell{height:34px!important;min-width:170px!important;flex:0 0 auto!important}\n#vualtoo-medium-cell{min-width:190px!important}\n#vualtoo-dark-cell>.vualtoo-tool,#vualtoo-medium-cell>.vualtoo-tool,#vualtoo-light-cell>.vualtoo-tool{height:32px!important;min-height:32px!important}\n#vualtoo-dark-cell.vualtoo-contrast-active>.vualtoo-tool,#vualtoo-medium-cell.vualtoo-contrast-active>.vualtoo-tool,#vualtoo-light-cell.vualtoo-contrast-active>.vualtoo-tool{height:18px!important;min-height:18px!important;font-size:11px!important;padding:0 5px!important;border-bottom:0!important}\nbody.vualtoo-medium .vualtoo-target-root{background-color:#eeeeee!important;color:#1a1a1a!important;font-weight:bold!important;border-color:#444!important}\nbody.vualtoo-medium .vualtoo-target-root *:not(img):not(svg):not(canvas):not(video):not(iframe){background-color:#eeeeee!important;color:#1a1a1a!important;font-weight:bold!important;border-color:#444!important}\nbody.vualtoo-medium .vualtoo-target-root a,body.vualtoo-medium .vualtoo-target-root a *{color:#1a1a1a!important}\nbody.vualtoo-medium .vualtoo-target-root button:not([style*="background-image"]),body.vualtoo-medium .vualtoo-target-root input:not([type="hidden"]):not([type="image"]),body.vualtoo-medium .vualtoo-target-root textarea,body.vualtoo-medium .vualtoo-target-root select{background-color:#eeeeee!important;color:#1a1a1a!important;border-color:#444!important;font-weight:bold!important}\nbody.vualtoo-medium .vualtoo-target-root img,body.vualtoo-medium .vualtoo-target-root svg,body.vualtoo-medium .vualtoo-target-root canvas{background-color:#eeeeee!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-medium .vualtoo-target-root [style*="background-image"]{background-color:#eeeeee!important;background-repeat:no-repeat!important;background-position:center center!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-medium #vualtoo-column-reader{background-color:#eeeeee!important;color:#1a1a1a!important;border-color:#444!important}\nbody.vualtoo-medium #vualtoo-column-reader *:not(img):not(svg):not(canvas):not(video):not(iframe):not([style*="background-image"]){background-color:#eeeeee!important;color:#1a1a1a!important;border-color:#444!important}\nbody.vualtoo-medium #vualtoo-column-reader a,body.vualtoo-medium #vualtoo-column-reader a *{color:#1a1a1a!important}\nbody.vualtoo-medium #vualtoo-column-reader button:not([style*="background-image"]),body.vualtoo-medium #vualtoo-column-reader input:not([type="hidden"]):not([type="image"]),body.vualtoo-medium #vualtoo-column-reader textarea,body.vualtoo-medium #vualtoo-column-reader select{background-color:#eeeeee!important;color:#1a1a1a!important;border-color:#444!important;font-weight:bold!important}\nbody.vualtoo-medium #vualtoo-column-reader img,body.vualtoo-medium #vualtoo-column-reader svg,body.vualtoo-medium #vualtoo-column-reader canvas,body.vualtoo-medium #vualtoo-column-reader [style*="background-image"]{background-color:#eeeeee!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-medium #vualtoo-magnifier{border:3px solid #444!important;background:#eeeeee!important;box-shadow:0 2px 10px rgba(0,0,0,.35)!important}\nbody.vualtoo-medium #vualtoo-magnifier-content,body.vualtoo-medium #vualtoo-loupe-page{background:#eeeeee!important;color:#1a1a1a!important}\nbody.vualtoo-medium #vualtoo-zebra-overlay .vualtoo-zebra-line-overlay,body.vualtoo-medium .vualtoo-zebra-line-overlay{background:rgba(0,87,255,.18)!important;background-color:rgba(0,87,255,.18)!important;mix-blend-mode:multiply!important}\nbody.vualtoo-dark #vualtoo-bar .vualtoo-img-option,body.vualtoo-medium #vualtoo-bar .vualtoo-img-option,body.vualtoo-light #vualtoo-bar .vualtoo-img-option{background-color:#fff!important;color:transparent!important;border-color:#555!important;font-size:0!important;line-height:0!important;filter:none!important;box-shadow:none!important;text-decoration:none!important}\nbody.vualtoo-dark #vualtoo-bar .vualtoo-img-option.active,body.vualtoo-medium #vualtoo-bar .vualtoo-img-option.active,body.vualtoo-light #vualtoo-bar .vualtoo-img-option.active{background-color:#dce9ff!important;border-color:#4d79d8!important;color:transparent!important;text-decoration:none!important}\nbody.vualtoo-contraste-1.vualtoo-img-mode-0 img:not(.vualtoo-ignore-img),body.vualtoo-contraste-2.vualtoo-img-mode-0 img:not(.vualtoo-ignore-img){background:#fff!important;border:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-img-mode-0.vualtoo-dark img:not(.vualtoo-ignore-img),body.vualtoo-img-mode-0.vualtoo-light img:not(.vualtoo-ignore-img){background:#fff!important;border:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-img-mode-0.vualtoo-medium img:not(.vualtoo-ignore-img){background:#eeeeee!important;border:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-img-mode-1.vualtoo-medium img:not(.vualtoo-ignore-img){background:#eeeeee!important;border:2px solid #1a1a1a!important;box-shadow:0 0 0 2px #eeeeee!important;box-sizing:border-box!important;filter:none!important;object-fit:contain!important}\nbody.vualtoo-img-mode-2.vualtoo-medium img:not(.vualtoo-ignore-img){background:#eeeeee!important;border:0!important;box-shadow:none!important;filter:grayscale(.85) contrast(1.08)!important;object-fit:contain!important}\nbody.vualtoo-contraste-3 #vualtoo-bar{background:#ececec!important;color:#000!important;border-bottom:1px solid #9a9a9a!important;font-family:Arial,sans-serif!important;font-weight:400!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-left,body.vualtoo-contraste-3 #vualtoo-right,body.vualtoo-contraste-3 #vualtoo-logo-wrap{background:transparent!important;color:#000!important;border:0!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-logo{background:transparent!important;color:#000!important;font-weight:bold!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-version,body.vualtoo-contraste-3 #vualtoo-version-line{background:transparent!important;color:#555!important;font-weight:bold!important;border:0!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-persist-ico{background-color:transparent!important;color:transparent!important;border:0!important;box-shadow:none!important;filter:none!important;font-size:0!important;line-height:0!important}\nbody.vualtoo-contraste-3 #vualtoo-right .vualtoo-btn{background:#fff!important;color:#000!important;border:1px solid #555!important;font-size:15px!important;font-weight:bold!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-right .vualtoo-btn:hover{background:#fff!important;color:#000!important;border-color:#000!important}\nbody.vualtoo-contraste-3 #vualtoo-right .vualtoo-btn:focus{outline:3px solid #1e90ff!important;outline-offset:1px!important}\nbody.vualtoo-contraste-3 #vualtoo-right .vualtoo-btn.active{background:#dce9ff!important;color:#000!important;border-color:#4d79d8!important;font-weight:bold!important}\nbody.vualtoo-contraste-3 #vualtoo-switch{background:#000!important;border:1px solid #333!important;color:#000!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-switch.active:before{background:#2ecc40!important;color:#fff!important;font-weight:bold!important}\nbody.vualtoo-contraste-3 #vualtoo-switch:not(.active):before{background:#bbb!important;color:#000!important;font-weight:bold!important}\nbody.vualtoo-contraste-3 #vualtoo-bar-style{background:transparent!important;color:transparent!important;border:0!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-bar-style:after{border-color:#000!important;box-shadow:none!important}\nbody.vualtoo-contraste-3 #vualtoo-contrast-cell .vualtoo-image-options{background:#fff!important;color:transparent!important;font-weight:400!important;border:0!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-contrast-cell .vualtoo-img-option{background-color:#fff!important;color:transparent!important;border:1px solid #555!important;box-shadow:none!important;filter:none!important;font-size:0!important;line-height:0!important}\nbody.vualtoo-contraste-3 #vualtoo-contrast-cell .vualtoo-img-option.active{background-color:#dce9ff!important;color:transparent!important;border-color:#4d79d8!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-contrast-cell .vualtoo-img-option+.vualtoo-img-option{border-left:0!important}\nbody.vualtoo-contraste-3 #vualtoo-left .vualtoo-btn{background:transparent!important;color:transparent!important;border:0!important;box-shadow:none!important;filter:none!important}\nbody.vualtoo-contraste-3 #vualtoo-bar.vualtoo-bar-style-1{background:#ececec!important;color:#000!important;border-bottom:2px solid #777!important}\nbody.vualtoo-contraste-3 #vualtoo-bar.vualtoo-bar-style-2{background:#fff!important;color:#000!important;border-bottom:3px solid #000!important}\nbody.vualtoo-contraste-3 #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-right .vualtoo-fn-btn{background:#fff!important;color:#000!important;border:2px solid #000!important}\nbody.vualtoo-contraste-3 #vualtoo-bar.vualtoo-bar-style-2 #vualtoo-right .vualtoo-fn-btn.active{background:#000!important;color:#fff!important;border-color:#000!important}\nbody.vualtoo-help-open.vualtoo-contraste-3 #vualtoo-help-overlay{background:rgba(0,0,0,.35)!important;color:#111!important;font-weight:400!important}\nbody.vualtoo-help-open.vualtoo-contraste-3 #vualtoo-help-box{background:#fff!important;color:#111!important;border:2px solid #333!important;box-shadow:0 8px 30px rgba(0,0,0,.4)!important;font-weight:400!important}\nbody.vualtoo-help-open.vualtoo-contraste-3 #vualtoo-help-box *{background:transparent!important;color:#111!important;font-weight:inherit!important}\nbody.vualtoo-help-open.vualtoo-contraste-3 #vualtoo-help-close{background:#fff!important;color:#111!important;border:1px solid #555!important;font-weight:700!important}\nbody.vualtoo-contraste-3 #vualtoo-zebra-overlay{background:transparent!important;background-color:transparent!important;color:inherit!important;font-weight:inherit!important;mix-blend-mode:normal!important}\nbody.vualtoo-contraste-3 #vualtoo-zebra-overlay *{color:inherit!important;font-weight:inherit!important;text-shadow:none!important;border-color:transparent!important;box-shadow:none!important}\nbody.vualtoo-contraste-3 #vualtoo-zebra-overlay .vualtoo-zebra-line-overlay{background:rgba(0,87,255,.18)!important;background-color:rgba(0,87,255,.18)!important;mix-blend-mode:multiply!important}\nbody.vualtoo-contraste-3 #vualtoo-ruler{background:transparent!important}\nbody.vualtoo-contraste-3 #vualtoo-contrast.vualtoo-btn,body.vualtoo-contraste-3 #vualtoo-contrast.vualtoo-btn.active,body.vualtoo-contraste-3 #vualtoo-contrast.vualtoo-btn:focus{background:#dce9ff!important;color:#000!important;border-color:#4d79d8!important}\nbody.vualtoo-contraste-3 #vualtoo-table-focus-overlay{background:transparent!important;border-color:#0057ff!important;box-shadow:0 0 0 2px #fff,0 0 0 4px #00308f!important}\nbody.vualtoo-contraste-3 .vualtoo-btn-picto,body.vualtoo-contraste-3 .vualtoo-btn-picto:hover,body.vualtoo-contraste-3 .vualtoo-btn-picto:focus-within,body.vualtoo-contraste-3 .vualtoo-btn-picto:active{display:block!important;width:45px!important;height:45px!important;min-width:45px!important;min-height:45px!important;padding:0!important;margin:0!important;border:0!important;outline:0!important}\nbody.vualtoo-contraste-3 .vualtoo-btn-picto,body.vualtoo-contraste-3 .vualtoo-btn-picto:hover,body.vualtoo-contraste-3 .vualtoo-btn-picto:focus-within,body.vualtoo-contraste-3 .vualtoo-btn-picto:active{box-shadow:inset 0 0 0 1px #000!important;background-color:#fff!important;background-image:var(--vualtoo-btn-img)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:90% 90%!important;background-origin:border-box!important}\nbody.vualtoo-contraste-3 .vualtoo-btn-picto{background-clip:border-box!important;color:transparent!important;font-size:0!important;line-height:0!important;font-weight:400!important;text-transform:none!important;overflow:hidden!important;filter:none!important}\nbody.vualtoo-contraste-3 .vualtoo-btn-picto *{border:0!important;outline:0!important;box-shadow:none!important;background:none!important;background-color:transparent!important;background-image:none!important;color:transparent!important;font-size:0!important;line-height:0!important;filter:none!important}\n#vualtoo-bar img,#vualtoo-bar svg,#vualtoo-bar canvas,#vualtoo-help-overlay img,#vualtoo-aria-overlay img,#vualtoo-magnifier img,.vualtoo-btn-picto{filter:none!important;mix-blend-mode:normal!important}\n\n\n#vualtoo-table-focus{display:none!important}\n#vualtoo-table-focus.vualtoo-table-present{display:inline-block!important}\n#vualtoo-table-focus.vualtoo-table-unavailable,#vualtoo-table-focus:disabled{opacity:.48!important;filter:grayscale(1)!important;cursor:default!important;pointer-events:none!important;background:#e6e6e6!important;color:#666!important;border-color:#999!important;box-shadow:none!important}\n#vualtoo-table-focus.vualtoo-table-available:not(:disabled){opacity:1!important;filter:none!important;cursor:pointer!important;pointer-events:auto!important}\n#vualtoo-table-focus-overlay{position:fixed;display:none;pointer-events:none;z-index:99998;box-sizing:border-box;background:transparent!important;border:3px solid #0057ff!important;box-shadow:0 0 0 2px #fff,0 0 0 4px #00308f!important;border-radius:2px}\nbody.vualtoo-table-focus-active #vualtoo-table-focus-overlay{display:block!important}\nbody.vualtoo-contraste-1 #vualtoo-table-focus-overlay{background:transparent!important;border-color:#0057ff!important;box-shadow:0 0 0 2px #fff,0 0 0 4px #00308f!important}\nbody.vualtoo-contraste-2 #vualtoo-table-focus-overlay{background:transparent!important;border-color:#ffeb00!important;box-shadow:0 0 0 2px #000,0 0 0 4px #fff!important}\n\n\n#vualtoo-aria-overlay{position:fixed;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,.35);z-index:1000001;display:none;align-items:center;justify-content:center;font-family:Arial,sans-serif}\nbody.vualtoo-aria-open #vualtoo-aria-overlay{display:flex}\n#vualtoo-aria-box{width:min(900px,94vw);max-height:88vh;overflow:auto;background:#fff;color:#111;border:2px solid #333;box-shadow:0 8px 30px rgba(0,0,0,.4);border-radius:8px;padding:18px 22px;line-height:1.36;box-sizing:border-box;font-weight:400}\n#vualtoo-aria-box h2{margin:0 0 10px 0;font-size:22px;color:#000}\n#vualtoo-aria-box p{margin:0 0 8px 0}\n#vualtoo-aria-box table{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px;background:#fff;color:#111}\n#vualtoo-aria-box th,#vualtoo-aria-box td{border:1px solid #999;padding:5px;vertical-align:top;text-align:left;background:#fff;color:#111}\n#vualtoo-aria-box th{font-weight:bold;background:#eee;color:#000}\n#vualtoo-aria-actions{display:flex;gap:8px;margin-top:12px;align-items:center;flex-wrap:wrap;position:sticky;bottom:0;background:#fff;padding-top:8px}\n#vualtoo-aria-close,#vualtoo-aria-copy{height:34px;padding:0 16px;background:#fff;border:1px solid #555;color:#111;font-weight:700;cursor:pointer}\n#vualtoo-aria-close:focus,#vualtoo-aria-copy:focus{outline:3px solid #1e90ff;outline-offset:1px}\n#vualtoo-aria-status{font-size:12px;color:#333;font-weight:bold}\nbody.vualtoo-aria-open #vualtoo-aria-overlay,body.vualtoo-aria-open #vualtoo-aria-box,body.vualtoo-aria-open #vualtoo-aria-box *{color:#111!important;filter:none!important;text-shadow:none!important;mix-blend-mode:normal!important}\nbody.vualtoo-aria-open #vualtoo-aria-box{background:#fff!important;font-weight:400!important}\nbody.vualtoo-aria-open #vualtoo-aria-box h2,body.vualtoo-aria-open #vualtoo-aria-box th{font-weight:700!important;color:#000!important;background:#eee!important}\nbody.vualtoo-aria-open #vualtoo-aria-box td{background:#fff!important;border-color:#999!important}\n\n\n:root{--vualtoo-btn-img:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3NCA3NCI+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTcxLjg2MTY5IDM2Ljg4N2MtNy4xNjgtMTEuOTQ3LTIwLjYzNi0xOS4zMzItMzQuOTcyLTE5LjMzMmgtLjY1MkwzMy42MzA2MiA2LjQ3N2wtMy45MS44NjkgMi4zOSAxMC40MjZhMTAuOTA0NzcgMTAuOTA0NzcgMCAwIDAtMi42MDcwNi40MzVjLTEuMzAwMDUuMjE3LTIuNjA3MDYuNjUxLTMuOTEuODY5YTcuNzc1MjkgNy43NzUyOSAwIDAgMC0yLjM5Ljg2OSAyOS4wMjI3MyAyOS4wMjI3MyAwIDAgMC0zLjkxIDEuNTIgMjMuNzA5NzIgMjMuNzA5NzIgMCAwIDEtMi4zOSAxLjMgMzUuMzM5NjcgMzUuMzM5NjcgMCAwIDAtMy42OTMgMi4zODkgMTguOTkwMzMgMTguOTkwMzMgMCAwIDAtMi4xNzIgMS43MzhBMjMuMjQyNTUgMjMuMjQyNTUgMCAwIDAgNy41NjI1IDI5LjkzM2gwYy0uODY5Ljg2OS0xLjUyMSAxLjczOC0yLjE3MiAyLjM5TDIuMTMyNDUgMzYuODg1aDBhNDIuNDM4IDQyLjQzOCAwIDAgMCA2LjA4MiA3LjZsLTEuNTIxLTYuM2EzLjMzNyAzLjMzNyAwIDAgMS0uODY5LTEuMyAyLjk5ODc2IDIuOTk4NzYgMCAwIDAgLjY1Mi0uODY5IDI0LjU2NzE1IDI0LjU2NzE1IDAgMCAxIDIuMTcyLTIuODI0bDIuMTczIDkuMzQgMS4wODYwNiA1aDBhMjQuNjQ2NTggMjQuNjQ2NTggMCAwIDAgNSAzLjI1OGwtMS4wODYwNi00LjEyNy0zLjkxLTE2LjcyNmExNS4yMDQzOCAxNS4yMDQzOCAwIDAgMSAyLjE3Mi0xLjczN2w0Ljc3OTA2IDIwLjYzNi44NjkgMy45MWEzOS4yMTQ1MiAzOS4yMTQ1MiAwIDAgMCA0LjU2MiAxLjczOGwtLjg2OS0zLjQ3Ni01LjY0Ny0yNS4yYy44NjktLjQzNCAxLjUyMS0uODY5IDIuMzktMS4zbDYuMyAyNy4zNjkuODY4IDMuNDc2YTMwLjgwMjYxIDMwLjgwMjYxIDAgMCAwIDQuMzQ0Ljg2OWwtLjY1Mi0zLjI1OC0xLjMtNS42NDhhMTMuMjc3MDUgMTMuMjc3MDUgMCAwIDAgMy4wNDEgMS41MjFsMS4wODYwNiA0LjU2Mi42NTIgMy4wNDFoNC4xMjdhMTAuNTczOTIgMTAuNTczOTIgMCAwIDAgMi42MDYtLjIxN2wyLjYwNzA2IDExLjMgMy45MS0uODY5TDQ1LjE0OTU0IDU1Ljc5M2E0MS4xODQxNSA0MS4xODQxNSAwIDAgMCAyNi43MTgtMTguOXptLTQ2LjA1LTUuODY1LTEuOTU1LTguMDM3Yy44NjktLjIxNyAxLjczOC0uNjUyIDIuMzg5LS44NjlsMS41MjEgNi4zYTEwLjE5ODkzIDEwLjE5ODkzIDAgMCAwLTEuOTU1MDcgMi42MDR6bTUuNjQ3LTUtMS4wODYwNi00Ljc3OWMuODY5LS4yMTcgMS43MzgtLjIxNyAyLjYwNzA1LS40MzRsMS4wODYwNiA0LjM0NGE3LjMzMzM1IDcuMzMzMzUgMCAwIDAtMi42MDYwOC44NzN6bTYuMzAwMDUgMjcuMzctLjg2OS00LjEyN2ExMC45MDg0IDEwLjkwODQgMCAwIDAgMi42MDctLjQzNGwxLjA4NjA2IDQuMzQ0Yy0xLjA4NjE4LjAwMy0xLjk1NTA3LjIyLTIuODI0MDkuMjJ6bTYuMy0xLjk1NUw0Mi45NzI2NiA0Ny4zMWExMi4xIDEyLjEgMCAwIDAtNS4yMTMtMjEuOTM5bC0xLjA4NjA2LTQuMTI3YTE2LjI0NSAxNi4yNDUgMCAwIDEgMTUuNDIyIDE2LjI5MSAxNC44MTUxIDE0LjgxNTEgMCAwIDEtOC4wMzggMTMuOTA1em01LjQzMDA1LS4yMThBMTkuMjE1IDE5LjIxNSAwIDAgMCA1NS41NzA4IDM3LjFhMTkuNzM2MjEgMTkuNzM2MjEgMCAwIDAtNi43MzQtMTQuNzcxIDM2Ljk2MTU3IDM2Ljk2MTU3IDAgMCAxIDE5LjMzMyAxNC41NTRBMzYuMTM4MjEgMzYuMTM4MjEgMCAwIDEgNDkuNDg3NjcgNTEuMjJ6Ii8+PC9zdmc+Cg==);}\n.vualtoo-btn-picto,[data-webdev-class-usr*="vualtoo-btn-picto"],.vualtoo-bg-watoo{display:block!important;width:45px!important;height:45px!important;min-width:45px!important;min-height:45px!important;padding:0!important;margin:0!important;border:0!important;outline:0!important;box-shadow:inset 0 0 0 1px #000!important;background-color:#fff!important;background-image:var(--vualtoo-btn-img)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:90% 90%!important;background-origin:border-box!important;background-clip:border-box!important;overflow:hidden!important;color:transparent!important;font-size:0!important;line-height:0!important;text-transform:none!important;filter:none!important;mix-blend-mode:normal!important;text-shadow:none!important}\n.vualtoo-btn-picto table,.vualtoo-btn-picto tbody,.vualtoo-btn-picto tr,.vualtoo-btn-picto td,.vualtoo-btn-picto button,[data-webdev-class-usr*="vualtoo-btn-picto"] table,[data-webdev-class-usr*="vualtoo-btn-picto"] tbody,[data-webdev-class-usr*="vualtoo-btn-picto"] tr,[data-webdev-class-usr*="vualtoo-btn-picto"] td,[data-webdev-class-usr*="vualtoo-btn-picto"] button{border:0!important;outline:0!important;box-shadow:none!important;background:none!important;background-color:transparent!important;background-image:none!important;color:transparent!important;font-size:0!important;line-height:0!important;text-transform:none!important;filter:none!important;mix-blend-mode:normal!important;text-shadow:none!important}\n.vualtoo-btn-picto button,[data-webdev-class-usr*="vualtoo-btn-picto"] button{-webkit-appearance:none!important;appearance:none!important;display:block!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;overflow:hidden!important;cursor:pointer!important}\n.vualtoo-btn-picto:hover,.vualtoo-btn-picto:focus-within,.vualtoo-btn-picto:active,[data-webdev-class-usr*="vualtoo-btn-picto"]:hover,[data-webdev-class-usr*="vualtoo-btn-picto"]:focus-within,[data-webdev-class-usr*="vualtoo-btn-picto"]:active{border:0!important;outline:0!important;box-shadow:inset 0 0 0 1px #000!important;background-color:#fff!important;background-image:var(--vualtoo-btn-img)!important;background-repeat:no-repeat!important;background-position:center center!important;background-size:90% 90%!important}\nbody.vualtoo-open .vualtoo-btn-picto,body.vualtoo-open [data-webdev-class-usr*="vualtoo-btn-picto"],body.vualtoo-body-offset .vualtoo-btn-picto,body.vualtoo-body-offset [data-webdev-class-usr*="vualtoo-btn-picto"]{visibility:hidden!important;opacity:0!important;pointer-events:none!important}\n',
            help: "# Aide Watoo - Accessibilité visuelle\nWatoo propose des aides visuelles simples pour améliorer la lecture sans alourdir la page.\nLes réglages modifient uniquement l'affichage. Ils ne modifient pas les données de l'application.\n## Commandes générales\n- **On / Off** : désactive ou réactive temporairement Watoo.\n- **Style de barre** : petit bouton rond placé à côté de l'interrupteur. Il fait défiler trois styles : standard, lisible, blanc.\n- **Normale** : annule les aides actives.\n- **Aide** : ouvre cette aide.\n- **X** : ferme la barre Watoo.\n## Configuration et persistance\nLorsque la persistance Watoo est active, les réglages sont enregistrés automatiquement.\nIls peuvent être restaurés après le rechargement, le changement de page ou une nouvelle ouverture de la barre.\nUne petite icône verte affichée à côté de la version indique que la persistance est active.\n## Fonctions disponibles\n- **Contraste** : alterne affichage normal, clair, intermédiaire et sombre.\n- **A+ / A-** : augmente ou réduit la taille des textes.\n- **Interligne** : augmente l'espacement vertical des textes.\n- **Majuscules** : affiche les textes en majuscules.\n- **Règle lecture** : affiche une règle horizontale qui suit la souris.\n- **Lignes alternées** : met en évidence une ligne de texte sur deux.\n- **Focus table** : parcourt visuellement les cellules des tables compatibles.\n## Focus table\nLe bouton **Focus table** possède trois états :\n- absent lorsqu'aucune table compatible n'existe dans la page ;\n- visible mais grisé lorsque les tables compatibles existent uniquement dans des contenus masqués ;\n- visible et actif lorsqu'au moins une table compatible est rendue dans le contenu affiché, même sous la ligne de flottaison.\nQuand Focus table est actif, Watoo encadre la première cellule d'une structure tabulaire exploitable.\n- **Flèche droite / gauche** : cellule suivante ou précédente.\n- **Flèche bas / haut** : même colonne de la ligne suivante ou précédente quand elle existe.\n- Le parcours est uniquement visuel et ne modifie pas le focus clavier natif.\n- Si le contenu parcouru est masqué ou remplacé, Focus table se désactive et le cadre disparaît.\n- La touche **Échap**, le bouton Normale, la fermeture ou la désactivation globale quittent le parcours.\n## Options Images\nQuand un contraste est actif, trois **Options Images** apparaissent sous le bouton Contraste :\n- **Images normales** : conserve les images.\n- **Cadre image** : conserve l'emplacement de l'image avec un cadre renforcé.\n- **Filtre léger** : conserve l'image et lui applique un filtre léger en nuances de gris.\nLe changement ou la désactivation du contraste remet automatiquement les Options Images en mode normal.\n## Raccourcis\n- **Échap** annule la dernière aide compatible, ferme cette aide ou quitte Focus table.\n- **Ctrl + Alt + Maj + B** : tente de rouvrir la barre Watoo.\n- **Ctrl + Alt + Maj + W** : réinitialise complètement la configuration Watoo.\n- Lorsque Watoo gère la persistance, cette configuration réinitialisée est immédiatement enregistrée.\n## Diagnostic ARIA développeur\nLe diagnostic ARIA est destiné au développeur de la page hôte.\nIl ne modifie pas automatiquement la page.\nPour le lancer :\n- depuis la console navigateur : **VUALTOO_ARIA_Diag()**\n- ou en ajoutant **?vualtoo_aria_diag=1** à l'URL de test.\nLa fenêtre de diagnostic affiche une synthèse. La console du navigateur contient le tableau détaillé.",
            factory: function() {
                (function() {
                    if (window.WATOO_V2_READY) return;
                    window.WATOO_V2_READY = true;
                    window.WATOO_VERSION = window.WATOO_VERSION || "v4.00";
                    window.WATOO_BRANCH = "light";
                    window.WATOO_MODE = window.WATOO_MODE || "light";
                    window.WATOO_CONFIG_JSON = window.WATOO_CONFIG_JSON || "";
                    var WatooState = {
                        active: true,
                        textSize: 100,
                        contrast: 0,
                        line: false,
                        uppercase: false,
                        ruler: false,
                        zebra: false,
                        barStyle: 0,
                        lastAction: "",
                        configBase: null,
                        sizeSaved: false,
                        rulerMove: null,
                        zebraMove: null,
                        zebraRaf: 0
                    };
                    function WatooIsNode(e) {
                        return !e || !e.tagName || e.closest("#vualtoo-bar,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-help-overlay,#vualtoo-config-json,.vualtoo-btn-picto,[data-vualtoo-ui],script,style,link,meta");
                    }
                    function WatooEachTarget(fn) {
                        document.querySelectorAll("body *").forEach(function(e) {
                            if (WatooIsNode(e)) return;
                            fn(e);
                        });
                    }
                    function WatooSetBtn(id, on) {
                        var b = document.getElementById(id);
                        if (b) b.classList.toggle("active", !!on);
                    }
                    function WatooUpdateTextButton() {
                        WatooSetBtn("vualtoo-a-plus", WatooState.textSize > 100);
                        WatooSetBtn("vualtoo-a-moins", WatooState.textSize < 100);
                    }
                    function WatooRemember(action, on) {
                        if (on) WatooState.lastAction = action; else if (WatooState.lastAction === action) WatooState.lastAction = "";
                    }
                    function WatooEnsureConfigField() {
                        var e = document.getElementById("vualtoo-config-json");
                        if (!e) {
                            e = document.createElement("input");
                            e.type = "hidden";
                            e.id = "vualtoo-config-json";
                            e.name = "vualtoo-config-json";
                            document.body.appendChild(e);
                        }
                        return e;
                    }
                    function WatooClampBarStyle(v) {
                        v = parseInt(v, 10);
                        if (isNaN(v) || v < 0 || v > 2) v = 0;
                        return v;
                    }
                    function WatooBarStyleText() {
                        return WatooState.barStyle === 2 ? "blanc" : WatooState.barStyle === 1 ? "lisible" : "standard";
                    }
                    function WatooTagFnBtn() {
                        document.querySelectorAll("#vualtoo-right .vualtoo-btn").forEach(function(b) {
                            b.classList.add("vualtoo-fn-btn");
                        });
                    }
                    function WatooApplyBarStyle(v) {
                        var b = document.getElementById("vualtoo-bar"), t = document.getElementById("vualtoo-bar-style"), s = "";
                        WatooState.barStyle = WatooClampBarStyle(v);
                        WatooTagFnBtn();
                        if (b) {
                            b.classList.remove("vualtoo-bar-style-1", "vualtoo-bar-style-2");
                            if (WatooState.barStyle > 0) b.classList.add("vualtoo-bar-style-" + WatooState.barStyle);
                        }
                        document.body.classList.remove("vualtoo-bar-style-1", "vualtoo-bar-style-2");
                        if (WatooState.barStyle > 0) document.body.classList.add("vualtoo-bar-style-" + WatooState.barStyle);
                        if (t) {
                            s = "Style de barre Watoo : " + WatooBarStyleText();
                            t.classList.toggle("active", WatooState.barStyle > 0);
                            t.textContent = "";
                            t.title = s;
                            t.setAttribute("aria-label", s);
                            t.setAttribute("aria-pressed", WatooState.barStyle > 0 ? "true" : "false");
                            t.setAttribute("data-vualtoo-bar-style", String(WatooState.barStyle));
                        }
                        if (WatooState.zebra && typeof WatooScheduleZebra === "function") WatooScheduleZebra();
                    }
                    window.WatooBarStyleCycle = function() {
                        WatooApplyBarStyle(WatooState.barStyle + 1);
                        WatooNotifyConfigChange();
                    };
                    function WatooCloneConfigBase() {
                        var c = {}, b = WatooState.configBase;
                        if (b && typeof b === "object") Object.keys(b).forEach(function(k) {
                            c[k] = b[k];
                        });
                        return c;
                    }
                    function WatooContrastText() {
                        return WatooState.contrast === 3 ? "medium" : WatooState.contrast === 2 ? "dark" : WatooState.contrast === 1 ? "light" : "";
                    }
                    function WatooGetCfgBool(c, k1, k2, k3) {
                        if (typeof c[k1] === "boolean") return c[k1];
                        if (k2 && typeof c[k2] === "boolean") return c[k2];
                        if (k3 && typeof c[k3] === "boolean") return c[k3];
                        return false;
                    }
                    function WatooGetConfigObject() {
                        var c = WatooCloneConfigBase(), nZoom = Math.round((WatooState.textSize - 100) / 10), nContraste = WatooState.contrast, bLine = !!WatooState.line, bUppercase = !!WatooState.uppercase, bRuler = !!WatooState.ruler, bZebra = !!WatooState.zebra, nBarStyle = WatooClampBarStyle(WatooState.barStyle);
                        if (nContraste < 0 || nContraste > 3) nContraste = 0;
                        c.schema = "WATOO_RUNTIME_V1";
                        c.sSchema = c.schema;
                        c.schemaVersion = 1;
                        c.nSchemaVersion = 1;
                        c.version = window.WATOO_VERSION || "v4.00";
                        c.sVersion = c.version;
                        c.mode = "light";
                        c.branch = "light";
                        c.sMode = "light";
                        c.sBranch = "light";
                        c.enabled = !!WatooState.active;
                        c.bEnabled = c.enabled;
                        c.bActif = c.enabled;
                        c.barStyle = nBarStyle;
                        c.nBarStyle = nBarStyle;
                        c.zoom = nZoom;
                        c.nZoom = nZoom;
                        c.textSize = WatooState.textSize;
                        c.nTextSize = WatooState.textSize;
                        c.contrast = WatooContrastText();
                        c.sContraste = c.contrast;
                        c.contrastLevel = nContraste;
                        c.nContraste = nContraste;
                        c.light = nContraste === 1;
                        c.medium = nContraste === 3;
                        c.dark = nContraste === 2;
                        c.bLight = c.light;
                        c.bMedium = c.medium;
                        c.bDark = c.dark;
                        c.bContrasteClair = c.light;
                        c.bContrasteIntermediaire = c.medium;
                        c.bContrasteSombre = c.dark;
                        c.bold = false;
                        c.bBold = false;
                        c.bGras = false;
                        c.font = false;
                        c.bFont = false;
                        c.bPolice = false;
                        c.line = bLine;
                        c.bLine = bLine;
                        c.bInterligne = bLine;
                        c.uppercase = bUppercase;
                        c.bUppercase = bUppercase;
                        c.bMajuscules = bUppercase;
                        c.column = false;
                        c.bColumn = false;
                        c.bColonne = false;
                        c.focus = false;
                        c.bFocus = false;
                        c.bFocusClavier = false;
                        c.mask = false;
                        c.bMask = false;
                        c.bMasqueLecture = false;
                        c.ruler = bRuler;
                        c.bRuler = bRuler;
                        c.bRegleLecture = bRuler;
                        c.zebra = bZebra;
                        c.bZebra = bZebra;
                        c.bLignesAlternees = bZebra;
                        c.scrollbar = false;
                        c.bScrollbar = false;
                        c.bDefilementLarge = false;
                        c.loupe = false;
                        c.bLoupe = false;
                        c.tab = "texte";
                        c.sTab = "texte";
                        c.sOngletActif = "texte";
                        return c;
                    }
                    window.WatooGetConfigJSON = function() {
                        return JSON.stringify(WatooGetConfigObject());
                    };
                    function WatooNotifyConfigChange() {
                        var s = window.WatooGetConfigJSON();
                        WatooEnsureConfigField().value = s;
                        if (typeof window.WATOO_OnConfigChange === "function") {
                            try {
                                window.WATOO_OnConfigChange(s);
                            } catch (e) {}
                        }
                        return s;
                    }
                    window.WatooForceConfigChange = function() {
                        return WatooNotifyConfigChange();
                    };
                    window.WatooState = WatooState;
                    window.WatooV2Ready = true;
                    function WatooSetActive(on) {
                        WatooState.active = !!on;
                        var s = document.getElementById("vualtoo-switch");
                        if (s) s.classList.toggle("active", WatooState.active);
                        document.body.classList.toggle("vualtoo-disabled", !WatooState.active);
                    }
                    function WatooSaveSize() {
                        if (WatooState.sizeSaved) return;
                        WatooEachTarget(function(e) {
                            if (!e.dataset.watooSize) {
                                var fs = parseFloat(window.getComputedStyle(e).fontSize);
                                if (!isNaN(fs)) e.dataset.watooSize = String(fs);
                            }
                        });
                        WatooState.sizeSaved = true;
                    }
                    function WatooApplySize() {
                        WatooSaveSize();
                        var ratio = WatooState.textSize / 100;
                        WatooEachTarget(function(e) {
                            if (e.dataset.watooSize) e.style.fontSize = parseFloat(e.dataset.watooSize) * ratio + "px";
                        });
                        WatooUpdateTextButton();
                    }
                    function WatooResetSize() {
                        WatooEachTarget(function(e) {
                            if (e.dataset.watooSize) e.style.fontSize = "";
                        });
                        WatooState.textSize = 100;
                        WatooUpdateTextButton();
                    }
                    function WatooApplyContrast() {
                        var c = document.getElementById("vualtoo-contrast"), txt = "Contraste normal";
                        document.body.classList.remove("vualtoo-contraste-1", "vualtoo-contraste-2", "vualtoo-contraste-3");
                        if (WatooState.contrast === 1) {
                            document.body.classList.add("vualtoo-contraste-1");
                            txt = "Contraste clair actif";
                        }
                        if (WatooState.contrast === 3) {
                            document.body.classList.add("vualtoo-contraste-3");
                            txt = "Contraste intermediaire actif";
                        }
                        if (WatooState.contrast === 2) {
                            document.body.classList.add("vualtoo-contraste-2");
                            txt = "Contraste sombre actif";
                        }
                        WatooSetBtn("vualtoo-contrast", WatooState.contrast > 0);
                        if (c) {
                            c.title = txt;
                            c.setAttribute("aria-label", txt);
                            c.setAttribute("aria-pressed", WatooState.contrast > 0 ? "true" : "false");
                        }
                    }
                    function WatooApplyLine(on) {
                        WatooState.line = !!on;
                        if (on) {
                            WatooEachTarget(function(e) {
                                if (e.dataset.watooLine === undefined) e.dataset.watooLine = e.style.lineHeight || "";
                                e.style.lineHeight = "1.6";
                            });
                        } else {
                            WatooEachTarget(function(e) {
                                if (e.dataset.watooLine !== undefined) {
                                    e.style.lineHeight = e.dataset.watooLine;
                                    delete e.dataset.watooLine;
                                }
                            });
                        }
                        WatooSetBtn("vualtoo-line", on);
                    }
                    function WatooApplyUppercase(on) {
                        WatooState.uppercase = !!on;
                        if (on) {
                            WatooEachTarget(function(e) {
                                if (e.dataset.watooTransform === undefined) e.dataset.watooTransform = e.style.textTransform || "";
                                e.style.textTransform = "uppercase";
                            });
                        } else {
                            WatooEachTarget(function(e) {
                                if (e.dataset.watooTransform !== undefined) {
                                    e.style.textTransform = e.dataset.watooTransform;
                                    delete e.dataset.watooTransform;
                                }
                            });
                        }
                        WatooSetBtn("vualtoo-uppercase", on);
                    }
                    function WatooPositionRuler(y) {
                        var r = document.getElementById("vualtoo-ruler");
                        if (!r) return;
                        var b = document.getElementById("vualtoo-bar");
                        var m = b && b.style.display !== "none" ? b.offsetHeight + 4 : 8;
                        var x = window.innerHeight - 8;
                        r.style.top = Math.max(m, Math.min(x, y)) + "px";
                    }
                    function WatooApplyRuler(on) {
                        WatooState.ruler = !!on;
                        document.body.classList.toggle("vualtoo-ruler-active", WatooState.ruler);
                        WatooSetBtn("vualtoo-ruler-btn", WatooState.ruler);
                        if (WatooState.ruler) {
                            WatooPositionRuler(window.innerHeight * .5);
                            if (!WatooState.rulerMove) {
                                WatooState.rulerMove = function(e) {
                                    if (WatooState.ruler) WatooPositionRuler(e.clientY);
                                };
                                document.addEventListener("mousemove", WatooState.rulerMove);
                            }
                        } else if (WatooState.rulerMove) {
                            document.removeEventListener("mousemove", WatooState.rulerMove);
                            WatooState.rulerMove = null;
                        }
                    }
                    function WatooEnsureZebraOverlay() {
                        var z = document.getElementById("vualtoo-zebra-overlay");
                        if (!z) {
                            z = document.createElement("div");
                            z.id = "vualtoo-zebra-overlay";
                            document.body.appendChild(z);
                        }
                        return z;
                    }
                    function WatooZebraExcluded(e) {
                        return !e || e.closest && e.closest("#vualtoo-bar,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-help-overlay,#vualtoo-config-json,.vualtoo-btn-picto,[data-vualtoo-ui],script,style,link,meta");
                    }
                    function WatooZebraColorVisible(e) {
                        var c = "", cc = "";
                        try {
                            c = window.getComputedStyle(e).color || "";
                        } catch (x) {
                            return true;
                        }
                        cc = c.split(" ").join("");
                        if (cc.indexOf("rgba") === 0 && cc.lastIndexOf(",0)") === cc.length - 3) return false;
                        if (cc === "transparent") return false;
                        return true;
                    }
                    function WatooZebraHitOk(e, r) {
                        var x = 0, y = 0, h = null;
                        if (!e || !r) return false;
                        y = Math.max(0, Math.min(window.innerHeight - 1, (r.top + r.bottom) / 2));
                        x = Math.max(0, Math.min(window.innerWidth - 1, (r.left + r.right) / 2));
                        try {
                            h = document.elementFromPoint(x, y);
                        } catch (a) {
                            h = null;
                        }
                        if (h && (h === e || e.contains(h) || h.contains(e))) return true;
                        x = Math.max(0, Math.min(window.innerWidth - 1, r.left + Math.min(12, r.width / 2)));
                        try {
                            h = document.elementFromPoint(x, y);
                        } catch (b) {
                            h = null;
                        }
                        if (h && (h === e || e.contains(h) || h.contains(e))) return true;
                        x = Math.max(0, Math.min(window.innerWidth - 1, r.right - Math.min(12, r.width / 2)));
                        try {
                            h = document.elementFromPoint(x, y);
                        } catch (c) {
                            h = null;
                        }
                        return !!(h && (h === e || e.contains(h) || h.contains(e)));
                    }
                    function WatooZebraVisibleNode(e, minTop) {
                        var n = e, cs = null, pr = null;
                        if (!e || !e.tagName) return false;
                        if (WatooZebraExcluded(e)) return false;
                        if (!WatooZebraColorVisible(e)) return false;
                        while (n && n !== document.documentElement) {
                            if (n.nodeType === 1) {
                                if (WatooZebraExcluded(n)) return false;
                                try {
                                    cs = window.getComputedStyle(n);
                                    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") === 0) return false;
                                } catch (x) {}
                            }
                            n = n.parentNode;
                        }
                        try {
                            pr = e.getBoundingClientRect();
                            if (pr.bottom < minTop || pr.top > window.innerHeight || pr.right < 0 || pr.left > window.innerWidth) return false;
                        } catch (y) {
                            return false;
                        }
                        return true;
                    }
                    function WatooZebraRectOk(p, r, minTop) {
                        var pr = null;
                        if (!p || !r) return false;
                        if (r.width < 8 || r.height < 6) return false;
                        if (r.bottom <= minTop || r.top >= window.innerHeight) return false;
                        if (r.right <= 0 || r.left >= window.innerWidth) return false;
                        try {
                            pr = p.getBoundingClientRect();
                        } catch (x) {
                            return false;
                        }
                        if (pr.width < 2 || pr.height < 2) return false;
                        if (r.bottom < pr.top - 3 || r.top > pr.bottom + 3) return false;
                        if (r.right < pr.left - 3 || r.left > pr.right + 3) return false;
                        if (r.width > Math.max(pr.width + 12, window.innerWidth * .9)) return false;
                        if (!WatooZebraHitOk(p, r)) return false;
                        return true;
                    }
                    function WatooCollectZebraRect() {
                        var rectList = [], bar = document.getElementById("vualtoo-bar"), minTop = 0, walker = null, n = null, cnt = 0;
                        minTop = bar && bar.style.display !== "none" ? bar.offsetHeight : 0;
                        walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
                            acceptNode: function(n) {
                                var s = (n.nodeValue || "").replace(/\s+/g, " ").trim(), p = null;
                                if (s.length < 2) return NodeFilter.FILTER_REJECT;
                                p = n.parentElement;
                                if (!p || !WatooZebraVisibleNode(p, minTop)) return NodeFilter.FILTER_REJECT;
                                return NodeFilter.FILTER_ACCEPT;
                            }
                        }, false);
                        while ((n = walker.nextNode()) && cnt < 1600) {
                            cnt++;
                            try {
                                var p = n.parentElement, r = document.createRange();
                                r.selectNodeContents(n);
                                Array.prototype.forEach.call(r.getClientRects(), function(x) {
                                    if (WatooZebraRectOk(p, x, minTop)) rectList.push({
                                        top: x.top,
                                        bottom: x.bottom,
                                        left: x.left,
                                        right: x.right
                                    });
                                });
                                r.detach && r.detach();
                            } catch (e) {}
                        }
                        return rectList;
                    }
                    function WatooUpdateZebra() {
                        var z = null, rectList = [], groupList = [];
                        if (!WatooState.zebra) return;
                        z = WatooEnsureZebraOverlay();
                        z.style.display = "block";
                        z.innerHTML = "";
                        rectList = WatooCollectZebraRect();
                        rectList.sort(function(a, b) {
                            return a.top === b.top ? a.left - b.left : a.top - b.top;
                        });
                        rectList.forEach(function(r) {
                            var g = groupList.length ? groupList[groupList.length - 1] : null;
                            if (g && Math.abs(g.top - r.top) < 4) {
                                g.top = Math.min(g.top, r.top);
                                g.bottom = Math.max(g.bottom, r.bottom);
                                g.part.push(r);
                            } else groupList.push({
                                top: r.top,
                                bottom: r.bottom,
                                part: [ r ]
                            });
                        });
                        groupList.forEach(function(g, i) {
                            if (i % 2 !== 1) return;
                            g.part.forEach(function(p) {
                                var d = document.createElement("div");
                                d.className = "vualtoo-zebra-line-overlay";
                                d.style.left = Math.max(0, Math.floor(p.left) - 2) + "px";
                                d.style.top = Math.max(0, Math.floor(g.top) - 1) + "px";
                                d.style.width = Math.ceil(Math.min(window.innerWidth, p.right) - Math.max(0, p.left) + 4) + "px";
                                d.style.height = Math.ceil(g.bottom - g.top + 2) + "px";
                                z.appendChild(d);
                            });
                        });
                    }
                    function WatooScheduleZebra() {
                        if (WatooState.zebraRaf) return;
                        WatooState.zebraRaf = requestAnimationFrame(function() {
                            WatooState.zebraRaf = 0;
                            WatooUpdateZebra();
                        });
                    }
                    function WatooBindZebra() {
                        if (WatooState.zebraMove) return;
                        WatooState.zebraMove = function() {
                            WatooScheduleZebra();
                        };
                        window.addEventListener("resize", WatooState.zebraMove);
                        window.addEventListener("scroll", WatooState.zebraMove, true);
                    }
                    function WatooUnbindZebra() {
                        if (WatooState.zebraMove) {
                            window.removeEventListener("resize", WatooState.zebraMove);
                            window.removeEventListener("scroll", WatooState.zebraMove, true);
                            WatooState.zebraMove = null;
                        }
                        if (WatooState.zebraRaf) {
                            cancelAnimationFrame(WatooState.zebraRaf);
                            WatooState.zebraRaf = 0;
                        }
                    }
                    function WatooApplyZebra(on) {
                        var z = null;
                        WatooState.zebra = !!on;
                        z = WatooEnsureZebraOverlay();
                        WatooSetBtn("vualtoo-zebra-btn", WatooState.zebra);
                        if (WatooState.zebra) {
                            z.style.display = "block";
                            WatooUpdateZebra();
                            WatooBindZebra();
                        } else {
                            WatooUnbindZebra();
                            z.innerHTML = "";
                            z.style.display = "none";
                        }
                    }
                    function WatooApplyAllVisual() {
                        WatooSetActive(WatooState.active);
                        WatooApplyBarStyle(WatooState.barStyle);
                        WatooApplyContrast();
                        if (WatooState.textSize !== 100) WatooApplySize(); else WatooUpdateTextButton();
                        WatooApplyLine(WatooState.line);
                        WatooApplyUppercase(WatooState.uppercase);
                        WatooApplyRuler(WatooState.ruler);
                        WatooApplyZebra(WatooState.zebra);
                    }
                    window.WatooApplyConfigJSON = function(s) {
                        var c = {}, z = 0, nBarStyle = 0, ct = "";
                        if (!s) s = window.WATOO_CONFIG_JSON || "";
                        try {
                            c = JSON.parse(s || "{}") || {};
                        } catch (e) {
                            c = {};
                        }
                        WatooState.configBase = c;
                        if (typeof c.enabled === "boolean") WatooState.active = c.enabled; else if (typeof c.bEnabled === "boolean") WatooState.active = c.bEnabled; else if (typeof c.bActif === "boolean") WatooState.active = c.bActif;
                        if (typeof c.zoom === "number") z = c.zoom; else if (typeof c.nZoom === "number") z = c.nZoom; else if (typeof c.textSize === "number") z = Math.round((c.textSize - 100) / 10); else if (typeof c.nTextSize === "number") z = Math.round((c.nTextSize - 100) / 10);
                        if (z < -1) z = -1;
                        if (z > 5) z = 5;
                        WatooState.textSize = 100 + z * 10;
                        ct = String(c.contrast || c.sContraste || "").toLowerCase();
                        if (typeof c.contrastLevel === "number") WatooState.contrast = c.contrastLevel; else if (typeof c.nContraste === "number") WatooState.contrast = c.nContraste; else if (ct === "dark" || c.dark || c.bDark || c.bContrasteSombre) WatooState.contrast = 2; else if (ct === "medium" || c.medium || c.bMedium || c.bContrasteIntermediaire) WatooState.contrast = 3; else if (ct === "light" || c.light || c.bLight || c.bContrasteClair) WatooState.contrast = 1; else WatooState.contrast = 0;
                        if (WatooState.contrast < 0 || WatooState.contrast > 3) WatooState.contrast = 0;
                        if (typeof c.barStyle === "number" || typeof c.barStyle === "string") nBarStyle = c.barStyle; else if (typeof c.nBarStyle === "number" || typeof c.nBarStyle === "string") nBarStyle = c.nBarStyle;
                        WatooState.barStyle = WatooClampBarStyle(nBarStyle);
                        WatooState.line = WatooGetCfgBool(c, "line", "bLine", "bInterligne");
                        WatooState.uppercase = WatooGetCfgBool(c, "uppercase", "bUppercase", "bMajuscules");
                        WatooState.ruler = WatooGetCfgBool(c, "ruler", "bRuler", "bRegleLecture");
                        WatooState.zebra = WatooGetCfgBool(c, "zebra", "bZebra", "bLignesAlternees");
                        WatooApplyAllVisual();
                        WatooNotifyConfigChange();
                    };
                    window.WatooInitialise = function() {
                        var h = "", o = null;
                        if (document.getElementById("vualtoo-bar")) return;
                        h += '<div id="vualtoo-bar"><div id="vualtoo-left"><div id="vualtoo-logo-wrap"><div id="vualtoo-logo">Watoo</div><div id="vualtoo-version">' + window.WATOO_VERSION + "</div></div>";
                        h += '<div id="vualtoo-switch" class="active" onclick="WatooToggle()"></div><button id="vualtoo-bar-style" class="vualtoo-btn" onclick="WatooBarStyleCycle()" title="Style de barre Watoo" aria-label="Style de barre Watoo" aria-pressed="false"></button></div>';
                        h += '<div id="vualtoo-right"><button id="vualtoo-contrast" class="vualtoo-btn" onclick="WatooContraste()">Contraste</button><button id="vualtoo-a-plus" class="vualtoo-btn" onclick="WatooTextPlus()">A+</button><button id="vualtoo-a-moins" class="vualtoo-btn" onclick="WatooTextMoins()">A-</button>';
                        h += '<button id="vualtoo-line" class="vualtoo-btn" onclick="WatooInterligne()">Interligne</button><button id="vualtoo-uppercase" class="vualtoo-btn" onclick="WatooMajuscule()">Majuscules</button><button id="vualtoo-ruler-btn" class="vualtoo-btn" onclick="WatooRegle()">Regle lecture</button>';
                        h += '<button id="vualtoo-zebra-btn" class="vualtoo-btn" onclick="WatooLigne()">Lignes alternees</button><button id="vualtoo-help-btn" class="vualtoo-btn" onclick="WatooAide()">Aide</button><button id="vualtoo-normal" class="vualtoo-btn" onclick="WatooReset()">Normale</button><button id="vualtoo-close" class="vualtoo-btn" onclick="WatooFerme()">X</button></div></div>';
                        h += '<div id="vualtoo-ruler"></div><div id="vualtoo-zebra-overlay"></div><div id="vualtoo-help-overlay"><div id="vualtoo-help-box" role="dialog" aria-modal="true"><div id="vualtoo-help-content"></div><button id="vualtoo-help-close" onclick="WatooFermeAide()">Fermer</button></div></div>';
                        document.body.insertAdjacentHTML("afterbegin", h);
                        o = document.getElementById("vualtoo-help-overlay");
                        if (o) {
                            o.onclick = function(event) {
                                if (event && event.target && event.target.id === "vualtoo-help-overlay") WatooFermeAide();
                            };
                        }
                        document.body.classList.add("vualtoo-body-offset");
                        WatooEnsureConfigField();
                        window.WatooApplyConfigJSON(window.WATOO_CONFIG_JSON || "");
                    };
                    window.WatooAffiche = function() {
                        var b = document.getElementById("vualtoo-bar");
                        if (b) {
                            b.style.display = "flex";
                            document.body.classList.add("vualtoo-body-offset");
                            WatooApplyBarStyle(WatooState.barStyle);
                            if (WatooState.zebra) WatooScheduleZebra();
                        }
                    };
                    window.WatooFerme = function() {
                        var b = null;
                        WatooFermeAide();
                        b = document.getElementById("vualtoo-bar");
                        if (b) b.style.display = "none";
                        document.body.classList.remove("vualtoo-body-offset", "vualtoo-bar-style-1", "vualtoo-bar-style-2");
                        if (WatooState.zebra) WatooScheduleZebra();
                    };
                    window.WatooTextPlus = function() {
                        if (!WatooState.active) return;
                        if (WatooState.textSize < 150) {
                            WatooState.textSize += 10;
                            WatooApplySize();
                            WatooRemember("vualtoo-a-plus", true);
                            WatooNotifyConfigChange();
                        }
                    };
                    window.WatooTextMoins = function() {
                        if (!WatooState.active) return;
                        if (WatooState.textSize > 90) {
                            WatooState.textSize -= 10;
                            WatooApplySize();
                            WatooRemember("vualtoo-a-moins", true);
                            WatooNotifyConfigChange();
                        }
                    };
                    window.WatooContraste = function() {
                        var old = WatooState.contrast;
                        if (!WatooState.active) return;
                        WatooState.contrast = old === 0 ? 1 : old === 1 ? 3 : old === 3 ? 2 : 0;
                        WatooApplyContrast();
                        WatooRemember("vualtoo-contrast", WatooState.contrast > 0);
                        WatooNotifyConfigChange();
                    };
                    window.WatooInterligne = function() {
                        if (!WatooState.active) return;
                        WatooApplyLine(!WatooState.line);
                        WatooRemember("vualtoo-line", WatooState.line);
                        WatooNotifyConfigChange();
                    };
                    window.WatooMajuscule = function() {
                        if (!WatooState.active) return;
                        WatooApplyUppercase(!WatooState.uppercase);
                        WatooRemember("vualtoo-uppercase", WatooState.uppercase);
                        WatooNotifyConfigChange();
                    };
                    window.WatooRegle = function() {
                        if (!WatooState.active) return;
                        WatooApplyRuler(!WatooState.ruler);
                        WatooRemember("vualtoo-ruler-btn", WatooState.ruler);
                        WatooNotifyConfigChange();
                    };
                    window.WatooLigne = function() {
                        if (!WatooState.active) return;
                        WatooApplyZebra(!WatooState.zebra);
                        WatooRemember("vualtoo-zebra-btn", WatooState.zebra);
                        WatooNotifyConfigChange();
                    };
                    function WatooRecalcZebraV2() {
                        if (!WatooState) return;
                        if (!WatooState.zebra) return;
                        setTimeout(function() {
                            if (WatooState.zebra) WatooScheduleZebra();
                        }, 0);
                        setTimeout(function() {
                            if (WatooState.zebra) WatooScheduleZebra();
                        }, 80);
                        setTimeout(function() {
                            if (WatooState.zebra) WatooScheduleZebra();
                        }, 250);
                    }
                    function WatooWrapZebraV2(nom) {
                        var f = window[nom];
                        if (typeof f !== "function") return;
                        if (f.__watooZebraV2Wrap) return;
                        window[nom] = function() {
                            var r = f.apply(this, arguments);
                            WatooRecalcZebraV2();
                            return r;
                        };
                        window[nom].__watooZebraV2Wrap = true;
                    }
                    function WatooInstallZebraRecalcV2() {
                        WatooWrapZebraV2("WatooTextPlus");
                        WatooWrapZebraV2("WatooTextMoins");
                        WatooWrapZebraV2("WatooInterligne");
                        WatooWrapZebraV2("WatooMajuscules");
                        WatooWrapZebraV2("WatooMajuscule");
                        WatooWrapZebraV2("WatooContraste");
                        WatooWrapZebraV2("WatooRegle");
                        WatooWrapZebraV2("WatooLignes");
                        WatooWrapZebraV2("WatooLigne");
                        WatooWrapZebraV2("WatooReset");
                        WatooWrapZebraV2("WatooToggle");
                        WatooWrapZebraV2("WatooAffiche");
                        WatooWrapZebraV2("WatooFerme");
                        WatooWrapZebraV2("WatooApplyConfigJSON");
                        if (!window.WATOO_V2_ZEBRA_CLICK_WRAP) {
                            window.WATOO_V2_ZEBRA_CLICK_WRAP = true;
                            document.addEventListener("click", function(e) {
                                if (e.target && e.target.closest && e.target.closest("#vualtoo-bar")) WatooRecalcZebraV2();
                            }, true);
                        }
                    }
                    WatooInstallZebraRecalcV2();
                    function WatooInstallRulerKeyboardV2() {
                        if (window.WATOO_V2_RULER_KEY_READY) return;
                        window.WATOO_V2_RULER_KEY_READY = true;
                        var old = WatooPositionRuler;
                        WatooPositionRuler = function(y) {
                            WatooState.rulerY = y;
                            old(y);
                        };
                        document.addEventListener("keydown", function(e) {
                            var t = e.target, step = e.shiftKey ? 60 : 20, y = 0;
                            if (!WatooState.ruler) return;
                            if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
                            if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
                            y = WatooState.rulerY || Math.round(window.innerHeight * .5);
                            if (e.key === "ArrowUp") y -= step; else y += step;
                            WatooPositionRuler(y);
                            e.preventDefault();
                        }, true);
                    }
                    WatooInstallRulerKeyboardV2();
                    (function() {
                        window.WATOO_PERSIST_FIELD_ID = "C7";
                        window.WATOO_PERSIST_ACTIVE = false;
                        function lirePersist() {
                            var e = null, v = "";
                            if (window.WATOO_PERSIST_FIELD_ID) e = document.getElementById(window.WATOO_PERSIST_FIELD_ID);
                            if (!e) e = document.getElementById("SAI_WATOO_PersistActif");
                            if (!e) return false;
                            v = (e.value || e.getAttribute("value") || "").toString().toLowerCase();
                            return v === "1" || v === "true" || v === "vrai" || v === "yes" || v === "oui";
                        }
                        function ensureIco() {
                            var v = document.getElementById("vualtoo-version"), l = document.getElementById("vualtoo-version-line"), i = document.getElementById("vualtoo-persist-ico");
                            if (!v) return null;
                            if (!l) {
                                l = document.createElement("div");
                                l.id = "vualtoo-version-line";
                                if (v.parentNode) v.parentNode.insertBefore(l, v);
                                l.appendChild(v);
                            }
                            if (!i) {
                                i = document.createElement("span");
                                i.id = "vualtoo-persist-ico";
                                i.setAttribute("aria-hidden", "true");
                                i.setAttribute("title", "Persistance active");
                                l.appendChild(i);
                            }
                            return i;
                        }
                        window.WatooSetPersistActif = function(bActif) {
                            window.WATOO_PERSIST_ACTIVE = !!bActif;
                            var e = ensureIco();
                            if (!e) return;
                            if (window.WATOO_PERSIST_ACTIVE) e.classList.add("vualtoo-on"); else e.classList.remove("vualtoo-on");
                        };
                        window.WatooRefreshPersistActif = function() {
                            window.WatooSetPersistActif(lirePersist());
                        };
                        function patchSchemaLight() {
                            var f = null;
                            if (typeof window.WatooGetConfigJSON !== "function" || window.WATOO_RUNTIME_SCHEMA_LIGHT_PATCH) return;
                            window.WATOO_RUNTIME_SCHEMA_LIGHT_PATCH = true;
                            f = window.WatooGetConfigJSON;
                            window.WatooGetConfigJSON = function() {
                                var s = String(f.apply(this, arguments) || ""), c = null, e = null;
                                try {
                                    c = JSON.parse(s || "{}");
                                } catch (x) {
                                    return s;
                                }
                                if (!c || typeof c !== "object") c = {};
                                c.sSchema = "WATOO_RUNTIME_V1";
                                c.nSchemaVersion = 1;
                                s = JSON.stringify(c);
                                e = document.getElementById("vualtoo-config-json");
                                if (e) e.value = s;
                                return s;
                            };
                        }
                        function patchSchemaFull() {
                            var f = null;
                            if (!window.Watoo || typeof window.Watoo.getConfig !== "function" || window.Watoo.__runtimeSchemaPatch) return;
                            window.Watoo.__runtimeSchemaPatch = true;
                            f = window.Watoo.getConfig;
                            window.Watoo.getConfig = function() {
                                var c = f.apply(this, arguments);
                                if (!c || typeof c !== "object") c = {};
                                c.sSchema = "WATOO_RUNTIME_V1";
                                c.nSchemaVersion = 1;
                                return c;
                            };
                        }
                        function patchInitLight() {
                            if (typeof window.WatooInitialise !== "function" || window.WATOO_PERSIST_INIT_PATCH_LIGHT) return;
                            window.WATOO_PERSIST_INIT_PATCH_LIGHT = true;
                            var f = window.WatooInitialise;
                            window.WatooInitialise = function() {
                                var r = f.apply(this, arguments);
                                window.WatooRefreshPersistActif();
                                return r;
                            };
                        }
                        function patchInitFull() {
                            if (!window.Watoo || typeof window.Watoo.init !== "function" || window.Watoo.__persistInitPatch) return;
                            window.Watoo.__persistInitPatch = true;
                            var f = window.Watoo.init;
                            window.Watoo.init = function() {
                                var r = f.apply(this, arguments);
                                window.WatooRefreshPersistActif();
                                return r;
                            };
                        }
                        window.WATOO_PERSIST_ACTIVE = lirePersist();
                        patchSchemaLight();
                        patchSchemaFull();
                        patchInitLight();
                        patchInitFull();
                        setTimeout(function() {
                            patchSchemaLight();
                            patchSchemaFull();
                            patchInitLight();
                            patchInitFull();
                            window.WatooRefreshPersistActif();
                        }, 0);
                    })();
                    function WatooHelpEsc(s) {
                        return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
                    }
                    function WatooHelpInline(s) {
                        return WatooHelpEsc(s).replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");
                    }
                    function WatooRenderHelp() {
                        var src = document.getElementById("vualtoo-help-md"), dst = document.getElementById("vualtoo-help-content"), md = "", lineList = [], html = "", ul = false;
                        if (!dst) return;
                        md = src ? src.textContent || src.innerText || "" : "";
                        lineList = md.replace(/\r/g, "").split("\n");
                        function closeUl() {
                            if (ul) {
                                html += "</ul>";
                                ul = false;
                            }
                        }
                        lineList.forEach(function(raw) {
                            var line = raw.trim();
                            if (!line) {
                                closeUl();
                                return;
                            }
                            if (line.indexOf("# ") === 0) {
                                closeUl();
                                html += "<h2>" + WatooHelpInline(line.substring(2)) + "</h2>";
                                return;
                            }
                            if (line.indexOf("## ") === 0) {
                                closeUl();
                                html += "<h3>" + WatooHelpInline(line.substring(3)) + "</h3>";
                                return;
                            }
                            if (line.indexOf("- ") === 0) {
                                if (!ul) {
                                    html += "<ul>";
                                    ul = true;
                                }
                                html += "<li>" + WatooHelpInline(line.substring(2)) + "</li>";
                                return;
                            }
                            closeUl();
                            html += "<p>" + WatooHelpInline(line) + "</p>";
                        });
                        closeUl();
                        dst.innerHTML = html;
                    }
                    window.WatooAide = function() {
                        WatooRenderHelp();
                        document.body.classList.add("vualtoo-help-open");
                    };
                    window.WatooFermeAide = function() {
                        document.body.classList.remove("vualtoo-help-open");
                    };
                    window.WatooReset = function() {
                        WatooFermeAide();
                        WatooResetSize();
                        WatooState.contrast = 0;
                        WatooApplyContrast();
                        WatooApplyLine(false);
                        WatooApplyUppercase(false);
                        WatooApplyRuler(false);
                        WatooApplyZebra(false);
                        WatooState.lastAction = "";
                        WatooNotifyConfigChange();
                    };
                    window.WatooToggle = function() {
                        WatooSetActive(!WatooState.active);
                        if (!WatooState.active) {
                            WatooResetSize();
                            WatooState.contrast = 0;
                            WatooApplyContrast();
                            WatooApplyLine(false);
                            WatooApplyUppercase(false);
                            WatooApplyRuler(false);
                            WatooApplyZebra(false);
                        }
                        WatooNotifyConfigChange();
                    };
                    document.addEventListener("keydown", function(e) {
                        if (e.key !== "Escape") return;
                        if (document.body.classList.contains("vualtoo-help-open")) {
                            WatooFermeAide();
                            return;
                        }
                        if (WatooState.ruler) {
                            WatooApplyRuler(false);
                            WatooNotifyConfigChange();
                            return;
                        }
                        if (WatooState.lastAction === "vualtoo-line") WatooApplyLine(false); else if (WatooState.lastAction === "vualtoo-uppercase") WatooApplyUppercase(false); else if (WatooState.lastAction === "vualtoo-zebra-btn") WatooApplyZebra(false); else return;
                        WatooState.lastAction = "";
                        WatooNotifyConfigChange();
                    });
                    (function() {
                        if (window.WATOO_LIGHT_IMG_ARIA_READY) return;
                        window.WATOO_LIGHT_IMG_ARIA_READY = true;
                        WatooState.imageMode = 0;
                        WatooState.lastContrast = 0;
                        function q(id) {
                            return document.getElementById(id);
                        }
                        function imgMode(v) {
                            v = parseInt(v, 10);
                            if (isNaN(v) || v < 0 || v > 2) v = 0;
                            return v;
                        }
                        function imgText(v) {
                            v = imgMode(v);
                            return v === 2 ? "Filtre leger" : v === 1 ? "Cadre image" : "Images normales";
                        }
                        function important(e, n, v) {
                            try {
                                if (v === null) e.style.removeProperty(n); else e.style.setProperty(n, v, "important");
                            } catch (x) {}
                        }
                        function contrastOn() {
                            return WatooState.contrast > 0;
                        }
                        function darkOn() {
                            return WatooState.contrast === 2;
                        }
                        function mediumOn() {
                            return WatooState.contrast === 3;
                        }
                        function textOk(v) {
                            v = String(v || "").replace(/\s+/g, " ").trim().toLowerCase();
                            return v !== "" && v !== "none" && v !== "null" && v !== "undefined";
                        }
                        function semantic(e) {
                            return e.getAttribute("role") === "img" || textOk(e.getAttribute("alt")) || textOk(e.getAttribute("title")) || textOk(e.getAttribute("aria-label"));
                        }
                        function imgOutside(e) {
                            return !e || !e.tagName || !!e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-ruler,#vualtoo-zebra-overlay,.vualtoo-btn-picto,[data-vualtoo-ui],script,style,link,meta,noscript");
                        }
                        function size(e) {
                            var r = null;
                            try {
                                r = e.getBoundingClientRect();
                            } catch (x) {
                                return null;
                            }
                            if (!r || r.width < 1 || r.height < 1) return null;
                            return {
                                w: r.width,
                                h: r.height
                            };
                        }
                        function media(e) {
                            var t = e.tagName.toUpperCase(), tp = String(e.getAttribute("type") || "").toLowerCase();
                            return t === "IMG" || t === "INPUT" && tp === "image";
                        }
                        function hasBg(e) {
                            try {
                                var b = window.getComputedStyle(e).backgroundImage || "";
                                return b && b !== "none";
                            } catch (x) {
                                return false;
                            }
                        }
                        function ui(e) {
                            var c = null, z = null, s = "", b = "";
                            if (!e || imgOutside(e)) return false;
                            c = e.closest("button,a,[role='button'],[onclick],[tabindex]");
                            if (c && !imgOutside(c)) {
                                z = size(c);
                                if (z && z.w >= 12 && z.h >= 12 && z.w <= 260 && z.h <= 120) return true;
                            }
                            try {
                                b = window.getComputedStyle(e).backgroundImage || "";
                                s = ((e.id || "") + " " + (e.getAttribute("name") || "") + " " + String(e.className || "") + " " + (e.getAttribute("title") || "") + " " + (e.getAttribute("aria-label") || "") + " " + b).toLowerCase();
                            } catch (x) {}
                            return /(^|[^a-z])(user|profil|profile|avatar|account|compte|photo)([^a-z]|$)/.test(s);
                        }
                        function candidate(e) {
                            var z = null, t = "", s = "";
                            if (imgOutside(e) || e.closest(".vualtoo-ignore-img")) return false;
                            z = size(e);
                            if (!z) return false;
                            if (media(e)) return semantic(e) || z.w >= 18 && z.h >= 18;
                            if (!hasBg(e)) return false;
                            t = e.tagName.toUpperCase();
                            if (/^(HTML|BODY|FORM|TABLE|THEAD|TBODY|TFOOT|TR|TH|TD|COL|COLGROUP|CAPTION|UL|OL|LI)$/i.test(t)) return false;
                            if (!semantic(e) && e.closest("thead,th,[role='columnheader'],[aria-sort]")) return false;
                            try {
                                s = String(e.innerText || e.textContent || "").replace(/\s+/g, " ").trim();
                            } catch (x) {
                                s = "";
                            }
                            if (s) return false;
                            return semantic(e) || z.w >= 18 && z.h >= 18;
                        }
                        function markIgnored() {
                            document.querySelectorAll("body img,body input[type='image']").forEach(function(e) {
                                var a = e.hasAttribute("data-vualtoo-img-auto-ignore");
                                if (imgOutside(e)) return;
                                if (a) {
                                    e.classList.remove("vualtoo-ignore-img");
                                    e.removeAttribute("data-vualtoo-img-auto-ignore");
                                }
                                if (e.classList.contains("vualtoo-ignore-img")) return;
                                if (candidate(e)) return;
                                e.classList.add("vualtoo-ignore-img");
                                e.setAttribute("data-vualtoo-img-auto-ignore", "1");
                            });
                        }
                        function collect() {
                            var a = [], s = "body img,body input[type='image'],body [role='img'],body [style*='background-image'],body button,body a,body span,body div,body figure,body picture,[data-vualtoo-img-saved='1']";
                            document.querySelectorAll(s).forEach(function(e) {
                                if (a.indexOf(e) < 0 && candidate(e)) a.push(e);
                            });
                            return a;
                        }
                        function baseStyle(e) {
                            var b = document.body, cls = [ "vualtoo-contraste-1", "vualtoo-contraste-2", "vualtoo-contraste-3", "vualtoo-img-mode-0", "vualtoo-img-mode-1", "vualtoo-img-mode-2" ], on = [], cs = null, o = {
                                image: "none",
                                pos: "0% 0%",
                                rep: "repeat",
                                size: "auto",
                                color: "transparent",
                                border: "0px none",
                                shadow: "none",
                                box: "content-box",
                                filter: "none",
                                opacity: "1",
                                mix: "normal",
                                fit: "fill"
                            };
                            cls.forEach(function(c) {
                                if (b.classList.contains(c)) {
                                    on.push(c);
                                    b.classList.remove(c);
                                }
                            });
                            try {
                                cs = window.getComputedStyle(e);
                                o.image = cs.backgroundImage || "none";
                                o.pos = cs.backgroundPosition || "0% 0%";
                                o.rep = cs.backgroundRepeat || "repeat";
                                o.size = cs.backgroundSize || "auto";
                                o.color = cs.backgroundColor || "transparent";
                                o.border = cs.border || "0px none";
                                o.shadow = cs.boxShadow || "none";
                                o.box = cs.boxSizing || "content-box";
                                o.filter = cs.filter || "none";
                                o.opacity = cs.opacity || "1";
                                o.mix = cs.mixBlendMode || "normal";
                                o.fit = cs.objectFit || "fill";
                            } catch (x) {} finally {
                                on.forEach(function(c) {
                                    b.classList.add(c);
                                });
                            }
                            return o;
                        }
                        function store(e) {
                            var r = null, n = null;
                            if (!e || e.getAttribute("data-vualtoo-img-saved") === "1") return;
                            e.setAttribute("data-vualtoo-img-saved", "1");
                            e.setAttribute("data-vualtoo-img-css", e.style.cssText || "");
                            e.setAttribute("data-vualtoo-img-src", e.getAttribute("src") || "");
                            e.setAttribute("data-vualtoo-img-srcset", e.getAttribute("srcset") || "");
                            try {
                                r = e.getBoundingClientRect();
                                n = baseStyle(e);
                                e.setAttribute("data-vualtoo-img-w", String(Math.round(r.width || 0)));
                                e.setAttribute("data-vualtoo-img-h", String(Math.round(r.height || 0)));
                                e.setAttribute("data-vualtoo-img-color", e.style.backgroundColor || n.color);
                                e.setAttribute("data-vualtoo-img-border", n.border);
                                e.setAttribute("data-vualtoo-img-shadow", n.shadow);
                                e.setAttribute("data-vualtoo-img-box", n.box);
                                e.setAttribute("data-vualtoo-img-filter", n.filter);
                                e.setAttribute("data-vualtoo-img-opacity", n.opacity);
                                e.setAttribute("data-vualtoo-img-mix", n.mix);
                                e.setAttribute("data-vualtoo-img-fit", n.fit);
                                if (!media(e) && hasBg(e)) {
                                    e.setAttribute("data-vualtoo-img-bg", e.style.backgroundImage || n.image || "none");
                                    e.setAttribute("data-vualtoo-img-pos", e.style.backgroundPosition || n.pos || "0% 0%");
                                    e.setAttribute("data-vualtoo-img-rep", e.style.backgroundRepeat || n.rep || "repeat");
                                    e.setAttribute("data-vualtoo-img-size", e.style.backgroundSize || n.size || "auto");
                                    e.setAttribute("data-vualtoo-img-kind", "bg");
                                } else e.setAttribute("data-vualtoo-img-kind", "media");
                            } catch (x) {}
                            e.classList.add("vualtoo-host-image");
                        }
                        function restore(e, forget) {
                            if (!e || e.getAttribute("data-vualtoo-img-saved") !== "1") return;
                            var css = e.getAttribute("data-vualtoo-img-css") || "", s = e.getAttribute("data-vualtoo-img-src") || "", ss = e.getAttribute("data-vualtoo-img-srcset") || "", tp = String(e.getAttribute("type") || "").toLowerCase();
                            e.style.cssText = css;
                            if (e.tagName === "IMG" || tp === "image") {
                                if (s) e.setAttribute("src", s); else e.removeAttribute("src");
                                if (ss) e.setAttribute("srcset", ss); else e.removeAttribute("srcset");
                            }
                            e.classList.remove("vualtoo-host-image");
                            if (forget) [ "data-vualtoo-img-saved", "data-vualtoo-img-css", "data-vualtoo-img-src", "data-vualtoo-img-srcset", "data-vualtoo-img-w", "data-vualtoo-img-h", "data-vualtoo-img-bg", "data-vualtoo-img-pos", "data-vualtoo-img-rep", "data-vualtoo-img-size", "data-vualtoo-img-color", "data-vualtoo-img-border", "data-vualtoo-img-shadow", "data-vualtoo-img-box", "data-vualtoo-img-filter", "data-vualtoo-img-opacity", "data-vualtoo-img-mix", "data-vualtoo-img-fit", "data-vualtoo-img-kind" ].forEach(function(a) {
                                e.removeAttribute(a);
                            });
                        }
                        function restoreSaved(forget) {
                            document.querySelectorAll("[data-vualtoo-img-saved='1']").forEach(function(e) {
                                if (!imgOutside(e)) restore(e, forget);
                            });
                        }
                        function prime() {
                            if (contrastOn()) return;
                            markIgnored();
                            collect().forEach(store);
                        }
                        function dims(e) {
                            var w = parseInt(e.getAttribute("data-vualtoo-img-w") || "0", 10), h = parseInt(e.getAttribute("data-vualtoo-img-h") || "0", 10);
                            if (w > 1) important(e, "width", w + "px");
                            if (h > 1) important(e, "height", h + "px");
                        }
                        function applyBase(e, f) {
                            important(e, "background-color", e.getAttribute("data-vualtoo-img-color") || "transparent");
                            important(e, "border", e.getAttribute("data-vualtoo-img-border") || "0px none");
                            important(e, "box-shadow", e.getAttribute("data-vualtoo-img-shadow") || "none");
                            important(e, "box-sizing", e.getAttribute("data-vualtoo-img-box") || "content-box");
                            important(e, "filter", f === null ? e.getAttribute("data-vualtoo-img-filter") || "none" : f);
                            important(e, "opacity", e.getAttribute("data-vualtoo-img-opacity") || "1");
                            important(e, "mix-blend-mode", e.getAttribute("data-vualtoo-img-mix") || "normal");
                        }
                        function applyBg(e, f) {
                            store(e);
                            restore(e, false);
                            important(e, "background-image", e.getAttribute("data-vualtoo-img-bg") || "none");
                            important(e, "background-position", e.getAttribute("data-vualtoo-img-pos") || "0% 0%");
                            important(e, "background-repeat", e.getAttribute("data-vualtoo-img-rep") || "repeat");
                            important(e, "background-size", e.getAttribute("data-vualtoo-img-size") || "auto");
                            applyBase(e, f);
                        }
                        function applyMedia(e, f) {
                            store(e);
                            restore(e, false);
                            applyBase(e, f);
                            if (mediumOn() && !ui(e)) important(e, "background-color", "#eeeeee"); else if (darkOn() && !ui(e)) important(e, "background-color", "#fff");
                            important(e, "object-fit", e.getAttribute("data-vualtoo-img-fit") || "fill");
                        }
                        function normal(e) {
                            if ((e.getAttribute("data-vualtoo-img-kind") || "") === "bg" || !media(e)) applyBg(e, null); else applyMedia(e, null);
                        }
                        function frame(e) {
                            var p = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==", tp = String(e.getAttribute("type") || "").toLowerCase(), d = darkOn(), m = mediumOn(), bg = d ? "#000" : m ? "#eeeeee" : "#fff", fg = d ? "#fff" : m ? "#1a1a1a" : "#000";
                            store(e);
                            restore(e, false);
                            if (e.tagName === "IMG" || tp === "image") {
                                if (e.hasAttribute("srcset")) e.setAttribute("srcset", "");
                                e.setAttribute("src", p);
                            }
                            important(e, "background-image", "none");
                            important(e, "background-color", bg);
                            important(e, "border", "2px solid " + fg);
                            important(e, "box-shadow", "0 0 0 2px " + bg);
                            important(e, "box-sizing", "border-box");
                            important(e, "filter", "none");
                            important(e, "opacity", "1");
                            important(e, "mix-blend-mode", "normal");
                            dims(e);
                        }
                        function filtre(e) {
                            if ((e.getAttribute("data-vualtoo-img-kind") || "") === "bg" || !media(e)) applyBg(e, "grayscale(.85) contrast(1.08)"); else applyMedia(e, "grayscale(.85) contrast(1.08)");
                        }
                        function applyImgs() {
                            var a = [], im = imgMode(WatooState.imageMode);
                            restoreSaved(false);
                            markIgnored();
                            document.body.classList.remove("vualtoo-img-mode-0", "vualtoo-img-mode-1", "vualtoo-img-mode-2");
                            if (!contrastOn()) {
                                prime();
                                return;
                            }
                            document.body.classList.add("vualtoo-img-mode-" + im);
                            a = collect();
                            a.forEach(store);
                            if (im === 0) a.forEach(normal); else if (im === 1) a.forEach(frame); else a.forEach(filtre);
                        }
                        function updateBtns() {
                            var c = q("vualtoo-contrast-cell"), box = q("vualtoo-image-options-contrast"), on = contrastOn(), i = 0, b = null, a = false;
                            if (c) c.classList.toggle("vualtoo-contrast-active", on);
                            if (box) box.setAttribute("aria-hidden", on ? "false" : "true");
                            for (i = 0; i < 3; i++) {
                                b = q("vualtoo-img-contrast-" + i);
                                a = on && WatooState.imageMode === i;
                                if (b) {
                                    b.classList.toggle("active", a);
                                    b.setAttribute("aria-pressed", a ? "true" : "false");
                                    b.setAttribute("title", imgText(i));
                                    b.setAttribute("aria-label", imgText(i));
                                }
                            }
                        }
                        function setMode(v) {
                            if (!WatooState.active || !contrastOn()) return false;
                            WatooState.imageMode = imgMode(v);
                            applyImgs();
                            updateBtns();
                            WatooNotifyConfigChange();
                            return false;
                        }
                        function sync() {
                            var now = WatooState.contrast || 0, old = WatooState.lastContrast || 0;
                            if (!now) WatooState.imageMode = 0; else if (now !== old) WatooState.imageMode = 0;
                            WatooState.lastContrast = now;
                            applyImgs();
                            updateBtns();
                        }
                        function ensure() {
                            var b = q("vualtoo-contrast"), p = null, c = null, box = null, i = 0, bt = null;
                            if (!b || b.closest(".vualtoo-contrast-cell")) return;
                            p = b.parentNode;
                            c = document.createElement("div");
                            c.id = "vualtoo-contrast-cell";
                            c.className = "vualtoo-contrast-cell";
                            p.insertBefore(c, b);
                            c.appendChild(b);
                            box = document.createElement("div");
                            box.id = "vualtoo-image-options-contrast";
                            box.className = "vualtoo-image-options";
                            box.setAttribute("aria-hidden", "true");
                            for (i = 0; i < 3; i++) {
                                bt = document.createElement("button");
                                bt.type = "button";
                                bt.id = "vualtoo-img-contrast-" + i;
                                bt.className = "vualtoo-img-option";
                                bt.onclick = function(n) {
                                    return function(e) {
                                        if (e) {
                                            e.preventDefault();
                                            e.stopPropagation();
                                        }
                                        return setMode(n);
                                    };
                                }(i);
                                box.appendChild(bt);
                            }
                            c.appendChild(box);
                        }
                        var oldInit = window.WatooInitialise;
                        if (typeof oldInit === "function") window.WatooInitialise = function() {
                            var r = oldInit.apply(this, arguments);
                            ensure();
                            prime();
                            sync();
                            return r;
                        };
                        var oldAff = window.WatooAffiche;
                        if (typeof oldAff === "function") window.WatooAffiche = function() {
                            var r = oldAff.apply(this, arguments);
                            ensure();
                            prime();
                            sync();
                            return r;
                        };
                        var oldCtr = window.WatooContraste;
                        if (typeof oldCtr === "function") window.WatooContraste = function() {
                            var r = oldCtr.apply(this, arguments);
                            sync();
                            return r;
                        };
                        var oldReset = window.WatooReset;
                        if (typeof oldReset === "function") window.WatooReset = function() {
                            var r = oldReset.apply(this, arguments);
                            WatooState.imageMode = 0;
                            WatooState.lastContrast = 0;
                            sync();
                            return r;
                        };
                        var oldToggle = window.WatooToggle;
                        if (typeof oldToggle === "function") window.WatooToggle = function() {
                            var r = oldToggle.apply(this, arguments);
                            if (!WatooState.active) {
                                WatooState.imageMode = 0;
                                WatooState.lastContrast = 0;
                            }
                            sync();
                            return r;
                        };
                        var oldGet = window.WatooGetConfigJSON;
                        if (typeof oldGet === "function") window.WatooGetConfigJSON = function() {
                            var s = oldGet.apply(this, arguments), c = {}, im = contrastOn() ? imgMode(WatooState.imageMode) : 0;
                            try {
                                c = JSON.parse(s || "{}") || {};
                            } catch (e) {
                                c = {};
                            }
                            c.imageMode = im;
                            c.nImageMode = im;
                            return JSON.stringify(c);
                        };
                        var oldApply = window.WatooApplyConfigJSON;
                        if (typeof oldApply === "function") window.WatooApplyConfigJSON = function(s) {
                            var c = {}, r = oldApply.apply(this, arguments), im = 0;
                            try {
                                c = JSON.parse(s || window.WATOO_CONFIG_JSON || "{}") || {};
                            } catch (e) {
                                c = {};
                            }
                            if (typeof c.imageMode === "number" || typeof c.imageMode === "string") im = imgMode(c.imageMode); else if (typeof c.nImageMode === "number" || typeof c.nImageMode === "string") im = imgMode(c.nImageMode);
                            WatooState.lastContrast = WatooState.contrast || 0;
                            WatooState.imageMode = contrastOn() ? im : 0;
                            applyImgs();
                            updateBtns();
                            return r;
                        };
                        ensure();
                        prime();
                        sync();
                    })();
                })();
                (function() {
                    if (window.WATOO_LIGHT_COMMANDS_FIX_READY) return;
                    window.WATOO_LIGHT_COMMANDS_FIX_READY = true;
                    var WatooBoutonSource = null;
                    window.WATOO_LIGHT_BAR_STYLE = window.WATOO_LIGHT_BAR_STYLE || 0;
                    function WatooCdeActive() {
                        [ "vualtoo-switch", "vualtoo-bar-style", "vualtoo-help-btn", "vualtoo-normal", "vualtoo-close", "vualtoo-help-close" ].forEach(function(id) {
                            var b = document.getElementById(id);
                            if (b) {
                                b.style.pointerEvents = "auto";
                                b.style.opacity = "1";
                                b.style.color = id === "vualtoo-bar-style" ? "transparent" : "#000";
                                b.style.filter = "none";
                                b.style.cursor = "pointer";
                            }
                        });
                    }
                    function WatooBarClamp(v) {
                        v = parseInt(v, 10);
                        if (isNaN(v) || v < 0 || v > 2) v = 0;
                        return v;
                    }
                    function WatooBarText(v) {
                        v = WatooBarClamp(v);
                        return v === 2 ? "blanc" : v === 1 ? "lisible" : "standard";
                    }
                    function WatooBarApply(v) {
                        var b = document.getElementById("vualtoo-bar"), t = document.getElementById("vualtoo-bar-style"), s = "";
                        v = WatooBarClamp(v);
                        window.WATOO_LIGHT_BAR_STYLE = v;
                        document.body.classList.remove("vualtoo-bar-style-1", "vualtoo-bar-style-2");
                        if (b) b.classList.remove("vualtoo-bar-style-1", "vualtoo-bar-style-2");
                        if (v > 0) {
                            document.body.classList.add("vualtoo-bar-style-" + v);
                            if (b) b.classList.add("vualtoo-bar-style-" + v);
                        }
                        if (t) {
                            s = "Style de barre Watoo : " + WatooBarText(v);
                            t.setAttribute("data-vualtoo-bar-style", String(v));
                            t.setAttribute("aria-label", s);
                            t.setAttribute("aria-pressed", v > 0 ? "true" : "false");
                            t.title = s;
                            t.textContent = "";
                        }
                    }
                    function WatooBarEnsure() {
                        var sw = document.getElementById("vualtoo-switch"), b = document.getElementById("vualtoo-bar-style");
                        if (!sw) return null;
                        if (!b) {
                            b = document.createElement("button");
                            b.id = "vualtoo-bar-style";
                            b.type = "button";
                            b.setAttribute("aria-label", "Style de barre Watoo : standard");
                            b.setAttribute("aria-pressed", "false");
                            b.title = "Style de barre Watoo";
                            if (sw.parentNode) sw.parentNode.insertBefore(b, sw.nextSibling);
                        }
                        if (!b.__watooBarStyle) {
                            b.__watooBarStyle = true;
                            b.onclick = function(e) {
                                if (e) {
                                    e.preventDefault();
                                    e.stopPropagation();
                                }
                                if (window.WatooState && WatooState.active === false) return false;
                                WatooBarApply(window.WATOO_LIGHT_BAR_STYLE + 1);
                                if (typeof window.WatooForceConfigChange === "function") window.WatooForceConfigChange();
                                return false;
                            };
                        }
                        WatooBarApply(window.WATOO_LIGHT_BAR_STYLE);
                        return b;
                    }
                    function WatooPatchConfig() {
                        var g = null, a = null;
                        if (window.WATOO_LIGHT_BAR_CONFIG_PATCH) return;
                        window.WATOO_LIGHT_BAR_CONFIG_PATCH = true;
                        g = window.WatooGetConfigJSON;
                        if (typeof g === "function") {
                            window.WatooGetConfigJSON = function() {
                                var c = {}, s = "";
                                try {
                                    c = JSON.parse(g.apply(this, arguments) || "{}");
                                } catch (e) {
                                    c = {};
                                }
                                c.barStyle = WatooBarClamp(window.WATOO_LIGHT_BAR_STYLE);
                                c.nBarStyle = c.barStyle;
                                c.sBarStyle = WatooBarText(c.barStyle);
                                s = JSON.stringify(c);
                                var f = document.getElementById("vualtoo-config-json");
                                if (f) f.value = s;
                                return s;
                            };
                        }
                        a = window.WatooApplyConfigJSON;
                        if (typeof a === "function") {
                            window.WatooApplyConfigJSON = function(s) {
                                var c = {}, r = null, v = 0;
                                try {
                                    c = typeof s === "string" ? JSON.parse(s || "{}") : s || {};
                                } catch (e) {
                                    c = {};
                                }
                                r = a.apply(this, arguments);
                                if (typeof c.barStyle === "number" || typeof c.barStyle === "string") v = parseInt(c.barStyle, 10); else if (typeof c.nBarStyle === "number" || typeof c.nBarStyle === "string") v = parseInt(c.nBarStyle, 10); else if (c.sBarStyle === "lisible") v = 1; else if (c.sBarStyle === "blanc") v = 2;
                                WatooBarEnsure();
                                WatooBarApply(v);
                                return r;
                            };
                        }
                    }
                    function WatooGetConteneurWebDev(e) {
                        var p = e, d = null;
                        if (!p) return null;
                        if (p.id) {
                            d = document.getElementById("dww" + p.id);
                            if (d) return d;
                        }
                        while (p && p !== document.body && p !== document.documentElement) {
                            if (p.id && p.id.substring(0, 3) === "dww") return p;
                            p = p.parentNode;
                        }
                        return e;
                    }
                    function WatooGetBoutonSource(src) {
                        var n = null, e = null;
                        if (typeof src === "string") {
                            n = document.getElementsByName(src);
                            e = document.getElementById(src) || (n && n.length ? n.item(0) : null);
                        } else e = src;
                        if (!e || !e.nodeType || e === document.body || e === document.documentElement) e = window.WATOO_V4_OPENER || document.activeElement;
                        if (!e || !e.nodeType || e === document.body || e === document.documentElement) return null;
                        if (e.closest && e.closest("#vualtoo-bar")) return null;
                        return WatooGetConteneurWebDev(e);
                    }
                    function WatooEstBoutonSource(e) {
                        return !!(e && e.matches && e.matches(".vualtoo-btn-picto,[data-webdev-class-usr*='vualtoo-btn-picto']"));
                    }
                    function WatooNeutraliseInterieurSource(e) {
                        if (!e || !e.querySelectorAll) return;
                        e.querySelectorAll("*").forEach(function(x) {
                            x.style.setProperty("background", "transparent", "important");
                            x.style.setProperty("background-color", "transparent", "important");
                            x.style.setProperty("background-image", "none", "important");
                            x.style.setProperty("border", "0", "important");
                            x.style.setProperty("outline", "0", "important");
                            x.style.setProperty("box-shadow", "none", "important");
                            x.style.setProperty("color", "transparent", "important");
                            x.style.setProperty("font-size", "0", "important");
                            x.style.setProperty("line-height", "0", "important");
                            x.style.setProperty("text-shadow", "none", "important");
                            x.style.setProperty("filter", "none", "important");
                            x.style.setProperty("mix-blend-mode", "normal", "important");
                        });
                    }
                    function WatooFixBoutonSourceVisuel(e) {
                        if (!WatooEstBoutonSource(e)) return;
                        e.style.setProperty("background-color", "#fff", "important");
                        e.style.setProperty("background-image", "var(--vualtoo-btn-img)", "important");
                        e.style.setProperty("background-repeat", "no-repeat", "important");
                        e.style.setProperty("background-position", "center center", "important");
                        e.style.setProperty("background-size", "90% 90%", "important");
                        e.style.setProperty("box-shadow", "inset 0 0 0 1px #000", "important");
                        e.style.setProperty("filter", "none", "important");
                        e.style.setProperty("mix-blend-mode", "normal", "important");
                        e.style.setProperty("color", "transparent", "important");
                        WatooNeutraliseInterieurSource(e);
                    }
                    function WatooFixTousBoutonsSource() {
                        document.querySelectorAll(".vualtoo-btn-picto,[data-webdev-class-usr*='vualtoo-btn-picto']").forEach(WatooFixBoutonSourceVisuel);
                    }
                    function WatooMasqueBoutonSource(src) {
                        var e = WatooGetBoutonSource(src);
                        if (!e) return;
                        WatooBoutonSource = e;
                        if (!e.hasAttribute("data-vualtoo-display")) e.setAttribute("data-vualtoo-display", e.style.display || "");
                        if (!e.hasAttribute("data-vualtoo-visibility")) e.setAttribute("data-vualtoo-visibility", e.style.visibility || "");
                        e.style.visibility = "hidden";
                    }
                    function WatooRestaureElementSource(e) {
                        var a = [ [ "data-vualtoo-display", "display" ], [ "data-vualtoo-visibility", "visibility" ], [ "data-vualtoo-btn-display", "display" ], [ "data-vualtoo-btn-visibility", "visibility" ], [ "data-vualtoo-secu-display", "display" ], [ "data-vualtoo-secu-visibility", "visibility" ] ];
                        if (!e || !e.nodeType) return;
                        a.forEach(function(x) {
                            if (e.hasAttribute(x[0])) {
                                e.style[x[1]] = e.getAttribute(x[0]) || "";
                                e.removeAttribute(x[0]);
                            }
                        });
                        if (e.classList) e.classList.remove("vualtoo-btn-hidden");
                        if (WatooEstBoutonSource(e)) {
                            e.style.visibility = "visible";
                            e.style.opacity = "1";
                            e.style.pointerEvents = "auto";
                            WatooFixBoutonSourceVisuel(e);
                        } else {
                            e.style.opacity = "";
                            e.style.pointerEvents = "";
                        }
                    }
                    function WatooRestaureBoutonSource() {
                        var a = [], e = WatooBoutonSource, p = null;
                        if (e && e.nodeType) a.push(e);
                        document.querySelectorAll(".vualtoo-btn-picto,[data-webdev-class-usr*='vualtoo-btn-picto']").forEach(function(x) {
                            if (a.indexOf(x) < 0) a.push(x);
                            p = x.parentElement;
                            while (p && p !== document.body && p !== document.documentElement) {
                                if (/^(dww|bz|tz)/i.test(p.id || "")) {
                                    if (a.indexOf(p) < 0) a.push(p);
                                    break;
                                }
                                p = p.parentElement;
                            }
                        });
                        a.forEach(WatooRestaureElementSource);
                        WatooBoutonSource = null;
                    }
                    function WatooFixZebraOverlay() {
                        var z = document.getElementById("vualtoo-zebra-overlay"), dark = document.body.classList.contains("vualtoo-contraste-2"), bg = dark ? "rgba(255,255,0,.18)" : "rgba(0,87,255,.13)";
                        if (!z) return;
                        z.style.setProperty("background", "transparent", "important");
                        z.style.setProperty("background-color", "transparent", "important");
                        z.style.setProperty("color", "inherit", "important");
                        z.style.setProperty("font-weight", "inherit", "important");
                        z.style.setProperty("mix-blend-mode", "normal", "important");
                        z.querySelectorAll(".vualtoo-zebra-line-overlay").forEach(function(d) {
                            d.style.setProperty("background", bg, "important");
                            d.style.setProperty("background-color", bg, "important");
                            d.style.setProperty("mix-blend-mode", dark ? "normal" : "multiply", "important");
                        });
                    }
                    function WatooPlanFixZebra() {
                        setTimeout(WatooFixZebraOverlay, 0);
                        setTimeout(WatooFixZebraOverlay, 80);
                        setTimeout(WatooFixZebraOverlay, 250);
                    }
                    function WatooInstalleCdeActive() {
                        WatooBarEnsure();
                        WatooPatchConfig();
                        WatooCdeActive();
                        WatooFixTousBoutonsSource();
                        WatooPlanFixZebra();
                        if (!window.WATOO_LIGHT_RESET_FIX_INSTALLED && typeof window.WatooReset === "function") {
                            window.WATOO_LIGHT_RESET_FIX_INSTALLED = true;
                            var r = window.WatooReset;
                            window.WatooReset = function() {
                                var x = null;
                                if (document.body.classList.contains("vualtoo-disabled") && typeof window.WatooToggle === "function") {
                                    try {
                                        window.WatooToggle();
                                        x = r();
                                        window.WatooToggle();
                                    } catch (e) {
                                        try {
                                            x = r();
                                        } catch (y) {}
                                    }
                                } else x = r();
                                WatooCdeActive();
                                WatooFixTousBoutonsSource();
                                WatooPlanFixZebra();
                                return x;
                            };
                        }
                        if (!window.WATOO_LIGHT_COMMANDS_MUTATION_OBSERVER) {
                            window.WATOO_LIGHT_COMMANDS_MUTATION_OBSERVER = new MutationObserver(function() {
                                WatooCdeActive();
                                WatooFixTousBoutonsSource();
                                WatooPlanFixZebra();
                            });
                            window.WATOO_LIGHT_COMMANDS_MUTATION_OBSERVER.observe(document.body, {
                                attributes: true,
                                attributeFilter: [ "class" ],
                                subtree: false
                            });
                        }
                        var z = document.getElementById("vualtoo-zebra-overlay");
                        if (z && !window.WATOO_LIGHT_ZEBRA_FIX_OBSERVER) {
                            window.WATOO_LIGHT_ZEBRA_FIX_OBSERVER = new MutationObserver(WatooFixZebraOverlay);
                            window.WATOO_LIGHT_ZEBRA_FIX_OBSERVER.observe(z, {
                                childList: true,
                                subtree: true
                            });
                        }
                    }
                    var WatooInitInitial = window.WatooInitialise;
                    if (typeof WatooInitInitial === "function" && !window.WATOO_LIGHT_INIT_BAR_WRAP) {
                        window.WATOO_LIGHT_INIT_BAR_WRAP = true;
                        window.WatooInitialise = function() {
                            var r = WatooInitInitial.apply(this, arguments);
                            WatooInstalleCdeActive();
                            return r;
                        };
                    }
                    var WatooAfficheInitial = window.WatooAffiche;
                    if (typeof WatooAfficheInitial === "function" && !window.WATOO_LIGHT_AFFICHE_WRAP) {
                        window.WATOO_LIGHT_AFFICHE_WRAP = true;
                        window.WatooAffiche = function(src) {
                            WatooMasqueBoutonSource(src || window.WATOO_V4_OPENER);
                            WatooAfficheInitial();
                            WatooInstalleCdeActive();
                        };
                    }
                    var WatooFermeInitial = window.WatooFerme;
                    if (typeof WatooFermeInitial === "function" && !window.WATOO_LIGHT_FERME_WRAP) {
                        window.WATOO_LIGHT_FERME_WRAP = true;
                        window.WatooFerme = function() {
                            WatooFermeInitial();
                            document.body.classList.remove("vualtoo-open", "vualtoo-body-offset", "vualtoo-bar-style-1", "vualtoo-bar-style-2");
                            WatooRestaureBoutonSource();
                            WatooPlanFixZebra();
                            setTimeout(function() {
                                document.body.classList.remove("vualtoo-open", "vualtoo-body-offset");
                                WatooRestaureBoutonSource();
                                WatooPlanFixZebra();
                            }, 0);
                        };
                    }
                    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", WatooInstalleCdeActive); else WatooInstalleCdeActive();
                    document.addEventListener("click", function(e) {
                        if (e.target && /^(vualtoo-switch|vualtoo-bar-style|vualtoo-help-btn|vualtoo-normal|vualtoo-close|vualtoo-contrast|vualtoo-zebra-btn|vualtoo-table-focus)$/.test(e.target.id)) setTimeout(function() {
                            WatooCdeActive();
                            WatooFixTousBoutonsSource();
                            WatooPlanFixZebra();
                        }, 0);
                    }, true);
                    if (!window.WATOO_LIGHT_RESET_STYLE_KEY) {
                        window.WATOO_LIGHT_RESET_STYLE_KEY = true;
                        document.addEventListener("keydown", function(e) {
                            var t = e.target;
                            if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
                            if (!e.ctrlKey || !e.altKey || !e.shiftKey || !(e.key === "W" || e.key === "w" || e.code === "KeyW")) return;
                            setTimeout(function() {
                                var s = "";
                                WatooBarApply(0);
                                WatooCdeActive();
                                WatooFixTousBoutonsSource();
                                if (typeof window.WatooForceConfigChange === "function") s = window.WatooForceConfigChange() || "";
                                if (s && typeof window.WatooSaveConfigNow === "function") window.WatooSaveConfigNow(s);
                            }, 0);
                        }, true);
                    }
                    window.WatooLightApplyBarStyle = WatooBarApply;
                })();
                var WatooTableCellList = [], WatooTableIndex = -1, WatooTableCurrent = null, WatooTableCurrentTable = null, WatooTableCurrentGroup = null, WatooTableObserver = null, WatooTableTimer = 0, WatooTableRaf = 0, WatooTablePaintRaf = 0, WatooTableGuardRaf = 0, WatooTableStructureDirty = true, WatooTableCandidateList = [], WatooTableAliasList = [], WatooTableScrollState = null;
                function WatooTableSelector() {
                    return "table,[role='table'],[role='grid']";
                }
                function WatooTableInitAlias() {
                    var a = window.WATOO_TABLE_FOCUS_TARGET_ALIAS || [];
                    if (typeof a === "string") a = [ a ];
                    a.forEach(function(x) {
                        x = String(x || "").trim();
                        if (x && WatooTableAliasList.indexOf(x) < 0) WatooTableAliasList.push(x);
                    });
                }
                function WatooTableAddTargetAlias(a) {
                    a = String(a || "").trim();
                    if (!a) return false;
                    if (WatooTableAliasList.indexOf(a) < 0) WatooTableAliasList.push(a);
                    window.WATOO_TABLE_FOCUS_TARGET_ALIAS = WatooTableAliasList.slice(0);
                    WatooTableStructureDirty = true;
                    WatooTablePlan(true);
                    return true;
                }
                window.WatooTableAddTargetAlias = WatooTableAddTargetAlias;
                WatooTableInitAlias();
                function WatooTableExcluded(e) {
                    return !e || !e.closest || !!e.closest("#vualtoo-bar,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-table-focus-overlay,#vualtoo-config-json,.vualtoo-ignore-table-focus,.vualtoo-btn-picto,[data-vualtoo-ui],[data-webdev-class-usr*='vualtoo-btn-picto']");
                }
                function WatooTableRendered(e) {
                    var n = e, c = null, r = null;
                    if (!e || !e.isConnected || WatooTableExcluded(e)) return false;
                    while (n && n !== document.documentElement) {
                        if (n.nodeType === 1) {
                            if (n.hidden || n.inert || n.getAttribute("aria-hidden") === "true") return false;
                            try {
                                c = getComputedStyle(n);
                                if (c.display === "none" || c.visibility === "hidden" || c.visibility === "collapse" || c.contentVisibility === "hidden" || parseFloat(c.opacity || "1") === 0) return false;
                            } catch (x) {
                                return false;
                            }
                        }
                        n = n.parentElement;
                    }
                    try {
                        r = e.getBoundingClientRect();
                    } catch (y) {
                        return false;
                    }
                    return r.width > 1 && r.height > 1;
                }
                function WatooTableRows(t) {
                    var a = [], c = t ? t.children : [], i = 0, j = 0, n = null, x = null;
                    if (!t) return a;
                    if (t.tagName === "TABLE") {
                        for (i = 0; i < c.length; i++) {
                            n = c[i];
                            if (n.tagName === "TR") a.push(n); else if (n.tagName === "THEAD" || n.tagName === "TBODY" || n.tagName === "TFOOT") for (j = 0; j < n.children.length; j++) if (n.children[j].tagName === "TR") a.push(n.children[j]);
                        }
                        return a;
                    }
                    Array.prototype.forEach.call(t.querySelectorAll("[role='row']"), function(row) {
                        x = row.closest(WatooTableSelector());
                        if (x === t) a.push(row);
                    });
                    return a;
                }
                function WatooTableCells(r) {
                    var a = [], c = r ? r.children : [], i = 0, n = null, role = "";
                    if (!r) return a;
                    for (i = 0; i < c.length; i++) {
                        n = c[i];
                        role = String(n.getAttribute("role") || "").toLowerCase();
                        if (n.tagName === "TD" || n.tagName === "TH" || role === "cell" || role === "gridcell" || role === "columnheader" || role === "rowheader") a.push(n);
                    }
                    return a;
                }
                function WatooTableCellContent(c) {
                    var s = "";
                    if (!c) return false;
                    s = String(c.textContent || "").replace(/\s+/g, " ").trim();
                    if (s) return true;
                    return !!c.querySelector("button,input:not([type='hidden']),select,textarea,a[href],[onclick],img,svg,canvas,video");
                }
                function WatooTableResizeCell(c) {
                    var s = "", r = null, w = 0, h = 0;
                    if (!c) return true;
                    if (WatooTableCellContent(c)) return false;
                    s = String(c.getAttribute("style") || "").toLowerCase();
                    if (/(?:col|row)-resize/.test(s) || c.querySelector("[style*='col-resize'],[style*='row-resize']")) return true;
                    try {
                        r = c.getBoundingClientRect();
                        w = Math.max(0, r.width || 0);
                        h = Math.max(0, r.height || 0);
                    } catch (x) {
                        return false;
                    }
                    return !!(w <= 8 && h >= Math.max(16, w * 2.5) || h <= 8 && w >= Math.max(16, h * 2.5));
                }
                function WatooTableDirectCaption(t) {
                    var c = t ? t.children : [], i = 0;
                    for (i = 0; i < c.length; i++) if (c[i].tagName === "CAPTION" && String(c[i].textContent || "").replace(/\s+/g, " ").trim()) return true;
                    return false;
                }
                function WatooTableHeaderCell(c) {
                    var role = String(c && c.getAttribute ? c.getAttribute("role") || "" : "").toLowerCase();
                    return !!(c && (c.tagName === "TH" || role === "columnheader" || role === "rowheader" || c.hasAttribute("scope")));
                }
                function WatooTableNestedRoot(t) {
                    return !!(t && t.querySelector(WatooTableSelector()));
                }
                function WatooTableCellWidth(c) {
                    var r = null;
                    if (!c) return 0;
                    try {
                        r = c.getBoundingClientRect();
                        return Math.max(0, r.width || 0);
                    } catch (x) {
                        return 0;
                    }
                }
                function WatooTableCellLogical(r) {
                    var a = WatooTableCells(r).filter(function(c) {
                        return !WatooTableResizeCell(c);
                    }), w = [], s = [], content = [], m = 0, limit = 0, i = 0, altern = true;
                    if (a.length < 2) return a;
                    for (i = 0; i < a.length; i++) {
                        w.push(WatooTableCellWidth(a[i]));
                        if (w[i] > 1) s.push(w[i]);
                        if (WatooTableCellContent(a[i])) content.push(i);
                    }
                    if (s.length < 2) {
                        if (content.length >= 2 && a.length === content.length * 2 - 1) {
                            for (i = 0; i < a.length; i++) if (i % 2 === 0 !== WatooTableCellContent(a[i])) {
                                altern = false;
                                break;
                            }
                            if (altern) return a.filter(function(c, n) {
                                return content.indexOf(n) >= 0;
                            });
                        }
                        return a;
                    }
                    s.sort(function(x, y) {
                        return x - y;
                    });
                    m = s[Math.floor(s.length / 2)] || 0;
                    limit = Math.max(4, Math.min(24, m * .28));
                    return a.filter(function(c, n) {
                        return w[n] >= limit;
                    });
                }
                function WatooTableLignePart(t) {
                    var out = [], rowList = WatooTableRows(t), i = 0, c = [];
                    for (i = 0; i < rowList.length; i++) {
                        c = WatooTableCellLogical(rowList[i]);
                        if (c.length >= 2) out.push({
                            row: rowList[i],
                            cells: c
                        });
                    }
                    return out;
                }
                function WatooTableProfile(t, forced, part) {
                    var role = String(t && t.getAttribute ? t.getAttribute("role") || "" : "").toLowerCase(), rowList = [], rowInfo = [], freq = {}, best = 0, dominant = 0, contentCell = 0, contentRow = 0, headerCell = 0, dataCell = 0, totalText = 0, maxText = 0, label = 0, i = 0, j = 0, cellList = [], content = 0, text = "", semantic = false;
                    if (!t || !t.isConnected || WatooTableExcluded(t) || role === "none" || role === "presentation") return null;
                    if (part) {
                        rowInfo = WatooTableLignePart(t);
                        return rowInfo.length ? rowInfo : null;
                    }
                    if (WatooTableNestedRoot(t)) return null;
                    rowList = WatooTableRows(t);
                    if (rowList.length < 2) return null;
                    for (i = 0; i < rowList.length; i++) {
                        cellList = WatooTableCellLogical(rowList[i]);
                        if (!cellList.length) continue;
                        content = 0;
                        for (j = 0; j < cellList.length; j++) {
                            text = String(cellList[j].textContent || "").replace(/\s+/g, " ").trim();
                            if (WatooTableCellContent(cellList[j])) {
                                content++;
                                contentCell++;
                            }
                            if (WatooTableHeaderCell(cellList[j])) headerCell++; else if (WatooTableCellContent(cellList[j])) dataCell++;
                            if (text) {
                                totalText += text.length;
                                maxText = Math.max(maxText, text.length);
                                if (/:\s*$/.test(text)) label++;
                            }
                        }
                        if (content > 0) contentRow++;
                        rowInfo.push({
                            row: rowList[i],
                            cells: cellList
                        });
                        freq[cellList.length] = (freq[cellList.length] || 0) + 1;
                    }
                    Object.keys(freq).forEach(function(k) {
                        if (freq[k] > best) {
                            best = freq[k];
                            dominant = parseInt(k, 10);
                        }
                    });
                    if (rowInfo.length < 2 || dominant < 1 || best / rowInfo.length < .6 || contentCell < 2 || contentRow < 2) return null;
                    if (forced) {
                        if (dominant === 1 && rowInfo.length < 3) return null;
                    } else {
                        semantic = role === "table" || role === "grid" || WatooTableDirectCaption(t) || headerCell >= 2;
                        if (dominant < 2 || !semantic || dataCell < 1) return null;
                        if (totalText >= 4 && label >= 4 && label / Math.max(1, contentCell) >= .75) return null;
                        if (maxText > 800 && totalText > 0 && maxText / totalText > .65) return null;
                    }
                    return rowInfo;
                }
                function WatooTableAliasMatch(v, a) {
                    v = String(v || "");
                    a = String(a || "");
                    if (!v || !a) return false;
                    if (v === a || v.indexOf(a + "_") === 0 || v.indexOf(a + "-") === 0) return true;
                    var i = v.indexOf(a), b = "", c = "";
                    while (i >= 0) {
                        b = i ? v.charAt(i - 1) : "";
                        c = v.charAt(i + a.length);
                        if ((!b || !/[_A-Za-z0-9]/.test(b)) && (!c || !/[_A-Za-z0-9]/.test(c))) return true;
                        i = v.indexOf(a, i + 1);
                    }
                    return false;
                }
                function WatooTableAddSource(a, t, forced, part, group) {
                    var i = 0;
                    if (!t || !t.matches || !t.matches(WatooTableSelector())) return;
                    for (i = 0; i < a.length; i++) if (a[i].t === t) {
                        if (forced) a[i].forced = true;
                        if (part) a[i].part = true;
                        if (group) a[i].group = group;
                        return;
                    }
                    a.push({
                        t: t,
                        forced: !!forced,
                        part: !!part,
                        group: group || t
                    });
                }
                function WatooTableSourceFromNode(n, a, group) {
                    var list = [], seen = [], i = 0, t = null, added = false;
                    function add(x) {
                        if (x && x.matches && x.matches(WatooTableSelector()) && seen.indexOf(x) < 0) {
                            seen.push(x);
                            list.push(x);
                        }
                    }
                    if (!n || n.nodeType !== 1) return;
                    add(n);
                    if (n.closest) add(n.closest(WatooTableSelector()));
                    if (n.querySelectorAll) Array.prototype.forEach.call(n.querySelectorAll(WatooTableSelector()), add);
                    for (i = 0; i < list.length; i++) if (WatooTableLignePart(list[i]).length) {
                        WatooTableAddSource(a, list[i], true, true, group || n);
                        added = true;
                    }
                    if (!added) {
                        t = n.matches && n.matches(WatooTableSelector()) ? n : n.closest && n.closest(WatooTableSelector());
                        if (t && !WatooTableNestedRoot(t)) WatooTableAddSource(a, t, true, false, group || n);
                    }
                }
                function WatooTableResolveAlias(a) {
                    var nodeList = document.querySelectorAll("[id],[name]"), i = 0, n = null;
                    WatooTableAliasList.forEach(function(alias) {
                        for (i = 0; i < nodeList.length; i++) {
                            n = nodeList[i];
                            if (WatooTableAliasMatch(n.id, alias) || WatooTableAliasMatch(n.getAttribute("name"), alias)) WatooTableSourceFromNode(n, a, "alias:" + alias);
                        }
                    });
                }
                function WatooTableSource() {
                    var a = [];
                    Array.prototype.forEach.call(document.querySelectorAll(WatooTableSelector()), function(t) {
                        WatooTableAddSource(a, t, false, false, t);
                    });
                    Array.prototype.forEach.call(document.querySelectorAll(".vualtoo-table-focus-target"), function(n) {
                        WatooTableSourceFromNode(n, a, n);
                    });
                    WatooTableResolveAlias(a);
                    a.sort(function(x, y) {
                        if (x.t === y.t) return 0;
                        return x.t.compareDocumentPosition(y.t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
                    });
                    return a;
                }
                function WatooTableFilterNested(a) {
                    return a.filter(function(x, i) {
                        var j = 0;
                        if (x.part) return true;
                        for (j = 0; j < a.length; j++) if (i !== j && x.t.contains(a[j].t) && a[j].part) return false;
                        return true;
                    });
                }
                function WatooTableRebuild() {
                    var source = WatooTableSource(), out = [], i = 0, p = null;
                    for (i = 0; i < source.length; i++) {
                        p = WatooTableProfile(source[i].t, source[i].forced, source[i].part);
                        if (p) out.push({
                            t: source[i].t,
                            forced: source[i].forced,
                            part: source[i].part,
                            group: source[i].group,
                            rows: p
                        });
                    }
                    WatooTableCandidateList = WatooTableFilterNested(out);
                    WatooTableStructureDirty = false;
                    return WatooTableCandidateList;
                }
                function WatooTableCandidate() {
                    return WatooTableStructureDirty ? WatooTableRebuild() : WatooTableCandidateList.filter(function(x) {
                        return x.t && x.t.isConnected;
                    });
                }
                function WatooTableLigneVisible(x) {
                    var out = [], i = 0, j = 0, c = [], row = null;
                    if (!x || !x.t || !WatooTableRendered(x.t)) return out;
                    for (i = 0; i < x.rows.length; i++) {
                        row = x.rows[i].row;
                        if (!WatooTableRendered(row)) continue;
                        c = [];
                        for (j = 0; j < x.rows[i].cells.length; j++) if (WatooTableRendered(x.rows[i].cells[j])) c.push(x.rows[i].cells[j]);
                        if (c.length) out.push({
                            row: row,
                            cells: c
                        });
                    }
                    return x.part ? out : out.length >= 2 ? out : [];
                }
                function WatooTableAnalyse() {
                    var all = WatooTableCandidate(), visible = [], i = 0, r = null;
                    for (i = 0; i < all.length; i++) {
                        r = WatooTableLigneVisible(all[i]);
                        if (r.length) visible.push({
                            t: all[i].t,
                            forced: all[i].forced,
                            part: all[i].part,
                            group: all[i].group,
                            rows: r
                        });
                    }
                    return {
                        global: all,
                        visible: visible
                    };
                }
                function WatooTableRoots() {
                    return WatooTableCandidate().map(function(x) {
                        return x.t;
                    });
                }
                function WatooTableEtat() {
                    var a = WatooTableAnalyse();
                    return {
                        existe: a.global.length > 0,
                        disponible: a.visible.length > 0,
                        total: a.global.length,
                        visible: a.visible.length
                    };
                }
                window.WatooTableEtat = WatooTableEtat;
                function WatooTableCollect(firstOnly) {
                    var a = WatooTableAnalyse().visible, out = [], groupList = [], groupRow = [], group = null, gi = 0, base = 0, order = 0, i = 0, j = 0, k = 0;
                    for (i = 0; i < a.length; i++) {
                        group = a[i].group || a[i].t;
                        gi = groupList.indexOf(group);
                        if (gi < 0) {
                            groupList.push(group);
                            groupRow.push(0);
                            gi = groupList.length - 1;
                        }
                        base = groupRow[gi];
                        for (j = 0; j < a[i].rows.length; j++) for (k = 0; k < a[i].rows[j].cells.length; k++) {
                            out.push({
                                e: a[i].rows[j].cells[k],
                                table: a[i].t,
                                group: group,
                                order: order,
                                row: base + j,
                                col: k
                            });
                            if (firstOnly) return out;
                        }
                        groupRow[gi] = base + a[i].rows.length;
                        order++;
                    }
                    return out;
                }
                function WatooTableEnsureButton() {
                    var b = document.getElementById("vualtoo-table-focus"), h = document.getElementById("vualtoo-help-btn"), p = document.getElementById("vualtoo-right");
                    if (b || !p) return b;
                    b = document.createElement("button");
                    b.type = "button";
                    b.id = "vualtoo-table-focus";
                    b.className = "vualtoo-btn vualtoo-fn-btn";
                    b.textContent = "Focus table";
                    b.hidden = true;
                    b.disabled = true;
                    b.tabIndex = -1;
                    b.setAttribute("aria-hidden", "true");
                    b.setAttribute("aria-disabled", "true");
                    b.onclick = function() {
                        if (!this.disabled) window.WatooFocusTable();
                    };
                    if (h && h.parentNode === p) p.insertBefore(b, h); else p.appendChild(b);
                    return b;
                }
                function WatooTableEnsureOverlay() {
                    var o = document.getElementById("vualtoo-table-focus-overlay");
                    if (!o) {
                        o = document.createElement("div");
                        o.id = "vualtoo-table-focus-overlay";
                        o.setAttribute("aria-hidden", "true");
                        document.body.appendChild(o);
                    }
                    return o;
                }
                function WatooTableSetZebraLabel(shortLabel) {
                    var b = document.getElementById("vualtoo-zebra-btn"), txt = "Lignes alternées";
                    if (!b) return;
                    b.textContent = shortLabel ? "Lignes alt." : txt;
                    b.setAttribute("title", txt);
                    b.setAttribute("aria-label", txt);
                }
                function WatooTableButton(etat) {
                    var b = WatooTableEnsureButton(), exists = !!(etat && etat.existe), available = !!(etat && etat.disponible), label = available ? "Focus table" : exists ? "Focus table indisponible" : "Focus table";
                    WatooTableSetZebraLabel(exists);
                    if (!b) return;
                    b.textContent = "Focus table";
                    b.classList.toggle("vualtoo-table-present", exists);
                    b.classList.toggle("vualtoo-table-available", available);
                    b.classList.toggle("vualtoo-table-unavailable", exists && !available);
                    b.classList.toggle("active", available && !!WatooState.tableFocus);
                    b.hidden = !exists;
                    b.disabled = !available;
                    b.tabIndex = available ? 0 : -1;
                    b.setAttribute("aria-hidden", exists ? "false" : "true");
                    b.setAttribute("aria-disabled", available ? "false" : "true");
                    b.setAttribute("aria-pressed", available && WatooState.tableFocus ? "true" : "false");
                    b.setAttribute("aria-label", label);
                    b.title = "Focus table";
                }
                function WatooTableHideOverlay() {
                    var o = document.getElementById("vualtoo-table-focus-overlay");
                    if (o) o.style.setProperty("display", "none", "important");
                }
                function WatooTableCaptureScroll() {
                    var a = [], seen = [];
                    function add(e) {
                        if (!e || seen.indexOf(e) >= 0) return;
                        seen.push(e);
                        a.push({
                            e: e,
                            top: e.scrollTop || 0,
                            left: e.scrollLeft || 0
                        });
                    }
                    add(document.scrollingElement);
                    add(document.documentElement);
                    add(document.body);
                    document.querySelectorAll("body *").forEach(function(e) {
                        if (e.closest && e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-table-focus-overlay")) return;
                        try {
                            if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) add(e);
                        } catch (x) {}
                    });
                    return {
                        x: window.pageXOffset || 0,
                        y: window.pageYOffset || 0,
                        a: a
                    };
                }
                function WatooTableRestoreScroll(s) {
                    if (!s) return;
                    function go() {
                        (s.a || []).forEach(function(o) {
                            try {
                                o.e.scrollTop = o.top;
                                o.e.scrollLeft = o.left;
                            } catch (x) {}
                        });
                        try {
                            window.scrollTo(s.x || 0, s.y || 0);
                        } catch (e) {}
                    }
                    go();
                    requestAnimationFrame(go);
                    setTimeout(go, 0);
                    setTimeout(go, 80);
                }
                function WatooTableGuardStop() {
                    if (WatooTableGuardRaf) {
                        cancelAnimationFrame(WatooTableGuardRaf);
                        WatooTableGuardRaf = 0;
                    }
                }
                function WatooTableGuard() {
                    if (!WatooState.tableFocus) {
                        WatooTableGuardRaf = 0;
                        return;
                    }
                    if (!WatooTableCurrent || !WatooTableCurrent.isConnected || !WatooTableCurrentTable || !WatooTableCurrentTable.isConnected || !WatooTableRendered(WatooTableCurrent) || !WatooTableRendered(WatooTableCurrentTable)) {
                        WatooTableGuardRaf = 0;
                        WatooTableStop();
                        return;
                    }
                    WatooTableGuardRaf = requestAnimationFrame(WatooTableGuard);
                }
                function WatooTableGuardStart() {
                    WatooTableGuardStop();
                    WatooTableGuardRaf = requestAnimationFrame(WatooTableGuard);
                }
                function WatooTableStop() {
                    var s = WatooTableScrollState;
                    WatooTableGuardStop();
                    WatooTableScrollState = null;
                    WatooState.tableFocus = false;
                    WatooTableCellList = [];
                    WatooTableIndex = -1;
                    WatooTableCurrent = null;
                    WatooTableCurrentTable = null;
                    WatooTableCurrentGroup = null;
                    document.body.classList.remove("vualtoo-table-focus-active");
                    WatooTableHideOverlay();
                    WatooTableButton(WatooTableEtat());
                    WatooTableRestoreScroll(s);
                }
                function WatooTableSync(keep) {
                    var old = keep ? WatooTableCurrent : null, oldGroup = keep ? WatooTableCurrentGroup : null, a = WatooTableCollect(false), idx = -1, i = 0;
                    if (!a.length) {
                        WatooTableCellList = [];
                        WatooTableIndex = -1;
                        WatooTableCurrent = null;
                        WatooTableCurrentTable = null;
                        WatooTableCurrentGroup = null;
                        return false;
                    }
                    if (old) for (i = 0; i < a.length; i++) if (a[i].e === old) {
                        idx = i;
                        break;
                    }
                    if (idx < 0 && oldGroup) for (i = 0; i < a.length; i++) if (a[i].group === oldGroup) {
                        idx = i;
                        break;
                    }
                    if (idx < 0) idx = 0;
                    WatooTableCellList = a;
                    WatooTableIndex = idx;
                    WatooTableCurrent = a[idx].e;
                    WatooTableCurrentTable = a[idx].table;
                    WatooTableCurrentGroup = a[idx].group;
                    return true;
                }
                function WatooTableInViewport(e, t) {
                    var r = null, tr = null, b = null, br = null, vw = document.documentElement.clientWidth || window.innerWidth || 0, vh = document.documentElement.clientHeight || window.innerHeight || 0, top = 0, p = null, c = null, pr = null, l = 0, rr = vw, bb = vh, ox = "", oy = "";
                    if (!e || !e.isConnected) return false;
                    try {
                        r = e.getBoundingClientRect();
                        tr = t && t.isConnected ? t.getBoundingClientRect() : r;
                        b = document.getElementById("vualtoo-bar");
                        if (b && getComputedStyle(b).display !== "none" && getComputedStyle(b).visibility !== "hidden") {
                            br = b.getBoundingClientRect();
                            top = Math.max(0, br.bottom);
                        }
                        if (tr.bottom <= top || tr.top >= vh || tr.right <= 0 || tr.left >= vw || r.bottom <= top || r.top >= vh || r.right <= 0 || r.left >= vw) return false;
                        p = e.parentElement;
                        while (p && p !== document.body && p !== document.documentElement) {
                            c = getComputedStyle(p);
                            ox = c.overflowX;
                            oy = c.overflowY;
                            if (ox !== "visible" || oy !== "visible") {
                                pr = p.getBoundingClientRect();
                                if (ox !== "visible") {
                                    l = Math.max(l, pr.left);
                                    rr = Math.min(rr, pr.right);
                                }
                                if (oy !== "visible") {
                                    top = Math.max(top, pr.top);
                                    bb = Math.min(bb, pr.bottom);
                                }
                            }
                            p = p.parentElement;
                        }
                        return Math.min(r.right, rr) - Math.max(r.left, l) > 1 && Math.min(r.bottom, bb) - Math.max(r.top, top) > 1;
                    } catch (x) {
                        return false;
                    }
                }
                function WatooTablePlaceOverlay(o, r) {
                    var b = null, sx = 1, sy = 1, ow = 0, oh = 0;
                    if (!o || !r) return false;
                    try {
                        o.style.setProperty("display", "block", "important");
                        o.style.setProperty("left", "0px", "important");
                        o.style.setProperty("top", "0px", "important");
                        o.style.setProperty("right", "auto", "important");
                        o.style.setProperty("bottom", "auto", "important");
                        o.style.setProperty("width", "100px", "important");
                        o.style.setProperty("height", "100px", "important");
                        o.style.setProperty("margin", "0px", "important");
                        o.style.setProperty("transform", "none", "important");
                        b = o.getBoundingClientRect();
                        ow = o.offsetWidth || 100;
                        oh = o.offsetHeight || 100;
                        sx = b.width / ow;
                        sy = b.height / oh;
                        if (!isFinite(sx) || sx <= 0) sx = 1;
                        if (!isFinite(sy) || sy <= 0) sy = 1;
                        o.style.setProperty("left", Math.round((r.left - b.left) / sx - 2) + "px", "important");
                        o.style.setProperty("top", Math.round((r.top - b.top) / sy - 2) + "px", "important");
                        o.style.setProperty("width", Math.max(1, Math.round(r.width / sx + 4)) + "px", "important");
                        o.style.setProperty("height", Math.max(1, Math.round(r.height / sy + 4)) + "px", "important");
                        return true;
                    } catch (x) {
                        WatooTableHideOverlay();
                        return false;
                    }
                }
                function WatooTablePaint(scroll) {
                    var o = null, e = WatooTableCurrent, t = WatooTableCurrentTable;
                    if (!WatooState.tableFocus) return;
                    if (!e || !e.isConnected || !t || !t.isConnected || !WatooTableRendered(e) || !WatooTableRendered(t)) {
                        WatooTableStop();
                        return;
                    }
                    if (scroll && e.scrollIntoView) try {
                        e.scrollIntoView({
                            block: "nearest",
                            inline: "nearest"
                        });
                    } catch (x) {
                        e.scrollIntoView(false);
                    }
                    if (WatooTablePaintRaf) cancelAnimationFrame(WatooTablePaintRaf);
                    WatooTablePaintRaf = requestAnimationFrame(function() {
                        var r = null;
                        if (!WatooState.tableFocus || !e || !e.isConnected || !WatooTableRendered(e)) {
                            WatooTableHideOverlay();
                            return;
                        }
                        o = WatooTableEnsureOverlay();
                        if (!WatooTableInViewport(e, t)) {
                            WatooTableHideOverlay();
                            return;
                        }
                        try {
                            r = e.getBoundingClientRect();
                        } catch (x) {
                            WatooTableHideOverlay();
                            return;
                        }
                        WatooTablePlaceOverlay(o, r);
                    });
                }
                function WatooTableReveal(e) {
                    if (!e || !e.scrollIntoView) return;
                    try {
                        e.scrollIntoView({
                            block: "center",
                            inline: "nearest"
                        });
                    } catch (x) {
                        e.scrollIntoView(false);
                    }
                }
                function WatooTableStart() {
                    var state = WatooTableEtat();
                    if (!WatooState.active || !state.disponible) {
                        WatooTableButton(state);
                        return;
                    }
                    WatooTableScrollState = WatooTableCaptureScroll();
                    if (!WatooTableSync(false)) {
                        WatooTableRestoreScroll(WatooTableScrollState);
                        WatooTableScrollState = null;
                        WatooTableButton(WatooTableEtat());
                        return;
                    }
                    WatooState.tableFocus = true;
                    document.body.classList.add("vualtoo-table-focus-active");
                    WatooTableButton(state);
                    WatooTableReveal(WatooTableCurrent);
                    WatooTablePaint(false);
                    WatooTableGuardStart();
                }
                window.WatooFocusTable = function() {
                    if (WatooState.tableFocus) WatooTableStop(); else WatooTableStart();
                };
                function WatooTableReady() {
                    if (!WatooTableCellList.length || !WatooTableCurrent || !WatooTableCurrent.isConnected || !WatooTableRendered(WatooTableCurrent)) return false;
                    return true;
                }
                function WatooTableGo(i) {
                    var x = null;
                    if (!WatooTableReady()) {
                        WatooTableStop();
                        return;
                    }
                    i = Math.max(0, Math.min(WatooTableCellList.length - 1, i));
                    x = WatooTableCellList[i];
                    WatooTableIndex = i;
                    WatooTableCurrent = x.e;
                    WatooTableCurrentTable = x.table;
                    WatooTableCurrentGroup = x.group;
                    WatooTablePaint(true);
                }
                function WatooTableStep(d) {
                    WatooTableGo(WatooTableIndex + d);
                }
                function WatooTableVertical(d) {
                    var cur = null, x = null, i = 0;
                    if (!WatooTableReady()) {
                        WatooTableStop();
                        return;
                    }
                    cur = WatooTableCellList[WatooTableIndex];
                    for (i = 0; i < WatooTableCellList.length; i++) {
                        x = WatooTableCellList[i];
                        if (x.group === cur.group && x.row === cur.row + d && x.col === cur.col) {
                            WatooTableGo(i);
                            return;
                        }
                    }
                    WatooTableStep(d);
                }
                function WatooTableRefresh() {
                    var state = WatooTableEtat();
                    if (WatooState.tableFocus) {
                        if (!WatooTableCurrent || !WatooTableCurrentTable || !WatooTableRendered(WatooTableCurrent) || !WatooTableRendered(WatooTableCurrentTable)) {
                            WatooTableStop();
                            return;
                        }
                        if (!state.disponible) {
                            WatooTableStop();
                            return;
                        }
                        WatooTableButton(state);
                        WatooTablePaint(false);
                        return;
                    }
                    WatooTableButton(state);
                }
                function WatooTablePlan(structure) {
                    if (structure) WatooTableStructureDirty = true;
                    if (WatooTableRaf) cancelAnimationFrame(WatooTableRaf);
                    WatooTableRaf = requestAnimationFrame(function() {
                        WatooTableRaf = 0;
                        WatooTableRefresh();
                    });
                    if (WatooTableTimer) clearTimeout(WatooTableTimer);
                    WatooTableTimer = setTimeout(function() {
                        WatooTableTimer = 0;
                        WatooTableRefresh();
                    }, 80);
                }
                function WatooTableMutationRelevant(m) {
                    var t = m.target, n = null, s = WatooTableSelector(), i = 0;
                    if (t && t.nodeType === 3) t = t.parentElement;
                    if (t && t.closest && t.closest("#vualtoo-bar,#vualtoo-table-focus-overlay")) return false;
                    if (WatooState.tableFocus) return true;
                    if (t && (t.matches && t.matches(s) || t.closest && t.closest(s) || t.querySelector && t.querySelector(s))) return true;
                    if (m.type === "childList") {
                        for (i = 0; i < m.addedNodes.length; i++) {
                            n = m.addedNodes[i];
                            if (n.nodeType === 1 && (n.matches && n.matches(s) || n.querySelector && n.querySelector(s))) return true;
                        }
                        for (i = 0; i < m.removedNodes.length; i++) {
                            n = m.removedNodes[i];
                            if (n.nodeType === 1 && (n.matches && n.matches(s) || n.querySelector && n.querySelector(s))) return true;
                        }
                    }
                    return false;
                }
                function WatooTableMutationStructure(m) {
                    var t = m.target;
                    if (m.type === "childList" || m.type === "characterData" || m.attributeName === "role") return true;
                    if (m.attributeName === "class" && t && (t.matches && t.matches(WatooTableSelector() + ",.vualtoo-table-focus-target,.vualtoo-ignore-table-focus") || t.closest && t.closest(WatooTableSelector()))) return true;
                    return false;
                }
                function WatooTableInstallObserver() {
                    if (WatooTableObserver || !window.MutationObserver) return;
                    WatooTableObserver = new MutationObserver(function(list) {
                        var relevant = false, structure = false, i = 0;
                        for (i = 0; i < list.length; i++) if (WatooTableMutationRelevant(list[i])) {
                            relevant = true;
                            if (WatooTableMutationStructure(list[i])) structure = true;
                        }
                        if (relevant) WatooTablePlan(structure);
                    });
                    WatooTableObserver.observe(document.body, {
                        childList: true,
                        subtree: true,
                        attributes: true,
                        characterData: true,
                        attributeFilter: [ "class", "style", "hidden", "aria-hidden", "aria-expanded", "inert", "role" ]
                    });
                }
                function WatooTableInstall() {
                    WatooTableEnsureButton();
                    WatooTableEnsureOverlay();
                    WatooTableInstallObserver();
                    WatooTablePlan(true);
                    setTimeout(function() {
                        WatooTablePlan(false);
                    }, 220);
                }
                if (!window.WATOO_LIGHT_TABLE_FOCUS_READY) {
                    window.WATOO_LIGHT_TABLE_FOCUS_READY = true;
                    document.addEventListener("keydown", function(e) {
                        var t = e.target;
                        if (!WatooState.tableFocus) return;
                        if (e.key === "Escape") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            WatooTableStop();
                            return;
                        }
                        if (e.ctrlKey || e.altKey || e.metaKey) return;
                        if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
                        if (e.key === "ArrowRight") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            WatooTableStep(1);
                        } else if (e.key === "ArrowLeft") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            WatooTableStep(-1);
                        } else if (e.key === "ArrowDown") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            WatooTableVertical(1);
                        } else if (e.key === "ArrowUp") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            WatooTableVertical(-1);
                        }
                    }, true);
                    document.addEventListener("scroll", function() {
                        if (WatooState.tableFocus) WatooTablePaint(false);
                    }, true);
                    window.addEventListener("resize", function() {
                        if (WatooState.tableFocus) WatooTablePaint(false); else WatooTablePlan(false);
                    });
                    window.addEventListener("pageshow", function() {
                        WatooTablePlan(true);
                    });
                    document.addEventListener("transitionend", function(e) {
                        if (e.target && e.target.closest && e.target.closest("#vualtoo-bar")) return;
                        WatooTablePlan(false);
                    }, true);
                    document.addEventListener("click", function(e) {
                        if (e.target && e.target.closest && e.target.closest("#vualtoo-bar")) return;
                        WatooTablePlan(false);
                        setTimeout(function() {
                            WatooTablePlan(false);
                        }, 180);
                    }, true);
                    var fInit = window.WatooInitialise;
                    if (typeof fInit === "function") window.WatooInitialise = function() {
                        var r = fInit.apply(this, arguments);
                        WatooTableInstall();
                        return r;
                    };
                    var fShow = window.WatooAffiche;
                    if (typeof fShow === "function") window.WatooAffiche = function() {
                        var r = fShow.apply(this, arguments);
                        WatooTablePlan(false);
                        return r;
                    };
                    var fReset = window.WatooReset;
                    if (typeof fReset === "function") window.WatooReset = function() {
                        WatooTableStop();
                        return fReset.apply(this, arguments);
                    };
                    var fToggle = window.WatooToggle;
                    if (typeof fToggle === "function") window.WatooToggle = function() {
                        if (WatooState.active) WatooTableStop();
                        return fToggle.apply(this, arguments);
                    };
                    var fClose = window.WatooFerme;
                    if (typeof fClose === "function") window.WatooFerme = function() {
                        WatooTableStop();
                        return fClose.apply(this, arguments);
                    };
                    var fSecu = window.WatooResetSecu;
                    if (typeof fSecu === "function") window.WatooResetSecu = function() {
                        var o = null;
                        WatooTableStop();
                        o = document.getElementById("vualtoo-table-focus-overlay");
                        if (o && o.parentNode) o.parentNode.removeChild(o);
                        return fSecu.apply(this, arguments);
                    };
                    if (document.getElementById("vualtoo-bar")) WatooTableInstall();
                }
                (function() {
                    if (window.VUALTOO_ARIA_DIAG_READY) return;
                    window.VUALTOO_ARIA_DIAG_READY = true;
                    function WAE(s) {
                        return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
                    }
                    function WANow() {
                        var d = new Date, p = function(n) {
                            return n < 10 ? "0" + n : String(n);
                        };
                        return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p(d.getHours()) + ":" + p(d.getMinutes());
                    }
                    function WAOwn(e) {
                        if (e && e.closest && e.closest("[data-vualtoo-ui]")) return true;
                        return !!(e && e.closest && e.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-magnifier,#vualtoo-column-reader,.vualtoo-scroll-proxy,.vualtoo-btn-picto,[data-vualtoo-ui],#vualtoo-test-copy-panel,#vualtoo-test-progress"));
                    }
                    function WAVisible(e) {
                        var n = e, cs = null;
                        if (!e || !e.tagName || WAOwn(e)) return false;
                        while (n && n.nodeType === 1) {
                            try {
                                cs = window.getComputedStyle(n);
                                if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") === 0) return false;
                            } catch (x) {}
                            if (n.hidden || n.inert) return false;
                            if (n === document.body) break;
                            n = n.parentElement;
                        }
                        return true;
                    }
                    function WAName(e) {
                        if (typeof window.VUALTOO_ARIA_HTML_NAME === "function") {
                            var htmlName = window.VUALTOO_ARIA_HTML_NAME(e);
                            if (htmlName !== null) return htmlName;
                        }
                        var s = "", ids = [], i = 0, x = null;
                        if (!e) return "";
                        s = e.getAttribute("aria-label") || "";
                        if (s.trim()) return s.trim();
                        s = e.getAttribute("title") || "";
                        if (s.trim()) return s.trim();
                        s = e.getAttribute("alt") || "";
                        if (s.trim()) return s.trim();
                        s = e.getAttribute("aria-labelledby") || "";
                        if (s.trim()) {
                            ids = s.split(/\s+/);
                            s = "";
                            for (i = 0; i < ids.length; i++) {
                                x = document.getElementById(ids[i]);
                                if (x) s += " " + (x.textContent || x.innerText || "");
                            }
                            if (s.trim()) return s.trim();
                        }
                        s = (e.value || e.textContent || e.innerText || "").trim();
                        return s;
                    }
                    function WAFocusable(e) {
                        var t = "";
                        if (!e || !e.tagName) return false;
                        t = e.tagName.toLowerCase();
                        if (e.disabled) return false;
                        if (e.tabIndex >= 0) return true;
                        if (t === "a" && e.hasAttribute("href")) return true;
                        if (t === "button" || t === "select" || t === "textarea") return true;
                        if (t === "input" && e.type !== "hidden") return true;
                        return false;
                    }
                    function WARoleOK(r) {
                        var s = "alert alertdialog application article banner button cell checkbox columnheader combobox complementary contentinfo definition dialog document feed figure form grid gridcell group heading img link list listbox listitem log main marquee math menu menubar menuitem menuitemcheckbox menuitemradio navigation none note option presentation progressbar radio radiogroup region row rowgroup rowheader scrollbar search searchbox separator slider spinbutton status switch tab table tablist tabpanel term textbox timer toolbar tooltip tree treegrid treeitem";
                        return !r || s.split(" ").indexOf(String(r).toLowerCase()) >= 0;
                    }
                    function WANorm(s) {
                        return String(s || "").toUpperCase();
                    }
                    function WAAddKey(m, k, info) {
                        k = String(k || "");
                        if (!k || !info) return;
                        m[WANorm(k)] = info;
                    }
                    function WABuildMap() {
                        var a = window.VUALTOO_ARIA_FIELDS || [], m = Object.create(null), i = 0, x = null;
                        for (i = 0; i < a.length; i++) {
                            x = a[i] || {};
                            WAAddKey(m, x.id, x);
                            WAAddKey(m, x.nom, x);
                        }
                        window.VUALTOO_ARIA_FIELD_MAP = m;
                        return m;
                    }
                    function WAKeyPush(a, id) {
                        var p = [ "dww", "bz", "tz", "dz" ], i = 0, k = "";
                        id = String(id || "");
                        if (!id) return;
                        a.push(id);
                        for (i = 0; i < p.length; i++) {
                            k = p[i];
                            if (id.toLowerCase().indexOf(k) === 0 && id.length > k.length) a.push(id.substring(k.length));
                        }
                    }
                    function WAKeyList(e, direct) {
                        var a = [], n = e, id = "";
                        while (n && n !== document.body) {
                            id = n.id || n.name || "";
                            WAKeyPush(a, id);
                            if (direct) break;
                            n = n.parentElement;
                        }
                        return a;
                    }
                    function WAChampInfo(e, direct) {
                        if (typeof window.VUALTOO_ARIA_HTML_FIELD_INFO === "function") {
                            var htmlInfo = window.VUALTOO_ARIA_HTML_FIELD_INFO(e);
                            if (htmlInfo) return htmlInfo;
                        }
                        var m = window.VUALTOO_ARIA_FIELD_MAP || WABuildMap(), a = WAKeyList(e, !!direct), i = 0, k = "";
                        for (i = 0; i < a.length; i++) {
                            k = WANorm(a[i]);
                            if (m[k]) return m[k];
                        }
                        return null;
                    }
                    function WAChamp(e) {
                        var x = WAChampInfo(e, false);
                        return x && (x.nom || x.id) || "";
                    }
                    function WAIsTable(n) {
                        var s = String(n || "").toUpperCase();
                        return s.indexOf(".TABLE_") >= 0 || s.indexOf("TABLE_") === 0;
                    }
                    function WAIsLayoutInfo(x) {
                        var t = String(x && x.type || ""), n = String(x && (x.nom || x.id) || "").toUpperCase(), p = n.substring(n.lastIndexOf(".") + 1);
                        return "|40|43|84|126|127|139|147|50014|".indexOf("|" + t + "|") >= 0 || p.indexOf("ZONE_") === 0 || p.indexOf("CELL_") === 0 || p.indexOf("CMOD_") === 0;
                    }
                    function WAHasDataMark(e) {
                        var r = String(e.getAttribute("role") || "").toLowerCase(), q = null, i = 0;
                        if (r === "table" || r === "grid" || r === "treegrid") return true;
                        q = e.querySelectorAll("caption,th,[scope],[headers]");
                        for (i = 0; i < q.length; i++) if (q[i].closest("table") === e) return true;
                        return false;
                    }
                    function WAClassLayout(e, info) {
                        var role = String(e && e.getAttribute ? e.getAttribute("role") || "" : "").toLowerCase();
                        if (!e || String(e.tagName || "").toLowerCase() !== "table" || !WAIsLayoutInfo(info) || role === "presentation" || role === "none") return "NONE";
                        return WAHasDataMark(e) ? "DATA" : "LAYOUT";
                    }
                    function WAClickIssue(e) {
                        var t = e && e.tagName ? e.tagName.toLowerCase() : "";
                        return !!(e && e.getAttribute("onclick") && !WAFocusable(e) && t !== "button" && t !== "a");
                    }
                    function WATag(e) {
                        var t = e && e.tagName ? e.tagName.toLowerCase() : "element", id = e && e.getAttribute ? e.getAttribute("id") || "" : "";
                        return "<" + t + (id ? ' id="' + id + '"' : "") + ">";
                    }
                    function WAAdd(a, e, besoin, attr, champForce, raw) {
                        var champ = champForce || WAChamp(e), k = "";
                        if (!champ) return;
                        if (!raw && WAIsTable(champ)) {
                            besoin = "Table Webdev avec elements internes interactifs detectes. Verifier les libelles et l acces clavier si necessaire.";
                            attr = "Verifier la table et ses boutons internes.";
                            k = champ + "|TABLE";
                        } else k = champ + "|" + besoin + "|" + attr;
                        if (!window.VUALTOO_ARIA_SEEN) window.VUALTOO_ARIA_SEEN = Object.create(null);
                        if (window.VUALTOO_ARIA_SEEN[k]) return;
                        window.VUALTOO_ARIA_SEEN[k] = 1;
                        a.push({
                            champ: champ,
                            besoin: besoin,
                            attribut: attr
                        });
                    }
                    function WAAddID(a, list, id) {
                        var seen = Object.create(null), i = 0, e = null, champ = "", besoin = "", attr = "";
                        for (i = 0; i < list.length; i++) {
                            e = list[i];
                            champ = WAChamp(e) || "Document HTML";
                            if (seen[champ]) continue;
                            seen[champ] = 1;
                            besoin = 'Identifiant HTML duplique : "' + id + '" (' + list.length + " occurrences dans le document). Element reel concerne : " + WATag(e) + ".";
                            attr = 'Rendre unique chaque attribut id="' + id + '".';
                            WAAdd(a, e, besoin, attr, champ, true);
                        }
                    }
                    function WAFindAjax() {
                        var keys = Object.keys(window), i = 0, k = "", u = "", suf = "WATOO_NAV_ARIACHARGECHAMPS", nom = "WATOO_Nav_ARIAChargeChamps", txt = "", m = null, fn = null, re = /DeclareTraitement\(\s*["']([^"']+)["']\s*,\s*(?:false|true)\s*,\s*\[\s*["']WATOO_Nav_ARIAChargeChamps["']/;
                        for (i = 0; i < keys.length; i++) {
                            k = keys[i];
                            u = k.toUpperCase();
                            if ((u === suf || u.substring(u.length - suf.length - 1) === "_" + suf) && typeof window[k] === "function") return {
                                name: k,
                                fn: window[k]
                            };
                        }
                        if (typeof window.clWDUtil !== "undefined" && window.clWDUtil && typeof window.clWDUtil.pfGetTraitement === "function") {
                            for (i = 0; i < document.scripts.length; i++) {
                                txt = document.scripts[i].textContent || "";
                                m = txt.match(re);
                                if (!m) continue;
                                try {
                                    fn = window.clWDUtil.pfGetTraitement(m[1], nom, void 0);
                                } catch (e) {
                                    fn = null;
                                }
                                if (typeof fn === "function") return {
                                    name: m[1] + "." + nom,
                                    fn: fn
                                };
                            }
                        }
                        return {
                            name: "",
                            fn: null
                        };
                    }
                    window.WatooARIASetChampJSON = function(s) {
                        var a = [];
                        if (window.VUALTOO_ARIA_AJAX_TIMER) {
                            clearTimeout(window.VUALTOO_ARIA_AJAX_TIMER);
                            window.VUALTOO_ARIA_AJAX_TIMER = null;
                        }
                        try {
                            a = typeof s === "string" ? JSON.parse(s || "[]") : s || [];
                        } catch (e) {
                            a = [];
                        }
                        window.VUALTOO_ARIA_FIELDS = a;
                        window.VUALTOO_ARIA_FIELDS_READY = true;
                        window.VUALTOO_ARIA_FIELDS_COUNT = a.length;
                        window.VUALTOO_ARIA_FIELDS_STATUS = a.length > 0 ? "OK" : "LISTE_CHAMPS_VIDE";
                        WABuildMap();
                        if (typeof window.VUALTOO_ARIA_PENDING === "function") {
                            var f = window.VUALTOO_ARIA_PENDING;
                            window.VUALTOO_ARIA_PENDING = null;
                            f();
                        }
                    };
                    function WAEnsureFields(cb) {
                        var r = null, nb = window.VUALTOO_ARIA_FIELDS && window.VUALTOO_ARIA_FIELDS.length || 0;
                        if (window.VUALTOO_ARIA_FIELDS_READY && nb > 0) {
                            cb();
                            return;
                        }
                        if (window.VUALTOO_ARIA_AJAX_ASKED && !window.VUALTOO_ARIA_FIELDS_READY) {
                            window.VUALTOO_ARIA_PENDING = cb;
                            return;
                        }
                        window.VUALTOO_ARIA_AJAX_ASKED = true;
                        window.VUALTOO_ARIA_PENDING = cb;
                        r = WAFindAjax();
                        window.VUALTOO_ARIA_AJAX_FUNCTION = r.name;
                        if (typeof r.fn === "function") {
                            window.VUALTOO_ARIA_FIELDS_STATUS = "AJAX_APPELE:" + r.name;
                            try {
                                r.fn();
                                window.VUALTOO_ARIA_AJAX_TIMER = setTimeout(function() {
                                    if (typeof window.VUALTOO_ARIA_PENDING === "function") {
                                        window.VUALTOO_ARIA_FIELDS_STATUS = "TIMEOUT_AJAX";
                                        window.WatooARIASetChampJSON("[]");
                                    }
                                }, 3500);
                                return;
                            } catch (e) {
                                window.VUALTOO_ARIA_FIELDS_STATUS = "ERREUR_APPEL_AJAX";
                            }
                        } else {
                            window.VUALTOO_ARIA_FIELDS_STATUS = "FONCTION_AJAX_INTROUVABLE";
                        }
                        window.WatooARIASetChampJSON("[]");
                    }
                    function WAAnalyse() {
                        var a = [], idMap = Object.create(null), all = Array.prototype.slice.call(document.querySelectorAll("body *"));
                        window.VUALTOO_ARIA_SEEN = Object.create(null);
                        WABuildMap();
                        all.forEach(function(e) {
                            var id = "", k = "";
                            if (WAOwn(e)) return;
                            id = e.getAttribute("id");
                            if (id === null || id === "") return;
                            k = "$" + id;
                            if (!idMap[k]) idMap[k] = [];
                            if (idMap[k].indexOf(e) < 0) idMap[k].push(e);
                        });
                        Object.keys(idMap).forEach(function(k) {
                            var list = idMap[k];
                            if (list.length > 1) WAAddID(a, list, list[0].getAttribute("id"));
                        });
                        all.forEach(function(e) {
                            var info = null, kind = "", lb = "", db = "", role = "", t = "", hasClick = false;
                            if (!WAVisible(e)) return;
                            t = e.tagName.toLowerCase();
                            if (t === "table") {
                                info = WAChampInfo(e, true);
                                kind = WAClassLayout(e, info);
                                if (kind === "LAYOUT") WAAdd(a, e, "Table HTML de positionnement generee par un champ conteneur Webdev. Les lignes et cellules ne representent pas des donnees tabulaires.", 'role="presentation"'); else if (kind === "DATA") WAAdd(a, e, "Table HTML generee par un champ conteneur Webdev mais comportant des marqueurs de donnees tabulaires. Verification humaine necessaire.", 'Ne pas affecter role="presentation" avant d avoir confirme que la table sert uniquement au positionnement.');
                            }
                            lb = e.getAttribute("aria-label");
                            if (lb !== null && lb.trim() === "") WAAdd(a, e, "aria-label vide. Le controle peut devenir muet pour un lecteur d ecran.", 'aria-label="Libelle utile"');
                            lb = e.getAttribute("aria-labelledby");
                            if (lb) {
                                lb.split(/\s+/).forEach(function(x) {
                                    if (x && !document.getElementById(x)) WAAdd(a, e, "aria-labelledby pointe vers un identifiant absent : " + x, 'aria-label="Libelle utile" ou aria-labelledby="ID_libelle_existant"');
                                });
                            }
                            db = e.getAttribute("aria-describedby");
                            if (db) {
                                db.split(/\s+/).forEach(function(x) {
                                    if (x && !document.getElementById(x)) WAAdd(a, e, "aria-describedby pointe vers un identifiant absent : " + x, 'aria-describedby="ID_description_existante" ou supprimer l attribut');
                                });
                            }
                            if (e.getAttribute("aria-hidden") === "true" && WAFocusable(e)) WAAdd(a, e, "Element focusable avec aria-hidden=true. Le clavier peut atteindre un element cache aux aides techniques.", 'Retirer aria-hidden="true" ou empecher le focus');
                            role = e.getAttribute("role") || "";
                            if (role && !WARoleOK(role)) WAAdd(a, e, "Role ARIA manifestement invalide : " + role, 'role="Valeur ARIA valide" ou supprimer role');
                            hasClick = !!e.getAttribute("onclick");
                            if ((t === "button" || role === "button") && !WAName(e)) WAAdd(a, e, "Bouton sans nom accessible. Le controle n est pas comprehensible par lecteur d ecran.", 'aria-label="Libelle du bouton"');
                            if ((t === "img" || t === "input" && e.type === "image") && hasClick && !WAName(e)) WAAdd(a, e, "Image cliquable sans nom accessible. L action n est pas annoncee.", 'aria-label="Libelle de l action"');
                            if ((t === "input" || t === "textarea" || t === "select") && e.type !== "hidden" && !WAName(e)) {
                                var found = false;
                                if (e.id && document.querySelector('label[for="' + e.id.replace(/"/g, '\\"') + '"]')) found = true;
                                if (!found && e.closest("label")) found = true;
                                if (!found) WAAdd(a, e, "Champ de saisie sans libelle detectable. Le champ peut etre difficile a identifier.", 'aria-label="Libelle du champ"');
                            }
                            if (WAClickIssue(e)) WAAdd(a, e, "Element avec onclick non focusable au clavier. L action peut etre inaccessible.", 'tabindex="0" role="button" aria-label="Libelle de l action"');
                        });
                        return a;
                    }
                    function WASelfTest() {
                        var oldMap = window.VUALTOO_ARIA_FIELD_MAP, oldSeen = window.VUALTOO_ARIA_SEEN, m = Object.create(null), p1 = document.createElement("div"), p2 = document.createElement("div"), e1 = document.createElement("span"), e2 = document.createElement("span"), a = [], z = document.createElement("table"), c = document.createElement("table"), d = document.createElement("div"), cm = document.createElement("table"), dt = document.createElement("table"), rp = document.createElement("table"), click = document.createElement("span"), focus = document.createElement("span"), r = {};
                        try {
                            dt.appendChild(document.createElement("caption"));
                            rp.setAttribute("role", "presentation");
                            r.zoneTable = WAClassLayout(z, {
                                nom: "ZONE_TEST",
                                type: "84"
                            }) === "LAYOUT";
                            r.cellTable = WAClassLayout(c, {
                                nom: "CELL_TEST",
                                type: "43"
                            }) === "LAYOUT";
                            r.cellDiv = WAClassLayout(d, {
                                nom: "CELL_TEST",
                                type: "43"
                            }) === "NONE";
                            r.cmodTable = WAClassLayout(cm, {
                                nom: "CMOD_TEST",
                                type: "50014"
                            }) === "LAYOUT";
                            r.dataTable = WAClassLayout(dt, {
                                nom: "ZONE_TEST",
                                type: "84"
                            }) === "DATA";
                            r.presentation = WAClassLayout(rp, {
                                nom: "ZONE_TEST",
                                type: "84"
                            }) === "NONE";
                            p1.id = "PARENT_UN";
                            p2.id = "PARENT_DEUX";
                            e1.id = "ID_DUP";
                            e2.id = "ID_DUP";
                            p1.appendChild(e1);
                            p2.appendChild(e2);
                            m.PARENT_UN = {
                                nom: "ZONE_UN",
                                id: "PARENT_UN",
                                type: "84"
                            };
                            m.PARENT_DEUX = {
                                nom: "ZONE_DEUX",
                                id: "PARENT_DEUX",
                                type: "84"
                            };
                            window.VUALTOO_ARIA_FIELD_MAP = m;
                            window.VUALTOO_ARIA_SEEN = Object.create(null);
                            WAAddID(a, [ e1, e2 ], "ID_DUP");
                            r.duplicate = a.length === 2 && a.every(function(x) {
                                return x.besoin.indexOf("(2 occurrences") >= 0 && x.besoin.indexOf('<span id="ID_DUP">') >= 0;
                            });
                            click.setAttribute("onclick", "x()");
                            focus.setAttribute("onclick", "x()");
                            focus.setAttribute("tabindex", "0");
                            r.click = WAClickIssue(click) && !WAClickIssue(focus);
                            r.role = WARoleOK("button") && !WARoleOK("role-invalide");
                        } finally {
                            window.VUALTOO_ARIA_FIELD_MAP = oldMap;
                            window.VUALTOO_ARIA_SEEN = oldSeen;
                        }
                        return r;
                    }
                    window.VUALTOO_ARIA_SEMANTIC = {
                        layout: WAIsLayoutInfo,
                        data: WAHasDataMark,
                        classify: WAClassLayout,
                        click: WAClickIssue,
                        selfTest: WASelfTest
                    };
                    function WAEnsure() {
                        var o = document.getElementById("vualtoo-aria-overlay");
                        if (o) return o;
                        var h = "";
                        h += "<div id='vualtoo-aria-overlay'><div id='vualtoo-aria-box' role='dialog' aria-modal='true' aria-label='Diagnostic ARIA Watoo'>";
                        h += "<h2>Diagnostic ARIA Watoo</h2><div id='vualtoo-aria-content'></div><div id='vualtoo-aria-actions'>";
                        h += "<button type='button' id='vualtoo-aria-copy' onclick='WatooARIACopy()'>Copier le diagnostic</button>";
                        h += "<button type='button' id='vualtoo-aria-close' onclick='WatooARIAFerme()'>Fermer</button><span id='vualtoo-aria-status'></span></div></div></div>";
                        document.body.insertAdjacentHTML("beforeend", h);
                        o = document.getElementById("vualtoo-aria-overlay");
                        o.onclick = function(e) {
                            if (e && e.target && e.target.id === "vualtoo-aria-overlay") WatooARIAFerme();
                        };
                        return o;
                    }
                    function WAFocusClose() {
                        var b = document.getElementById("vualtoo-aria-close");
                        setTimeout(function() {
                            try {
                                if (b && b.isConnected) b.focus();
                            } catch (x) {}
                        }, 0);
                    }
                    function WAToHTML(a) {
                        var h = "", d = window.VUALTOO_ARIA_LAST_DATE || WANow(), nb = window.VUALTOO_ARIA_FIELDS_COUNT || 0, st = window.VUALTOO_ARIA_FIELDS_STATUS || "", fn = window.VUALTOO_ARIA_AJAX_FUNCTION || "";
                        h += "<p><b>Date :</b> " + WAE(d) + "</p>";
                        h += "<p><b>Page :</b> " + WAE(location.href) + "</p>";
                        h += "<p><b>Fonction AJAX :</b> " + WAE(fn) + "</p>";
                        h += "<p><b>Champs Webdev charges :</b> " + nb + " " + WAE(st) + "</p>";
                        h += "<p><b>Total :</b> " + a.length + "</p>";
                        h += "<p><b>Console :</b> consulter aussi la console du navigateur pour le tableau détaillé.</p>";
                        if (!nb) {
                            h += "<p>La liste des champs Webdev est vide. Aucun champ non resolu n est liste.</p>";
                            return h;
                        }
                        if (!a.length) {
                            h += "<p>Aucune recommandation ARIA detectee pour les champs Webdev resolus.</p>";
                            return h;
                        }
                        h += "<table><thead><tr><th>N</th><th>Nom du champ</th><th>Besoin ARIA</th><th>Attribut ARIA a affecter</th></tr></thead><tbody>";
                        a.forEach(function(x, i) {
                            h += "<tr><td>" + (i + 1) + "</td><td>" + WAE(x.champ) + "</td><td>" + WAE(x.besoin) + "</td><td><code>" + WAE(x.attribut) + "</code></td></tr>";
                        });
                        h += "</tbody></table>";
                        return h;
                    }
                    function WAToText(a) {
                        var out = [], d = window.VUALTOO_ARIA_LAST_DATE || WANow(), nb = window.VUALTOO_ARIA_FIELDS_COUNT || 0, st = window.VUALTOO_ARIA_FIELDS_STATUS || "", fn = window.VUALTOO_ARIA_AJAX_FUNCTION || "";
                        out.push("Diagnostic ARIA Watoo");
                        out.push("Date : " + d);
                        out.push("Page : " + location.href);
                        out.push("Fonction AJAX : " + fn);
                        out.push("Champs Webdev charges : " + nb + " " + st);
                        out.push("Total : " + a.length);
                        out.push("Console : consulter aussi la console du navigateur pour le tableau détaillé.");
                        if (!nb) out.push("La liste des champs Webdev est vide. Aucun champ non resolu n est liste.");
                        a.forEach(function(x, i) {
                            out.push("");
                            out.push(String(i + 1));
                            out.push("Nom du champ : " + x.champ);
                            out.push("Besoin ARIA : " + x.besoin);
                            out.push("Attribut ARIA a affecter : " + x.attribut);
                        });
                        return out.join("\n");
                    }
                    function WAToConsole(a) {
                        var t = [], d = window.VUALTOO_ARIA_LAST_DATE || WANow(), nb = window.VUALTOO_ARIA_FIELDS_COUNT || 0, st = window.VUALTOO_ARIA_FIELDS_STATUS || "", fn = window.VUALTOO_ARIA_AJAX_FUNCTION || "";
                        a.forEach(function(x, i) {
                            t.push({
                                N: i + 1,
                                Date: d,
                                "Nom du champ": x.champ,
                                "Besoin ARIA": x.besoin,
                                "Attribut ARIA a affecter": x.attribut
                            });
                        });
                        if (window.console && console.log) console.log("Diagnostic ARIA Watoo - Date : " + d + " - Ajax : " + fn + " - Champs Webdev : " + nb + " - Statut : " + st + " - Total : " + a.length);
                        if (window.console && console.table) console.table(t); else if (window.console && console.log) console.log(WAToText(a));
                    }
                    function WARun() {
                        var a = [], c = null;
                        window.VUALTOO_ARIA_LAST_DATE = WANow();
                        a = WAAnalyse();
                        window.VUALTOO_ARIA_LAST = a;
                        window.VUALTOO_ARIA_LAST_TEXT = WAToText(a);
                        if (window.Watoo && typeof Watoo.closeHelp === "function") Watoo.closeHelp();
                        if (typeof window.WatooFermeAide === "function") window.WatooFermeAide();
                        c = document.getElementById("vualtoo-aria-content");
                        if (c) c.innerHTML = WAToHTML(a);
                        document.body.classList.add("vualtoo-aria-open");
                        if (window.Watoo && Watoo.updateNativeAria) Watoo.updateNativeAria();
                        WAFocusClose();
                        WAToConsole(a);
                        return a;
                    }
                    window.WatooARIAFerme = function() {
                        var f = window.VUALTOO_ARIA_PREV_FOCUS;
                        document.body.classList.remove("vualtoo-aria-open");
                        window.VUALTOO_ARIA_PREV_FOCUS = null;
                        if (window.Watoo && Watoo.updateNativeAria) Watoo.updateNativeAria();
                        setTimeout(function() {
                            try {
                                if (f && f.isConnected && typeof f.focus === "function") f.focus();
                            } catch (x) {}
                        }, 0);
                    };
                    window.VUALTOO_ARIA_Diag = window.WatooARIADiag = window.WatooARIA_Diag = function() {
                        var c = null;
                        if (!document.body.classList.contains("vualtoo-aria-open")) window.VUALTOO_ARIA_PREV_FOCUS = document.activeElement;
                        WAEnsure();
                        c = document.getElementById("vualtoo-aria-content");
                        if (c) c.innerHTML = "<p>Chargement de la liste des champs Webdev...</p>";
                        document.body.classList.add("vualtoo-aria-open");
                        WAFocusClose();
                        WAEnsureFields(WARun);
                        return window.VUALTOO_ARIA_LAST || [];
                    };
                    window.WatooARIACopy = function() {
                        var txt = window.VUALTOO_ARIA_LAST_TEXT || "", s = document.getElementById("vualtoo-aria-status");
                        function ok(m) {
                            if (s) s.textContent = m;
                        }
                        if (!txt) {
                            ok("Aucun diagnostic a copier");
                            return;
                        }
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                            navigator.clipboard.writeText(txt).then(function() {
                                ok("Diagnostic copie");
                            }).catch(function() {
                                WACopyFallback(txt, ok);
                            });
                        } else WACopyFallback(txt, ok);
                    };
                    function WACopyFallback(txt, ok) {
                        var ta = document.createElement("textarea"), done = false;
                        ta.value = txt;
                        ta.style.position = "fixed";
                        ta.style.left = "-9999px";
                        document.body.appendChild(ta);
                        ta.focus();
                        ta.select();
                        try {
                            done = document.execCommand("copy");
                        } catch (e) {
                            done = false;
                        }
                        if (ta.parentNode) ta.parentNode.removeChild(ta);
                        ok(done ? "Diagnostic copie" : "Copie manuelle necessaire");
                    }
                    document.addEventListener("keydown", function(e) {
                        if (e.key !== "Escape" || !document.body.classList.contains("vualtoo-aria-open")) return;
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        window.WatooARIAFerme();
                    }, true);
                    function WAAuto() {
                        if (String(location.href || "").indexOf("vualtoo_aria_diag=1") < 0) return;
                        function run() {
                            if (window.VUALTOO_ARIA_AUTO_DONE) return;
                            if (typeof window.VUALTOO_ARIA_Diag === "function") {
                                window.VUALTOO_ARIA_AUTO_DONE = true;
                                window.VUALTOO_ARIA_Diag();
                            }
                        }
                        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
                        setTimeout(run, 100);
                        setTimeout(run, 450);
                        setTimeout(run, 1e3);
                    }
                })();
                (function() {
                    if (window.WATOO_V4_BOOTSTRAP_FIX_READY) return;
                    window.WATOO_V4_BOOTSTRAP_FIX_READY = true;
                    function WatooV4BarType() {
                        var b = document.getElementById("vualtoo-bar");
                        if (!b) return "";
                        if (b.querySelector(".vualtoo-tabs,.vualtoo-tab,#vualtoo-top,#vualtoo-panels")) return "full";
                        if (b.querySelector("#vualtoo-contrast,#vualtoo-a-plus,#vualtoo-line,#vualtoo-ruler-btn")) return "light";
                        return "";
                    }
                    function WatooV4SetBranch(b) {
                        if (b !== "full" && b !== "light") return "";
                        window.WATOO_V4_BRANCH = b;
                        window.WATOO_V4_BRANCH_LOADED = b;
                        window.WATOO_V4_PAYLOAD_LOADED = "1";
                        try {
                            document.WATOO_V4_BRANCH = b;
                            document.WATOO_V4_PAYLOAD_LOADED = "1";
                        } catch (e) {}
                        return b;
                    }
                    function WatooV4ForcedBranch() {
                        var m = String(window.WATOO_MODE || "").toLowerCase(), fid = window.WATOO_MODE_FORCE_FIELD_ID || "", f = null;
                        if (fid) {
                            f = document.getElementById(fid);
                            if (f && f.value) m = String(f.value).toLowerCase();
                        }
                        return /^(full|light)$/.test(m) ? m : "";
                    }
                    function WatooV4CurrentBranch() {
                        var t = WatooV4BarType(), b = "";
                        if (t) return WatooV4SetBranch(t);
                        b = String(window.WATOO_V4_BRANCH_LOADED || window.WATOO_V4_BRANCH || "").toLowerCase();
                        if (!/^(full|light)$/.test(b)) b = WatooV4ForcedBranch();
                        if (!b && window.Watoo && typeof window.Watoo.show === "function" && typeof window.WatooAffiche !== "function") b = "full";
                        if (!b && typeof window.WatooAffiche === "function") b = "light";
                        if (b) window.WATOO_V4_BRANCH = b;
                        return b;
                    }
                    function WatooV4SignaleEchec(etape, b, detail) {
                        document.body.classList.remove("vualtoo-v4-loading");
                        if (window.console && typeof window.console.error === "function") window.console.error("Watoo V4 : " + etape, {
                            branche: b || "",
                            detail: detail || ""
                        });
                        return false;
                    }
                    function WatooV4EchecChargement(b, detail) {
                        if (!WatooV4BarType()) {
                            window.WATOO_V4_PAYLOAD_LOADED = "0";
                            window.WATOO_V4_BRANCH_LOADED = "";
                            window.watooLoaded = false;
                        }
                        return WatooV4SignaleEchec("échec du chargement AJAX de la barre", b, detail);
                    }
                    function WatooV4GetSource(src) {
                        var n = null, e = null;
                        if (typeof src === "string") {
                            n = document.getElementsByName(src);
                            e = document.getElementById(src) || (n && n.length ? n.item(0) : null);
                        } else e = src;
                        if (!e || !e.nodeType || e === document.body || e === document.documentElement) e = window.WATOO_V4_OPENER || document.activeElement;
                        if (!e || !e.nodeType || e === document.body || e === document.documentElement) return null;
                        if (e.closest && e.closest("#vualtoo-bar")) return null;
                        return e;
                    }
                    function WatooV4OpenExact(src) {
                        var b = WatooV4CurrentBranch(), e = WatooV4GetSource(src) || window.WATOO_V4_OPENER || document.activeElement, bar = null;
                        document.body.classList.remove("vualtoo-v4-loading");
                        if (e) window.WATOO_V4_OPENER = e;
                        if (b === "full") {
                            if (!window.Watoo || typeof window.Watoo.show !== "function") return false;
                            if (!document.getElementById("vualtoo-bar") && typeof window.Watoo.init === "function") window.Watoo.init();
                            bar = document.getElementById("vualtoo-bar");
                            if (!bar) return false;
                            window.Watoo.show(e);
                            return true;
                        }
                        if (b === "light") {
                            if (typeof window.WatooAffiche !== "function") return false;
                            if (!document.getElementById("vualtoo-bar")) {
                                window.watooLoaded = true;
                                if (typeof window.WatooInitialise === "function") window.WatooInitialise();
                            } else window.watooLoaded = true;
                            if (!document.getElementById("vualtoo-bar")) return false;
                            window.WatooAffiche(e);
                            return true;
                        }
                        return false;
                    }
                    function WatooV4SyncEtSave() {
                        var s = "", old = !!window.WATOO_SUPPRESS_SAVE;
                        window.WATOO_SUPPRESS_SAVE = true;
                        try {
                            if (typeof window.WatooSyncConfigNow === "function") s = window.WatooSyncConfigNow() || "";
                        } catch (e) {
                            s = "";
                        }
                        window.WATOO_SUPPRESS_SAVE = old;
                        if (!s) s = window.WATOO_SAVE_LAST_JSON || window.WATOO_CONFIG_JSON || "";
                        if (!s) {
                            if (typeof window.WatooSetSaveError === "function") window.WatooSetSaveError("Configuration Watoo vide");
                            return "";
                        }
                        if (typeof window.WatooSaveConfigNow === "function") return window.WatooSaveConfigNow(s) || s;
                        if (typeof window.WATOO_OnConfigChange === "function") window.WATOO_OnConfigChange(s);
                        if (typeof window.WatooClickSaveButton === "function") window.WatooClickSaveButton();
                        return s;
                    }
                    function WatooV4ResetSecu() {
                        var b = WatooV4CurrentBranch(), old = !!window.WATOO_SUPPRESS_SAVE, s = "";
                        window.WATOO_RESET_SAVE_PENDING = "1";
                        window.WATOO_SUPPRESS_SAVE = true;
                        try {
                            if (b === "full" && window.Watoo) {
                                if (typeof Watoo.applyBarStyle === "function") Watoo.applyBarStyle(0);
                                if (typeof Watoo.setPanel === "function") Watoo.setPanel("texte");
                                if (typeof Watoo.fullResetSecu === "function") {
                                    Watoo.fullResetSecu(true);
                                    if (window.WATOO_SAVE_TIMER) {
                                        clearTimeout(window.WATOO_SAVE_TIMER);
                                        window.WATOO_SAVE_TIMER = null;
                                    }
                                    window.WATOO_SUPPRESS_SAVE = old;
                                    return true;
                                }
                                if (typeof Watoo.reset === "function") Watoo.reset();
                                window.WATOO_SUPPRESS_SAVE = old;
                                s = WatooV4SyncEtSave();
                                return !!s;
                            }
                            if (b === "light" && typeof window.WatooReset === "function") {
                                if (window.WatooState && window.WatooState.active === false && typeof window.WatooToggle === "function") window.WatooToggle();
                                window.WatooReset();
                                if (typeof window.WatooLightApplyBarStyle === "function") window.WatooLightApplyBarStyle(0);
                                window.WATOO_SUPPRESS_SAVE = old;
                                s = WatooV4SyncEtSave();
                                return !!s;
                            }
                            throw new Error("Branche Watoo indisponible");
                        } catch (e) {
                            window.WATOO_SUPPRESS_SAVE = old;
                            if (typeof window.WatooSetSaveError === "function") window.WatooSetSaveError(e && e.message ? e.message : String(e)); else window.WATOO_RESET_SAVE_PENDING = "0";
                            return false;
                        }
                    }
                    function WatooV4ChampActif(e) {
                        var t = e && e.target ? e.target : null;
                        return !!(t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable));
                    }
                    function WatooV4ToucheSecu(e) {
                        if (WatooV4ChampActif(e) || !e.ctrlKey || !e.altKey || !e.shiftKey) return;
                        if (e.key === "W" || e.key === "w" || e.code === "KeyW") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            WatooV4ResetSecu();
                            return;
                        }
                        if (e.key === "B" || e.key === "b" || e.code === "KeyB") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            WatooV4OpenExact(e.target);
                        }
                    }
                    function WatooV4ToucheSecuUp(e) {
                        if (WatooV4ChampActif(e) || !e.ctrlKey || !e.altKey || !e.shiftKey) return;
                        if (e.key === "B" || e.key === "b" || e.code === "KeyB") {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                        }
                    }
                    if (!window.WATOO_V4_BOOT_ORIG_PREPARE && typeof window.WatooV4PrepareOpen === "function") window.WATOO_V4_BOOT_ORIG_PREPARE = window.WatooV4PrepareOpen;
                    if (!window.WATOO_V4_BOOT_ORIG_RECEIVE && typeof window.WatooV4ReceivePayload === "function") window.WATOO_V4_BOOT_ORIG_RECEIVE = window.WatooV4ReceivePayload;
                    window.WatooV4PrepareOpen = function(src) {
                        var e = WatooV4GetSource(src), r = "";
                        if (e) window.WATOO_V4_OPENER = e;
                        if (typeof window.WATOO_V4_BOOT_ORIG_PREPARE === "function") r = window.WATOO_V4_BOOT_ORIG_PREPARE.apply(this, arguments);
                        return WatooV4CurrentBranch() || r;
                    };
                    window.WatooV4OpenLoaded = function(src) {
                        if (WatooV4OpenExact(src)) return true;
                        return WatooV4SignaleEchec("impossible d'ouvrir la barre", window.WATOO_V4_BRANCH);
                    };
                    if (typeof window.WATOO_V4_BOOT_ORIG_RECEIVE === "function") window.WatooV4ReceivePayload = function(payload) {
                        var b = window.WATOO_V4_BRANCH, r;
                        if (typeof payload !== "string" || !payload.trim()) return WatooV4EchecChargement(b, "réponse vide");
                        try {
                            r = window.WATOO_V4_BOOT_ORIG_RECEIVE.apply(this, arguments);
                        } catch (e) {
                            return WatooV4EchecChargement(b, e);
                        }
                        setTimeout(function() {
                            var t = WatooV4BarType();
                            if (t) {
                                WatooV4SetBranch(t);
                                return;
                            }
                            WatooV4EchecChargement(b, "barre absente après réception");
                        }, 0);
                        return r;
                    };
                    document.WatooV4PrepareOpen = window.WatooV4PrepareOpen;
                    document.WatooV4OpenLoaded = window.WatooV4OpenLoaded;
                    document.WatooV4ReceivePayload = window.WatooV4ReceivePayload;
                    window.WatooV4ResetSecu = WatooV4ResetSecu;
                    window.WatooV4OuvreSecu = WatooV4OpenExact;
                    window.WatooResetSecu = WatooV4ResetSecu;
                    window.WatooOuvreSecu = WatooV4OpenExact;
                    if (window.WATOO_V4_BOOTSTRAP_KEY_HANDLER) document.removeEventListener("keydown", window.WATOO_V4_BOOTSTRAP_KEY_HANDLER, true);
                    window.WATOO_V4_BOOTSTRAP_KEY_HANDLER = WatooV4ToucheSecu;
                    document.addEventListener("keydown", window.WATOO_V4_BOOTSTRAP_KEY_HANDLER, true);
                    if (window.WATOO_V4_BOOTSTRAP_KEYUP_HANDLER) document.removeEventListener("keyup", window.WATOO_V4_BOOTSTRAP_KEYUP_HANDLER, true);
                    window.WATOO_V4_BOOTSTRAP_KEYUP_HANDLER = WatooV4ToucheSecuUp;
                    document.addEventListener("keyup", window.WATOO_V4_BOOTSTRAP_KEYUP_HANDLER, true);
                    var initialType = WatooV4BarType();
                    if (initialType) WatooV4SetBranch(initialType);
                })();
                if (typeof WatooV4BootstrapReady !== "undefined") window.WatooV4BootstrapReady = WatooV4BootstrapReady;
                if (typeof WatooV4PrepareOpen !== "undefined") window.WatooV4PrepareOpen = WatooV4PrepareOpen;
                if (typeof WatooV4ReceivePayload !== "undefined") window.WatooV4ReceivePayload = WatooV4ReceivePayload;
                if (typeof WatooV4OpenLoaded !== "undefined") window.WatooV4OpenLoaded = WatooV4OpenLoaded;
                if (typeof WatooV4GetResolvedMode !== "undefined") window.WatooV4GetResolvedMode = WatooV4GetResolvedMode;
                if (typeof WatooV4GetDetectionDetails !== "undefined") window.WatooV4GetDetectionDetails = WatooV4GetDetectionDetails;
                if (typeof WatooV4ForgetPageMode !== "undefined") window.WatooV4ForgetPageMode = WatooV4ForgetPageMode;
                if (typeof WatooV4ResetSecu !== "undefined") window.WatooV4ResetSecu = WatooV4ResetSecu;
                if (typeof WatooV4OuvreSecu !== "undefined") window.WatooV4OuvreSecu = WatooV4OuvreSecu;
                if (typeof WatooResetSecu !== "undefined") window.WatooResetSecu = WatooResetSecu;
                if (typeof WatooOuvreSecu !== "undefined") window.WatooOuvreSecu = WatooOuvreSecu;
                if (typeof WatooResetSaveMessage !== "undefined") window.WatooResetSaveMessage = WatooResetSaveMessage;
                if (typeof WatooSetSaveResult !== "undefined") window.WatooSetSaveResult = WatooSetSaveResult;
                if (typeof WatooSetSaveError !== "undefined") window.WatooSetSaveError = WatooSetSaveError;
                if (typeof WatooGetSaveButton !== "undefined") window.WatooGetSaveButton = WatooGetSaveButton;
                if (typeof WatooGetSaveFunction !== "undefined") window.WatooGetSaveFunction = WatooGetSaveFunction;
                if (typeof WatooPersistCanSave !== "undefined") window.WatooPersistCanSave = WatooPersistCanSave;
                if (typeof WatooClickSaveButton !== "undefined") window.WatooClickSaveButton = WatooClickSaveButton;
                if (typeof WatooPlanSaveConfig !== "undefined") window.WatooPlanSaveConfig = WatooPlanSaveConfig;
                if (typeof WatooSyncConfigNow !== "undefined") window.WatooSyncConfigNow = WatooSyncConfigNow;
                if (typeof WatooSaveConfigNow !== "undefined") window.WatooSaveConfigNow = WatooSaveConfigNow;
                if (typeof WatooConfigAutoApply !== "undefined") window.WatooConfigAutoApply = WatooConfigAutoApply;
                if (typeof WatooBarStyleCycle !== "undefined") window.WatooBarStyleCycle = WatooBarStyleCycle;
                if (typeof WatooGetConfigJSON !== "undefined") window.WatooGetConfigJSON = WatooGetConfigJSON;
                if (typeof WatooForceConfigChange !== "undefined") window.WatooForceConfigChange = WatooForceConfigChange;
                if (typeof WatooState !== "undefined") window.WatooState = WatooState;
                if (typeof WatooV2Ready !== "undefined") window.WatooV2Ready = WatooV2Ready;
                if (typeof WatooApplyConfigJSON !== "undefined") window.WatooApplyConfigJSON = WatooApplyConfigJSON;
                if (typeof WatooInitialise !== "undefined") window.WatooInitialise = WatooInitialise;
                if (typeof WatooAffiche !== "undefined") window.WatooAffiche = WatooAffiche;
                if (typeof WatooFerme !== "undefined") window.WatooFerme = WatooFerme;
                if (typeof WatooTextPlus !== "undefined") window.WatooTextPlus = WatooTextPlus;
                if (typeof WatooTextMoins !== "undefined") window.WatooTextMoins = WatooTextMoins;
                if (typeof WatooContraste !== "undefined") window.WatooContraste = WatooContraste;
                if (typeof WatooInterligne !== "undefined") window.WatooInterligne = WatooInterligne;
                if (typeof WatooMajuscule !== "undefined") window.WatooMajuscule = WatooMajuscule;
                if (typeof WatooRegle !== "undefined") window.WatooRegle = WatooRegle;
                if (typeof WatooLigne !== "undefined") window.WatooLigne = WatooLigne;
                if (typeof WatooSetPersistActif !== "undefined") window.WatooSetPersistActif = WatooSetPersistActif;
                if (typeof WatooRefreshPersistActif !== "undefined") window.WatooRefreshPersistActif = WatooRefreshPersistActif;
                if (typeof WatooAide !== "undefined") window.WatooAide = WatooAide;
                if (typeof WatooFermeAide !== "undefined") window.WatooFermeAide = WatooFermeAide;
                if (typeof WatooReset !== "undefined") window.WatooReset = WatooReset;
                if (typeof WatooToggle !== "undefined") window.WatooToggle = WatooToggle;
                if (typeof WatooLightApplyBarStyle !== "undefined") window.WatooLightApplyBarStyle = WatooLightApplyBarStyle;
                Object.defineProperty(window, "WatooTableCellList", {
                    configurable: true,
                    enumerable: true,
                    get: function() {
                        return WatooTableCellList;
                    },
                    set: function(value) {
                        WatooTableCellList = value;
                    }
                });
                Object.defineProperty(window, "WatooTableIndex", {
                    configurable: true,
                    enumerable: true,
                    get: function() {
                        return WatooTableIndex;
                    },
                    set: function(value) {
                        WatooTableIndex = value;
                    }
                });
                Object.defineProperty(window, "WatooTableCurrent", {
                    configurable: true,
                    enumerable: true,
                    get: function() {
                        return WatooTableCurrent;
                    },
                    set: function(value) {
                        WatooTableCurrent = value;
                    }
                });
                Object.defineProperty(window, "WatooTableCurrentTable", {
                    configurable: true,
                    enumerable: true,
                    get: function() {
                        return WatooTableCurrentTable;
                    },
                    set: function(value) {
                        WatooTableCurrentTable = value;
                    }
                });
                Object.defineProperty(window, "WatooTableCurrentGroup", {
                    configurable: true,
                    enumerable: true,
                    get: function() {
                        return WatooTableCurrentGroup;
                    },
                    set: function(value) {
                        WatooTableCurrentGroup = value;
                    }
                });
                if (typeof WatooTableObserver !== "undefined") window.WatooTableObserver = WatooTableObserver;
                if (typeof WatooTableTimer !== "undefined") window.WatooTableTimer = WatooTableTimer;
                if (typeof WatooTableRaf !== "undefined") window.WatooTableRaf = WatooTableRaf;
                if (typeof WatooTablePaintRaf !== "undefined") window.WatooTablePaintRaf = WatooTablePaintRaf;
                if (typeof WatooTableGuardRaf !== "undefined") window.WatooTableGuardRaf = WatooTableGuardRaf;
                if (typeof WatooTableStructureDirty !== "undefined") window.WatooTableStructureDirty = WatooTableStructureDirty;
                if (typeof WatooTableCandidateList !== "undefined") window.WatooTableCandidateList = WatooTableCandidateList;
                if (typeof WatooTableAliasList !== "undefined") window.WatooTableAliasList = WatooTableAliasList;
                if (typeof WatooTableScrollState !== "undefined") window.WatooTableScrollState = WatooTableScrollState;
                if (typeof WatooTableSelector !== "undefined") window.WatooTableSelector = WatooTableSelector;
                if (typeof WatooTableInitAlias !== "undefined") window.WatooTableInitAlias = WatooTableInitAlias;
                if (typeof WatooTableAddTargetAlias !== "undefined") window.WatooTableAddTargetAlias = WatooTableAddTargetAlias;
                if (typeof WatooTableExcluded !== "undefined") window.WatooTableExcluded = WatooTableExcluded;
                if (typeof WatooTableRendered !== "undefined") window.WatooTableRendered = WatooTableRendered;
                if (typeof WatooTableRows !== "undefined") window.WatooTableRows = WatooTableRows;
                if (typeof WatooTableCells !== "undefined") window.WatooTableCells = WatooTableCells;
                if (typeof WatooTableCellContent !== "undefined") window.WatooTableCellContent = WatooTableCellContent;
                if (typeof WatooTableResizeCell !== "undefined") window.WatooTableResizeCell = WatooTableResizeCell;
                if (typeof WatooTableDirectCaption !== "undefined") window.WatooTableDirectCaption = WatooTableDirectCaption;
                if (typeof WatooTableHeaderCell !== "undefined") window.WatooTableHeaderCell = WatooTableHeaderCell;
                if (typeof WatooTableNestedRoot !== "undefined") window.WatooTableNestedRoot = WatooTableNestedRoot;
                if (typeof WatooTableCellWidth !== "undefined") window.WatooTableCellWidth = WatooTableCellWidth;
                if (typeof WatooTableCellLogical !== "undefined") window.WatooTableCellLogical = WatooTableCellLogical;
                if (typeof WatooTableLignePart !== "undefined") window.WatooTableLignePart = WatooTableLignePart;
                if (typeof WatooTableProfile !== "undefined") window.WatooTableProfile = WatooTableProfile;
                if (typeof WatooTableAliasMatch !== "undefined") window.WatooTableAliasMatch = WatooTableAliasMatch;
                if (typeof WatooTableAddSource !== "undefined") window.WatooTableAddSource = WatooTableAddSource;
                if (typeof WatooTableSourceFromNode !== "undefined") window.WatooTableSourceFromNode = WatooTableSourceFromNode;
                if (typeof WatooTableResolveAlias !== "undefined") window.WatooTableResolveAlias = WatooTableResolveAlias;
                if (typeof WatooTableSource !== "undefined") window.WatooTableSource = WatooTableSource;
                if (typeof WatooTableFilterNested !== "undefined") window.WatooTableFilterNested = WatooTableFilterNested;
                if (typeof WatooTableRebuild !== "undefined") window.WatooTableRebuild = WatooTableRebuild;
                if (typeof WatooTableCandidate !== "undefined") window.WatooTableCandidate = WatooTableCandidate;
                if (typeof WatooTableLigneVisible !== "undefined") window.WatooTableLigneVisible = WatooTableLigneVisible;
                if (typeof WatooTableAnalyse !== "undefined") window.WatooTableAnalyse = WatooTableAnalyse;
                if (typeof WatooTableRoots !== "undefined") window.WatooTableRoots = WatooTableRoots;
                if (typeof WatooTableEtat !== "undefined") window.WatooTableEtat = WatooTableEtat;
                if (typeof WatooTableCollect !== "undefined") window.WatooTableCollect = WatooTableCollect;
                if (typeof WatooTableEnsureButton !== "undefined") window.WatooTableEnsureButton = WatooTableEnsureButton;
                if (typeof WatooTableEnsureOverlay !== "undefined") window.WatooTableEnsureOverlay = WatooTableEnsureOverlay;
                if (typeof WatooTableSetZebraLabel !== "undefined") window.WatooTableSetZebraLabel = WatooTableSetZebraLabel;
                if (typeof WatooTableButton !== "undefined") window.WatooTableButton = WatooTableButton;
                if (typeof WatooTableHideOverlay !== "undefined") window.WatooTableHideOverlay = WatooTableHideOverlay;
                if (typeof WatooTableCaptureScroll !== "undefined") window.WatooTableCaptureScroll = WatooTableCaptureScroll;
                if (typeof WatooTableRestoreScroll !== "undefined") window.WatooTableRestoreScroll = WatooTableRestoreScroll;
                if (typeof WatooTableGuardStop !== "undefined") window.WatooTableGuardStop = WatooTableGuardStop;
                if (typeof WatooTableGuard !== "undefined") window.WatooTableGuard = WatooTableGuard;
                if (typeof WatooTableGuardStart !== "undefined") window.WatooTableGuardStart = WatooTableGuardStart;
                if (typeof WatooTableStop !== "undefined") window.WatooTableStop = WatooTableStop;
                if (typeof WatooTableSync !== "undefined") window.WatooTableSync = WatooTableSync;
                if (typeof WatooTableInViewport !== "undefined") window.WatooTableInViewport = WatooTableInViewport;
                if (typeof WatooTablePlaceOverlay !== "undefined") window.WatooTablePlaceOverlay = WatooTablePlaceOverlay;
                if (typeof WatooTablePaint !== "undefined") window.WatooTablePaint = WatooTablePaint;
                if (typeof WatooTableReveal !== "undefined") window.WatooTableReveal = WatooTableReveal;
                if (typeof WatooTableStart !== "undefined") window.WatooTableStart = WatooTableStart;
                if (typeof WatooTableReady !== "undefined") window.WatooTableReady = WatooTableReady;
                if (typeof WatooTableGo !== "undefined") window.WatooTableGo = WatooTableGo;
                if (typeof WatooTableStep !== "undefined") window.WatooTableStep = WatooTableStep;
                if (typeof WatooTableVertical !== "undefined") window.WatooTableVertical = WatooTableVertical;
                if (typeof WatooTableRefresh !== "undefined") window.WatooTableRefresh = WatooTableRefresh;
                if (typeof WatooTablePlan !== "undefined") window.WatooTablePlan = WatooTablePlan;
                if (typeof WatooTableMutationRelevant !== "undefined") window.WatooTableMutationRelevant = WatooTableMutationRelevant;
                if (typeof WatooTableMutationStructure !== "undefined") window.WatooTableMutationStructure = WatooTableMutationStructure;
                if (typeof WatooTableInstallObserver !== "undefined") window.WatooTableInstallObserver = WatooTableInstallObserver;
                if (typeof WatooTableInstall !== "undefined") window.WatooTableInstall = WatooTableInstall;
                if (typeof WatooFocusTable !== "undefined") window.WatooFocusTable = WatooFocusTable;
                if (typeof WatooARIASetChampJSON !== "undefined") window.WatooARIASetChampJSON = WatooARIASetChampJSON;
                if (typeof WatooARIAFerme !== "undefined") window.WatooARIAFerme = WatooARIAFerme;
                if (typeof WatooARIA_Diag !== "undefined") window.WatooARIA_Diag = WatooARIA_Diag;
                if (typeof WatooARIADiag !== "undefined") window.WatooARIADiag = WatooARIADiag;
                if (typeof WatooARIACopy !== "undefined") window.WatooARIACopy = WatooARIACopy;
            }
        };
    })();
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */    const READING_DEFAULTS = Object.freeze({
        rulerThickness: 1,
        rulerColor: 1,
        maskHeight: 1,
        maskColor: 0
    });
    const READING_FIELDS = Object.freeze(Object.keys(READING_DEFAULTS));
    const READING_TEXT = {
        fr: {
            ruler: "Réglages de la règle",
            mask: "Réglages du masque",
            thickness: "Épaisseur",
            height: "Hauteur",
            color: "Couleur",
            fill: "Fond de la fenêtre",
            close: "Fermer les réglages",
            colors: [ "Noir", "Bleu", "Ambre", "Blanc, repère sombre" ],
            fills: [ "Transparent", "Ambre léger", "Bleu léger", "Sépia léger" ]
        },
        en: {
            ruler: "Ruler settings",
            mask: "Mask settings",
            thickness: "Thickness",
            height: "Height",
            color: "Colour",
            fill: "Window fill",
            close: "Close settings",
            colors: [ "Black", "Blue", "Amber", "White, dark outline" ],
            fills: [ "Transparent", "Light amber", "Light blue", "Light sepia" ]
        },
        de: {
            ruler: "Leselineal einstellen",
            mask: "Lesemaske einstellen",
            thickness: "Stärke",
            height: "Höhe",
            color: "Farbe",
            fill: "Fensterfüllung",
            close: "Einstellungen schließen",
            colors: [ "Schwarz", "Blau", "Bernstein", "Weiß mit dunkler Kontur" ],
            fills: [ "Transparent", "Helles Bernstein", "Hellblau", "Helles Sepia" ]
        },
        es: {
            ruler: "Ajustes de la regla",
            mask: "Ajustes de la máscara",
            thickness: "Grosor",
            height: "Altura",
            color: "Color",
            fill: "Fondo de la ventana",
            close: "Cerrar ajustes",
            colors: [ "Negro", "Azul", "Ámbar", "Blanco con borde oscuro" ],
            fills: [ "Transparente", "Ámbar claro", "Azul claro", "Sepia claro" ]
        },
        ar: {
            ruler: "إعدادات مسطرة القراءة",
            mask: "إعدادات قناع القراءة",
            thickness: "السُمك",
            height: "الارتفاع",
            color: "اللون",
            fill: "خلفية النافذة",
            close: "إغلاق الإعدادات",
            colors: [ "أسود", "أزرق", "كهرماني", "أبيض بإطار داكن" ],
            fills: [ "شفاف", "كهرماني فاتح", "أزرق فاتح", "بني فاتح" ]
        }
    };
    const READING_FULL_THICKNESS = [ 2, 4, 6, 8 ];
    const READING_LIGHT_THICKNESS = [ 2, 5, 8, 12 ];
    const READING_MASK_HEIGHTS = [ 70, 110, 160, 220 ];
    const READING_MASK_FILLS = [ "transparent", "rgba(255, 191, 0, .12)", "rgba(0, 95, 204, .12)", "rgba(151, 109, 60, .12)" ];
    const READING_GEAR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m10 2-.6 2.5-2 .9L5 4.7 2.7 8.5l1.9 1.8-.2 2.2-2 1.7 2.2 3.9 2.5-.7 1.8 1.2.3 2.6 4.5.2.6-2.5 2-.9 2.4.7 2.3-3.8-1.9-1.8.2-2.2 2-1.7-2.2-3.9-2.5.7-1.8-1.2-.3-2.6Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3.1" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
    // This controller belongs to the Vualtoo instance, outside the native scope.
    // Its capture handlers must be registered before either native engine starts.
        function createReadingSettings(doc, hooks) {
        const win = doc.defaultView;
        let bar = null, popup = null, dimmer = null, editing = null, destroyed = false, frozen = null;
        const wheels = new Map, paddedButtons = new Map, savedStyles = new Map, inertElements = new Map, wrapped = [];
        const state = () => hooks.getState();
        const language = () => {
            const value = String(hooks.getLanguage() || "fr").toLowerCase().split(/[-_]/)[0];
            return READING_TEXT[value] ? value : "fr";
        };
        const text = () => READING_TEXT[language()];
        const preferences = () => {
            const config = hooks.getConfiguration();
            return Object.fromEntries(READING_FIELDS.map(key => [ key, Number.isInteger(config?.[key]) && config[key] >= 0 && config[key] <= 3 ? config[key] : READING_DEFAULTS[key] ]));
        };
        const aid = type => doc.getElementById(type === "mask" ? "vualtoo-reading-mask" : state().mode === "full" ? "vualtoo-reading-ruler" : "vualtoo-ruler");
        const available = type => {
            const current = state();
            return !destroyed && current.enabled && current.opened && (type === "ruler" || type === "mask" && current.mode === "full") && (current[type] ?? doc.body.classList.contains(type === "mask" ? "vualtoo-mask-active" : "vualtoo-ruler-active"));
        };
        function style(element, property, value) {
            if (!element) return;
            let saved = savedStyles.get(element);
            if (!saved) {
                saved = new Map;
                savedStyles.set(element, saved);
            }
            if (!saved.has(property)) saved.set(property, [ element.style.getPropertyValue(property), element.style.getPropertyPriority(property) ]);
            if (value === null) {
                const [original, priority] = saved.get(property);
                if (original) element.style.setProperty(property, original, priority); else element.style.removeProperty(property);
            } else element.style.setProperty(property, value, "important");
        }
        function applyAppearance() {
            const prefs = preferences(), full = state().mode === "full", ruler = aid("ruler");
            const colors = [ "#000", full ? "#005fcc" : "#0057ff", "#b36b00", "#fff" ];
            if (ruler) {
                if (full) {
                    style(ruler, "height", prefs.rulerThickness === 1 ? null : READING_FULL_THICKNESS[prefs.rulerThickness] + "px");
                    style(ruler, "background", prefs.rulerColor === 1 ? null : colors[prefs.rulerColor]);
                    style(ruler, "box-shadow", prefs.rulerColor === 3 ? "0 0 0 1px #222" : "none");
                } else {
                    style(ruler, "border-top-width", prefs.rulerThickness === 1 ? null : READING_LIGHT_THICKNESS[prefs.rulerThickness] + "px");
                    style(ruler, "border-bottom-width", "0px");
                    style(ruler, "border-top-color", prefs.rulerColor === 1 ? null : colors[prefs.rulerColor]);
                    style(ruler, "box-shadow", prefs.rulerColor === 3 ? "0 0 0 1px #222" : "none");
                }
            }
            if (full) {
                const mask = aid("mask");
                const top = state().opened ? (doc.getElementById("vualtoo-bar")?.offsetHeight || 0) + 8 : 8;
                // The native window has two 4px borders and keeps 8px below it.
                                const height = Math.min(READING_MASK_HEIGHTS[prefs.maskHeight], Math.max(0, win.innerHeight - top - 16));
                const nativeHeight = prefs.maskHeight === 1 && height === 110;
                style(mask, "height", nativeHeight ? null : height + "px");
                style(mask, "box-sizing", nativeHeight ? null : "content-box");
                style(mask, "background-color", prefs.maskColor === 0 ? null : READING_MASK_FILLS[prefs.maskColor]);
            }
        }
        function installPositionHooks() {
            if (state().mode !== "full" || !win.Watoo) return;
            for (const key of [ "positionMask", "positionRuler", "toolPositionRuler" ]) {
                const object = win.Watoo, original = object[key];
                if (typeof original !== "function" || wrapped.some(item => item.wrapper === original)) continue;
                const wrapper = function(y, ...args) {
                    applyAppearance();
                    if (frozen) y = key === "positionMask" ? frozen.mask : frozen.ruler;
                    return original.call(this, y, ...args);
                };
                object[key] = wrapper;
                wrapped.push({
                    object: object,
                    key: key,
                    original: original,
                    wrapper: wrapper
                });
            }
        }
        function padButton(button, enabled) {
            if (enabled) {
                if (!paddedButtons.has(button)) paddedButtons.set(button, [ button.style.getPropertyValue("padding-inline-end"), button.style.getPropertyPriority("padding-inline-end") ]);
                button.style.setProperty("padding-inline-end", "28px", "important");
            } else if (paddedButtons.has(button)) {
                const [value, priority] = paddedButtons.get(button);
                if (value) button.style.setProperty("padding-inline-end", value, priority); else button.style.removeProperty("padding-inline-end");
                paddedButtons.delete(button);
            }
        }
        function updateWheels() {
            if (!bar) return;
            const ids = {
                ruler: state().mode === "full" ? "vualtoo-ruler" : "vualtoo-ruler-btn",
                mask: "vualtoo-maskbtn"
            };
            for (const type of [ "ruler", "mask" ]) {
                const button = doc.getElementById(ids[type]);
                if (!button || type === "mask" && state().mode !== "full") continue;
                let wheel = wheels.get(type);
                if (!wheel) {
                    wheel = doc.createElement("button");
                    wheel.type = "button";
                    wheel.id = `vualtoo-${type}-settings`;
                    wheel.className = "vualtoo-reading-wheel";
                    wheel.dataset.vualtooReadingSettings = type;
                    wheel.dataset.vualtooUi = "";
                    wheel.setAttribute("aria-haspopup", "dialog");
                    wheel.setAttribute("aria-controls", "vualtoo-reading-settings");
                    wheel.innerHTML = READING_GEAR;
                    wheel.addEventListener("click", () => open(type));
                    bar.append(wheel);
                    wheels.set(type, wheel);
                }
                const active = !!available(type);
                padButton(button, active);
                const rect = button.getBoundingClientRect(), barRect = bar.getBoundingClientRect();
                wheel.hidden = !active || !rect.width || !rect.height || win.getComputedStyle(button).visibility === "hidden";
                wheel.disabled = !active;
                wheel.setAttribute("aria-expanded", String(editing === type));
                wheel.setAttribute("aria-label", text()[type]);
                wheel.title = text()[type];
                wheel.lang = language();
                wheel.style.top = rect.top - barRect.top + Math.max(0, (rect.height - 20) / 2) + "px";
                wheel.style.left = (language() === "ar" ? rect.left - barRect.left + 3 : rect.right - barRect.left - 23) + "px";
            }
        }
        function fieldText(key, value) {
            if (key === "rulerThickness") return (state().mode === "full" ? READING_FULL_THICKNESS : READING_LIGHT_THICKNESS)[value] + " px";
            if (key === "maskHeight") return READING_MASK_HEIGHTS[value] + " px";
            return text()[key === "rulerColor" ? "colors" : "fills"][value];
        }
        function renderPopup() {
            if (!popup) return;
            const t = text(), prefs = preferences();
            popup.dir = language() === "ar" ? "rtl" : "ltr";
            popup.lang = language();
            popup.querySelector(".vualtoo-reading-title").textContent = t[editing];
            for (const input of popup.querySelectorAll("input")) {
                const key = input.dataset.readingField;
                const label = key === "rulerThickness" ? t.thickness : key === "maskHeight" ? t.height : key === "maskColor" ? t.fill : t.color;
                popup.querySelector(`label[for="${input.id}"]`).textContent = label;
                input.value = String(prefs[key]);
                input.setAttribute("aria-valuetext", fieldText(key, prefs[key]));
                popup.querySelector(`output[for="${input.id}"]`).textContent = fieldText(key, prefs[key]);
            }
            popup.querySelector("button").setAttribute("aria-label", t.close);
            popup.querySelector("button").title = t.close;
        }
        function open(type) {
            if (![ "ruler", "mask" ].includes(type) || !available(type)) return false;
            if (popup) close(false);
            if (state().mode === "full" && typeof win.Watoo?.setPanel === "function") win.Watoo.setPanel("lecture");
            refresh();
            if (!bar) return false;
            editing = type;
            const ruler = aid("ruler"), mask = aid("mask");
            frozen = {
                ruler: ruler?.getBoundingClientRect().top,
                mask: mask ? mask.getBoundingClientRect().top + mask.getBoundingClientRect().height / 2 : undefined
            };
            dimmer = doc.createElement("div");
            dimmer.className = "vualtoo-reading-dimmer";
            dimmer.dataset.vualtooUi = "";
            dimmer.setAttribute("aria-hidden", "true");
            popup = doc.createElement("div");
            popup.id = "vualtoo-reading-settings";
            popup.dataset.vualtooUi = "";
            popup.setAttribute("role", "dialog");
            popup.setAttribute("aria-modal", "true");
            popup.setAttribute("aria-labelledby", "vualtoo-reading-settings-title");
            const title = doc.createElement("strong");
            title.id = "vualtoo-reading-settings-title";
            title.className = "vualtoo-reading-title";
            popup.append(title);
            for (const key of type === "ruler" ? [ "rulerThickness", "rulerColor" ] : [ "maskHeight", "maskColor" ]) {
                const control = doc.createElement("div");
                control.className = "vualtoo-reading-control";
                const input = doc.createElement("input");
                input.type = "range";
                input.min = "0";
                input.max = "3";
                input.step = "1";
                input.id = `vualtoo-reading-${key}`;
                input.dataset.readingField = key;
                const label = doc.createElement("label");
                label.htmlFor = input.id;
                const output = doc.createElement("output");
                output.htmlFor = input.id;
                output.setAttribute("aria-live", "polite");
                const stops = doc.createElement("div");
                stops.className = "vualtoo-reading-stops";
                stops.setAttribute("aria-hidden", "true");
                for (let i = 0; i < 4; i++) stops.append(doc.createElement("span"));
                input.addEventListener("input", () => {
                    const activePopup = popup, position = frozen;
                    hooks.onChange({
                        [key]: Number(input.value)
                    });
                    refresh();
                    if (popup === activePopup && frozen === position && position && available(type) && state().mode === "full" && type === "mask" && typeof win.Watoo?.positionMask === "function") {
                        win.Watoo.positionMask(position.mask);
                    }
                });
                control.append(label, output, input, stops);
                popup.append(control);
            }
            const closeButton = doc.createElement("button");
            closeButton.type = "button";
            closeButton.id = "vualtoo-reading-settings-close";
            closeButton.textContent = "×";
            closeButton.addEventListener("click", () => close());
            popup.append(closeButton);
            bar.append(dimmer, popup);
            bar.classList.add("vualtoo-reading-editing");
            renderPopup();
            popup.querySelector("input").focus({
                preventScroll: true
            });
            for (const child of bar.children) if (child !== popup && child !== dimmer) {
                inertElements.set(child, child.inert);
                child.inert = true;
            }
            updateWheels();
            return true;
        }
        function close(restoreFocus = true) {
            const wheel = wheels.get(editing);
            editing = null;
            frozen = null;
            for (const [element, value] of inertElements) element.inert = value;
            inertElements.clear();
            popup?.remove();
            dimmer?.remove();
            popup = null;
            dimmer = null;
            bar?.classList.remove("vualtoo-reading-editing");
            updateWheels();
            if (restoreFocus && wheel?.isConnected && !wheel.hidden) wheel.focus({
                preventScroll: true
            });
        }
        function refresh() {
            if (destroyed) return;
            const nextBar = doc.getElementById("vualtoo-bar");
            if (bar && bar !== nextBar) beforeEngineChange();
            bar = nextBar;
            if (!bar) return;
            if (editing && !available(editing)) close(false);
            applyAppearance();
            installPositionHooks();
            updateWheels();
            renderPopup();
        }
        function beforeEngineChange() {
            close(false);
            for (const item of wrapped.reverse()) if (item.object[item.key] === item.wrapper) item.object[item.key] = item.original;
            wrapped.length = 0;
            for (const [button] of paddedButtons) padButton(button, false);
            for (const [element, properties] of savedStyles) for (const [property, [value, priority]] of properties) {
                if (value) element.style.setProperty(property, value, priority); else element.style.removeProperty(property);
            }
            savedStyles.clear();
            for (const wheel of wheels.values()) wheel.remove();
            wheels.clear();
            bar = null;
        }
        const rescue = e => e.ctrlKey && e.altKey && e.shiftKey && !e.getModifierState?.("AltGraph") && (/^(b|w)$/i.test(e.key) || /^Key[BW]$/.test(e.code));
        function keydown(e) {
            if (!popup || rescue(e)) return;
            e.stopImmediatePropagation();
            if (e.key === "Escape") {
                e.preventDefault();
                close();
            } else if (e.key === "Tab") {
                e.preventDefault();
                const controls = [ ...popup.querySelectorAll("input,button") ], index = controls.indexOf(doc.activeElement);
                controls[(index + (e.shiftKey ? controls.length - 1 : 1)) % controls.length].focus({
                    preventScroll: true
                });
            }
        }
        function keyup(e) {
            if (popup && !rescue(e)) e.stopImmediatePropagation();
        }
        function blockBar(e) {
            if (popup && bar?.contains(e.target) && !popup.contains(e.target)) {
                e.preventDefault();
                e.stopImmediatePropagation();
            }
        }
        function freezeMovement(e) {
            if (popup || e.target.closest?.("[data-vualtoo-reading-settings]")) e.stopImmediatePropagation();
        }
        function focusin(e) {
            if (popup && !popup.contains(e.target)) popup.querySelector("input").focus({
                preventScroll: true
            });
        }
        const listeners = [ [ "keydown", keydown ], [ "keyup", keyup ], [ "click", blockBar ], [ "dblclick", blockBar ], [ "pointerdown", blockBar ], [ "mousedown", blockBar ], [ "mousemove", freezeMovement ], [ "pointermove", freezeMovement ], [ "touchmove", freezeMovement ], [ "focusin", focusin ] ];
        for (const [name, handler] of listeners) doc.addEventListener(name, handler, true);
        win.addEventListener("resize", refresh);
        return {
            refresh: refresh,
            open: open,
            close: close,
            isOpen: () => !!popup,
            beforeEngineChange: beforeEngineChange,
            destroy() {
                if (destroyed) return;
                beforeEngineChange();
                destroyed = true;
                for (const [name, handler] of listeners) doc.removeEventListener(name, handler, true);
                win.removeEventListener("resize", refresh);
            }
        };
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */    const commandKeys = [ [ "O", "vualtoo-switch", "toggle" ], [ "Y", "vualtoo-bar-style", "style.title" ], [ "+", "vualtoo-a-plus", "tool.zoomIn" ], [ "-", "vualtoo-a-moins", "tool.zoomOut" ], [ "G", "vualtoo-bold", "tool.bold" ], [ "P", "vualtoo-font", "tool.font" ], [ "I", "vualtoo-line", "tool.line" ], [ "U", "vualtoo-uppercase", "tool.uppercase" ], [ "M", "vualtoo-maskbtn", "tool.mask" ], [ "C", "vualtoo-column", "tool.column" ], [ "R", "ruler", "tool.ruler" ], [ "L", "zebra", "tool.zebra" ], [ "K", "vualtoo-focusbtn", "tool.focus" ], [ "D", "vualtoo-scrollbar", "tool.scroll" ], [ "V", "vualtoo-loupe", "tool.magnifier" ], [ "T", "vualtoo-table-focus", "tool.tableFocus" ], [ "H", "help", "tool.help" ], [ "N", "vualtoo-normal", "tool.normal" ], [ "X", "vualtoo-close", "tool.close" ], [ "Q", "texte", "tab.text" ], [ "A", "affichage", "tab.display" ], [ "E", "lecture", "tab.reading" ], [ "S", "navigation", "tab.navigation" ], [ "J", "outils", "tab.tools" ], [ "1", "contrast1", "tool.contrastLight" ], [ "2", "vualtoo-medium", "tool.contrastMedium" ], [ "3", "vualtoo-dark", "tool.contrastDark" ], [ "7", "image0", "images.normal" ], [ "8", "image1", "images.frame" ], [ "9", "image2", "images.filter" ] ];
    const words = {
        shortcuts: [ "Raccourcis", "Shortcuts", "Tastenkürzel", "Atajos", "الاختصارات" ],
        help: [ "Aide", "Help", "Hilfe", "Ayuda", "المساعدة" ],
        key: [ "Touches", "Keys", "Tasten", "Teclas", "المفاتيح" ],
        command: [ "Commande", "Command", "Befehl", "Comando", "الأمر" ],
        intro: [ "Les commandes agissent lorsque la barre est ouverte et la fonction disponible. Les champs de saisie et AltGr sont préservés.", "Commands work when the toolbar is open and the function is available. Text fields and AltGr are left unchanged.", "Befehle wirken bei geöffneter Leiste und verfügbarer Funktion. Eingabefelder und AltGr bleiben unverändert.", "Los comandos funcionan con la barra abierta y la función disponible. Se respetan los campos de texto y AltGr.", "تعمل الأوامر عندما يكون الشريط مفتوحا وتكون الوظيفة متاحة. لا تتأثر حقول الإدخال ومفتاح AltGr." ],
        settingsRuler: [ "Réglages de la règle (règle active)", "Ruler settings (ruler active)", "Linealeinstellungen (Lineal aktiv)", "Ajustes de la regla (regla activa)", "إعدادات المسطرة (عند تفعيلها)" ],
        settingsMask: [ "Réglages du masque (masque actif)", "Mask settings (mask active)", "Maskeneinstellungen (Maske aktiv)", "Ajustes de la máscara (máscara activa)", "إعدادات القناع (عند تفعيله)" ],
        contrast: [ "Faire défiler les contrastes", "Cycle contrast", "Kontraste durchschalten", "Alternar contrastes", "التنقل بين أوضاع التباين" ],
        images: [ "Contraste actif requis.", "Requires active contrast.", "Aktiver Kontrast erforderlich.", "Requiere un contraste activo.", "يتطلب تباينا نشطا." ],
        reopen: [ "Rouvrir la barre (secours natif)", "Reopen toolbar (native rescue)", "Leiste erneut öffnen (Notfalltaste)", "Reabrir la barra (rescate nativo)", "إعادة فتح الشريط (استعادة أصلية)" ],
        reset: [ "Réinitialiser les aides (secours)", "Reset aids (rescue)", "Hilfen zurücksetzen (Notfalltaste)", "Restablecer ayudas (rescate)", "إعادة ضبط وسائل المساعدة (استعادة)" ],
        escape: [ "Fermer la popup, l’aide ou quitter la dernière aide compatible", "Close settings, help or the last compatible aid", "Einstellungen, Hilfe oder letzte kompatible Hilfe schließen", "Cerrar los ajustes, la ayuda o la última ayuda compatible", "إغلاق الإعدادات أو المساعدة أو آخر وسيلة مساعدة متوافقة" ],
        movement: [ "Déplacement natif des aides de lecture et du parcours des tables ; les flèches règlent la jauge dans une popup.", "Native reading-aid and table movement; arrows adjust the slider inside settings.", "Native Bewegung der Lesehilfen und Tabellen; in den Einstellungen ändern Pfeiltasten den Regler.", "Movimiento nativo de las ayudas y las tablas; en los ajustes, las flechas cambian el control.", "الحركة الأصلية لوسائل القراءة والجداول؛ تضبط الأسهم شريط التمرير داخل الإعدادات." ],
        arrows: [ "Flèches", "Arrow keys", "Pfeiltasten", "Flechas", "مفاتيح الأسهم" ]
    };
    const tabNames = new Set([ "texte", "affichage", "lecture", "navigation", "outils" ]);
    const general = new Set([ "vualtoo-switch", "vualtoo-normal", "vualtoo-close", "help" ]);
    const combination = key => `Ctrl + Alt + Shift + ${key}`;
    const ariaCombination = key => `Control+Alt+Shift+${key === "+" ? "Plus" : key === "-" ? "Minus" : key}`;
    // This manager lives outside RuntimeScope so its capture listener always runs
    // before the native engines, including after a Full/Light switch.
        function installKeyboard(doc, api, hooks = {}) {
        const win = doc.defaultView;
        let destroyed = false, started = false, help = null, wasHelpOpen = false, previousFocus = null;
        const hints = new Map;
        const language = () => resolveLanguage(hooks.getLanguage?.() || doc.documentElement.lang);
        const word = key => words[key][[ "fr", "en", "de", "es", "ar" ].indexOf(language())];
        const t = key => translate(language(), key);
        const q = id => doc.getElementById(id);
        const bar = () => q("vualtoo-bar");
        const mode = () => bar()?.dataset.vualtooMode || (q("panel-texte") ? "full" : "light");
        const enabled = () => mode() === "full" ? !doc.body.classList.contains("vualtoo-disabled") : !!q("vualtoo-switch")?.classList.contains("active");
        const open = () => !!bar() && win.getComputedStyle(bar()).display !== "none";
        const settingsOpen = () => !!hooks.readingSettings?.isOpen();
        const helpOpen = () => doc.body.classList.contains("vualtoo-help-open");
        function target(id, anyImage = false) {
            if (id === "ruler") return q(mode() === "full" ? "vualtoo-ruler" : "vualtoo-ruler-btn");
            if (id === "zebra") return q(mode() === "full" ? "vualtoo-zebra" : "vualtoo-zebra-btn");
            if (id === "help") return q(mode() === "full" ? "vualtoo-aide" : "vualtoo-help-btn");
            if (tabNames.has(id)) return bar()?.querySelector(`.vualtoo-tab[data-panel="${id}"]`);
            if (id === "contrast1") return q(mode() === "full" ? "vualtoo-light" : "vualtoo-contrast");
            if (id.startsWith("image")) {
                const imageMode = id.slice(-1);
                if (anyImage) return bar()?.querySelector(`.vualtoo-img-option[id$="-${imageMode}"]`);
                return bar()?.querySelector(`.vualtoo-image-options[aria-hidden="false"] .vualtoo-img-option[id$="-${imageMode}"]`);
            }
            return q(id);
        }
        function available(element, ignorePanel = true) {
            if (!element || !bar()?.contains(element)) return false;
            for (let node = element; node; node = node.parentElement) {
                if (node.hidden || node.inert || node.disabled || node.getAttribute("aria-hidden") === "true" || node.getAttribute("aria-disabled") === "true") return false;
                const style = win.getComputedStyle(node);
                if (style.visibility === "hidden" || style.visibility === "collapse" || style.display === "none" && !(ignorePanel && node.classList.contains("vualtoo-panel"))) return false;
                if (node === bar()) break;
            }
            return true;
        }
        function exists(id) {
            const element = target(id, true);
            // Image choices remain documented before a contrast is activated. The
            // action itself still requires a genuinely available native image button.
                        return !!element && !element.hidden;
        }
        function label(id, key) {
            if (id === "vualtoo-switch") return `${t("tool.on")} / ${t("tool.off")}`;
            if (id === "vualtoo-bar-style") return translate(language(), "help.styleLabel");
            if (id === "contrast1" && mode() === "light") return word("contrast");
            return t(key);
        }
        function reveal(element) {
            const panel = element.closest(".vualtoo-panel");
            if (panel && !panel.classList.contains("active")) {
                bar().querySelector(`.vualtoo-tab[data-panel="${panel.id.slice(6)}"]`)?.click();
            }
        }
        function stripHint(title, hint) {
            const suffix = hint ? ` (${hint})` : "";
            return suffix && title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
        }
        function hint(element, display, aria) {
            if (!element) return;
            if (!hints.has(element)) hints.set(element, {
                aria: element.getAttribute("aria-keyshortcuts"),
                hint: element.getAttribute("data-vualtoo-shortcut-hint")
            });
            const base = stripHint(element.getAttribute("title") || "", element.getAttribute("data-vualtoo-shortcut-hint"));
            set(element, "data-vualtoo-shortcut-hint", display);
            set(element, "aria-keyshortcuts", aria);
            set(element, "title", `${base}${base ? " " : ""}(${display})`);
        }
        function restoreHints() {
            for (const [element, original] of hints) {
                const title = stripHint(element.getAttribute("title") || "", element.getAttribute("data-vualtoo-shortcut-hint"));
                if (title) element.setAttribute("title", title); else element.removeAttribute("title");
                for (const [name, value] of [ [ "aria-keyshortcuts", original.aria ], [ "data-vualtoo-shortcut-hint", original.hint ] ]) {
                    if (value === null) element.removeAttribute(name); else element.setAttribute(name, value);
                }
                for (const [name, value] of original.switchAttributes || []) {
                    if (value === null) element.removeAttribute(name); else element.setAttribute(name, value);
                }
            }
            hints.clear();
        }
        function set(element, name, value) {
            if (element.getAttribute(name) !== value) element.setAttribute(name, value);
        }
        function text(element, value) {
            if (element.textContent !== value) element.textContent = value;
        }
        function node(tag, id) {
            const element = doc.createElement(tag);
            if (id) element.id = id;
            return element;
        }
        function selectHelp(index, focus = false) {
            if (!help) return;
            help.selected = index;
            help.tabs.forEach((tab, position) => {
                set(tab, "aria-selected", String(position === index));
                tab.tabIndex = position === index ? 0 : -1;
                help.panels[position].hidden = position !== index;
            });
            if (focus) help.tabs[index].focus();
        }
        function ensureHelp() {
            const box = q("vualtoo-help-box"), content = q("vualtoo-help-content");
            if (!box || !content) return;
            if (help?.box === box) return;
            const tabs = node("div", "vualtoo-help-tabs");
            tabs.dataset.vualtooUi = "keyboard-help";
            set(tabs, "role", "tablist");
            const infoTab = node("button", "vualtoo-help-info-tab"), shortcutsTab = node("button", "vualtoo-help-shortcuts-tab");
            const shortcuts = node("div", "vualtoo-help-shortcuts");
            shortcuts.dataset.vualtooUi = "keyboard-help";
            const originalAttributes = [ "role", "aria-labelledby", "tabindex", "hidden" ].map(name => [ name, content.getAttribute(name) ]);
            for (const [tab, panel] of [ [ infoTab, content ], [ shortcutsTab, shortcuts ] ]) {
                tab.type = "button";
                set(tab, "role", "tab");
                set(tab, "aria-controls", panel.id);
                set(panel, "role", "tabpanel");
                set(panel, "aria-labelledby", tab.id);
                panel.tabIndex = 0;
                tabs.append(tab);
            }
            box.insertBefore(tabs, content);
            content.after(shortcuts);
            box.classList.add("vualtoo-keyboard-help");
            help = {
                box: box,
                content: content,
                tabs: [ infoTab, shortcutsTab ],
                panels: [ content, shortcuts ],
                container: tabs,
                selected: 0,
                signature: "",
                originalAttributes: originalAttributes
            };
            infoTab.addEventListener("click", () => selectHelp(0));
            shortcutsTab.addEventListener("click", () => selectHelp(1));
            selectHelp(0);
        }
        function rows() {
            const result = commandKeys.filter(([, id]) => exists(id)).map(([key, id, labelKey]) => ({
                keys: combination(key),
                label: label(id, labelKey),
                note: id.startsWith("image") ? word("images") : ""
            }));
            if (exists("ruler")) result.push({
                keys: "Ctrl + Alt + R",
                label: word("settingsRuler")
            });
            if (exists("vualtoo-maskbtn")) result.push({
                keys: "Ctrl + Alt + M",
                label: word("settingsMask")
            });
            result.push({
                keys: combination("B"),
                label: word("reopen")
            }, {
                keys: combination("W"),
                label: word("reset")
            }, {
                keys: "Escape",
                label: word("escape")
            }, {
                keys: word("arrows"),
                label: word("movement")
            });
            return result;
        }
        function refreshHelp() {
            ensureHelp();
            if (!help) return;
            const languageCode = language(), shortcuts = help.panels[1];
            text(help.tabs[0], word("help"));
            text(help.tabs[1], word("shortcuts"));
            set(help.container, "aria-label", word("help"));
            set(shortcuts, "lang", languageCode);
            set(shortcuts, "dir", languageCode === "ar" ? "rtl" : "ltr");
            const list = rows(), signature = JSON.stringify([ languageCode, mode(), list ]);
            if (help.signature !== signature) {
                help.signature = signature;
                const intro = node("p");
                intro.textContent = word("intro");
                const table = node("table"), head = node("thead"), header = node("tr"), body = node("tbody");
                for (const label of [ word("key"), word("command") ]) {
                    const cell = node("th");
                    cell.scope = "col";
                    cell.textContent = label;
                    header.append(cell);
                }
                head.append(header);
                table.append(head, body);
                for (const row of list) {
                    const tr = node("tr"), keys = node("td"), command = node("td"), key = node("kbd");
                    key.dir = "ltr";
                    key.textContent = row.keys;
                    keys.append(key);
                    command.textContent = row.label;
                    if (row.note) {
                        const note = node("small");
                        note.textContent = row.note;
                        command.append(note);
                    }
                    tr.append(keys, command);
                    body.append(tr);
                }
                shortcuts.replaceChildren(intro, table);
            }
            const visible = helpOpen();
            if (visible && !wasHelpOpen) {
                previousFocus = doc.activeElement;
                selectHelp(0, true);
            } else if (!visible && wasHelpOpen && help.box.contains(doc.activeElement)) {
                if (previousFocus?.isConnected) previousFocus.focus();
            }
            wasHelpOpen = visible;
        }
        const observer = new win.MutationObserver(records => {
            if (records.some(record => record.target === doc.body || record.target.closest?.("#vualtoo-bar,#vualtoo-help-overlay"))) refresh();
        });
        function refresh() {
            if (destroyed || !bar()) return;
            if (!started) {
                observer.observe(doc.body, {
                    subtree: true,
                    childList: true,
                    attributes: true,
                    attributeFilter: [ "class", "style", "hidden", "disabled", "data-vualtoo-mode" ]
                });
                started = true;
            }
            for (const [key, id] of commandKeys) {
                if (!exists(id)) continue;
                if (id.startsWith("image")) {
                    for (const element of bar().querySelectorAll(`.vualtoo-img-option[id$="-${id.slice(-1)}"]`)) hint(element, combination(key), ariaCombination(key));
                } else hint(target(id), combination(key), ariaCombination(key));
            }
            hint(q("vualtoo-ruler-settings"), "Ctrl + Alt + R", "Control+Alt+R");
            hint(q("vualtoo-mask-settings"), "Ctrl + Alt + M", "Control+Alt+M");
            const switchElement = q("vualtoo-switch");
            if (switchElement) {
                const record = hints.get(switchElement);
                if (!record.switchAttributes) record.switchAttributes = [ "role", "tabindex", "aria-checked" ].map(name => [ name, switchElement.getAttribute(name) ]);
                set(switchElement, "role", "switch");
                set(switchElement, "tabindex", "0");
                set(switchElement, "aria-checked", String(enabled()));
            }
            refreshHelp();
            observer.takeRecords();
        }
        function editable(event) {
            const element = event.composedPath?.().find(item => item?.nodeType === 1) || event.target;
            return !!(element?.isContentEditable || element?.closest?.('input,textarea,select,[role="textbox"],[role="combobox"]'));
        }
        function normalizedKey(event) {
            const key = event.key || "";
            if (/^[a-z]$/i.test(key)) return key.toUpperCase();
            if (/^[0-9+-]$/.test(key)) return key;
            const code = event.code || "";
            if (/^Key[A-Z]$/.test(code)) return code.slice(3);
            if (/^(Digit|Numpad)[0-9]$/.test(code)) return code.slice(-1);
            if ([ "Equal", "NumpadAdd" ].includes(code)) return "+";
            if ([ "Minus", "NumpadSubtract" ].includes(code)) return "-";
            return "";
        }
        function onKeydown(event) {
            if (destroyed || event.defaultPrevented || event.repeat || event.isComposing || event.metaKey || event.getModifierState?.("AltGraph")) return;
            const emergencyW = event.ctrlKey && event.altKey && event.shiftKey && (/^w$/i.test(event.key || "") || event.code === "KeyW");
            if (emergencyW && settingsOpen()) {
                const fromSettings = q("vualtoo-reading-settings")?.contains(event.target);
                if (fromSettings || !editable(event)) {
                    hooks.readingSettings.close();
                    // Native keyboard rescue ignores input targets, and Full contains two
                    // historic listener families. Invoke the existing rescue command once
                    // after closing settings; the original event never reaches either.
                                        event.preventDefault();
                    event.stopImmediatePropagation();
                    if (hooks.resetAids) hooks.resetAids(); else win.WatooV4ResetSecu?.();
                    return;
                }
            }
            if (editable(event)) return;
            if (helpOpen() && help && help.box.contains(event.target) && !event.ctrlKey && !event.altKey) {
                const index = help.tabs.indexOf(event.target);
                const next = event.key === "Home" && index >= 0 ? 0 : event.key === "End" && index >= 0 ? 1 : /^(ArrowLeft|ArrowRight)$/.test(event.key) && index >= 0 ? (index + 1) % 2 : undefined;
                if (next !== undefined) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    selectHelp(next, true);
                    return;
                }
                if (event.key === "Tab") {
                    const focusable = [ ...help.box.querySelectorAll("button,[tabindex]") ].filter(element => element.tabIndex >= 0 && !element.disabled && element.getClientRects().length);
                    const first = focusable[0], last = focusable.at(-1);
                    if (event.shiftKey && event.target === first || !event.shiftKey && event.target === last) {
                        event.preventDefault();
                        (event.shiftKey ? last : first)?.focus();
                    }
                    event.stopImmediatePropagation();
                    return;
                }
                if (/^Arrow(Up|Down|Left|Right)$/.test(event.key)) {
                    event.stopImmediatePropagation();
                    return;
                }
            }
            if (event.target === q("vualtoo-switch") && open() && !settingsOpen() && !helpOpen() && !event.ctrlKey && !event.altKey && [ "Enter", " " ].includes(event.key)) {
                event.preventDefault();
                event.stopImmediatePropagation();
                event.target.click();
                refresh();
                return;
            }
            if (!event.ctrlKey || !event.altKey) return;
            // The native engines accept either key or code for B/W. Reserve both,
            // including the physical W key producing Z on an AZERTY keyboard.
                        const nativeKey = event.shiftKey && (/^[bw]$/i.test(event.key || "") || [ "KeyB", "KeyW" ].includes(event.code));
            if (nativeKey) return;
            if (!open() || settingsOpen() || helpOpen() || doc.body.classList.contains("vualtoo-aria-open")) return;
            const key = normalizedKey(event);
            if (!event.shiftKey) {
                const kind = key === "R" ? "ruler" : key === "M" && mode() === "full" ? "mask" : null;
                const active = kind === "ruler" ? target("ruler")?.classList.contains("active") : kind === "mask" && q("vualtoo-maskbtn")?.classList.contains("active");
                if (!kind || !active || !enabled() || !hooks.readingSettings?.open) return;
                event.preventDefault();
                event.stopImmediatePropagation();
                hooks.readingSettings.open(kind);
                return;
            }
            const command = commandKeys.find(([candidate]) => candidate === key);
            if (!command) return;
            const id = command[1], element = target(id);
            if (!enabled() && !general.has(id) || !available(element)) return;
            reveal(element);
            if (!available(element, false)) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            element.click();
            refresh();
        }
        doc.addEventListener("keydown", onKeydown, true);
        function beforeEngineChange() {
            observer.disconnect();
            started = false;
            restoreHints();
            if (help) {
                help.container.remove();
                help.panels[1].remove();
                help.box.classList.remove("vualtoo-keyboard-help");
                for (const [name, value] of help.originalAttributes) {
                    if (value === null) help.content.removeAttribute(name); else help.content.setAttribute(name, value);
                }
            }
            help = null;
            wasHelpOpen = false;
            previousFocus = null;
        }
        return {
            refresh: refresh,
            beforeEngineChange: beforeEngineChange,
            destroy() {
                if (destroyed) return;
                destroyed = true;
                beforeEngineChange();
                doc.removeEventListener("keydown", onKeydown, true);
            }
        };
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    // Responsive behavior validated by the mobile installation experiment.
        function createMobileSupport(doc) {
        const win = doc.defaultView;
        // Capture native scheduling before reference engines install scoped wrappers.
                const requestFrame = win.requestAnimationFrame.bind(win);
        const cancelFrame = win.cancelAnimationFrame.bind(win);
        const NativeMutationObserver = win.MutationObserver;
        const NativeResizeObserver = win.ResizeObserver;
        const listeners = [];
        let destroyed = false;
        function listen(target, type, callback, options) {
            if (!target) return;
            target.addEventListener(type, callback, options);
            listeners.push([ target, type, callback, options ]);
        }
        const root = doc.documentElement;
        const narrow = win.matchMedia("(max-width: 1199px)");
        const padded = new Map;
        let bar = null, frame = 0;
        let loupeTouch = null;
        let helpBox = null, helpPanel = null, helpRail = null, helpThumb = null;
        const rootAttributes = [ "data-vualtoo-responsive", "data-vualtoo-mobile-mode", "data-vualtoo-mobile-open", "data-vualtoo-mobile-compact" ];
        const rootProperties = [ "--vualtoo-mobile-viewport-height", "--vualtoo-mobile-height" ];
        const savedAttributes = rootAttributes.map(name => [ name, root.getAttribute(name) ]);
        const savedProperties = rootProperties.map(name => [ name, root.style.getPropertyValue(name), root.style.getPropertyPriority(name) ]);
        const readingPositions = new Map;
        const readingChanges = new NativeMutationObserver(schedule);
        const readingDimensions = new NativeResizeObserver(schedule);
        let readingScroller = null;
        root.setAttribute("data-vualtoo-responsive", "");
        function schedule() {
            if (!destroyed && !frame) frame = requestFrame(update);
        }
        function style(element, property, value) {
            if (element.style.getPropertyValue(property) !== value) element.style.setProperty(property, value);
        }
        function restoreReadingPosition(element, record) {
            // Restore only the value owned by this adapter.
            if (element.style.getPropertyValue("translate") === record.applied) {
                if (record.original) element.style.setProperty("translate", record.original, record.priority); else element.style.removeProperty("translate");
            }
            if (element.style.getPropertyValue("max-height") === record.appliedMaxHeight) {
                if (record.maxHeight) element.style.setProperty("max-height", record.maxHeight, record.maxHeightPriority); else element.style.removeProperty("max-height");
            }
            readingPositions.delete(element);
        }
        function updateReadingPositions(visible, mode) {
            const body = doc.body;
            const full = mode === "full";
            const enabled = visible && !body.classList.contains("vualtoo-disabled");
            const ruler = enabled && body.classList.contains("vualtoo-ruler-active") ? doc.getElementById(full ? "vualtoo-reading-ruler" : "vualtoo-ruler") : null;
            const mask = enabled && full && body.classList.contains("vualtoo-mask-active") ? doc.getElementById("vualtoo-reading-mask") : null;
            const elements = [ ruler, mask ].filter(Boolean);
            const scroller = elements.length ? full ? body.classList.contains("vualtoo-column") && doc.getElementById("vualtoo-column-reader") || doc.querySelector("[data-vualtoo-host]") : doc.scrollingElement : null;
            let changed = scroller !== readingScroller;
            readingScroller = scroller;
            for (const [element, record] of readingPositions) if (!elements.includes(element)) {
                restoreReadingPosition(element, record);
                changed = true;
            }
            for (const element of elements) if (!readingPositions.has(element)) {
                readingPositions.set(element, {
                    original: element.style.getPropertyValue("translate"),
                    priority: element.style.getPropertyPriority("translate"),
                    applied: null,
                    center: null,
                    popup: null,
                    maxHeight: element.style.getPropertyValue("max-height"),
                    maxHeightPriority: element.style.getPropertyPriority("max-height"),
                    appliedMaxHeight: null
                });
                changed = true;
            }
            if (changed) {
                readingChanges.disconnect();
                readingDimensions.disconnect();
                for (const element of elements) {
                    readingChanges.observe(element, {
                        attributes: true,
                        attributeFilter: [ "style" ]
                    });
                    readingDimensions.observe(element);
                }
                if (scroller) readingDimensions.observe(scroller);
            }
            if (!scroller) return;
            // Full and column mode scroll their own reader; Light scrolls the doc.
            // The toolbar, help and settings panels never contribute to this progress.
                        const range = scroller.scrollHeight - scroller.clientHeight;
            const progress = range > 0 ? Math.max(0, Math.min(1, scroller.scrollTop / range)) : 0;
            const viewport = win.visualViewport;
            const top = Math.max(bar.getBoundingClientRect().bottom, viewport?.offsetTop || 0) + 8;
            const bottom = Math.max(top, (viewport?.offsetTop || 0) + (viewport?.height || win.innerHeight) - 8);
            const popup = doc.getElementById("vualtoo-reading-settings");
            for (const element of elements) {
                const record = readingPositions.get(element);
                if (element === mask) {
                    const computed = win.getComputedStyle(element);
                    const outside = computed.boxSizing === "border-box" ? 0 : parseFloat(computed.borderTopWidth) + parseFloat(computed.borderBottomWidth) + parseFloat(computed.paddingTop) + parseFloat(computed.paddingBottom);
                    const limit = Math.max(0, bottom - top - outside) + "px";
                    // The native height is based on win.innerHeight. A zoomed visual viewport
                    // can be smaller; cap its win without changing the saved preference.
                                        if (element.style.getPropertyValue("max-height") !== limit) element.style.setProperty("max-height", limit, "important");
                    record.appliedMaxHeight = element.style.getPropertyValue("max-height");
                }
                const height = element.getBoundingClientRect().height;
                let center = top + (bottom - top) * (.2 + .75 * progress);
                if (popup) {
                    if (record.popup !== popup) record.frozenCenter = record.center ?? center;
                    center = record.frozenCenter;
                }
                record.popup = popup;
                const target = Math.max(top, Math.min(bottom - height, center - height / 2));
                const nativeTop = parseFloat(win.getComputedStyle(element).top);
                if (!Number.isFinite(nativeTop)) continue;
                // Keep native positioning and settings hooks intact. Counter their pointer
                // position visually, before painting, using an independent CSS translation.
                                const translation = "0px " + Math.round((target - nativeTop) * 100) / 100 + "px";
                if (element.style.getPropertyValue("translate") !== translation) element.style.setProperty("translate", translation, "important");
                record.applied = element.style.getPropertyValue("translate");
                record.center = target + height / 2;
            }
        }
        const helpDimensions = new NativeResizeObserver(schedule);
        const helpChanges = new NativeMutationObserver(records => {
            if (records.some(record => !record.target.closest?.(".vualtoo-mobile-help-scrollbar"))) schedule();
        });
        function clearHelp() {
            helpDimensions.disconnect();
            helpChanges.disconnect();
            helpPanel?.removeEventListener("scroll", schedule);
            helpRail?.remove();
            helpBox = helpPanel = helpRail = helpThumb = null;
        }
        function helpPosition(event, grabOffset) {
            if (!helpPanel || !helpRail) return;
            const rect = helpRail.getBoundingClientRect();
            const travel = rect.height - helpThumb.offsetHeight;
            const fraction = Math.max(0, Math.min(1, (event.clientY - rect.top - grabOffset) / Math.max(1, travel)));
            helpPanel.scrollTop = fraction * (helpPanel.scrollHeight - helpPanel.clientHeight);
            schedule();
        }
        function updateHelp() {
            const box = doc.getElementById("vualtoo-help-box");
            const panel = box && [ ...box.querySelectorAll('[role="tabpanel"]') ].find(element => !element.hidden && element.getBoundingClientRect().height > 0);
            if (!narrow.matches || !doc.body.classList.contains("vualtoo-help-open") || !box || !panel) {
                clearHelp();
                return;
            }
            if (box !== helpBox) {
                clearHelp();
                helpBox = box;
                helpRail = doc.createElement("div");
                helpRail.className = "vualtoo-mobile-help-scrollbar";
                helpRail.dataset.vualtooUi = "mobile-help-scrollbar";
                helpRail.setAttribute("role", "scrollbar");
                helpRail.setAttribute("aria-orientation", "vertical");
                helpRail.tabIndex = 0;
                helpThumb = doc.createElement("div");
                helpThumb.className = "vualtoo-mobile-help-thumb";
                helpThumb.setAttribute("aria-hidden", "true");
                helpRail.append(helpThumb);
                box.append(helpRail);
                let pointer = null, grabOffset = 0;
                helpRail.addEventListener("pointerdown", event => {
                    if (event.button !== 0 || !event.isPrimary) return;
                    event.preventDefault();
                    event.stopPropagation();
                    helpRail.focus({
                        preventScroll: true
                    });
                    pointer = event.pointerId;
                    grabOffset = event.target === helpThumb ? event.clientY - helpThumb.getBoundingClientRect().top : helpThumb.offsetHeight / 2;
                    helpRail.setPointerCapture(pointer);
                    helpPosition(event, grabOffset);
                });
                helpRail.addEventListener("pointermove", event => {
                    if (pointer === event.pointerId) {
                        event.preventDefault();
                        helpPosition(event, grabOffset);
                    }
                });
                for (const type of [ "pointerup", "pointercancel", "lostpointercapture" ]) helpRail.addEventListener(type, () => {
                    pointer = null;
                });
                helpChanges.observe(box, {
                    subtree: true,
                    childList: true,
                    attributes: true,
                    attributeFilter: [ "class", "style", "hidden" ]
                });
            }
            if (panel !== helpPanel) {
                helpPanel?.removeEventListener("scroll", schedule);
                helpPanel = panel;
                helpPanel.addEventListener("scroll", schedule, {
                    passive: true
                });
                helpDimensions.disconnect();
                helpDimensions.observe(box);
                helpDimensions.observe(panel);
            }
            const range = Math.max(0, panel.scrollHeight - panel.clientHeight);
            helpRail.hidden = range <= 1;
            const language = (box.lang || root.lang || "en").toLowerCase().split("-")[0];
            const labels = {
                fr: "Défilement de l’aide",
                en: "Help scrolling",
                de: "Bildlauf der Hilfe",
                es: "Desplazamiento de la ayuda",
                ar: "تمرير المساعدة"
            };
            helpRail.setAttribute("aria-label", labels[language] || labels.en);
            helpRail.setAttribute("aria-controls", panel.id);
            helpRail.setAttribute("aria-valuemin", "0");
            helpRail.setAttribute("aria-valuemax", String(range));
            helpRail.setAttribute("aria-valuenow", String(Math.round(panel.scrollTop)));
            helpRail.setAttribute("aria-valuetext", Math.round(range ? panel.scrollTop / range * 100 : 0) + " %");
            const rect = panel.getBoundingClientRect(), parent = box.getBoundingClientRect();
            const left = win.getComputedStyle(panel).direction === "rtl" ? rect.left - parent.left + 2 : rect.right - parent.left - 26;
            style(helpRail, "left", left - box.clientLeft + "px");
            style(helpRail, "top", rect.top - parent.top - box.clientTop + "px");
            style(helpRail, "height", panel.clientHeight + "px");
            const thumbHeight = Math.min(panel.clientHeight, Math.max(44, panel.clientHeight * panel.clientHeight / Math.max(1, panel.scrollHeight)));
            style(helpThumb, "height", thumbHeight + "px");
            style(helpThumb, "top", (panel.clientHeight - thumbHeight) * (range ? panel.scrollTop / range : 0) + "px");
        }
        function padding(button, enable, wheel) {
            const property = "padding-inline-end";
            if (enable) {
                if (!padded.has(button)) padded.set(button, [ button.style.getPropertyValue(property), button.style.getPropertyPriority(property), wheel ]);
                if (button.style.getPropertyValue(property) !== "52px") button.style.setProperty(property, "52px", "important");
            } else if (padded.has(button)) {
                const [value, priority] = padded.get(button);
                // The native controller may already have restored its own padding.
                                if (button.style.getPropertyValue(property) === "52px") {
                    if (value) button.style.setProperty(property, value, priority); else button.style.removeProperty(property);
                }
                padded.delete(button);
            }
        }
        const dimensions = new NativeResizeObserver(schedule);
        const controls = new NativeMutationObserver(schedule);
        function update() {
            frame = 0;
            const next = doc.getElementById("vualtoo-bar");
            if (next !== bar) {
                bar?.removeEventListener("scroll", schedule);
                dimensions.disconnect();
                controls.disconnect();
                bar = next;
                if (bar) {
                    bar.addEventListener("scroll", schedule, {
                        passive: true
                    });
                    dimensions.observe(bar);
                    controls.observe(bar, {
                        subtree: true,
                        attributes: true,
                        childList: true,
                        attributeFilter: [ "style", "class", "hidden", "data-vualtoo-mode" ]
                    });
                }
            }
            const mode = bar?.getAttribute("data-vualtoo-mode");
            if (mode && root.getAttribute("data-vualtoo-mobile-mode") !== mode) root.setAttribute("data-vualtoo-mobile-mode", mode);
            const viewportHeight = Math.round(win.visualViewport?.height || win.innerHeight) + "px";
            if (root.style.getPropertyValue("--vualtoo-mobile-viewport-height") !== viewportHeight) root.style.setProperty("--vualtoo-mobile-viewport-height", viewportHeight);
            if (bar?.querySelector("#vualtoo-reading-settings")) bar.scrollTop = 0;
            for (const [button, record] of padded) {
                if (!narrow.matches || !button.isConnected || !record[2].isConnected || record[2].hidden) padding(button, false);
            }
            if (narrow.matches && bar) for (const wheel of bar.querySelectorAll(".vualtoo-reading-wheel:not([hidden])")) {
                const type = wheel.dataset.vualtooReadingSettings;
                const button = doc.getElementById(type === "mask" ? "vualtoo-maskbtn" : mode === "full" ? "vualtoo-ruler" : "vualtoo-ruler-btn");
                if (!button) continue;
                padding(button, true, wheel);
                const rect = button.getBoundingClientRect(), parent = bar.getBoundingClientRect();
                const top = rect.top - parent.top + bar.scrollTop + (rect.height - 44) / 2 + "px";
                const left = (win.getComputedStyle(button).direction === "rtl" ? rect.left - parent.left : rect.right - parent.left - 44) + "px";
                if (wheel.style.getPropertyValue("--vualtoo-mobile-wheel-top") !== top) wheel.style.setProperty("--vualtoo-mobile-wheel-top", top);
                if (wheel.style.getPropertyValue("--vualtoo-mobile-wheel-left") !== left) wheel.style.setProperty("--vualtoo-mobile-wheel-left", left);
            }
            const visible = narrow.matches && bar && win.getComputedStyle(bar).display !== "none";
            if (visible) {
                root.toggleAttribute("data-vualtoo-mobile-compact", bar.scrollHeight > bar.clientHeight + 1);
                const height = bar.offsetHeight + "px";
                if (root.style.getPropertyValue("--vualtoo-mobile-height") !== height) root.style.setProperty("--vualtoo-mobile-height", height);
                if (!root.hasAttribute("data-vualtoo-mobile-open")) root.setAttribute("data-vualtoo-mobile-open", "");
            } else {
                root.removeAttribute("data-vualtoo-mobile-compact");
                root.removeAttribute("data-vualtoo-mobile-open");
                root.style.removeProperty("--vualtoo-mobile-height");
            }
            updateReadingPositions(visible, mode);
            updateHelp();
        }
        function canMoveLoupe(target) {
            return narrow.matches && bar?.dataset.vualtooMode === "full" && win.Watoo?.loupeOn && !doc.body.classList.contains("vualtoo-help-open") && !doc.getElementById("vualtoo-reading-settings") && !target.closest?.("#vualtoo-bar,[data-vualtoo-ui],#vualtoo-aria-overlay,a,button,input,textarea,select,summary,[contenteditable]");
        }
        // Installed before modal and native handlers so the focused help rail
        // receives its arrow keys without changing other keyboard commands.
                listen(doc, "keydown", event => {
            if (event.target !== helpRail || !helpPanel) return;
            const actions = {
                ArrowDown: helpPanel.scrollTop + 40,
                ArrowUp: helpPanel.scrollTop - 40,
                PageDown: helpPanel.scrollTop + helpPanel.clientHeight * .9,
                PageUp: helpPanel.scrollTop - helpPanel.clientHeight * .9,
                Home: 0,
                End: helpPanel.scrollHeight
            };
            if (!(event.key in actions)) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            helpPanel.scrollTop = actions[event.key];
            schedule();
        }, true);
        // A tap generates a click only after a completed touch gesture, unlike a pan.
        // Reuse the native cell list and highlight; links and inputs retain their click.
                listen(doc, "click", event => {
            if (!narrow.matches || bar?.dataset.vualtooMode !== "light" || !win.WatooState?.tableFocus || doc.body.classList.contains("vualtoo-help-open") || doc.getElementById("vualtoo-reading-settings")) return;
            const cell = event.target.closest?.('td,th,[role="cell"],[role="gridcell"],[role="rowheader"],[role="columnheader"]');
            if (!cell || cell.closest("#vualtoo-bar,[data-vualtoo-ui]")) return;
            const index = win.WatooTableCellList?.findIndex(item => item.e === cell);
            if (index >= 0 && typeof win.WatooTableGo === "function") win.WatooTableGo(index);
        }, true);
        listen(doc, "touchstart", event => {
            loupeTouch = event.touches.length === 1 && canMoveLoupe(event.target) ? event.touches[0].identifier : null;
        }, {
            passive: true,
            capture: true
        });
        listen(doc, "touchmove", event => {
            if (loupeTouch === null || event.touches.length !== 1 || !canMoveLoupe(event.target)) {
                loupeTouch = null;
                return;
            }
            const touch = [ ...event.touches ].find(value => value.identifier === loupeTouch);
            if (!touch) return;
            if (event.cancelable) event.preventDefault();
            win.Watoo.moveLoupeTo(touch.clientX, touch.clientY);
        }, {
            passive: false,
            capture: true
        });
        for (const type of [ "touchend", "touchcancel" ]) listen(doc, type, () => {
            loupeTouch = null;
        }, {
            passive: true,
            capture: true
        });
        const bodyChanges = new NativeMutationObserver(schedule);
        bodyChanges.observe(doc.body, {
            childList: true,
            attributes: true,
            attributeFilter: [ "class" ]
        });
        listen(doc, "vualtoo-change", schedule);
        listen(doc, "scroll", schedule, {
            passive: true,
            capture: true
        });
        listen(doc, "load", schedule, {
            capture: true
        });
        listen(narrow, "change", schedule);
        listen(win, "resize", schedule);
        listen(win.visualViewport, "resize", schedule);
        listen(win.visualViewport, "scroll", schedule);
        schedule();
        function beforeEngineChange() {
            cancelFrame(frame);
            frame = 0;
            loupeTouch = null;
            bar?.removeEventListener("scroll", schedule);
            dimensions.disconnect();
            controls.disconnect();
            bar = null;
            readingChanges.disconnect();
            readingDimensions.disconnect();
            readingScroller = null;
            for (const [element, record] of readingPositions) restoreReadingPosition(element, record);
            for (const [button] of padded) padding(button, false);
            clearHelp();
            for (const name of rootAttributes.slice(1)) root.removeAttribute(name);
            root.style.removeProperty("--vualtoo-mobile-height");
        }
        return {
            refresh: schedule,
            beforeEngineChange: beforeEngineChange,
            destroy() {
                if (destroyed) return;
                destroyed = true;
                beforeEngineChange();
                bodyChanges.disconnect();
                for (const [target, type, callback, options] of listeners) target.removeEventListener(type, callback, options);
                for (const [name, value] of savedAttributes) {
                    if (value === null) root.removeAttribute(name); else root.setAttribute(name, value);
                }
                for (const [name, value, priority] of savedProperties) {
                    if (value) root.style.setProperty(name, value, priority); else root.style.removeProperty(name);
                }
            }
        };
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    // Mouse grip and optical alignment for the native Full magnifier.
        function createMagnifierPointer(doc) {
        const win = doc.defaultView, engine = win.Watoo;
        const originals = {
            paintLoupe: engine.paintLoupe,
            moveLoupeTo: engine.moveLoupeTo,
            disableLoupe: engine.disableLoupe
        };
        let mouse = false, pointerType = "mouse", touchUntil = 0;
        function setMouse(active) {
            mouse = active;
            doc.body.classList.toggle("vualtoo-loupe-mouse", active && engine.loupeOn);
        }
        function pointer(event) {
            pointerType = event.pointerType;
            if (pointerType !== "mouse") setMouse(false);
        }
        function touch() {
            pointerType = "touch";
            // Older browsers may synthesize mousemove after touch without identifying it.
                        touchUntil = win.Date.now() + 800;
            setMouse(false);
        }
        function move(event) {
            const fromMouse = !event.sourceCapabilities?.firesTouchEvents && (win.PointerEvent ? pointerType === "mouse" : win.Date.now() >= touchUntil);
            setMouse(fromMouse && engine.loupeOn);
        }
        engine.paintLoupe = function(...args) {
            const result = originals.paintLoupe.apply(this, args);
            if (!mouse || !engine.loupeOn) return result;
            const frame = doc.getElementById("vualtoo-magnifier");
            const content = doc.getElementById("vualtoo-magnifier-content"), root = engine.loupeRootNode();
            if (!frame || !content || !root) return result;
            const rect = frame.getBoundingClientRect();
            const x = Math.max(0, Math.min(win.innerWidth - rect.width, engine.pendingX - rect.width - 14));
            const y = Math.max(0, Math.min(win.innerHeight - rect.height, engine.pendingY - rect.height - 14));
            frame.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0)";
            // Magnify the area covered by the lens, rather than the handle's location.
            // Use the inner viewport so the border does not shift the optical center.
                        const rr = root.getBoundingClientRect(), scale = engine.loupeScale || 1.8;
            const halfWidth = frame.clientWidth / 2, halfHeight = frame.clientHeight / 2;
            const centerX = Math.round(x) + frame.clientLeft + halfWidth;
            const centerY = Math.round(y) + frame.clientTop + halfHeight;
            const sourceX = centerX - rr.left + root.scrollLeft;
            const sourceY = centerY - rr.top + root.scrollTop;
            content.style.transform = "translate3d(" + (halfWidth - sourceX * scale) + "px," + (halfHeight - sourceY * scale) + "px,0) scale(" + scale + ")";
            return result;
        };
        engine.moveLoupeTo = function(...args) {
            // Touch and keyboard share the native move-to path.
            setMouse(false);
            return originals.moveLoupeTo.apply(this, args);
        };
        engine.disableLoupe = function(...args) {
            setMouse(false);
            return originals.disableLoupe.apply(this, args);
        };
        doc.addEventListener("pointermove", pointer, true);
        doc.addEventListener("pointerdown", pointer, true);
        for (const type of [ "touchstart", "touchend", "touchcancel" ]) doc.addEventListener(type, touch, {
            passive: true,
            capture: true
        });
        doc.addEventListener("mousemove", move, true);
        return {
            destroy() {
                setMouse(false);
                doc.removeEventListener("pointermove", pointer, true);
                doc.removeEventListener("pointerdown", pointer, true);
                for (const type of [ "touchstart", "touchend", "touchcancel" ]) doc.removeEventListener(type, touch, true);
                doc.removeEventListener("mousemove", move, true);
                for (const [name, original] of Object.entries(originals)) engine[name] = original;
            }
        };
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */    function validationError(code, field = "") {
        const error = new TypeError(code + (field ? ": " + field : ""));
        error.code = "errors." + code;
        error.field = field;
        return error;
    }
    function formatError(language, error) {
        const key = error?.code?.startsWith("errors.") ? error.code : error?.name === "SyntaxError" ? "errors.invalidJSON" : "errors.unexpected";
        return translate(language, key, {
            field: error?.field || ""
        });
    }
    const CONFIGURATION_SCHEMA = "VUALTOO_CONFIGURATION_V1";
    const STORAGE_KEY = "vualtoo:configuration:v2";
    const configurationDefaults = {
        enabled: true,
        barStyle: 0,
        zoom: 0,
        contrast: "normal",
        imageMode: 0,
        bold: false,
        font: false,
        line: false,
        uppercase: false,
        mask: false,
        column: false,
        focus: false,
        scrollbar: false,
        ruler: false,
        zebra: false,
        loupe: false,
        tab: "texte",
        ...READING_DEFAULTS
    };
    function parseConfiguration(value) {
        let parsed;
        try {
            parsed = typeof value === "string" ? JSON.parse(value) : value;
        } catch {
            throw validationError("invalidJSON");
        }
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw validationError("object");
        const allowed = new Set([ "schema", "schemaVersion", "mode", ...Object.keys(configurationDefaults) ]);
        for (const key of Object.keys(parsed)) if (!allowed.has(key)) throw validationError("unknownConfigurationKey", key);
        if (parsed.schema !== undefined && parsed.schema !== CONFIGURATION_SCHEMA) throw validationError("schema");
        if (parsed.schemaVersion !== undefined && parsed.schemaVersion !== 1) throw validationError("configurationVersion");
        if (parsed.mode !== undefined && ![ "light", "full" ].includes(parsed.mode)) throw validationError("mode");
        for (const [key, base] of Object.entries(configurationDefaults)) {
            if (parsed[key] === undefined) continue;
            const v = parsed[key];
            if (typeof base === "boolean" && typeof v !== "boolean") throw validationError("boolean", key);
            if (key === "zoom" && (!Number.isInteger(v) || v < -2 || v > 5)) throw validationError("zoom");
            if ([ "barStyle", "imageMode" ].includes(key) && ![ 0, 1, 2 ].includes(v)) throw validationError("value", key);
            if (READING_FIELDS.includes(key) && ![ 0, 1, 2, 3 ].includes(v)) throw validationError("value", key);
            if (key === "contrast" && ![ "normal", "light", "medium", "dark" ].includes(v)) throw validationError("value", key);
            if (key === "tab" && ![ "texte", "affichage", "lecture", "navigation", "outils" ].includes(v)) throw validationError("tab");
        }
        return {
            ...parsed
        };
    }
    function canonicalConfiguration(native, mode) {
        const result = {
            schema: CONFIGURATION_SCHEMA,
            schemaVersion: 1,
            mode: mode
        };
        for (const [key, fallback] of Object.entries(configurationDefaults)) result[key] = native[key] ?? fallback;
        if (!result.contrast) result.contrast = "normal";
        return result;
    }
    function runtimeConfiguration(value) {
        const native = {
            ...value
        };
        for (const key of READING_FIELDS) delete native[key];
        return {
            ...native,
            contrast: value.contrast === "normal" ? "" : value.contrast,
            contrastLevel: {
                normal: 0,
                light: 1,
                medium: 3,
                dark: 2
            }[value.contrast] ?? 0
        };
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    // Translation proposals. Linguistic acceptance remains a separate human review.
        const supportedLanguages = Object.freeze([ "fr", "en", "de", "es", "ar" ]);
    // Rows always follow supportedLanguages, including the complete help content.
        const messages = {
        "settings.title": [ "Paramètres de Vualtoo", "Vualtoo settings", "Vualtoo-Einstellungen", "Ajustes de Vualtoo", "إعدادات Vualtoo" ],
        "settings.close": [ "Fermer les paramètres", "Close settings", "Einstellungen schließen", "Cerrar los ajustes", "إغلاق الإعدادات" ],
        "settings.mode": [ "Mode", "Mode", "Modus", "Modo", "الوضع" ],
        "settings.light": [ "Barre simple (Light)", "Simple toolbar (Light)", "Einfache Leiste (Light)", "Barra sencilla (Light)", "الشريط البسيط (Light)" ],
        "settings.full": [ "Barre complète (Full)", "Complete toolbar (Full)", "Vollständige Leiste (Full)", "Barra completa (Full)", "الشريط الكامل (Full)" ],
        "settings.persistence": [ "Persistance", "Persistence", "Speicherung", "Persistencia", "حفظ الإعدادات" ],
        "settings.yes": [ "Oui", "Yes", "Ja", "Sí", "نعم" ],
        "settings.no": [ "Non", "No", "Nein", "No", "لا" ],
        "settings.configuration": [ "Configuration", "Configuration", "Konfiguration", "Configuración", "التهيئة" ],
        "settings.options": [ "Options", "Options", "Optionen", "Opciones", "الخيارات" ],
        "settings.applyConfiguration": [ "Appliquer la configuration", "Apply configuration", "Konfiguration anwenden", "Aplicar la configuración", "تطبيق التهيئة" ],
        "settings.applyOptions": [ "Appliquer les options", "Apply options", "Optionen anwenden", "Aplicar las opciones", "تطبيق الخيارات" ],
        "settings.copyOptions": [ "Copier les options", "Copy options", "Optionen kopieren", "Copiar las opciones", "نسخ الخيارات" ],
        "settings.copied": [ "Options copiées.", "Options copied.", "Optionen kopiert.", "Opciones copiadas.", "تم نسخ الخيارات." ],
        "settings.error": [ "Erreur : {detail}", "Error: {detail}", "Fehler: {detail}", "Error: {detail}", "خطأ: {detail}" ],
        "errors.invalidJSON": [ "Le texte JSON est invalide.", "The JSON text is invalid.", "Der JSON-Text ist ungültig.", "El texto JSON no es válido.", "نص JSON غير صالح." ],
        "errors.object": [ "Un objet JSON est requis.", "A JSON object is required.", "Ein JSON-Objekt ist erforderlich.", "Se requiere un objeto JSON.", "يلزم كائن JSON." ],
        "errors.unknownConfigurationKey": [ "Clé de configuration inconnue : {field}.", "Unknown configuration key: {field}.", "Unbekannter Konfigurationsschlüssel: {field}.", "Clave de configuración desconocida: {field}.", "مفتاح تهيئة غير معروف: {field}." ],
        "errors.schema": [ "Le schéma de configuration n’est pas pris en charge.", "The configuration schema is not supported.", "Das Konfigurationsschema wird nicht unterstützt.", "El esquema de configuración no es compatible.", "مخطط التهيئة غير مدعوم." ],
        "errors.configurationVersion": [ "La version de configuration n’est pas prise en charge.", "The configuration version is not supported.", "Die Konfigurationsversion wird nicht unterstützt.", "La versión de configuración no es compatible.", "إصدار التهيئة غير مدعوم." ],
        "errors.mode": [ "Mode invalide : auto, light ou full dans les options ; light ou full dans la configuration résolue.", "Invalid mode: auto, light or full in options; light or full in resolved configuration.", "Ungültiger Modus: auto, light oder full in Optionen; light oder full in der aufgelösten Konfiguration.", "Modo no válido: auto, light o full en las opciones; light o full en la configuración resuelta.", "وضع غير صالح: auto أو light أو full في الخيارات؛ وlight أو full في الإعدادات المحسومة." ],
        "errors.boolean": [ "La valeur de {field} doit être un booléen.", "The value of {field} must be a boolean.", "Der Wert von {field} muss ein boolescher Wert sein.", "El valor de {field} debe ser booleano.", "يجب أن تكون قيمة {field} منطقية." ],
        "errors.zoom": [ "Le zoom du texte doit être un entier compris entre -2 et 5.", "Text zoom must be an integer between -2 and 5.", "Der Textzoom muss eine ganze Zahl zwischen -2 und 5 sein.", "El zoom del texto debe ser un entero entre -2 y 5.", "يجب أن يكون تكبير النص عددا صحيحا بين -2 و5." ],
        "errors.value": [ "La valeur de {field} est invalide.", "The value of {field} is invalid.", "Der Wert von {field} ist ungültig.", "El valor de {field} no es válido.", "قيمة {field} غير صالحة." ],
        "errors.tab": [ "L’onglet indiqué est invalide.", "The specified tab is invalid.", "Die angegebene Registerkarte ist ungültig.", "La pestaña indicada no es válida.", "علامة التبويب المحددة غير صالحة." ],
        "errors.language": [ "La langue doit être une chaîne de caractères.", "The language must be a string.", "Die Sprache muss eine Zeichenfolge sein.", "El idioma debe ser una cadena de texto.", "يجب أن تكون اللغة سلسلة نصية." ],
        "errors.persistence": [ "La persistance doit être un booléen.", "Persistence must be a boolean.", "Die Speicherung muss ein boolescher Wert sein.", "La persistencia debe ser un valor booleano.", "يجب أن يكون خيار حفظ الإعدادات قيمة منطقية." ],
        "errors.edition": [ "L’édition est incompatible. Chargez le fichier Vualtoo correspondant à l’édition demandée.", "The edition is incompatible. Load the Vualtoo bundle for the requested edition.", "Die Edition ist nicht kompatibel. Laden Sie das Vualtoo-Paket für die gewünschte Edition.", "La edición es incompatible. Cargue el paquete Vualtoo de la edición solicitada.", "الإصدار غير متوافق. حمل حزمة Vualtoo المطابقة للإصدار المطلوب." ],
        "errors.callback": [ "Le rappel de changement de configuration doit être une fonction.", "The configuration change callback must be a function.", "Die Rückruffunktion für Konfigurationsänderungen muss eine Funktion sein.", "La devolución de llamada de cambio de configuración debe ser una función.", "يجب أن يكون رد نداء تغيير التهيئة دالة." ],
        "errors.unknownOption": [ "Option inconnue : {field}.", "Unknown option: {field}.", "Unbekannte Option: {field}.", "Opción desconocida: {field}.", "خيار غير معروف: {field}." ],
        "errors.unexpected": [ "Une erreur inattendue est survenue.", "An unexpected error occurred.", "Ein unerwarteter Fehler ist aufgetreten.", "Se ha producido un error inesperado.", "حدث خطأ غير متوقع." ],
        "launcher.open": [ "Ouvrir Vualtoo", "Open Vualtoo", "Vualtoo öffnen", "Abrir Vualtoo", "فتح Vualtoo" ],
        "launcher.settings": [ "Paramètres Vualtoo", "Vualtoo settings", "Vualtoo-Einstellungen", "Ajustes de Vualtoo", "إعدادات Vualtoo" ],
        "edition.title": [ "Banc de test {name}", "{name} test bench", "{name}-Testumgebung", "Banco de pruebas {name}", "بيئة اختبار {name}" ],
        "uwt.noAria.name": [ "Sans ARIA", "Without ARIA", "Ohne ARIA", "Sin ARIA", "بدون ARIA" ],
        "uwt.noAria.nav": [ "Section 17 : Sans ARIA", "Section 17: Without ARIA", "Abschnitt 17: Ohne ARIA", "Sección 17: Sin ARIA", "القسم 17: بدون ARIA" ],
        "uwt.noAria.title": [ "Section 17 — Sans ARIA", "Section 17 — Without ARIA", "Abschnitt 17 — Ohne ARIA", "Sección 17 — Sin ARIA", "القسم 17 — بدون ARIA" ],
        "uwt.noAria.kicker": [ "Section 17", "Section 17", "Abschnitt 17", "Sección 17", "القسم 17" ],
        "uwt.noAria.intro": [ "Comparer des anomalies HTML avec des témoins natifs, sans attribut ARIA dans la zone de test.", "Compare HTML defects with native reference examples, with no ARIA attributes in the test area.", "HTML-Mängel mit nativen Referenzbeispielen vergleichen, ohne ARIA-Attribute im Testbereich.", "Comparar anomalías HTML con ejemplos nativos de referencia, sin atributos ARIA en la zona de prueba.", "مقارنة عيوب HTML بأمثلة مرجعية أصلية، بدون سمات ARIA في منطقة الاختبار." ],
        "uwt.noAria.zone": [ "Zone HTML sans ARIA", "HTML test area without ARIA", "HTML-Testbereich ohne ARIA", "Zona HTML sin ARIA", "منطقة اختبار HTML بدون ARIA" ],
        "uwt.noAria.instruction": [ "Ouvrir une barre puis exécuter VUALTOO_ARIA_Diag() dans la console du navigateur pour observer les éléments hôtes. Les anomalies intentionnelles restent dans le document.", "Open a toolbar, then execute VUALTOO_ARIA_Diag() in the browser console to inspect host elements. Intentional defects remain in the document.", "Eine Leiste öffnen und VUALTOO_ARIA_Diag() in der Browserkonsole ausführen, um Seitenelemente zu untersuchen. Absichtliche Mängel bleiben im Dokument.", "Abra una barra y ejecute VUALTOO_ARIA_Diag() en la consola del navegador para observar los elementos de la página. Las anomalías intencionales permanecen en el documento.", "افتح شريطا ثم نفذ VUALTOO_ARIA_Diag() في وحدة تحكم المتصفح لفحص عناصر الصفحة. تبقى العيوب المقصودة في المستند." ],
        "uwt.noAria.imperfect": [ "Anomalies intentionnelles", "Intentional defects", "Absichtliche Mängel", "Anomalías intencionales", "عيوب مقصودة" ],
        "uwt.noAria.emptyButton": [ "Bouton sans texte ni nom accessible :", "Button without text or an accessible name:", "Schaltfläche ohne Text oder zugänglichen Namen:", "Botón sin texto ni nombre accesible:", "زر بدون نص أو اسم ميسر:" ],
        "uwt.noAria.unlabelledInput": [ "Champ texte sans libellé associé :", "Text field without an associated label:", "Textfeld ohne zugeordnete Beschriftung:", "Campo de texto sin etiqueta asociada:", "حقل نص بدون تسمية مرتبطة:" ],
        "uwt.noAria.clickable": [ "Action cliquable non accessible au clavier", "Clickable action unavailable from the keyboard", "Anklickbare Aktion ohne Tastaturzugang", "Acción pulsable sin acceso por teclado", "إجراء قابل للنقر غير متاح من لوحة المفاتيح" ],
        "uwt.noAria.missingAlt": [ "Image sans alternative textuelle :", "Image without a text alternative:", "Bild ohne Textalternative:", "Imagen sin alternativa textual:", "صورة بدون بديل نصي:" ],
        "uwt.noAria.observe": [ "Observer les recommandations disponibles sans confondre leur absence avec un verdict de conformité.", "Inspect the available recommendations; their absence does not establish conformance.", "Verfügbare Empfehlungen prüfen; ihr Fehlen belegt keine Konformität.", "Observar las recomendaciones disponibles; su ausencia no demuestra conformidad.", "افحص التوصيات المتاحة؛ غيابها لا يثبت المطابقة." ],
        "uwt.noAria.reference": [ "Témoins HTML natifs", "Native HTML reference examples", "Native HTML-Referenzbeispiele", "Ejemplos HTML nativos de referencia", "أمثلة HTML أصلية مرجعية" ],
        "uwt.noAria.namedButton": [ "Bouton avec un texte visible", "Button with visible text", "Schaltfläche mit sichtbarem Text", "Botón con texto visible", "زر بنص ظاهر" ],
        "uwt.noAria.label": [ "Champ avec un libellé natif", "Field with a native label", "Feld mit nativer Beschriftung", "Campo con etiqueta nativa", "حقل بتسمية أصلية" ],
        "uwt.noAria.alt": [ "Cercle blanc sur fond bleu", "White circle on a blue background", "Weißer Kreis auf blauem Hintergrund", "Círculo blanco sobre fondo azul", "دائرة بيضاء على خلفية زرقاء" ],
        "uwt.noAria.native": [ "Le texte du bouton, l’élément label et l’attribut alt fournissent les noms sans ajouter d’attribut ARIA.", "Button text, the label element and the alt attribute provide names without adding ARIA attributes.", "Schaltflächentext, label-Element und alt-Attribut liefern Namen ohne zusätzliche ARIA-Attribute.", "El texto del botón, el elemento label y el atributo alt proporcionan nombres sin añadir atributos ARIA.", "يوفر نص الزر وعنصر label وسمة alt الأسماء بدون إضافة سمات ARIA." ],
        "status.saved": [ "Configuration enregistrée.", "Configuration saved.", "Konfiguration gespeichert.", "Configuración guardada.", "تم حفظ التهيئة." ],
        "status.unavailable": [ "Persistance indisponible.", "Persistence unavailable.", "Speicherung nicht verfügbar.", "Persistencia no disponible.", "حفظ الإعدادات غير متاح." ],
        "tab.text": [ "Texte", "Text", "Text", "Texto", "النص" ],
        "tab.display": [ "Affichage", "Display", "Anzeige", "Visualización", "العرض" ],
        "tab.reading": [ "Lecture", "Reading", "Lesen", "Lectura", "القراءة" ],
        "tab.navigation": [ "Navigation", "Navigation", "Navigation", "Navegación", "التنقل" ],
        "tab.tools": [ "Outils", "Tools", "Werkzeuge", "Herramientas", "الأدوات" ],
        "tab.active": [ "Onglet {label} : fonctions actives", "{label} tab: active functions", "Registerkarte {label}: Funktionen aktiv", "Pestaña {label}: funciones activas", "علامة تبويب {label}: وظائف مفعلة" ],
        "tab.inactive": [ "Onglet {label} : aucune fonction active", "{label} tab: no active functions", "Registerkarte {label}: keine Funktionen aktiv", "Pestaña {label}: ninguna función activa", "علامة تبويب {label}: لا وظائف مفعلة" ],
        "tool.on": [ "Oui", "On", "Ein", "Sí", "نعم" ],
        "tool.off": [ "Non", "Off", "Aus", "No", "لا" ],
        "tool.toggleOn": [ "Désactiver les aides {brand}", "Disable {brand} aids", "{brand}-Hilfen deaktivieren", "Desactivar las ayudas de {brand}", "تعطيل وسائل المساعدة في {brand}" ],
        "tool.toggleOff": [ "Activer les aides {brand}", "Enable {brand} aids", "{brand}-Hilfen aktivieren", "Activar las ayudas de {brand}", "تفعيل وسائل المساعدة في {brand}" ],
        "tool.normal": [ "Normale", "Reset", "Zurücksetzen", "Restablecer", "إعادة الضبط" ],
        "tool.help": [ "Aide", "Help", "Hilfe", "Ayuda", "المساعدة" ],
        "tool.close": [ "Fermer la barre {brand}", "Close the {brand} toolbar", "{brand}-Werkzeugleiste schließen", "Cerrar la barra de {brand}", "إغلاق شريط {brand}" ],
        "tool.helpClose": [ "Fermer", "Close", "Schließen", "Cerrar", "إغلاق" ],
        "tool.helpTitle": [ "Aide {brand}", "{brand} help", "{brand}-Hilfe", "Ayuda de {brand}", "مساعدة {brand}" ],
        "tool.zoomIn": [ "Agrandir le texte", "Increase text size", "Text vergrößern", "Aumentar el texto", "تكبير النص" ],
        "tool.zoomOut": [ "Réduire le texte", "Decrease text size", "Text verkleinern", "Reducir el texto", "تصغير النص" ],
        "tool.bold": [ "Gras", "Bold", "Fettdruck", "Negrita", "نص عريض" ],
        "tool.font": [ "Police", "Font", "Schriftart", "Fuente", "الخط" ],
        "tool.line": [ "Interligne", "Line spacing", "Zeilenabstand", "Interlineado", "تباعد الأسطر" ],
        "tool.uppercase": [ "Majuscules", "Uppercase", "Großbuchstaben", "Mayúsculas", "أحرف كبيرة" ],
        "tool.contrast": [ "Contraste", "Contrast", "Kontrast", "Contraste", "التباين" ],
        "tool.contrastNormal": [ "Contraste normal", "Normal contrast", "Normaler Kontrast", "Contraste normal", "التباين العادي" ],
        "tool.contrastLight": [ "Contraste clair", "Light contrast", "Heller Kontrast", "Contraste claro", "تباين فاتح" ],
        "tool.contrastMedium": [ "Contraste intermédiaire", "Medium contrast", "Mittlerer Kontrast", "Contraste intermedio", "تباين متوسط" ],
        "tool.contrastDark": [ "Contraste sombre", "Dark contrast", "Dunkler Kontrast", "Contraste oscuro", "تباين داكن" ],
        "tool.contrastLightActive": [ "Contraste clair actif", "Light contrast active", "Heller Kontrast aktiv", "Contraste claro activo", "التباين الفاتح مفعل" ],
        "tool.contrastMediumActive": [ "Contraste intermédiaire actif", "Medium contrast active", "Mittlerer Kontrast aktiv", "Contraste intermedio activo", "التباين المتوسط مفعل" ],
        "tool.contrastDarkActive": [ "Contraste sombre actif", "Dark contrast active", "Dunkler Kontrast aktiv", "Contraste oscuro activo", "التباين الداكن مفعل" ],
        "tool.ruler": [ "Règle lecture", "Reading ruler", "Lesehilfe", "Regla de lectura", "مسطرة القراءة" ],
        "tool.zebra": [ "Lignes alternées", "Alternating lines", "Wechselnde Zeilen", "Líneas alternas", "أسطر متناوبة" ],
        "tool.zebraShort": [ "Lignes alt.", "Alt. lines", "Wechselz.", "Líneas alt.", "أسطر متناوبة" ],
        "tool.mask": [ "Masque lecture", "Reading mask", "Lesemaske", "Máscara de lectura", "قناع القراءة" ],
        "tool.column": [ "Colonne", "Columns", "Spalten", "Columnas", "أعمدة" ],
        "tool.focus": [ "Focus clavier", "Keyboard focus", "Tastaturfokus", "Foco de teclado", "تركيز لوحة المفاتيح" ],
        "tool.scroll": [ "Défilement", "Scrolling", "Bildlauf", "Desplazamiento", "التمرير" ],
        "tool.magnifier": [ "Loupe", "Magnifier", "Lupe", "Lupa", "العدسة المكبرة" ],
        "tool.tableFocus": [ "Focus table", "Table focus", "Tabellenfokus", "Foco de tabla", "تتبع خلايا الجدول" ],
        "tool.tableUnavailable": [ "Focus table indisponible", "Table focus unavailable", "Tabellenfokus nicht verfügbar", "Foco de tabla no disponible", "تتبع خلايا الجدول غير متاح" ],
        "tool.noContent": [ "Aucun contenu lisible détecté.", "No readable content detected.", "Keine lesbaren Inhalte erkannt.", "No se ha detectado contenido legible.", "لم يتم اكتشاف محتوى قابل للقراءة." ],
        "style.title": [ "Style de barre {brand} : {style}", "{brand} toolbar style: {style}", "Stil der {brand}-Werkzeugleiste: {style}", "Estilo de la barra de {brand}: {style}", "نمط شريط {brand}: {style}" ],
        "style.standard": [ "standard", "standard", "Standard", "estándar", "قياسي" ],
        "style.readable": [ "lisible", "readable", "gut lesbar", "legible", "واضح" ],
        "style.white": [ "blanc", "white", "weiß", "blanco", "أبيض" ],
        "images.title": [ "Options Images", "Image options", "Bildoptionen", "Opciones de imágenes", "خيارات الصور" ],
        "images.normal": [ "Images normales", "Normal images", "Normale Bilder", "Imágenes normales", "صور عادية" ],
        "images.frame": [ "Cadre image", "Image frame", "Bildrahmen", "Marco de imagen", "إطار الصورة" ],
        "images.filter": [ "Filtre léger", "Light filter", "Leichter Filter", "Filtro suave", "مرشح خفيف" ],
        "persistence.active": [ "Persistance active", "Persistence enabled", "Speicherung aktiviert", "Persistencia activada", "حفظ الإعدادات مفعل" ],
        "aria.title": [ "Diagnostic ARIA {brand}", "{brand} ARIA diagnostic", "{brand}-ARIA-Diagnose", "Diagnóstico ARIA de {brand}", "تشخيص ARIA في {brand}" ],
        "aria.copy": [ "Copier le diagnostic", "Copy diagnostic", "Diagnose kopieren", "Copiar el diagnóstico", "نسخ التشخيص" ],
        "aria.copied": [ "Diagnostic copié", "Diagnostic copied", "Diagnose kopiert", "Diagnóstico copiado", "تم نسخ التشخيص" ],
        "aria.manualCopy": [ "Copie manuelle nécessaire", "Manual copying required", "Manuelles Kopieren erforderlich", "Se requiere copia manual", "يلزم النسخ اليدوي" ],
        "aria.noCopy": [ "Aucun diagnostic à copier", "No diagnostic to copy", "Keine Diagnose zum Kopieren", "No hay diagnóstico que copiar", "لا يوجد تشخيص لنسخه" ],
        "aria.date": [ "Date", "Date", "Datum", "Fecha", "التاريخ" ],
        "aria.page": [ "Page", "Page", "Seite", "Página", "الصفحة" ],
        "aria.ajax": [ "Fonction AJAX", "AJAX function", "AJAX-Funktion", "Función AJAX", "دالة AJAX" ],
        "aria.fields": [ "Éléments HTML inventoriés", "Inventoried HTML elements", "Erfasste HTML-Elemente", "Elementos HTML inventariados", "عناصر HTML المفحوصة" ],
        "aria.total": [ "Total", "Total", "Gesamt", "Total", "المجموع" ],
        "aria.console": [ "Console", "Console", "Konsole", "Consola", "وحدة التحكم" ],
        "aria.consoleHelp": [ "consulter aussi la console du navigateur pour le tableau détaillé.", "also check the browser console for the detailed table.", "Die ausführliche Tabelle finden Sie auch in der Browserkonsole.", "consulte también la consola del navegador para ver la tabla detallada.", "راجع أيضا وحدة تحكم المتصفح للاطلاع على الجدول التفصيلي." ],
        "aria.noFields": [ "Aucun élément HTML hôte à inventorier.", "No host HTML elements to inventory.", "Keine HTML-Seitenelemente zu erfassen.", "No hay elementos HTML de la página que inventariar.", "لا توجد عناصر HTML في الصفحة لفحصها." ],
        "aria.noRecommendations": [ "Aucune recommandation ARIA détectée pour les éléments HTML inventoriés.", "No ARIA recommendations detected for the inventoried HTML elements.", "Keine ARIA-Empfehlungen für die erfassten HTML-Elemente erkannt.", "No se han detectado recomendaciones ARIA para los elementos HTML inventariados.", "لم يتم اكتشاف توصيات ARIA لعناصر HTML المفحوصة." ],
        "aria.number": [ "N°", "No.", "Nr.", "N.º", "الرقم" ],
        "aria.fieldName": [ "Élément HTML", "HTML element", "HTML-Element", "Elemento HTML", "عنصر HTML" ],
        "aria.need": [ "Besoin ARIA", "ARIA requirement", "ARIA-Anforderung", "Necesidad ARIA", "متطلب ARIA" ],
        "aria.attribute": [ "Attribut ARIA à affecter", "ARIA attribute to assign", "Zuzuweisendes ARIA-Attribut", "Atributo ARIA que asignar", "سمة ARIA المطلوب تعيينها" ],
        "aria.layout": [ "Table HTML de positionnement générée par un champ conteneur Webdev. Les lignes et cellules ne représentent pas des données tabulaires.", "HTML layout table generated by a Webdev container field. Rows and cells do not represent tabular data.", "HTML-Layouttabelle eines Webdev-Containerfelds. Zeilen und Zellen stellen keine Tabellendaten dar.", "Tabla HTML de maquetación generada por un campo contenedor Webdev. Las filas y celdas no representan datos tabulares.", "جدول HTML للتخطيط أنشأه حقل حاوية Webdev. لا تمثل الصفوف والخلايا بيانات جدولية." ],
        "aria.data": [ "Table HTML générée par un champ conteneur Webdev mais comportant des marqueurs de données tabulaires. Vérification humaine nécessaire.", "HTML table generated by a Webdev container field with tabular data markers. Human review required.", "HTML-Tabelle eines Webdev-Containerfelds mit Merkmalen von Tabellendaten. Menschliche Prüfung erforderlich.", "Tabla HTML generada por un campo contenedor Webdev con indicadores de datos tabulares. Se requiere revisión humana.", "جدول HTML أنشأه حقل حاوية Webdev ويحتوي على مؤشرات بيانات جدولية. تلزم مراجعة بشرية." ],
        "aria.dataAdvice": [ 'Ne pas affecter role="presentation" avant d’avoir confirmé que la table sert uniquement au positionnement.', 'Do not assign role="presentation" until the table is confirmed to serve only layout purposes.', 'role="presentation" erst zuweisen, wenn die ausschließliche Nutzung zur Anordnung bestätigt wurde.', 'No asigne role="presentation" sin confirmar que la tabla solo sirve para maquetar.', 'لا تعين role="presentation" قبل التأكد من أن الجدول يستخدم للتخطيط فقط.' ],
        "aria.emptyLabel": [ "aria-label vide. Le contrôle peut devenir muet pour un lecteur d’écran.", "Empty aria-label. The control may have no name for a screen reader.", "Leeres aria-label. Das Bedienelement hat möglicherweise keinen Namen für Screenreader.", "aria-label vacío. El control puede quedar sin nombre para un lector de pantalla.", "قيمة aria-label فارغة. قد يصبح عنصر التحكم بلا اسم لقارئ الشاشة." ],
        "aria.missingLabel": [ "aria-labelledby pointe vers un identifiant absent : {id}", "aria-labelledby points to a missing identifier: {id}", "aria-labelledby verweist auf eine fehlende Kennung: {id}", "aria-labelledby apunta a un identificador inexistente: {id}", "تشير aria-labelledby إلى معرف غير موجود: {id}" ],
        "aria.missingDescription": [ "aria-describedby pointe vers un identifiant absent : {id}", "aria-describedby points to a missing identifier: {id}", "aria-describedby verweist auf eine fehlende Kennung: {id}", "aria-describedby apunta a un identificador inexistente: {id}", "تشير aria-describedby إلى معرف غير موجود: {id}" ],
        "aria.hiddenFocus": [ "Élément focusable avec aria-hidden=true. Le clavier peut atteindre un élément caché aux aides techniques.", "Focusable element with aria-hidden=true. Keyboard users can reach an element hidden from assistive technology.", "Fokussierbares Element mit aria-hidden=true. Die Tastatur erreicht ein Element, das für Hilfstechnologien verborgen ist.", "Elemento enfocable con aria-hidden=true. El teclado puede alcanzar un elemento oculto para las ayudas técnicas.", "عنصر قابل للتركيز مع aria-hidden=true. يمكن بلوحة المفاتيح الوصول إلى عنصر مخفي عن التقنيات المساعدة." ],
        "aria.hiddenAdvice": [ 'Retirer aria-hidden="true" ou empêcher le focus', 'Remove aria-hidden="true" or prevent focus', 'aria-hidden="true" entfernen oder Fokus verhindern', 'Retire aria-hidden="true" o impida el foco', 'أزل aria-hidden="true" أو امنع التركيز' ],
        "aria.invalidRole": [ "Rôle ARIA manifestement invalide : {role}", "Clearly invalid ARIA role: {role}", "Offensichtlich ungültige ARIA-Rolle: {role}", "Rol ARIA claramente no válido: {role}", "دور ARIA غير صالح بوضوح: {role}" ],
        "aria.unnamedButton": [ "Bouton sans nom accessible. Le contrôle n’est pas compréhensible par lecteur d’écran.", "Button without an accessible name. A screen reader cannot identify the control.", "Schaltfläche ohne zugänglichen Namen. Ein Screenreader kann das Bedienelement nicht erkennen.", "Botón sin nombre accesible. Un lector de pantalla no puede identificar el control.", "زر بلا اسم ميسر. لا يستطيع قارئ الشاشة تحديد عنصر التحكم." ],
        "aria.unnamedImage": [ "Image cliquable sans nom accessible. L’action n’est pas annoncée.", "Clickable image without an accessible name. Its action is not announced.", "Anklickbares Bild ohne zugänglichen Namen. Seine Aktion wird nicht angesagt.", "Imagen pulsable sin nombre accesible. Su acción no se anuncia.", "صورة قابلة للنقر بلا اسم ميسر. لا يعلن عن إجراءها." ],
        "aria.unnamedField": [ "Champ de saisie sans libellé détectable. Le champ peut être difficile à identifier.", "Input field without a detectable label. The field may be difficult to identify.", "Eingabefeld ohne erkennbares Label. Das Feld ist möglicherweise schwer zu erkennen.", "Campo de entrada sin etiqueta detectable. Puede resultar difícil identificarlo.", "حقل إدخال بلا تسمية قابلة للاكتشاف. قد يصعب تحديد الحقل." ],
        "aria.clickKeyboard": [ "Élément avec onclick non focusable au clavier. L’action peut être inaccessible.", "Element with onclick that cannot receive keyboard focus. Its action may be inaccessible.", "Element mit onclick ohne Tastaturfokus. Seine Aktion ist möglicherweise nicht zugänglich.", "Elemento con onclick que no recibe foco de teclado. Su acción puede ser inaccesible.", "عنصر مع onclick لا يقبل تركيز لوحة المفاتيح. قد يتعذر الوصول إلى الإجراء." ],
        "aria.interactiveTable": [ "Table Webdev avec éléments internes interactifs détectés. Vérifier les libellés et l’accès clavier si nécessaire.", "Webdev table with interactive inner elements detected. Check labels and keyboard access as needed.", "Webdev-Tabelle mit interaktiven inneren Elementen erkannt. Labels und Tastaturzugriff bei Bedarf prüfen.", "Se ha detectado una tabla Webdev con elementos internos interactivos. Revise las etiquetas y el acceso por teclado cuando proceda.", "اكتشف جدول Webdev بعناصر تفاعلية داخلية. تحقق من التسميات والوصول بلوحة المفاتيح عند الحاجة." ],
        "aria.tableAdvice": [ "Vérifier la table et ses boutons internes.", "Check the table and its inner buttons.", "Tabelle und ihre inneren Schaltflächen prüfen.", "Revise la tabla y sus botones internos.", "تحقق من الجدول وأزراره الداخلية." ],
        "aria.duplicate": [ 'Identifiant HTML dupliqué : "{id}" ({count} occurrences dans le document). Élément réel concerné : {element}.', 'Duplicate HTML identifier: "{id}" ({count} occurrences in the document). Actual element: {element}.', 'Doppelte HTML-Kennung: "{id}" ({count} Vorkommen im Dokument). Betroffenes Element: {element}.', 'Identificador HTML duplicado: "{id}" ({count} apariciones en el documento). Elemento afectado: {element}.', 'معرف HTML مكرر: "{id}" ({count} مرات في المستند). العنصر المعني: {element}.' ],
        "aria.uniqueAdvice": [ 'Rendre unique chaque attribut id="{id}".', 'Make every id="{id}" attribute unique.', 'Jedes Attribut id="{id}" eindeutig machen.', 'Haga único cada atributo id="{id}".', 'اجعل كل سمة id="{id}" فريدة.' ],
        "aria.usefulLabel": [ "Libellé utile", "Useful label", "Hilfreiches Label", "Etiqueta útil", "تسمية مفيدة" ],
        "aria.buttonLabel": [ "Libellé du bouton", "Button label", "Schaltflächenlabel", "Etiqueta del botón", "تسمية الزر" ],
        "aria.actionLabel": [ "Libellé de l’action", "Action label", "Aktionslabel", "Etiqueta de la acción", "تسمية الإجراء" ],
        "aria.fieldLabel": [ "Libellé du champ", "Field label", "Feldlabel", "Etiqueta del campo", "تسمية الحقل" ],
        "aria.labelAdvice": [ 'aria-label="Libellé utile" ou aria-labelledby="ID_libellé_existant"', 'aria-label="Useful label" or aria-labelledby="existing_label_ID"', 'aria-label="Hilfreiches Label" oder aria-labelledby="vorhandene_Label_ID"', 'aria-label="Etiqueta útil" o aria-labelledby="ID_etiqueta_existente"', 'aria-label="تسمية مفيدة" أو aria-labelledby="existing_label_ID"' ],
        "aria.descriptionAdvice": [ 'aria-describedby="ID_description_existante" ou supprimer l’attribut', 'aria-describedby="existing_description_ID" or remove the attribute', 'aria-describedby="vorhandene_Beschreibungs_ID" oder Attribut entfernen', 'aria-describedby="ID_descripcion_existente" o elimine el atributo', 'aria-describedby="existing_description_ID" أو أزل السمة' ],
        "aria.roleAdvice": [ 'role="Valeur ARIA valide" ou supprimer role', 'role="Valid ARIA value" or remove role', 'role="Gültiger ARIA-Wert" oder role entfernen', 'role="Valor ARIA válido" o elimine role', 'role="قيمة ARIA صالحة" أو أزل role' ],
        "aria.document": [ "Document HTML", "HTML document", "HTML-Dokument", "Documento HTML", "مستند HTML" ],
        "diag.duplicateId": [ "Les identifiants HTML doivent être uniques.", "HTML identifiers must be unique.", "HTML-Kennungen müssen eindeutig sein.", "Los identificadores HTML deben ser únicos.", "يجب أن تكون معرفات HTML فريدة." ],
        "diag.emptyLabel": [ "Le libellé aria-label est vide.", "The aria-label is empty.", "Das aria-label ist leer.", "El aria-label está vacío.", "قيمة aria-label فارغة." ],
        "diag.missingReference": [ "Une référence ARIA ne correspond à aucun élément.", "An ARIA reference has no matching element.", "Eine ARIA-Referenz hat kein passendes Element.", "Una referencia ARIA no tiene un elemento correspondiente.", "لا يوجد عنصر مطابق لأحد مراجع ARIA." ],
        "diag.hiddenFocusable": [ "Un élément focusable est masqué aux technologies d’assistance.", "A focusable element is hidden from assistive technology.", "Ein fokussierbares Element ist vor Hilfstechnologien verborgen.", "Un elemento enfocable está oculto para las tecnologías de asistencia.", "عنصر قابل للتركيز مخفي عن التقنيات المساعدة." ],
        "diag.invalidRole": [ "Aucun rôle ARIA reconnu n’a été trouvé.", "No recognized ARIA role was found.", "Es wurde keine anerkannte ARIA-Rolle gefunden.", "No se ha encontrado ningún rol ARIA reconocido.", "لم يعثر على دور ARIA معروف." ],
        "diag.missingButtonName": [ "Un bouton ne possède aucun nom accessible détectable.", "A button has no detectable accessible name.", "Eine Schaltfläche hat keinen erkennbaren zugänglichen Namen.", "Un botón no tiene un nombre accesible detectable.", "لا يوجد اسم ميسر قابل للاكتشاف لأحد الأزرار." ],
        "diag.missingFieldLabel": [ "Un champ de formulaire ne possède aucun libellé détectable.", "A form field has no detectable label.", "Ein Formularfeld hat kein erkennbares Label.", "Un campo de formulario no tiene una etiqueta detectable.", "لا توجد تسمية قابلة للاكتشاف لأحد حقول النموذج." ],
        "diag.missingImageName": [ "Une image cliquable ne possède aucun nom accessible détectable.", "A clickable image has no detectable accessible name.", "Ein anklickbares Bild hat keinen erkennbaren zugänglichen Namen.", "Una imagen pulsable no tiene un nombre accesible detectable.", "لا يوجد اسم ميسر قابل للاكتشاف لإحدى الصور القابلة للنقر." ],
        "diag.clickNotFocusable": [ "Une action onclick ne peut pas recevoir le focus clavier.", "An inline click action is not focusable by keyboard.", "Eine eingebettete Klickaktion kann keinen Tastaturfokus erhalten.", "Una acción de clic en línea no recibe foco de teclado.", "لا يمكن تركيز أحد إجراءات النقر المضمنة بلوحة المفاتيح." ],
        "diag.scopeAria": [ "Vérifications HTML heuristiques de la page hôte ; une revue humaine reste nécessaire.", "Heuristic HTML checks of the host page; human review remains necessary.", "Heuristische HTML-Prüfungen der Hostseite; eine menschliche Prüfung bleibt erforderlich.", "Comprobaciones HTML heurísticas de la página anfitriona; sigue siendo necesaria una revisión humana.", "فحوص HTML استدلالية للصفحة المضيفة؛ تظل المراجعة البشرية ضرورية." ],
        "diag.scopeSelf": [ "Structure, états, options et décalage actuels de la barre Vualtoo.", "Current Vualtoo structure, states, options and toolbar offset.", "Aktuelle Vualtoo-Struktur, Zustände, Optionen und Versatz der Werkzeugleiste.", "Estructura, estados, opciones y desplazamiento actuales de la barra Vualtoo.", "بنية Vualtoo الحالية وحالاتها وخياراتها وإزاحة الشريط." ],
        "diag.limitCertification": [ "Ce diagnostic ne constitue pas une certification d’accessibilité.", "This is not an accessibility certification.", "Diese Diagnose ist keine Zertifizierung der Barrierefreiheit.", "Este diagnóstico no constituye una certificación de accesibilidad.", "لا يمثل هذا التشخيص شهادة لإمكانية الوصول." ],
        "diag.limitMetadata": [ "Aucune métadonnée de champ Webdev ni aucun algorithme complet de nom accessible ne sont supposés.", "No Webdev field metadata or complete accessible-name algorithm is assumed.", "Es werden weder Webdev-Feldmetadaten noch ein vollständiger Algorithmus für zugängliche Namen vorausgesetzt.", "No se presuponen metadatos de campos Webdev ni un algoritmo completo de nombre accesible.", "لا يفترض توفر بيانات وصفية لحقول Webdev أو خوارزمية كاملة للأسماء الميسرة." ],
        "diag.limitInteractions": [ "Les gestionnaires d’événements du navigateur et les aides visuelles de lecture nécessitent des tests d’interaction.", "Registered browser event handlers and visual reading aids require interaction tests.", "Registrierte Browser-Ereignisbehandlungen und visuelle Lesehilfen erfordern Interaktionstests.", "Los manejadores de eventos del navegador y las ayudas visuales de lectura requieren pruebas de interacción.", "تتطلب معالجات أحداث المتصفح ووسائل مساعدة القراءة البصرية اختبارات تفاعل." ],
        "help.title": [ "{brand} - Accessibilité visuelle", "{brand} - Visual accessibility", "{brand} - Visuelle Barrierefreiheit", "{brand} - Accesibilidad visual", "{brand} - تسهيل الوصول البصري" ],
        "help.intro.light": [ "{brand} propose des aides visuelles simples pour améliorer la lecture sans alourdir la page.", "{brand} provides simple visual aids to improve reading without cluttering the page.", "{brand} bietet einfache visuelle Hilfen, die das Lesen erleichtern, ohne die Seite zu überladen.", "{brand} ofrece ayudas visuales sencillas para mejorar la lectura sin sobrecargar la página.", "يوفر {brand} وسائل مساعدة بصرية بسيطة لتحسين القراءة دون إثقال الصفحة." ],
        "help.intro.full": [ "{brand} est une barre d’outils d’accessibilité permettant d’adapter l’affichage de la page à vos besoins de lecture.", "{brand} is an accessibility toolbar for adapting the page display to your reading needs.", "{brand} ist eine Werkzeugleiste für Barrierefreiheit, mit der Sie die Anzeige an Ihre Lesebedürfnisse anpassen können.", "{brand} es una barra de accesibilidad para adaptar la visualización de la página a sus necesidades de lectura.", "{brand} شريط أدوات لتسهيل الوصول يتيح تكييف عرض الصفحة مع احتياجات القراءة." ],
        "help.displayOnly": [ "Les réglages modifient uniquement l’affichage. Ils ne modifient pas les données de l’application.", "Settings only change the display. They do not change application data.", "Die Einstellungen ändern nur die Anzeige, nicht die Daten der Anwendung.", "Los ajustes solo modifican la visualización. No modifican los datos de la aplicación.", "تغير الإعدادات طريقة العرض فقط ولا تغير بيانات التطبيق." ],
        "help.general": [ "Commandes générales", "General controls", "Allgemeine Bedienelemente", "Controles generales", "عناصر التحكم العامة" ],
        "help.toggle": [ "active ou désactive temporairement les aides sans fermer la barre.", "temporarily enables or disables the aids without closing the toolbar.", "aktiviert oder deaktiviert die Hilfen vorübergehend, ohne die Werkzeugleiste zu schließen.", "activa o desactiva temporalmente las ayudas sin cerrar la barra.", "يفعل وسائل المساعدة أو يعطلها مؤقتا دون إغلاق الشريط." ],
        "help.style": [ "le petit bouton rond près de l’interrupteur fait défiler les styles standard, lisible et blanc.", "the small round button next to the switch cycles through standard, readable and white styles.", "Die kleine runde Schaltfläche neben dem Schalter wechselt zwischen Standard, gut lesbar und weiß.", "el pequeño botón redondo junto al interruptor alterna entre los estilos estándar, legible y blanco.", "يتنقل الزر الدائري الصغير بجوار المفتاح بين الأنماط القياسي والواضح والأبيض." ],
        "help.styleLabel": [ "Style de barre", "Toolbar style", "Werkzeugleistenstil", "Estilo de la barra", "نمط الشريط" ],
        "help.reset.light": [ "annule les aides actives.", "clears active aids.", "setzt die aktiven Hilfen zurück.", "anula las ayudas activas.", "يلغي وسائل المساعدة المفعلة." ],
        "help.reset.full": [ "réinitialise les réglages d’affichage sans modifier l’état de l’interrupteur.", "resets display settings without changing the switch state.", "setzt die Anzeigeeinstellungen zurück, ohne den Schalterzustand zu ändern.", "restablece los ajustes de visualización sin cambiar el estado del interruptor.", "يعيد ضبط إعدادات العرض دون تغيير حالة المفتاح." ],
        "help.open": [ "ouvre cette aide.", "opens this help.", "öffnet diese Hilfe.", "abre esta ayuda.", "يفتح هذه المساعدة." ],
        "help.close": [ "ferme la barre {brand}.", "closes the {brand} toolbar.", "schließt die {brand}-Werkzeugleiste.", "cierra la barra de {brand}.", "يغلق شريط {brand}." ],
        "help.persistenceTitle": [ "Configuration et persistance", "Configuration and persistence", "Konfiguration und Speicherung", "Configuración y persistencia", "التهيئة وحفظ الإعدادات" ],
        "help.persistence": [ "Lorsque la persistance est active, les réglages sont enregistrés automatiquement. Ils peuvent être restaurés après le rechargement, le changement de page ou une nouvelle ouverture de la barre. Une petite icône verte près de la version indique que la persistance est active.", "When persistence is enabled, settings are saved automatically. They can be restored after reloading, changing pages or reopening the toolbar. A small green icon next to the version indicates that persistence is enabled.", "Bei aktivierter Speicherung werden die Einstellungen automatisch gespeichert. Sie können nach dem Neuladen, einem Seitenwechsel oder dem erneuten Öffnen der Werkzeugleiste wiederhergestellt werden. Ein kleines grünes Symbol neben der Version zeigt die aktivierte Speicherung an.", "Cuando la persistencia está activada, los ajustes se guardan automáticamente. Pueden restaurarse al recargar, cambiar de página o volver a abrir la barra. Un pequeño icono verde junto a la versión indica que la persistencia está activada.", "عند تفعيل حفظ الإعدادات تحفظ التعديلات تلقائيا. ويمكن استعادتها بعد إعادة التحميل أو الانتقال إلى صفحة أخرى أو إعادة فتح الشريط. تشير أيقونة خضراء صغيرة بجوار الإصدار إلى تفعيل الحفظ." ],
        "help.functions": [ "Fonctions disponibles", "Available functions", "Verfügbare Funktionen", "Funciones disponibles", "الوظائف المتاحة" ],
        "help.zoomIn": [ "augmente progressivement la taille des textes.", "gradually increases text size.", "vergrößert den Text schrittweise.", "aumenta progresivamente el tamaño del texto.", "يزيد حجم النص تدريجيا." ],
        "help.zoomOut": [ "réduit progressivement la taille des textes.", "gradually decreases text size.", "verkleinert den Text schrittweise.", "reduce progresivamente el tamaño del texto.", "يقلل حجم النص تدريجيا." ],
        "help.bold": [ "renforce l’épaisseur des textes.", "makes text bolder.", "stellt den Text kräftiger dar.", "refuerza el grosor del texto.", "يجعل النص أكثر سماكة." ],
        "help.font": [ "applique une police plus lisible.", "applies a more readable font.", "wendet eine besser lesbare Schriftart an.", "aplica una fuente más legible.", "يطبق خطا أسهل للقراءة." ],
        "help.line": [ "augmente l’espace entre les lignes.", "increases the space between lines.", "vergrößert den Abstand zwischen den Zeilen.", "aumenta el espacio entre líneas.", "يزيد المسافة بين الأسطر." ],
        "help.uppercase": [ "affiche les textes en majuscules sans modifier les données.", "displays text in uppercase without changing the data.", "zeigt Text in Großbuchstaben an, ohne die Daten zu ändern.", "muestra el texto en mayúsculas sin modificar los datos.", "يعرض النص بأحرف كبيرة دون تغيير البيانات." ],
        "help.contrast": [ "alterne les affichages normal, clair, intermédiaire et sombre.", "cycles through normal, light, medium and dark display modes.", "wechselt zwischen normaler, heller, mittlerer und dunkler Anzeige.", "alterna entre las visualizaciones normal, clara, intermedia y oscura.", "يتنقل بين أوضاع العرض العادي والفاتح والمتوسط والداكن." ],
        "help.contrastLight": [ "applique un fond blanc et un texte noir.", "uses a white background and black text.", "verwendet einen weißen Hintergrund und schwarzen Text.", "aplica fondo blanco y texto negro.", "يستخدم خلفية بيضاء ونصا أسود." ],
        "help.contrastMedium": [ "applique un fond gris clair et un texte sombre.", "uses a light grey background and dark text.", "verwendet einen hellgrauen Hintergrund und dunklen Text.", "aplica fondo gris claro y texto oscuro.", "يستخدم خلفية رمادية فاتحة ونصا داكنا." ],
        "help.contrastDark": [ "applique un fond noir et un texte clair.", "uses a black background and light text.", "verwendet einen schwarzen Hintergrund und hellen Text.", "aplica fondo negro y texto claro.", "يستخدم خلفية سوداء ونصا فاتحا." ],
        "help.mobileTitle": [ "Écran étroit et toucher", "Narrow screens and touch", "Schmale Bildschirme und Touchbedienung", "Pantallas estrechas y entrada táctil", "الشاشات الضيقة والتحكم باللمس" ],
        "help.mobile.light": [ "La règle suit le défilement de la page, de 20 % à 95 % de la zone visible sous la barre. Quand le Focus table est actif, touchez une cellule pour la mettre en évidence. L’aide possède un ascenseur visible.", "The ruler follows page scrolling from 20% to 95% of the visible area below the toolbar. With Table focus active, tap a cell to highlight it. Help has a visible scrollbar.", "Die Hilfslinie folgt dem Scrollfortschritt der Seite von 20 % bis 95 % des sichtbaren Bereichs unter der Leiste. Tippen Sie bei aktivem Tabellenfokus auf eine Zelle, um sie hervorzuheben. Die Hilfe hat eine sichtbare Bildlaufleiste.", "La regla sigue el desplazamiento de la página del 20 % al 95 % de la zona visible bajo la barra. Con el foco de tabla activo, toque una celda para resaltarla. La ayuda tiene una barra de desplazamiento visible.", "تتبع المسطرة تقدم تمرير الصفحة من 20٪ إلى 95٪ من المنطقة المرئية أسفل الشريط. عند تفعيل تركيز الجدول، المس خلية لتمييزها. تحتوي المساعدة على شريط تمرير ظاهر." ],
        "help.mobile.full": [ "La règle et le masque suivent le défilement de la page, de 20 % à 95 % de la zone visible sous la barre, en restant entièrement visibles. La hauteur du masque s’adapte à l’espace disponible sans changer le réglage enregistré. Faites glisser un doigt sur le texte pour déplacer la loupe active ; désactivez-la pour retrouver le défilement habituel. L’aide possède un ascenseur visible.", "The ruler and mask follow page scrolling from 20% to 95% of the visible area below the toolbar, clamped to remain fully visible. The mask height adapts to the available space without changing the saved setting. Drag a finger over text to move the active magnifier; turn it off to restore normal scrolling. Help has a visible scrollbar.", "Hilfslinie und Maske folgen dem Scrollfortschritt der Seite von 20 % bis 95 % des sichtbaren Bereichs unter der Leiste und bleiben vollständig sichtbar. Die Maskenhöhe passt sich dem verfügbaren Platz an, ohne die gespeicherte Einstellung zu ändern. Ziehen Sie einen Finger über den Text, um die aktive Lupe zu bewegen; deaktivieren Sie sie, um wieder normal zu scrollen. Die Hilfe hat eine sichtbare Bildlaufleiste.", "La regla y la máscara siguen el desplazamiento de la página del 20 % al 95 % de la zona visible bajo la barra, manteniéndose completamente visibles. La altura de la máscara se adapta al espacio disponible sin cambiar el ajuste guardado. Arrastre un dedo sobre el texto para mover la lupa activa; desactívela para recuperar el desplazamiento habitual. La ayuda tiene una barra de desplazamiento visible.", "تتبع المسطرة والقناع تقدم تمرير الصفحة من 20٪ إلى 95٪ من المنطقة المرئية أسفل الشريط مع بقائهما ظاهرين بالكامل. يتكيف ارتفاع القناع مع المساحة المتاحة دون تغيير الإعداد المحفوظ. اسحب إصبعا فوق النص لتحريك العدسة المكبرة المفعلة، وأوقفها لاستعادة التمرير المعتاد. تحتوي المساعدة على شريط تمرير ظاهر." ],
        "help.ruler": [ "affiche une règle horizontale pour guider la lecture.", "shows a horizontal ruler to guide reading.", "zeigt eine horizontale Hilfslinie zum Lesen an.", "muestra una regla horizontal para guiar la lectura.", "يعرض مسطرة أفقية لتوجيه القراءة." ],
        "help.ruler.light": [ "Sur écran large, affiche une règle horizontale qui suit la souris.", "On wide screens, shows a horizontal ruler that follows the mouse.", "Auf breiten Bildschirmen: zeigt eine horizontale Hilfslinie an, die der Maus folgt.", "En pantallas anchas, muestra una regla horizontal que sigue al ratón.", "على الشاشات الواسعة: يعرض مسطرة أفقية تتبع الفأرة." ],
        "help.zebra": [ "met en évidence une ligne de texte sur deux pour guider la lecture.", "highlights alternating text lines to guide reading.", "hebt jede zweite Textzeile als Lesehilfe hervor.", "resalta una línea de cada dos para guiar la lectura.", "يميز أسطر النص بالتناوب لتوجيه القراءة." ],
        "help.mask": [ "affiche une zone horizontale de lecture.", "shows a horizontal reading area.", "zeigt einen horizontalen Lesebereich an.", "muestra una zona horizontal de lectura.", "يعرض منطقة قراءة أفقية." ],
        "help.column": [ "présente le contenu principal en deux colonnes.", "presents the main content in two columns.", "stellt den Hauptinhalt in zwei Spalten dar.", "presenta el contenido principal en dos columnas.", "يعرض المحتوى الرئيسي في عمودين." ],
        "help.moveReading": [ "Sur écran large, La règle et le masque peuvent être déplacés avec la souris ou avec les flèches haut et bas du clavier.", "On wide screens, Move the ruler and mask with the mouse or with the Up and Down arrow keys.", "Auf breiten Bildschirmen: Verschieben Sie Hilfslinie und Lesemaske mit der Maus oder mit den Pfeiltasten nach oben und unten.", "En pantallas anchas, La regla y la máscara pueden moverse con el ratón o con las flechas arriba y abajo del teclado.", "على الشاشات الواسعة: يمكن تحريك المسطرة والقناع بالفأرة أو بمفتاحي السهمين لأعلى ولأسفل." ],
        "help.focus": [ "renforce le contour de l’élément actif pendant la navigation au clavier.", "highlights the outline of the active element during keyboard navigation.", "hebt den Umriss des aktiven Elements bei der Tastaturnavigation hervor.", "refuerza el contorno del elemento activo al navegar con el teclado.", "يبرز حدود العنصر النشط أثناء التنقل بلوحة المفاتيح." ],
        "help.scroll": [ "élargit les ascenseurs et ajoute une aide au défilement lorsque c’est utile.", "widens scrollbars and adds a scrolling aid when useful.", "verbreitert die Bildlaufleisten und ergänzt bei Bedarf eine Bildlaufhilfe.", "ensancha las barras y añade una ayuda de desplazamiento cuando resulta útil.", "يوسع أشرطة التمرير ويضيف وسيلة مساعدة للتمرير عند الحاجة." ],
        "help.magnifier": [ "affiche une loupe autour du pointeur de la souris. Les flèches du clavier déplacent la loupe. Échap la ferme.", "shows a magnifier around the mouse pointer. Use the arrow keys to move it and Escape to close it.", "zeigt eine Lupe um den Mauszeiger an. Die Pfeiltasten bewegen die Lupe, Escape schließt sie.", "muestra una lupa alrededor del puntero. Las flechas del teclado la mueven y Escape la cierra.", "يعرض عدسة مكبرة حول مؤشر الفأرة. تحركها مفاتيح الأسهم ويغلقها مفتاح Escape." ],
        "help.tableIntro": [ "parcourt visuellement les cellules des tables compatibles.", "visually moves through cells in compatible tables.", "führt visuell durch die Zellen kompatibler Tabellen.", "recorre visualmente las celdas de las tablas compatibles.", "يتنقل بصريا بين خلايا الجداول المتوافقة." ],
        "help.tableStates": [ "Le bouton est absent sans table compatible, visible mais grisé si les tables compatibles sont masquées, et disponible si au moins une table compatible est affichée, même sous la ligne de flottaison.", "The button is absent when no compatible table exists, visible but disabled when compatible tables are hidden, and available when at least one compatible table is displayed, even below the fold.", "Die Schaltfläche fehlt, wenn keine kompatible Tabelle vorhanden ist. Bei ausgeblendeten kompatiblen Tabellen ist sie sichtbar, aber deaktiviert. Sie ist verfügbar, sobald eine kompatible Tabelle angezeigt wird, auch außerhalb des sichtbaren Bereichs.", "El botón no aparece si no hay tablas compatibles, se muestra desactivado si están ocultas y está disponible si se muestra al menos una, incluso fuera de la zona visible.", "لا يظهر الزر عند غياب جداول متوافقة، ويظهر معطلا إذا كانت الجداول المتوافقة مخفية، ويتاح عند عرض جدول متوافق واحد على الأقل حتى أسفل الجزء المرئي من الصفحة." ],
        "help.tableStart": [ "À l’activation, la première cellule d’une structure tabulaire exploitable est encadrée.", "When activated, the first cell of a usable table structure is outlined.", "Beim Aktivieren wird die erste Zelle einer nutzbaren Tabellenstruktur umrahmt.", "Al activarlo se enmarca la primera celda de una estructura de tabla utilizable.", "عند التفعيل تحاط أول خلية في بنية جدول قابلة للاستخدام بإطار." ],
        "help.tableArrows": [ "Flèche droite / gauche : cellule suivante ou précédente. Flèche bas / haut : même colonne de la ligne suivante ou précédente, si elle existe.", "Right / Left arrow: next or previous cell. Down / Up arrow: the same column in the next or previous row, when it exists.", "Pfeil rechts / links: nächste oder vorherige Zelle. Pfeil unten / oben: dieselbe Spalte in der nächsten oder vorherigen Zeile, sofern vorhanden.", "Flecha derecha / izquierda: celda siguiente o anterior. Flecha abajo / arriba: misma columna de la fila siguiente o anterior, si existe.", "السهم الأيمن أو الأيسر: الخلية التالية أو السابقة. السهم لأسفل أو لأعلى: العمود نفسه في الصف التالي أو السابق إن وجد." ],
        "help.tableVisual": [ "Le parcours est uniquement visuel et ne modifie pas le focus clavier natif. Si le contenu est masqué ou remplacé, le parcours se désactive et le cadre disparaît.", "Navigation is visual only and does not change native keyboard focus. Hiding or replacing the content stops navigation and removes the outline.", "Der Durchlauf ist rein visuell und ändert den nativen Tastaturfokus nicht. Wird der Inhalt ausgeblendet oder ersetzt, endet der Durchlauf und der Rahmen verschwindet.", "El recorrido es solo visual y no cambia el foco de teclado nativo. Si el contenido se oculta o sustituye, el recorrido termina y el marco desaparece.", "التنقل بصري فقط ولا يغير تركيز لوحة المفاتيح الأصلي. إذا أخفي المحتوى أو استبدل يتوقف التنقل ويختفي الإطار." ],
        "help.tableExit": [ "Échap, la réinitialisation, la fermeture de la barre ou la désactivation globale quittent le parcours.", "Escape, reset, closing the toolbar or disabling all aids ends navigation.", "Escape, Zurücksetzen, das Schließen der Werkzeugleiste oder das Deaktivieren aller Hilfen beendet den Durchlauf.", "Escape, el restablecimiento, el cierre de la barra o la desactivación general terminan el recorrido.", "ينهي مفتاح Escape أو إعادة الضبط أو إغلاق الشريط أو تعطيل جميع وسائل المساعدة هذا التنقل." ],
        "help.imagesIntro": [ "Quand un contraste est actif, trois options apparaissent sous le bouton du contraste actif.", "When contrast is active, three options appear below the active contrast button.", "Bei aktivem Kontrast erscheinen drei Optionen unter der aktiven Kontrastschaltfläche.", "Cuando hay un contraste activo, aparecen tres opciones debajo de su botón.", "عند تفعيل التباين تظهر ثلاثة خيارات أسفل زر التباين النشط." ],
        "help.imagesNormal": [ "conserve les images.", "keeps images.", "behält die Bilder bei.", "conserva las imágenes.", "يحتفظ بالصور." ],
        "help.imagesFrame": [ "conserve l’emplacement de l’image avec un cadre renforcé.", "keeps the image space with a stronger frame.", "behält den Bildbereich mit einem kräftigeren Rahmen bei.", "conserva el espacio de la imagen con un marco reforzado.", "يحتفظ بمساحة الصورة مع إطار بارز." ],
        "help.imagesFilter": [ "conserve l’image avec un filtre léger en nuances de gris.", "keeps the image with a light greyscale filter.", "behält das Bild mit einem leichten Graustufenfilter bei.", "conserva la imagen con un filtro suave en escala de grises.", "يحتفظ بالصورة مع مرشح خفيف بدرجات الرمادي." ],
        "help.imagesReset": [ "Changer ou désactiver le contraste rétablit automatiquement le mode normal des images.", "Changing or disabling contrast automatically resets images to normal mode.", "Ein Kontrastwechsel oder das Deaktivieren des Kontrasts setzt die Bilder automatisch auf den normalen Modus zurück.", "Cambiar o desactivar el contraste restablece automáticamente las imágenes al modo normal.", "يعيد تغيير التباين أو تعطيله الصور تلقائيا إلى الوضع العادي." ],
        "help.shortcuts": [ "Raccourcis et touches de secours", "Shortcuts and rescue keys", "Tastenkürzel und Notfalltasten", "Atajos y teclas de rescate", "الاختصارات ومفاتيح الاستعادة" ],
        "help.escape": [ "Échap annule la dernière aide compatible, ferme l’aide ou quitte le parcours des tables.", "Escape cancels the last compatible aid, closes help or exits table navigation.", "Escape beendet die letzte kompatible Hilfe, schließt die Hilfe oder beendet den Tabellendurchlauf.", "Escape cancela la última ayuda compatible, cierra la ayuda o termina el recorrido de tablas.", "يلغي Escape آخر وسيلة مساعدة متوافقة أو يغلق المساعدة أو ينهي التنقل في الجدول." ],
        "help.reopen": [ "tente de rouvrir la barre {brand}.", "attempts to reopen the {brand} toolbar.", "versucht, die {brand}-Werkzeugleiste erneut zu öffnen.", "intenta volver a abrir la barra de {brand}.", "يحاول إعادة فتح شريط {brand}." ],
        "help.resetAll": [ "réinitialise les aides et leur affichage. Les réglages personnels de règle et de masque sont conservés. Si la persistance est active, la configuration résultante est enregistrée.", "resets the aids and their display. Personal ruler and mask settings are retained. If persistence is enabled, the resulting configuration is saved.", "setzt die Hilfen und ihre Darstellung zurück. Persönliche Lineal- und Maskeneinstellungen bleiben erhalten. Bei aktiver Speicherung wird die resultierende Konfiguration gespeichert.", "restablece las ayudas y su visualización. Se conservan los ajustes personales de regla y máscara. Si la persistencia está activa, se guarda la configuración resultante.", "يعيد ضبط وسائل المساعدة وعرضها مع الاحتفاظ بإعدادات المسطرة والقناع الشخصية. تحفظ التهيئة الناتجة إذا كان الحفظ مفعلا." ],
        "help.diagnosticTitle": [ "Diagnostic ARIA", "ARIA diagnostic", "ARIA-Diagnose", "Diagnóstico ARIA", "تشخيص ARIA" ],
        "help.diagnostic": [ "Avec une barre ouverte, exécutez **VUALTOO_ARIA_Diag()** dans la console du navigateur. Le diagnostic est disponible dans les deux packages. Il ne modifie pas la page hôte ; son rapport Markdown est affiché et peut être copié.", "With a toolbar open, execute **VUALTOO_ARIA_Diag()** in the browser console. The diagnostic is available in both packages. It does not modify the host page; its Markdown report is displayed and can be copied.", "Bei geöffneter Leiste **VUALTOO_ARIA_Diag()** in der Browserkonsole ausführen. Die Diagnose ist in beiden Paketen verfügbar. Sie verändert die Hostseite nicht; der angezeigte Markdown-Bericht kann kopiert werden.", "Con una barra abierta, ejecute **VUALTOO_ARIA_Diag()** en la consola del navegador. El diagnóstico está disponible en ambos paquetes. No modifica la página anfitriona; el informe Markdown se muestra y puede copiarse.", "عند فتح الشريط، نفذ **VUALTOO_ARIA_Diag()** في وحدة تحكم المتصفح. يتوفر التشخيص في الحزمتين ولا يغير الصفحة المضيفة؛ يعرض تقرير Markdown ويمكن نسخه." ]
    };
    const translationKeys = Object.freeze(Object.keys(messages));
    function resolveLanguage(value) {
        const language = String(value ?? "").trim().toLowerCase().split(/[-_]/)[0];
        return supportedLanguages.includes(language) ? language : "en";
    }
    function translate(language, key, params = {}) {
        const value = messages[key]?.[supportedLanguages.indexOf(resolveLanguage(language))] ?? key;
        const values = {
            ...params,
            detail: params.detail ?? params.message ?? ""
        };
        return value.replace(/\{(\w+)\}/g, (token, name) => Object.hasOwn(values, name) ? String(values[name]) : token);
    }
    function helpMarkdown(language, mode = "full", brand = "Vualtoo") {
        mode = mode === "light" ? "light" : "full";
        const t = key => translate(language, key, {
            brand: brand
        });
        const section = key => `\n## ${t(key)}\n`;
        const item = (label, text) => `- **${t(label)}** : ${t(text)}\n`;
        let help = `# ${t("help.title")}\n\n${t(`help.intro.${mode}`)}\n\n${t("help.displayOnly")}\n`;
        help += section("help.general") + `- **${t("tool.on")} / ${t("tool.off")}** : ${t("help.toggle")}\n`;
        help += item("help.styleLabel", "help.style") + item("tool.normal", `help.reset.${mode}`) + item("tool.help", "help.open") + `- **X** : ${t("help.close")}\n`;
        help += section("help.persistenceTitle") + t("help.persistence") + "\n";
        if (mode === "light") {
            help += section("help.functions") + item("tool.contrast", "help.contrast");
        } else help += section("tab.text");
        help += `- **A+** : ${t("help.zoomIn")}\n- **A-** : ${t("help.zoomOut")}\n`;
        if (mode === "full") help += item("tool.bold", "help.bold") + item("tool.font", "help.font");
        help += item("tool.line", "help.line") + item("tool.uppercase", "help.uppercase");
        if (mode === "light") {
            help += item("tool.ruler", "help.ruler.light") + item("tool.zebra", "help.zebra") + item("tool.tableFocus", "help.tableIntro");
            help += section("tool.tableFocus") + [ t("help.tableStates"), t("help.tableStart"), t("help.tableArrows"), t("help.tableVisual"), t("help.tableExit") ].join("\n\n") + "\n";
        } else {
            help += section("tab.display") + item("tool.contrastLight", "help.contrastLight") + item("tool.contrastMedium", "help.contrastMedium") + item("tool.contrastDark", "help.contrastDark");
        }
        help += section("images.title") + t("help.imagesIntro") + "\n\n" + item("images.normal", "help.imagesNormal") + item("images.frame", "help.imagesFrame") + item("images.filter", "help.imagesFilter") + "\n" + t("help.imagesReset") + "\n";
        if (mode === "full") {
            help += section("tab.reading") + item("tool.mask", "help.mask") + item("tool.column", "help.column") + item("tool.ruler", "help.ruler") + item("tool.zebra", "help.zebra") + "\n" + t("help.moveReading") + "\n";
            help += section("tab.navigation") + item("tool.focus", "help.focus") + item("tool.scroll", "help.scroll");
            help += section("tab.tools") + item("tool.magnifier", "help.magnifier");
        }
        help += section("help.mobileTitle") + t("help.mobile." + mode) + "\n";
        help += section("help.shortcuts");
        if (mode === "light") help += `- ${t("help.escape")}\n`;
        help += `- **Ctrl + Alt + Shift + B** : ${t("help.reopen")}\n- **Ctrl + Alt + Shift + W** : ${t("help.resetAll")}\n`;
        help += section("help.diagnosticTitle") + t("help.diagnostic") + "\n";
        return help;
    }
    const toolIds = {
        "vualtoo-normal": "tool.normal",
        "vualtoo-aide": "tool.help",
        "vualtoo-help": "tool.help",
        "vualtoo-help-btn": "tool.help",
        "vualtoo-bold": "tool.bold",
        "vualtoo-font": "tool.font",
        "vualtoo-line": "tool.line",
        "vualtoo-uppercase": "tool.uppercase",
        "vualtoo-contrast": "tool.contrast",
        "vualtoo-light": "tool.contrastLight",
        "vualtoo-medium": "tool.contrastMedium",
        "vualtoo-dark": "tool.contrastDark",
        "vualtoo-ruler-btn": "tool.ruler",
        "vualtoo-zebra-btn": "tool.zebra",
        "vualtoo-maskbtn": "tool.mask",
        "vualtoo-column": "tool.column",
        "vualtoo-zebra": "tool.zebra",
        "vualtoo-focusbtn": "tool.focus",
        "vualtoo-scrollbar": "tool.scroll",
        "vualtoo-loupe": "tool.magnifier",
        "vualtoo-help-close": "tool.helpClose",
        "vualtoo-aria-close": "tool.helpClose",
        "vualtoo-aria-copy": "aria.copy"
    };
    const tabKeys = {
        texte: "tab.text",
        affichage: "tab.display",
        lecture: "tab.reading",
        navigation: "tab.navigation",
        outils: "tab.tools"
    };
    function setAttribute(element, name, value) {
        const shortcut = name === "title" && element?.getAttribute("data-vualtoo-shortcut-hint");
        if (shortcut && !value.endsWith(` (${shortcut})`)) value += ` (${shortcut})`;
        if (element && element.getAttribute(name) !== value) element.setAttribute(name, value);
    }
    function setText(element, value) {
        if (element && element.textContent !== value) element.textContent = value;
    }
    function escapeHTML(text) {
        return text.replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character]));
    }
    // Matches the reference Markdown subset. Help contains no links or event handlers.
        function helpHTML(markdown) {
        let list = false;
        let html = "";
        for (const raw of markdown.split("\n")) {
            const line = raw.trim();
            if (!line.startsWith("- ") && list) {
                html += "</ul>";
                list = false;
            }
            if (!line) continue;
            const inline = value => escapeHTML(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
            if (line.startsWith("## ")) html += `<h3>${inline(line.slice(3))}</h3>`; else if (line.startsWith("# ")) html += `<h2>${inline(line.slice(2))}</h2>`; else if (line.startsWith("- ")) {
                if (!list) {
                    html += "<ul>";
                    list = true;
                }
                html += `<li>${inline(line.slice(2))}</li>`;
            } else html += `<p>${inline(line)}</p>`;
        }
        return html + (list ? "</ul>" : "");
    }
    function normalized(value) {
        return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " ").replace(/\s+/g, " ").trim();
    }
    function createLocalization(doc, getLanguage, options = {}) {
        const win = doc.defaultView;
        let destroyed = false;
        let lastHelp = "";
        let diagnosticText = {
            source: "",
            translated: ""
        };
        const originalText = new WeakMap;
        const style = doc.createElement("style");
        style.id = "vualtoo-i18n-style";
        style.dataset.vualtooUi = "localization";
        style.textContent = '#vualtoo-bar[data-vualtoo-mode="light"] #vualtoo-switch.active::before,body:not(.vualtoo-disabled) #vualtoo-bar[data-vualtoo-mode="full"] #vualtoo-switch::before{content:attr(data-vualtoo-on-label)!important}#vualtoo-bar[data-vualtoo-mode="light"] #vualtoo-switch:not(.active)::before,body.vualtoo-disabled #vualtoo-bar[data-vualtoo-mode="full"] #vualtoo-switch::before{content:attr(data-vualtoo-off-label)!important}';
        doc.head.append(style);
        let observer;
        function refresh() {
            if (destroyed) return;
            const language = resolveLanguage(getLanguage());
            const brand = options.brand || "Vualtoo";
            const t = (key, params = {}) => translate(language, key, {
                brand: brand,
                ...params
            });
            const bar = doc.getElementById("vualtoo-bar");
            const mode = bar?.getAttribute("data-vualtoo-mode") || (doc.getElementById("panel-texte") ? "full" : "light");
            setAttribute(bar, "data-vualtoo-mode", mode);
            const localizedRoots = [ "vualtoo-bar", "vualtoo-help-overlay" ];
            localizedRoots.push("vualtoo-aria-overlay");
            for (const id of localizedRoots) {
                const element = doc.getElementById(id);
                setAttribute(element, "lang", language);
                setAttribute(element, "dir", language === "ar" ? "rtl" : "ltr");
            }
            setText(doc.getElementById("vualtoo-logo"), brand);
            if (options.version) setText(doc.getElementById("vualtoo-version"), options.version);
            for (const [id, key] of Object.entries(toolIds)) {
                const element = doc.getElementById(id);
                if (!element) continue;
                const label = t(key);
                setText(element, label);
                setAttribute(element, "title", label);
                setAttribute(element, "aria-label", label);
            }
            // In Light, vualtoo-ruler identifies the aid itself, not a button.
                        if (mode === "full") {
                const ruler = doc.getElementById("vualtoo-ruler");
                setText(ruler, t("tool.ruler"));
                setAttribute(ruler, "title", t("tool.ruler"));
                setAttribute(ruler, "aria-label", t("tool.ruler"));
            }
            const switchElement = doc.getElementById("vualtoo-switch");
            const enabled = mode === "full" ? !doc.body.classList.contains("vualtoo-disabled") : switchElement?.classList.contains("active");
            setAttribute(switchElement, "data-vualtoo-on-label", t("tool.on"));
            setAttribute(switchElement, "data-vualtoo-off-label", t("tool.off"));
            setAttribute(switchElement, "title", t(enabled ? "tool.toggleOn" : "tool.toggleOff"));
            setAttribute(switchElement, "aria-label", t(enabled ? "tool.toggleOn" : "tool.toggleOff"));
            for (const [id, key] of [ [ "vualtoo-a-plus", "tool.zoomIn" ], [ "vualtoo-a-moins", "tool.zoomOut" ], [ "vualtoo-close", "tool.close" ], [ "vualtoo-persist-ico", "persistence.active" ] ]) {
                const element = doc.getElementById(id);
                setAttribute(element, "title", t(key));
                setAttribute(element, "aria-label", t(key));
            }
            const barStyle = doc.getElementById("vualtoo-bar-style");
            const styleKey = [ "style.standard", "style.readable", "style.white" ][Number(barStyle?.getAttribute("data-vualtoo-bar-style"))] || "style.standard";
            const styleLabel = t("style.title", {
                style: t(styleKey)
            });
            setAttribute(barStyle, "title", styleLabel);
            setAttribute(barStyle, "aria-label", styleLabel);
            const table = doc.getElementById("vualtoo-table-focus");
            setText(table, t("tool.tableFocus"));
            setAttribute(table, "title", t(table?.disabled ? "tool.tableUnavailable" : "tool.tableFocus"));
            setAttribute(table, "aria-label", t(table?.disabled ? "tool.tableUnavailable" : "tool.tableFocus"));
            const zebra = doc.getElementById("vualtoo-zebra-btn");
            if (table && !table.hidden) setText(zebra, t("tool.zebraShort"));
            if (mode === "light") {
                const contrast = doc.getElementById("vualtoo-contrast");
                const key = doc.body.classList.contains("vualtoo-contraste-1") ? "tool.contrastLightActive" : doc.body.classList.contains("vualtoo-contraste-2") ? "tool.contrastDarkActive" : doc.body.classList.contains("vualtoo-contraste-3") ? "tool.contrastMediumActive" : "tool.contrastNormal";
                setAttribute(contrast, "title", t(key));
                setAttribute(contrast, "aria-label", t(key));
            }
            for (const tab of doc.querySelectorAll("#vualtoo-bar .vualtoo-tab[data-panel]")) {
                const panelName = tab.getAttribute("data-panel");
                const label = t(tabKeys[panelName]);
                const active = !!doc.getElementById(`panel-${panelName}`)?.querySelector(".vualtoo-tool.active,.vualtoo-img-option.active");
                setText(tab, label);
                setAttribute(tab, "data-vualtoo-tab-label", label);
                setAttribute(tab, "title", t(active ? "tab.active" : "tab.inactive", {
                    label: label
                }));
                setAttribute(tab, "aria-label", t(active ? "tab.active" : "tab.inactive", {
                    label: label
                }));
            }
            for (const image of doc.querySelectorAll("#vualtoo-bar .vualtoo-img-option")) {
                const key = [ "images.normal", "images.frame", "images.filter" ][Number(image.id.slice(-1))];
                setAttribute(image, "title", t(key));
                setAttribute(image, "aria-label", t(key));
            }
            const markdown = helpMarkdown(language, mode, brand);
            setText(doc.getElementById("vualtoo-help-md"), markdown);
            setAttribute(doc.getElementById("vualtoo-help-box"), "aria-label", t("tool.helpTitle"));
            const helpContent = doc.getElementById("vualtoo-help-content");
            if (helpContent?.childNodes.length && markdown !== lastHelp) helpContent.innerHTML = helpHTML(markdown);
            lastHelp = markdown;
            const ariaBox = doc.getElementById("vualtoo-aria-box");
            setAttribute(ariaBox, "aria-label", t("aria.title"));
            setText(ariaBox?.querySelector("h2"), t("aria.title"));
            const sourceMap = new Map(translationKeys.filter(key => key.startsWith("aria.")).map(key => [ normalized(messages[key][0]), key ]));
            sourceMap.set(normalized("Champs Webdev chargés"), "aria.fields");
            sourceMap.set(normalized("Aucune recommandation ARIA détectée pour les champs Webdev résolus."), "aria.noRecommendations");
            sourceMap.set(normalized("Nom du champ"), "aria.fieldName");
            sourceMap.set("La liste des champs Webdev est vide. Aucun champ non resolu n est liste.", "aria.noFields");
            sourceMap.set("N", "aria.number");
            const patterns = [ "aria.missingLabel", "aria.missingDescription", "aria.invalidRole", "aria.duplicate", "aria.uniqueAdvice" ].map(key => {
                const names = [];
                const pattern = normalized(messages[key][0]).split(/(\{\w+\})/).map(part => {
                    const name = part.match(/^\{(\w+)\}$/)?.[1];
                    if (name) {
                        names.push(name);
                        return "(.+?)";
                    }
                    return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                }).join("");
                return {
                    key: key,
                    names: names,
                    pattern: new RegExp(`^${pattern}$`)
                };
            });
            function localizeText(source) {
                const stripped = source.trim();
                const colon = stripped.endsWith(":");
                const key = sourceMap.get(normalized(colon ? stripped.slice(0, -1) : stripped));
                if (key) return source.replace(stripped, t(key) + (colon ? " :" : ""));
                for (const entry of patterns) {
                    const match = normalized(stripped).match(entry.pattern);
                    if (match) {
                        // Source variable values are slices from the original diagnostic. The
                        // standard variable diagnostics use unaccented prefixes and suffixes.
                        const values = Object.fromEntries(entry.names.map((name, index) => [ name, match[index + 1] ]));
                        if (entry.key === "aria.missingLabel" || entry.key === "aria.missingDescription" || entry.key === "aria.invalidRole") values[entry.names[0]] = stripped.slice(stripped.indexOf(":") + 1).trim();
                        if (entry.key === "aria.uniqueAdvice") values.id = stripped.match(/id="(.*)"/)[1];
                        if (entry.key === "aria.duplicate") {
                            const duplicate = stripped.match(/: "(.*)" \((\d+) occurrences.*concerne : (.*)\.$/);
                            if (duplicate) [, values.id, values.count, values.element] = duplicate;
                        }
                        return source.replace(stripped, t(entry.key, values));
                    }
                }
                // Sample accessible names are prose; attribute names and values such as
                // role="button" remain unchanged.
                                return source.replace(/Libelle utile|Libelle du bouton|Libelle de l action|Libelle du champ/g, value => t({
                    "Libelle utile": "aria.usefulLabel",
                    "Libelle du bouton": "aria.buttonLabel",
                    "Libelle de l action": "aria.actionLabel",
                    "Libelle du champ": "aria.fieldLabel"
                }[value]));
            }
            if (typeof win.VUALTOO_ARIA_LAST_TEXT === "string") {
                if (win.VUALTOO_ARIA_LAST_TEXT !== diagnosticText.translated) diagnosticText.source = win.VUALTOO_ARIA_LAST_TEXT;
                const rows = diagnosticText.source.split("\n");
                diagnosticText.translated = rows.map(row => {
                    if (row === "Diagnostic ARIA Watoo") return t("aria.title");
                    const separator = row.indexOf(" : ");
                    if (separator >= 0 && sourceMap.has(normalized(row.slice(0, separator)))) return localizeText(row.slice(0, separator)) + " : " + localizeText(row.slice(separator + 3));
                    return localizeText(row);
                }).join("\n");
                win.VUALTOO_ARIA_LAST_TEXT = diagnosticText.translated;
            }
            for (const root of [ doc.getElementById("vualtoo-aria-content"), doc.getElementById("vualtoo-aria-status") ]) {
                if (!root) continue;
                const walker = doc.createTreeWalker(root, 4);
                let node;
                while (node = walker.nextNode()) {
                    // Host field identifiers are data, not translatable interface labels.
                    if (node.parentElement?.closest("tbody td:nth-child(2)")) continue;
                    let record = originalText.get(node);
                    if (!record || node.nodeValue !== record.translated) record = {
                        source: node.nodeValue
                    };
                    record.translated = localizeText(record.source);
                    if (node.nodeValue !== record.translated) node.nodeValue = record.translated;
                    originalText.set(node, record);
                }
            }
            const column = doc.getElementById("vualtoo-column-flow");
            if (column?.children.length === 1) {
                const empty = column.firstElementChild;
                if (/^Aucun contenu lisible d/.test(empty.textContent) || originalText.get(empty)?.source === "tool.noContent") {
                    originalText.set(empty, {
                        source: "tool.noContent"
                    });
                    setText(empty, t("tool.noContent"));
                }
            }
            // Drop only our own pending records; future engine changes are still observed.
                        observer?.takeRecords();
        }
        if (win.MutationObserver) {
            observer = new win.MutationObserver(records => {
                if (records.some(record => {
                    const element = record.target.nodeType === 1 ? record.target : record.target.parentElement;
                    return element === doc.documentElement || element === doc.body || element?.closest("#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-column-reader") || [ ...record.addedNodes || [] ].some(node => node.nodeType === 1 && /^vualtoo-(bar|help|aria)/.test(node.id));
                })) refresh();
            });
            observer.observe(doc.documentElement, {
                subtree: true,
                childList: true,
                characterData: true,
                attributes: true,
                attributeFilter: [ "class", "title", "aria-label", "data-vualtoo-bar-style", "hidden", "disabled", "lang" ]
            });
        }
        refresh();
        return {
            refresh: refresh,
            destroy() {
                destroyed = true;
                observer?.disconnect();
                style.remove();
            }
        };
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    // The build embeds the original SVG source. No image URL is needed by a host.
        function createLaunchers(doc, onOpen, getLanguage, svgSource) {
        const records = new Map;
        const template = doc.createElement("template");
        template.innerHTML = svgSource;
        const originalSvg = template.content.querySelector("svg");
        if (!originalSvg) throw new Error("The embedded Vualtoo launcher SVG is unavailable.");
        let destroyed = false;
        let observer;
        function remove(record) {
            record.button.removeEventListener("click", record.open);
            if (record.created) record.button.remove(); else {
                record.svg.remove();
                for (const [attribute, value] of Object.entries(record.attributes)) {
                    if (value === null) record.button.removeAttribute(attribute); else record.button.setAttribute(attribute, value);
                }
                if (!record.hadClass) record.button.classList.remove("vualtoo-open-button");
            }
        }
        function refresh() {
            if (destroyed) return;
            for (const [placeholder, record] of records) {
                if (!doc.documentElement.contains(placeholder) || !placeholder.matches(".vualtoo-open") || !placeholder.contains(record.button)) {
                    remove(record);
                    records.delete(placeholder);
                }
            }
            for (const placeholder of doc.querySelectorAll(".vualtoo-open")) {
                if (records.has(placeholder) || !placeholder.matches("div,span,section,button") || placeholder.children.length || placeholder.textContent.trim()) continue;
                const created = placeholder.tagName !== "BUTTON";
                const button = created ? doc.createElement("button") : placeholder;
                const attributes = Object.fromEntries([ "type", "aria-label", "title", "data-vualtoo-ui", "style" ].map(name => [ name, button.getAttribute(name) ]));
                const hadClass = button.classList.contains("vualtoo-open-button");
                button.type = "button";
                button.classList.add("vualtoo-open-button");
                button.dataset.vualtooUi = "launcher";
                button.style.setProperty("background", "#fff", "important");
                button.style.setProperty("filter", "none", "important");
                const svg = originalSvg.cloneNode(true);
                svg.classList.add("vualtoo-ignore-img");
                svg.setAttribute("aria-hidden", "true");
                svg.setAttribute("focusable", "false");
                svg.setAttribute("width", "32");
                svg.setAttribute("height", "32");
                svg.style.setProperty("background", "transparent", "important");
                svg.style.setProperty("filter", "none", "important");
                for (const shape of svg.querySelectorAll('[fill="currentColor"]')) shape.style.setProperty("fill", "#000", "important");
                const open = () => onOpen(button);
                button.append(svg);
                button.addEventListener("click", open);
                if (created) placeholder.append(button);
                records.set(placeholder, {
                    button: button,
                    svg: svg,
                    open: open,
                    created: created,
                    attributes: attributes,
                    hadClass: hadClass
                });
            }
            const label = translate(getLanguage(), "launcher.open");
            for (const {button: button} of records.values()) {
                button.setAttribute("aria-label", label);
                button.title = label;
            }
            observer?.takeRecords();
        }
        if (doc.defaultView.MutationObserver) {
            observer = new doc.defaultView.MutationObserver(refresh);
            observer.observe(doc.documentElement, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: [ "class", "lang" ]
            });
        }
        refresh();
        return {
            refresh: refresh,
            get buttons() {
                return [ ...records.values() ].map(record => record.button);
            },
            destroy() {
                if (destroyed) return;
                destroyed = true;
                observer?.disconnect();
                for (const record of records.values()) remove(record);
                records.clear();
            }
        };
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    // Keep the reference analyser, its criteria, and its row format. These hooks
    // supply the field inventory and native HTML names that Webdev supplied before.
        function installAriaDiagnostic(doc, getState, refreshLocalization = () => {}) {
        const win = doc.defaultView;
        const nativeRun = win.VUALTOO_ARIA_Diag;
        if (typeof nativeRun !== "function") throw new Error("Native ARIA diagnostic is unavailable.");
        const ownSelector = "#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-help-md,#vualtoo-aria-overlay,[data-vualtoo-ui],#vualtoo-config-json,#vualtoo-table-focus-overlay,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-zebra-line-overlay,#vualtoo-magnifier,#vualtoo-column-reader,.vualtoo-scroll-proxy,.vualtoo-btn-picto,.vualtoo-bottom-spacer,#vualtoo-scroll-spacer,.vualtoo-scroll-spacer,#vualtoo-test-copy-panel,#vualtoo-test-progress";
        const replaced = new Map;
        let fieldInfo = new WeakMap, destroyed = false, hasReport = false;
        const language = () => getState().language || getState().options?.language || "en";
        const t = key => translate(language(), key, {
            brand: "Vualtoo"
        });
        function replace(name, value) {
            if (!replaced.has(name)) replaced.set(name, Object.getOwnPropertyDescriptor(win, name));
            win[name] = value;
        }
        function selector(element) {
            const parts = [];
            for (let node = element; node && node !== doc.body; node = node.parentElement) {
                const tag = node.tagName.toLowerCase();
                const escaped = node.id && win.CSS?.escape(node.id);
                if (escaped && doc.querySelectorAll(`#${escaped}`).length === 1) {
                    parts.unshift(`${tag}#${escaped}`);
                    break;
                }
                const siblings = node.parentElement ? [ ...node.parentElement.children ].filter(child => child.tagName === node.tagName) : [];
                parts.unshift(`${tag}${escaped ? `#${escaped}` : ""}:nth-of-type(${siblings.indexOf(node) + 1})`);
            }
            return parts.join(" > ") || "body";
        }
        function inventory() {
            fieldInfo = new WeakMap;
            const elements = [ doc.body, ...doc.querySelectorAll("body *") ].filter(element => !element.closest(ownSelector) && !element.matches("script,style,link,meta,template,noscript"));
            const fields = elements.map((element, index) => {
                const info = {
                    id: element.id || element.getAttribute("name") || `HTML_${index + 1}`,
                    nom: selector(element),
                    type: "HTML",
                    source: "html"
                };
                fieldInfo.set(element, info);
                return info;
            });
            win.WatooARIASetChampJSON(fields);
            win.VUALTOO_ARIA_FIELDS_STATUS = "HTML_INVENTORY";
            win.VUALTOO_ARIA_AJAX_FUNCTION = "";
        }
        function contentName(element) {
            return [ ...element.childNodes ].map(node => {
                if (node.nodeType === 3) return node.nodeValue || "";
                if (node.nodeType !== 1 || node.hidden || node.getAttribute("aria-hidden") === "true" || node.matches("script,style")) return "";
                return node.getAttribute("aria-label") || (node.tagName === "IMG" ? node.getAttribute("alt") || "" : contentName(node));
            }).join(" ").replace(/\s+/g, " ").trim();
        }
        function htmlName(element) {
            if (!element) return "";
            const references = element.getAttribute("aria-labelledby")?.trim().split(/\s+/) || [];
            const referencedName = references.map(id => doc.getElementById(id)?.textContent || "").join(" ").trim();
            if (referencedName) return referencedName;
            const ariaLabel = element.getAttribute("aria-label")?.trim();
            if (ariaLabel) return ariaLabel;
            const labels = [ ...element.labels || [] ].map(label => contentName(label)).join(" ").trim();
            if (labels) return labels;
            const tag = element.tagName.toLowerCase();
            if (tag === "img" || tag === "input" && element.type === "image") return element.getAttribute("alt")?.trim() || element.title.trim();
            if (tag === "input") {
                if ([ "button", "submit", "reset" ].includes(element.type)) return element.value.trim() || element.title.trim() || ({
                    submit: "Submit",
                    reset: "Reset"
                }[element.type] || "");
                return element.title.trim();
            }
            if (tag === "textarea" || tag === "select") return element.title.trim();
            return contentName(element) || element.title.trim();
        }
        function markdownCell(value) {
            return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/\r?\n/g, "<br>");
        }
        function updateReport() {
            const overlay = doc.getElementById("vualtoo-aria-overlay");
            if (!overlay || !hasReport) return;
            overlay.dataset.vualtooUi = "aria-diagnostic";
            const content = doc.getElementById("vualtoo-aria-content");
            // The reference's AJAX line is specific to its original Webdev transport.
                        for (const paragraph of [ ...content.querySelectorAll(":scope > p") ]) {
                const label = paragraph.querySelector("b");
                if (!label) continue;
                if ([ translate("fr", "aria.ajax"), translate("en", "aria.ajax"), translate("de", "aria.ajax"), translate("es", "aria.ajax"), translate("ar", "aria.ajax") ].some(value => label.textContent.replace(/\s*:\s*$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "") === value.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))) paragraph.remove(); else if ([ translate("fr", "aria.fields"), translate("en", "aria.fields"), translate("de", "aria.fields"), translate("es", "aria.fields"), translate("ar", "aria.fields") ].some(value => label.textContent.replace(/\s*:\s*$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "") === value.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))) {
                    label.textContent = "HTML :";
                    paragraph.lastChild.textContent = ` ${win.VUALTOO_ARIA_FIELDS_COUNT}`;
                }
            }
            const rows = [ ...content.querySelectorAll("tbody tr") ].map(row => [ ...row.cells ].map(cell => markdownCell(cell.textContent)));
            const headers = [ "aria.number", "aria.fieldName", "aria.need", "aria.attribute" ].map(key => markdownCell(t(key)));
            const out = [ `# ${t("aria.title")}`, "", `${t("aria.date")} : ${win.VUALTOO_ARIA_LAST_DATE || ""}`, `${t("aria.page")} : ${win.location.href}`, `HTML : ${win.VUALTOO_ARIA_FIELDS_COUNT || 0}`, `${t("aria.total")} : ${(win.VUALTOO_ARIA_LAST || []).length}`, "", `| ${headers.join(" | ")} |`, "| --- | --- | --- | --- |", ...rows.map(row => `| ${row.join(" | ")} |`) ];
            if (!rows.length) out.push("", t("aria.noRecommendations"));
            win.VUALTOO_ARIA_LAST_TEXT = out.join("\n");
            const status = doc.getElementById("vualtoo-aria-status");
            if (status) status.setAttribute("role", "status");
        }
        function run() {
            if (destroyed) throw new Error("ARIA diagnostic has been destroyed.");
            if (!getState().opened) throw new Error("Open Vualtoo before running VUALTOO_ARIA_Diag().");
            inventory();
            const result = nativeRun();
            hasReport = true;
            refreshLocalization();
            updateReport();
            win.console?.log(win.VUALTOO_ARIA_LAST_TEXT);
            return result;
        }
        function refreshReport() {
            if (destroyed || !hasReport) return;
            if (!getState().opened && doc.body.classList.contains("vualtoo-aria-open")) win.WatooARIAFerme();
            updateReport();
        }
        function trapFocus(event) {
            if (destroyed || !doc.body.classList.contains("vualtoo-aria-open")) return false;
            if (event.key === "Escape") {
                event.preventDefault();
                event.stopImmediatePropagation();
                win.WatooARIAFerme();
                return true;
            }
            if (event.key !== "Tab") return false;
            const buttons = [ ...doc.querySelectorAll("#vualtoo-aria-box button:not([disabled])") ];
            event.preventDefault();
            event.stopImmediatePropagation();
            const index = buttons.indexOf(doc.activeElement), direction = event.shiftKey ? -1 : 1;
            const next = index < 0 ? event.shiftKey ? buttons.length - 1 : 0 : (index + direction + buttons.length) % buttons.length;
            buttons[next]?.focus();
            return true;
        }
        replace("VUALTOO_ARIA_HTML_FIELD_INFO", element => fieldInfo.get(element) || null);
        replace("VUALTOO_ARIA_HTML_NAME", htmlName);
        replace("VUALTOO_ARIA_Diag", run);
        replace("WatooARIADiag", run);
        replace("WatooARIA_Diag", run);
        doc.addEventListener("vualtoo-change", refreshReport);
        doc.addEventListener("keydown", trapFocus, true);
        return {
            run: run,
            handleKey: trapFocus,
            destroy() {
                if (destroyed) return;
                destroyed = true;
                doc.removeEventListener("vualtoo-change", refreshReport);
                doc.removeEventListener("keydown", trapFocus, true);
                doc.body.classList.remove("vualtoo-aria-open");
                doc.getElementById("vualtoo-aria-overlay")?.remove();
                fieldInfo = new WeakMap;
                for (const [name, descriptor] of replaced) {
                    if (descriptor) Object.defineProperty(win, name, descriptor); else delete win[name];
                }
            }
        };
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    // Port of the native Watoo V4 active self-test. The exact unmodified payload
    // and SHA-256 provenance are in references/watoo-v4/self-test.{js,manifest.json}.
    // This module is included in both development and production distributions.
        function installSelfTest(doc, api, hooks = {}) {
        const window = doc.defaultView, document = doc;
        const location = window.location, console = window.console;
        const getComputedStyle = window.getComputedStyle.bind(window);
        const setTimeout = window.setTimeout.bind(window), clearTimeout = window.clearTimeout.bind(window);
        const addEventListener = window.addEventListener.bind(window), removeEventListener = window.removeEventListener.bind(window);
        const MouseEvent = window.MouseEvent, KeyboardEvent = window.KeyboardEvent;
        var T = {
            component: "VUALTOO",
            version: "v4.00",
            mode: "actif",
            context: "auto",
            row: [],
            visual: [],
            lastReport: "",
            running: false,
            restoration: "NON_EXECUTEE",
            error: [],
            handler: null,
            oldClick: null,
            oldMessage: null,
            saveClick: 0,
            resetMessage: [],
            panel: null,
            fieldTrack: null,
            configFieldID: "C3",
            q: function(id) {
                return document.getElementById(id);
            },
            qa: function(s) {
                return [].slice.call(document.querySelectorAll(s));
            },
            wait: function(ms) {
                return new Promise(function(r) {
                    setTimeout(r, ms);
                });
            },
            proof: function(v) {
                if (v === undefined || v === null) return "";
                if (typeof v === "string") return v.replace(/[\r\n|]+/g, " ");
                try {
                    return JSON.stringify(v).replace(/[\r\n|]+/g, " ");
                } catch (e) {
                    return String(v);
                }
            },
            branch: function() {
                var b = String(window.WATOO_V4_BRANCH_LOADED || window.WATOO_V4_BRANCH || "").toLowerCase(), bar = this.q("vualtoo-bar");
                if (bar && bar.querySelector(".vualtoo-tab")) b = "full"; else if (bar && bar.querySelector("#vualtoo-contrast")) b = "light";
                return /^(full|light)$/.test(b) ? b : "";
            },
            add: function(st, code, ctx, sev, msg, p) {
                this.row.push([ st, code, this.version, this.branch().toUpperCase() || "INCONNUE", ctx, sev, msg, this.proof(p) ].join("|"));
            },
            seedVisual: function() {
                this.visual = [ "MAN|V01|v4.00|BRANCHE|VISUEL_CHARGEMENT|S1|Une seule barre, branche attendue, bouton source masque et aucune erreur JavaScript.|", "MAN|V02|v4.00|FULL|VISUEL_ONGLET|S1|Etoile et fond distinctif sans soulignement sur tout onglet contenant une fonction active.|", "MAN|V03|v4.00|LIGHT|TABLE_VISIBLE|S1|Focus table visible et actif ; la premiere cellule est amenee dans la zone visible, puis le defilement initial est restaure a la sortie.|", "MAN|V04|v4.00|LIGHT|TABLE_MASQUEE|S1|Focus table visible, grise et inactif lorsque les tables admissibles existent uniquement dans un contenu masque.|", "MAN|V05|v4.00|LIGHT|TABLE_ABSENTE|S1|Focus table absent lorsqu aucune table admissible n existe dans la page.|", "MAN|V06|v4.00|BRANCHE|VISUEL_RESTAURATION|S1|Etat initial, ouverture, style, contenu actif et defilement exactement restaures en fin d audit.|" ];
            },
            build: function(type) {
                var a = [ "VUALTOO_TEST_V1", "TYPE|" + type, "DATE|" + (new Date).toISOString(), "URL|" + location.href, "COMPOSANT|" + this.component, "VERSION|" + this.version, "MODE_TEST|" + this.mode, "BRANCHE|" + (this.branch().toUpperCase() || "INCONNUE"), "CONTEXTE_TEST|" + this.context, "RESTAURATION|" + (type === "AUDIT_ACTIF" ? this.restoration : "NON_APPLICABLE"), "RESULTATS", "STATUT|CODE|VERSION|BRANCHE|CONTEXTE|SEVERITE|MESSAGE|PREUVES" ].concat(this.row);
                a.push("VERIFICATIONS_VISUELLES");
                a = a.concat(this.visual);
                a.push("FIN_RAPPORT");
                return a.join("\n");
            },
            ready: function() {
                var b = this.branch();
                if (window.WATOO_V4_PAYLOAD_LOADED !== "1" || !b) return false;
                return b === "full" ? window.WATOO_FULL_READY_JS === "1" && window.Watoo && typeof window.Watoo.getConfigJSON === "function" : window.WatooV2Ready && window.WatooState && typeof window.WatooGetConfigJSON === "function";
            },
            waitReady: function() {
                var s = this;
                return new Promise(function(r) {
                    var t = Date.now();
                    (function f() {
                        if (s.ready()) return r(true);
                        if (Date.now() - t > 8e3) return r(false);
                        setTimeout(f, 80);
                    })();
                });
            },
            parse: function(s) {
                try {
                    return JSON.parse(String(s || "").trim());
                } catch (e) {
                    return null;
                }
            },
            canon: function(v) {
                var o = null, s = this;
                if (v === null || typeof v !== "object") return v;
                if (Array.isArray(v)) return v.map(function(x) {
                    return s.canon(x);
                });
                o = {};
                Object.keys(v).sort().forEach(function(k) {
                    o[k] = s.canon(v[k]);
                });
                return o;
            },
            norm: function(s) {
                var o = this.parse(s);
                return o && typeof o === "object" ? JSON.stringify(this.canon(o)) : "";
            },
            cfgJSON: function() {
                try {
                    return this.branch() === "full" ? window.Watoo.getConfigJSON() : window.WatooGetConfigJSON();
                } catch (e) {
                    return String(window.WATOO_CONFIG_JSON || "");
                }
            },
            cfg: function() {
                return this.parse(this.cfgJSON());
            },
            apply: function(s) {
                try {
                    if (this.branch() === "full") {
                        window.Watoo.applyConfigJSON(s);
                        return true;
                    }
                    window.WatooApplyConfigJSON(s);
                    return true;
                } catch (e) {
                    return false;
                }
            },
            field: function() {
                var e = this.q(this.configFieldID), n = null;
                if (!e) {
                    n = document.getElementsByName(this.configFieldID);
                    if (n && n.length) e = n[0];
                }
                return e;
            },
            fieldCheck: function() {
                var e = this.field(), fv = e ? String(e.value || "") : "", rv = this.cfgJSON(), fn = this.norm(fv), rn = this.norm(rv);
                return {
                    ok: !!e && !!fv.trim() && !!fn && !!rn && fn === rn,
                    norm: fn,
                    evidence: {
                        champ: !!e,
                        nonVide: !!fv.trim(),
                        jsonChamp: !!fn,
                        jsonRuntime: !!rn,
                        equivalent: !!fn && fn === rn
                    }
                };
            },
            track: function() {
                var c = this.fieldCheck(), t = this.fieldTrack;
                if (t) {
                    t.sample++;
                    if (c.norm && c.norm !== t.before) {
                        t.changed = true;
                        if (c.ok) t.synced = true;
                    }
                    t.last = c.evidence;
                }
                return c;
            },
            displayed: function(e) {
                var c = null, r = null;
                if (!e) return false;
                try {
                    c = getComputedStyle(e);
                    r = e.getBoundingClientRect();
                    return !e.hidden && c.display !== "none" && c.visibility !== "hidden" && r.width > 0 && r.height > 0;
                } catch (x) {
                    return false;
                }
            },
            barVisible: function() {
                return this.displayed(this.q("vualtoo-bar"));
            },
            open: function() {
                if (this.branch() === "full") {
                    if (!this.q("vualtoo-bar") && window.Watoo.init) window.Watoo.init();
                    window.Watoo.show(window.WATOO_V4_OPENER || document.activeElement);
                } else {
                    if (!this.q("vualtoo-bar") && window.WatooInitialise) window.WatooInitialise();
                    window.WatooAffiche(window.WATOO_V4_OPENER || document.activeElement);
                }
                return true;
            },
            close: function() {
                if (this.branch() === "full") window.Watoo.close(); else window.WatooFerme();
            },
            panelName: function() {
                return this.branch() === "full" && window.Watoo.activePanel ? window.Watoo.activePanel() : "texte";
            },
            setPanel: function(p) {
                if (this.branch() === "full" && window.Watoo.setPanel) window.Watoo.setPanel(p);
            },
            style: function(v) {
                if (this.branch() === "full") window.Watoo.applyBarStyle(v); else window.WatooLightApplyBarStyle(v);
            },
            styleState: function() {
                return this.branch() === "full" ? Number(window.Watoo.barStyle || 0) : Number(window.WATOO_LIGHT_BAR_STYLE || 0);
            },
            capture: function() {
                var f = document.querySelector("[data-vualtoo-host]") || document.querySelector("body>form[name]") || document.querySelector("body>form"), fc = this.fieldCheck(), j = this.cfgJSON();
                return {
                    json: j,
                    norm: this.norm(j),
                    fieldNorm: fc.norm,
                    open: this.barVisible(),
                    panel: this.panelName(),
                    wx: window.pageXOffset || 0,
                    wy: window.pageYOffset || 0,
                    f: f,
                    fx: f ? f.scrollLeft : 0,
                    fy: f ? f.scrollTop : 0,
                    suppress: !!window.WATOO_SUPPRESS_SAVE
                };
            },
            restore: async function(s) {
                var ok = false;
                try {
                    window.WATOO_SUPPRESS_SAVE = true;
                    this.apply(s.json);
                    if (this.branch() === "full" && window.Watoo.notifyConfigChange) window.Watoo.notifyConfigChange(); else if (window.WatooForceConfigChange) window.WatooForceConfigChange();
                    this.setPanel(s.panel);
                    s.open ? this.open() : this.close();
                    await this.wait(550);
                    window.scrollTo(s.wx, s.wy);
                    if (s.f) {
                        s.f.scrollLeft = s.fx;
                        s.f.scrollTop = s.fy;
                    }
                    await this.wait(160);
                    ok = this.norm(this.cfgJSON()) === s.norm && this.barVisible() === s.open;
                } catch (e) {
                    this.error.push(String(e && e.stack || e));
                }
                window.WATOO_SUPPRESS_SAVE = s.suppress;
                this.restoration = ok ? "OK" : "KO";
                return ok;
            },
            progress: function(t) {
                var p = this.panel;
                if (!p) {
                    p = document.createElement("div");
                    p.id = "vualtoo-test-progress";
                    p.style.cssText = "all:initial;position:fixed!important;left:18px!important;bottom:18px!important;z-index:2147483647!important;padding:10px 14px!important;background:#fff!important;color:#000!important;border:3px solid #000!important;font:700 16px Arial,sans-serif!important";
                    document.body.appendChild(p);
                    this.panel = p;
                }
                p.textContent = "VUALTOO_TEST_V1 - " + t;
            },
            step: async function(t, ms) {
                this.progress(t);
                await this.wait(ms || 400);
                this.track();
            },
            removeProgress: function() {
                if (this.panel && this.panel.parentNode) this.panel.remove();
                this.panel = null;
            },
            click: function(id) {
                var e = this.q(id);
                if (!e) return false;
                e.click();
                return true;
            },
            active: function(id) {
                var e = this.q(id);
                return !!(e && e.classList.contains("active"));
            },
            resetLocal: function() {
                if (this.branch() === "full") {
                    window.Watoo.reset();
                    window.Watoo.applyBarStyle(0);
                    window.Watoo.setPanel("texte");
                } else {
                    if (window.WatooState.active === false && window.WatooToggle) window.WatooToggle();
                    window.WatooReset();
                    window.WatooLightApplyBarStyle(0);
                }
            },
            tabProof: function() {
                var s = this;
                return this.qa(".vualtoo-tab[data-panel]").map(function(t) {
                    var p = s.q("panel-" + t.getAttribute("data-panel"));
                    return {
                        panel: t.getAttribute("data-panel"),
                        selected: t.classList.contains("active"),
                        marked: t.classList.contains("vualtoo-tab-has-active"),
                        hasActive: !!(p && p.querySelector(".vualtoo-tool.active,.vualtoo-img-option.active"))
                    };
                });
            },
            focusState: function() {
                var b = this.q("vualtoo-table-focus"), state = {
                    existe: false,
                    disponible: false,
                    total: 0,
                    visible: 0
                }, shown = false, disabled = true;
                if (typeof window.WatooTableEtat === "function") try {
                    state = window.WatooTableEtat() || state;
                } catch (e) {}
                shown = this.displayed(b);
                disabled = !!(!b || b.disabled || b.getAttribute("aria-disabled") === "true" || b.classList.contains("vualtoo-table-unavailable"));
                return {
                    existe: !!state.existe,
                    disponible: !!state.disponible,
                    total: Number(state.total || 0),
                    visible: Number(state.visible || 0),
                    bouton: shown,
                    desactive: shown && disabled,
                    actif: shown && !disabled,
                    hidden: b ? !!b.hidden : true,
                    aria: b ? b.getAttribute("aria-disabled") : null,
                    classe: b ? b.className : ""
                };
            },
            resolveContext: function() {
                var s = this.focusState();
                if (this.context !== "auto") return this.context;
                if (s.existe && s.disponible) this.context = "table_visible"; else if (s.existe) this.context = "table_masquee"; else this.context = "table_absente";
                return this.context;
            },
            errorOn: function() {
                var s = this;
                this.error = [];
                this.handler = {
                    e: function(e) {
                        s.error.push(e.message || String(e.error || ""));
                    },
                    r: function(e) {
                        s.error.push(String(e.reason && e.reason.stack || e.reason || ""));
                    }
                };
                addEventListener("error", this.handler.e);
                addEventListener("unhandledrejection", this.handler.r);
            },
            errorOff: function() {
                if (this.handler) {
                    removeEventListener("error", this.handler.e);
                    removeEventListener("unhandledrejection", this.handler.r);
                }
                this.handler = null;
            },
            guard: function() {
                var s = this;
                this.saveClick = 0;
                this.resetMessage = [];
                this.oldClick = window.WatooClickSaveButton;
                this.oldMessage = window.WatooResetSaveMessage;
                window.WATOO_SUPPRESS_SAVE = true;
                if (window.WATOO_SAVE_TIMER) {
                    clearTimeout(window.WATOO_SAVE_TIMER);
                    window.WATOO_SAVE_TIMER = null;
                }
                window.WatooClickSaveButton = function() {
                    s.saveClick++;
                    if (window.WatooSetSaveResult) window.WatooSetSaveResult("OK");
                    return true;
                };
                window.WatooResetSaveMessage = function(c, d) {
                    s.resetMessage.push({
                        code: c,
                        detail: d || ""
                    });
                };
            },
            unguard: function(v) {
                window.WatooClickSaveButton = this.oldClick;
                window.WatooResetSaveMessage = this.oldMessage;
                window.WATOO_SUPPRESS_SAVE = v;
            },
            passive: async function(keep) {
                var before = this.norm(this.cfgJSON()), c = this.cfg(), fc = this.fieldCheck(), b = this.branch(), tab = [], compat = false, err = [], fs = null, ctx = "", stateOK = false;
                if (!keep) {
                    this.row = [];
                    this.seedVisual();
                }
                this.add(this.ready() ? "OK" : "BLK", "A01", "CHARGEMENT", "S1", "Bootstrap et payload charges", {
                    bootstrap: window.WATOO_V4_BOOTSTRAP_READY_JS,
                    payload: window.WATOO_V4_PAYLOAD_LOADED
                });
                this.add(window.WATOO_VERSION === "v4.00" ? "OK" : "KO", "A02", "VERSION", "S1", "Version V4 identifiee", {
                    version: window.WATOO_VERSION
                });
                this.add(/^(full|light)$/.test(b) ? "OK" : "KO", "A03", "BRANCHE", "S1", "Branche V4 resolue", {
                    branche: b,
                    score: window.WATOO_V4_SCORE
                });
                this.add(c ? "OK" : "KO", "B01", "CONFIGURATION", "S1", "Configuration JSON lisible", c || "invalide");
                compat = !!(c && ("barStyle" in c || "nBarStyle" in c) && ("contrast" in c || "sContraste" in c) && ("branch" in c || "sBranch" in c));
                this.add(compat ? "OK" : "KO", "B03", "COMPATIBILITE_V2_V3_V4", "S2", "Configuration canonique et historique disponibles", c || {});
                this.add(fc.ok ? "OK" : "KO", "B09", "CHAMP_CONFIG_JSON", "S1", "Champ de configuration conforme au runtime", fc.evidence);
                this.add(typeof window.WatooV4ResetSecu === "function" && typeof window.WatooV4OuvreSecu === "function" ? "OK" : "KO", "B05.1", "SECURITE_CLAVIER", "S1", "Ouverture et reset securises disponibles", {});
                if (b === "full") {
                    this.add(!this.q("vualtoo-table-focus") && typeof window.WatooFocusTable === "undefined" ? "NA" : "KO", "F00", "FOCUS_TABLE_NON_APPLICABLE", "S3", "Focus Table absent de Full par conception", {});
                    tab = this.tabProof();
                    this.add(tab.length === 5 && tab.filter(function(x) {
                        return x.selected;
                    }).length === 1 ? "OK" : "KO", "G07.1", "ONGLET_STRUCTURE", "S1", "Cinq onglets et un seul onglet actif", tab);
                } else {
                    this.add("NA", "G07.1", "ONGLET_NON_APPLICABLE", "S3", "Marquage des onglets non applicable a Light", {});
                    fs = this.focusState();
                    ctx = this.resolveContext();
                    if (ctx === "table_visible") stateOK = fs.existe && fs.disponible && fs.bouton && fs.actif; else if (ctx === "table_masquee") stateOK = fs.existe && !fs.disponible && fs.bouton && fs.desactive; else stateOK = !fs.existe && !fs.disponible && !fs.bouton;
                    this.add(stateOK ? "OK" : "KO", "F01", ctx.toUpperCase(), "S1", "Etat du bouton Focus table conforme au DOM global et au contenu rendu", fs);
                }
                [ "WATOO_FULL_LAST_LOAD_ERROR", "WATOO_CONFIG_JSON_ERROR", "WATOO_SAVE_LAST_ERROR", "VUALTOO_TEST_LOAD_ERROR" ].forEach(function(n) {
                    if (window[n]) err.push(n + ":" + window[n]);
                });
                this.add(err.length ? "KO" : "OK", "J01", "ERREUR_INTERNE", "S1", "Aucune erreur interne", err.length ? err : "aucune");
                this.add(before === this.norm(this.cfgJSON()) ? "OK" : "KO", "J10.1", "AUDIT_PASSIF", "S1", "Audit passif sans mutation de configuration", {});
                if (!keep) {
                    this.lastReport = this.build("AUDIT_PASSIF");
                    console.log(this.lastReport);
                }
                return this.lastReport;
            },
            ariaHostState: function() {
                var sel = "#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-magnifier,#vualtoo-column-reader,.vualtoo-scroll-proxy,.vualtoo-btn-picto,#vualtoo-test-copy-panel,#vualtoo-test-progress", attr = [ "role", "aria-label", "aria-labelledby", "aria-describedby", "aria-hidden", "tabindex" ], out = [];
                this.qa("body *").forEach(function(e) {
                    var v = [];
                    if (e.closest && e.closest(sel)) return;
                    attr.forEach(function(n) {
                        v.push(e.hasAttribute(n) ? e.getAttribute(n) : null);
                    });
                    out.push([ e.tagName, e.id || "", e.getAttribute("name") || "", v ]);
                });
                return JSON.stringify(out);
            },
            testAria: async function() {
                var old = window.VUALTOO_ARIA_LAST, ov = null, last = [], field = [], cmod = [], desc = [], bad = [], sem = {}, before = "", after = "", openOK = false, closeOK = false, outsideOK = false, escapeOK = false, copyOK = false, reportOK = false, fieldOK = false, semOK = false, i = 0, b = null, sentinel = null, sentinelRole = null, sentinelRolePresent = false, txt = "";
                if (typeof window.VUALTOO_ARIA_Diag !== "function") {
                    this.add("KO", "I01", "ARIA_DIAGNOSTIC", "S1", "Diagnostic ARIA indisponible dans la branche courante", {
                        branche: this.branch(),
                        fonction: typeof window.VUALTOO_ARIA_Diag
                    });
                    return;
                }
                before = this.ariaHostState();
                window.VUALTOO_ARIA_LAST_TEXT = "";
                sentinel = this.q("vualtoo-bar");
                if (sentinel) {
                    sentinelRolePresent = sentinel.hasAttribute("role");
                    sentinelRole = sentinel.getAttribute("role");
                    sentinel.setAttribute("role", "vualtoo-test-role-interne");
                }
                try {
                    await this.step("Diagnostic ARIA - execution", 300);
                    window.VUALTOO_ARIA_Diag();
                    for (i = 0; i < 60; i++) {
                        ov = this.q("vualtoo-aria-overlay");
                        txt = String(window.VUALTOO_ARIA_LAST_TEXT || "");
                        if (document.body.classList.contains("vualtoo-aria-open") && ov && Array.isArray(window.VUALTOO_ARIA_LAST) && txt.trim() && (window.VUALTOO_ARIA_LAST !== old || window.VUALTOO_ARIA_FIELDS_READY)) break;
                        await this.wait(80);
                    }
                } finally {
                    if (sentinel) {
                        if (sentinelRolePresent) sentinel.setAttribute("role", sentinelRole || ""); else sentinel.removeAttribute("role");
                    }
                }
                last = Array.isArray(window.VUALTOO_ARIA_LAST) ? window.VUALTOO_ARIA_LAST : [];
                field = Array.isArray(window.VUALTOO_ARIA_FIELDS) ? window.VUALTOO_ARIA_FIELDS : [];
                txt = String(window.VUALTOO_ARIA_LAST_TEXT || "");
                reportOK = !!txt.trim();
                if (reportOK && window.console && console.log) console.log(txt);
                b = this.q("vualtoo-aria-close");
                copyOK = !!this.q("vualtoo-aria-copy") && typeof window.WatooARIACopy === "function";
                openOK = document.body.classList.contains("vualtoo-aria-open") && !!ov && !!b && copyOK && reportOK;
                this.add(openOK ? "OK" : "KO", "I01", "ARIA_DIAGNOSTIC", "S1", "Diagnostic ARIA execute et rapport console produit", {
                    branche: this.branch(),
                    ouvert: document.body.classList.contains("vualtoo-aria-open"),
                    overlay: !!ov,
                    fermer: !!b,
                    copie: copyOK,
                    rapport: reportOK,
                    total: last.length,
                    champs: field.length,
                    statut: String(window.VUALTOO_ARIA_FIELDS_STATUS || "")
                });
                field.forEach(function(x) {
                    var n = String(x && x.nom || "").toUpperCase(), p = n.substring(n.lastIndexOf(".") + 1);
                    if (p === "CMOD_WATOO") cmod.push(x);
                    if (n.indexOf(".CMOD_WATOO.") >= 0) desc.push(x);
                });
                fieldOK = field.length > 0 && field.every(function(x) {
                    return x && Object.prototype.hasOwnProperty.call(x, "nom") && Object.prototype.hasOwnProperty.call(x, "id") && Object.prototype.hasOwnProperty.call(x, "type");
                }) && cmod.length > 0 && desc.length === 0;
                this.add(fieldOK ? "OK" : "KO", "I05", "ARIA_ENUMERATION", "S1", "Champs types, CMOD_Watoo retourne et descendants internes exclus", {
                    total: field.length,
                    typePresent: field.filter(function(x) {
                        return x && Object.prototype.hasOwnProperty.call(x, "type");
                    }).length,
                    cmod: cmod,
                    descendant: desc
                });
                if (window.VUALTOO_ARIA_SEMANTIC && typeof window.VUALTOO_ARIA_SEMANTIC.selfTest === "function") sem = window.VUALTOO_ARIA_SEMANTIC.selfTest();
                semOK = !!sem && Object.keys(sem).length > 0 && Object.keys(sem).every(function(k) {
                    return sem[k] === true;
                });
                this.add(semOK ? "OK" : "KO", "I06", "ARIA_SEMANTIQUE", "S1", "ZONE, CELL, CMOD, table de donnees, doublon, role et onclick classes sans faux positif", sem || {
                    api: "absente"
                });
                if (b) b.click();
                await this.wait(120);
                closeOK = !document.body.classList.contains("vualtoo-aria-open");
                document.body.classList.add("vualtoo-aria-open");
                ov = this.q("vualtoo-aria-overlay");
                if (ov) ov.dispatchEvent(new MouseEvent("click", {
                    bubbles: true,
                    cancelable: true
                }));
                await this.wait(120);
                outsideOK = !document.body.classList.contains("vualtoo-aria-open");
                document.body.classList.add("vualtoo-aria-open");
                document.body.dispatchEvent(new KeyboardEvent("keydown", {
                    key: "Escape",
                    code: "Escape",
                    bubbles: true,
                    cancelable: true
                }));
                await this.wait(140);
                escapeOK = !document.body.classList.contains("vualtoo-aria-open");
                this.add(closeOK && outsideOK && escapeOK ? "OK" : "KO", "I03", "ARIA_FERMETURES", "S2", "Fermetures ARIA par bouton, clic exterieur et Echap", {
                    bouton: closeOK,
                    exterieur: outsideOK,
                    echap: escapeOK
                });
                last.forEach(function(x) {
                    var v = JSON.stringify(x || {}).toLowerCase();
                    if (v.indexOf("vualtoo-test-role-interne") >= 0) bad.push(x);
                });
                this.add(bad.length ? "KO" : "OK", "I04", "ARIA_EXCLUSIONS", "S2", "Element sentinelle interne window.Watoo exclu du diagnostic", bad.length ? bad : "sentinelle interne absente du rapport");
                if (document.body.classList.contains("vualtoo-aria-open") && typeof window.WatooARIAFerme === "function") window.WatooARIAFerme();
                await this.step("Diagnostic ARIA termine", 250);
                after = this.ariaHostState();
                this.add(before === after ? "OK" : "KO", "I07", "ARIA_NON_MUTANT", "S1", "Le diagnostic ne modifie aucun attribut semantique de la page hote", {
                    identique: before === after
                });
            },
            testStyle: async function() {
                var a = [], i = 0;
                for (i = 0; i < 3; i++) {
                    this.style(i);
                    await this.step("Style " + i, 280);
                    a.push({
                        demande: i,
                        etat: this.styleState()
                    });
                }
                this.add(a.every(function(x) {
                    return x.demande === x.etat;
                }) ? "OK" : "KO", "C02", "STYLE_BARRE", "S1", "Trois styles de barre appliques", a);
            },
            testFull: async function() {
                var item = [ [ "texte", "vualtoo-bold" ], [ "affichage", "vualtoo-dark" ], [ "lecture", "vualtoo-maskbtn" ], [ "navigation", "vualtoo-focusbtn" ], [ "outils", "vualtoo-loupe" ] ], a = [], i = 0, x = null, t = null, on = false, off = false, sens = [ [ "lecture", "vualtoo-ruler" ], [ "lecture", "vualtoo-zebra" ], [ "navigation", "vualtoo-scrollbar" ], [ "lecture", "vualtoo-column" ] ], z = [];
                this.resetLocal();
                for (i = 0; i < item.length; i++) {
                    x = item[i];
                    this.setPanel(x[0]);
                    this.click(x[1]);
                    await this.step("Full " + x[1], 300);
                    t = document.querySelector('.vualtoo-tab[data-panel="' + x[0] + '"]');
                    on = this.active(x[1]) && t.classList.contains("vualtoo-tab-has-active");
                    this.click(x[1]);
                    await this.wait(180);
                    off = !this.active(x[1]) && !t.classList.contains("vualtoo-tab-has-active");
                    a.push({
                        onglet: x[0],
                        on: on,
                        off: off
                    });
                }
                this.add(a.every(function(v) {
                    return v.on && v.off;
                }) ? "OK" : "KO", "G07.2", "ONGLET_FONCTION", "S1", "Marquage des cinq onglets conforme", a);
                this.resetLocal();
                this.click("vualtoo-bold");
                this.setPanel("affichage");
                this.click("vualtoo-dark");
                this.setPanel("navigation");
                await this.step("Onglets non selectionnes", 220);
                on = document.querySelector('.vualtoo-tab[data-panel="texte"]').classList.contains("vualtoo-tab-has-active") && document.querySelector('.vualtoo-tab[data-panel="affichage"]').classList.contains("vualtoo-tab-has-active");
                this.click("vualtoo-normal");
                await this.wait(220);
                off = !this.qa(".vualtoo-tab-has-active").length;
                this.add(on && off ? "OK" : "KO", "G07.4", "ONGLET_NON_SELECTIONNE_NORMALE", "S1", "Marquage conserve hors onglet actif puis supprime par Normale", this.tabProof());
                this.resetLocal();
                for (i = 0; i < sens.length; i++) {
                    x = sens[i];
                    this.setPanel(x[0]);
                    this.click(x[1]);
                    await this.step("Full " + x[1], 350);
                    z.push({
                        id: x[1],
                        on: this.active(x[1])
                    });
                    this.click(x[1]);
                    await this.wait(200);
                }
                this.add(z.every(function(v) {
                    return v.on;
                }) ? "OK" : "KO", "G02", "FONCTION_SENSIBLE_FULL", "S1", "Regle, lignes, defilement et Colonne actifs", z);
            },
            testLight: async function() {
                var e = 0, o = "", cfg = null, cs = null, n = [], r = [], states = [], stateList = [ {
                    n: "light",
                    level: 1,
                    cls: "vualtoo-contraste-1",
                    bg: "rgb(255, 255, 255)"
                }, {
                    n: "medium",
                    level: 3,
                    cls: "vualtoo-contraste-3",
                    bg: "rgb(238, 238, 238)"
                }, {
                    n: "dark",
                    level: 2,
                    cls: "vualtoo-contraste-2",
                    bg: "rgb(0, 0, 0)"
                } ], state = null, si = 0;
                this.resetLocal();
                this.click("vualtoo-a-plus");
                await this.step("Light - A plus", 300);
                cfg = this.cfg() || {};
                n.push(Number(cfg.textSize || cfg.nTextSize || 100) > 100);
                this.click("vualtoo-a-moins");
                [ "vualtoo-line", "vualtoo-uppercase", "vualtoo-ruler-btn", "vualtoo-zebra-btn" ].forEach(function(id) {
                    T.click(id);
                    n.push(T.active(id));
                    T.click(id);
                });
                this.add(n.every(Boolean) ? "OK" : "KO", "G02", "FONCTION_LIGHT", "S1", "Taille, interligne, majuscules, regle et lignes actives", n);
                for (si = 0; si < stateList.length; si++) {
                    state = stateList[si];
                    this.click("vualtoo-contrast");
                    await this.step("Light - contraste " + state.n, 500);
                    cfg = this.cfg() || {};
                    cs = getComputedStyle(document.body);
                    states.push({
                        nom: state.n,
                        ok: document.body.classList.contains(state.cls) && String(cfg.contrast || cfg.sContraste || "") === state.n && Number(cfg.contrastLevel || cfg.nContraste || 0) === state.level && cs.backgroundColor === state.bg,
                        fond: cs.backgroundColor
                    });
                    for (e = 0; e < 3; e++) {
                        o = "vualtoo-img-contrast-" + e;
                        this.click(o);
                        await this.wait(180);
                        cfg = this.cfg() || {};
                        r.push({
                            contraste: state.n,
                            image: e,
                            ok: this.active(o) && Number(cfg.imageMode || cfg.nImageMode || 0) === e
                        });
                    }
                }
                this.click("vualtoo-contrast");
                await this.step("Light - contraste normal", 300);
                cfg = this.cfg() || {};
                states.push({
                    nom: "normal",
                    ok: !String(cfg.contrast || cfg.sContraste || "") && Number(cfg.contrastLevel || cfg.nContraste || 0) === 0 && Number(cfg.imageMode || cfg.nImageMode || 0) === 0
                });
                this.add(states.every(function(x) {
                    return x.ok;
                }) ? "OK" : "KO", "C05", "CYCLE_CONTRASTE", "S1", "Cycle Normal, Clair, Intermediaire, Sombre, Normal", states);
                this.add(r.every(function(x) {
                    return x.ok;
                }) ? "OK" : "KO", "D02", "CONTRASTE_IMAGE", "S1", "Trois contrastes et Options Images actives", r);
            },
            testImage: async function() {
                var b = this.branch(), a = [], i = 0, id = "", m = 0;
                if (b === "full") {
                    this.resetLocal();
                    this.setPanel("affichage");
                    this.click("vualtoo-dark");
                    await this.step("Images Full", 300);
                    for (i = 0; i < 3; i++) {
                        id = "vualtoo-img-dark-" + i;
                        this.click(id);
                        await this.wait(180);
                        m = Number(window.Watoo.imageMode || 0);
                        a.push({
                            id: id,
                            ok: m === i && document.body.classList.contains("vualtoo-img-mode-" + i)
                        });
                    }
                    this.click("vualtoo-dark");
                } else {
                    this.resetLocal();
                    this.click("vualtoo-contrast");
                    await this.step("Images Light", 300);
                    for (i = 0; i < 3; i++) {
                        id = "vualtoo-img-contrast-" + i;
                        this.click(id);
                        await this.wait(180);
                        m = Number(window.WatooState.imageMode || 0);
                        a.push({
                            id: id,
                            ok: m === i && document.body.classList.contains("vualtoo-img-mode-" + i)
                        });
                    }
                    this.click("vualtoo-contrast");
                    this.click("vualtoo-contrast");
                }
                this.add(a.length === 3 && a.every(function(x) {
                    return x.ok;
                }) ? "OK" : "KO", "E06", "IMAGE_MODE_0_1_2", "S1", "Trois modes Images appliques sous contraste", a);
            },
            testFocusTable: async function() {
                var ctx = "", fs = null, b = null, i0 = 0, i1 = 0, ov = null, on = false, initialVisible = false, overlay = false, stop = false, blocked = false, form = null, se = null, before = null, activation = null, after = null, scrollOK = false, cell = null, cr = null, bar = null, br = null, vh = window.innerHeight || 0;
                if (this.branch() !== "light") return;
                this.resetLocal();
                await this.step("Etat Focus table", 260);
                ctx = this.resolveContext();
                fs = this.focusState();
                b = this.q("vualtoo-table-focus");
                if (ctx === "table_visible") {
                    form = document.querySelector("[data-vualtoo-host]") || document.querySelector("body>form[name]") || document.querySelector("body>form");
                    se = document.scrollingElement || document.documentElement;
                    before = {
                        x: window.pageXOffset || 0,
                        y: window.pageYOffset || 0,
                        docTop: se ? se.scrollTop || 0 : 0,
                        docLeft: se ? se.scrollLeft || 0 : 0,
                        formTop: form ? form.scrollTop || 0 : 0,
                        formLeft: form ? form.scrollLeft || 0 : 0
                    };
                    i0 = Number(window.WatooTableIndex);
                    b.click();
                    await this.step("Focus Table actif et premiere cellule revelee", 420);
                    on = !!(window.WatooState.tableFocus && b.classList.contains("active"));
                    cell = window.WatooTableCurrent || null;
                    ov = this.q("vualtoo-table-focus-overlay");
                    if (cell) {
                        cr = cell.getBoundingClientRect();
                        bar = this.q("vualtoo-bar");
                        br = bar ? bar.getBoundingClientRect() : null;
                        initialVisible = this.displayed(ov) && cr.bottom > Math.max(0, br ? br.bottom : 0) && cr.top < vh;
                    }
                    activation = {
                        x: window.pageXOffset || 0,
                        y: window.pageYOffset || 0,
                        docTop: se ? se.scrollTop || 0 : 0,
                        formTop: form ? form.scrollTop || 0 : 0,
                        cibleVisible: initialVisible
                    };
                    document.dispatchEvent(new KeyboardEvent("keydown", {
                        key: "ArrowRight",
                        bubbles: true
                    }));
                    await this.wait(300);
                    i1 = Number(window.WatooTableIndex);
                    overlay = this.displayed(this.q("vualtoo-table-focus-overlay"));
                    document.dispatchEvent(new KeyboardEvent("keydown", {
                        key: "Escape",
                        bubbles: true
                    }));
                    await this.wait(320);
                    stop = !window.WatooState.tableFocus && !b.classList.contains("active") && !this.displayed(this.q("vualtoo-table-focus-overlay"));
                    after = {
                        x: window.pageXOffset || 0,
                        y: window.pageYOffset || 0,
                        docTop: se ? se.scrollTop || 0 : 0,
                        docLeft: se ? se.scrollLeft || 0 : 0,
                        formTop: form ? form.scrollTop || 0 : 0,
                        formLeft: form ? form.scrollLeft || 0 : 0
                    };
                    scrollOK = Math.abs(after.x - before.x) <= 2 && Math.abs(after.y - before.y) <= 2 && Math.abs(after.docTop - before.docTop) <= 2 && Math.abs(after.docLeft - before.docLeft) <= 2 && Math.abs(after.formTop - before.formTop) <= 2 && Math.abs(after.formLeft - before.formLeft) <= 2;
                    this.add(on && initialVisible && i1 !== i0 && overlay && stop ? "OK" : "KO", "F02", "TABLE_VISIBLE", "S1", "Demarrage, revelation de la premiere cellule, navigation, cadre puis sortie conformes", {
                        indexAvant: i0,
                        indexApres: i1,
                        cibleInitialeVisible: initialVisible,
                        activation: activation,
                        cadrePendantNavigation: overlay,
                        sortie: stop
                    });
                    this.add(scrollOK ? "OK" : "KO", "F03", "TABLE_VISIBLE", "S1", "Defilement restaure apres la sortie de Focus table", {
                        avant: before,
                        apres: after
                    });
                    return;
                }
                if (ctx === "table_masquee") {
                    i0 = Number(window.WatooTableIndex);
                    if (b) b.click();
                    await this.wait(250);
                    blocked = !!(b && this.displayed(b) && b.disabled && !window.WatooState.tableFocus && !this.displayed(this.q("vualtoo-table-focus-overlay")) && Number(window.WatooTableIndex) === i0);
                    this.add(blocked ? "OK" : "KO", "F02", "TABLE_MASQUEE", "S1", "Bouton visible mais inactif et aucun parcours demarre", this.focusState());
                    this.add("NA", "F03", "TABLE_MASQUEE", "S3", "Restauration non applicable sans parcours demarre", {});
                    return;
                }
                blocked = !fs.existe && !fs.bouton && !window.WatooState.tableFocus;
                this.add(blocked ? "OK" : "KO", "F02", "TABLE_ABSENTE", "S1", "Aucun bouton et aucun parcours Focus table disponible", fs);
                this.add("NA", "F03", "TABLE_ABSENTE", "S3", "Restauration non applicable sans table admissible", {});
            },
            testReset: async function() {
                var n = this.saveClick, c = null, mark = 0, msg = false, ok = false, open = false;
                if (this.branch() === "full") {
                    this.resetLocal();
                    this.click("vualtoo-bold");
                    this.style(2);
                    this.setPanel("affichage");
                } else {
                    this.resetLocal();
                    this.click("vualtoo-line");
                    this.style(2);
                }
                await this.step("Reset securise", 250);
                window.WatooV4ResetSecu();
                await this.wait(650);
                c = this.cfg() || {};
                mark = this.qa(".vualtoo-tab-has-active").length;
                msg = this.resetMessage.some(function(x) {
                    return x.code === "OK";
                });
                open = this.barVisible();
                ok = open && this.styleState() === 0 && (c.enabled !== false && c.bEnabled !== false && c.bActif !== false) && Number(c.zoom || c.nZoom || 0) === 0 && !c.contrast && !c.sContraste && !c.line && !c.bLine && !c.bInterligne && mark === 0 && window.WATOO_RESET_SAVE_PENDING === "0" && this.saveClick === n + 1 && msg;
                if (this.branch() === "full") ok = ok && this.panelName() === "texte" && !c.bold && !c.bBold && !c.column && !c.bColumn;
                this.add(ok ? "OK" : "KO", "B05.2", "RESET_SECU_ACTIF", "S1", "Reset Standard, barre conservee ouverte, confirmation et sauvegarde unique", {
                    config: c,
                    style: this.styleState(),
                    barreOuverte: open,
                    marque: mark,
                    pending: window.WATOO_RESET_SAVE_PENDING,
                    clic: this.saveClick - n,
                    message: this.resetMessage
                });
            },
            copyPanel: function() {
                var s = this, p = this.q("vualtoo-test-copy-panel"), b = null;
                if (p) return true;
                p = document.createElement("div");
                p.id = "vualtoo-test-copy-panel";
                p.style.cssText = "position:fixed;right:20px;bottom:20px;z-index:2147483647;padding:14px;background:#fff;color:#000;border:2px solid #000";
                b = document.createElement("button");
                b.textContent = "Copier le rapport window.Watoo V4";
                b.onclick = function() {
                    var t = document.createElement("textarea");
                    t.value = s.lastReport || "";
                    t.style.position = "fixed";
                    t.style.left = "-9999px";
                    document.body.appendChild(t);
                    t.select();
                    try {
                        document.execCommand("copy");
                    } catch (e) {}
                    t.remove();
                    setTimeout(function() {
                        p.remove();
                    }, 700);
                };
                p.appendChild(b);
                document.body.appendChild(p);
                return true;
            },
            runActive: async function() {
                var snap = null, old = false, rest = false, fc = null, t = null;
                if (this.running || this.mode !== "actif") return this.lastReport;
                this.running = true;
                this.row = [];
                this.seedVisual();
                if (!await this.waitReady()) {
                    this.add("BLK", "A01", "CHARGEMENT", "S1", "Payload non pret : ouvrir window.Watoo une fois puis relancer", {});
                    this.lastReport = this.build("AUDIT_ACTIF");
                    this.running = false;
                    console.log(this.lastReport);
                    return this.lastReport;
                }
                snap = this.capture();
                this.fieldTrack = {
                    before: snap.fieldNorm,
                    changed: false,
                    synced: false,
                    sample: 0,
                    last: {}
                };
                old = !!window.WATOO_SUPPRESS_SAVE;
                this.errorOn();
                this.guard();
                try {
                    this.open();
                    await this.step("Demarrage", 450);
                    await this.passive(true);
                    await this.testAria();
                    await this.testStyle();
                    if (this.branch() === "full") await this.testFull(); else await this.testLight();
                    await this.testImage();
                    await this.testFocusTable();
                    await this.testReset();
                } catch (e) {
                    this.add("BLK", "J01.1", "EXECUTION_ACTIVE", "S1", "Exception bloquante", String(e && e.stack || e));
                    this.error.push(String(e && e.stack || e));
                }
                t = this.fieldTrack || {};
                this.add(t.changed && t.synced ? "OK" : "KO", "B09.1", "SYNCHRONISATION_CHAMP_CONFIG", "S1", "Champ synchronise pendant les modifications", {
                    modifie: !!t.changed,
                    synchronise: !!t.synced,
                    sondage: t.sample || 0,
                    dernier: t.last || {}
                });
                await this.step("Restauration", 350);
                rest = await this.restore(snap);
                this.unguard(old);
                fc = this.fieldCheck();
                this.add(rest && fc.ok ? "OK" : "KO", "B09.2", "RESTAURATION_CHAMP_CONFIG", "S1", "Champ conforme apres restauration", fc.evidence);
                this.errorOff();
                this.removeProgress();
                this.add(this.saveClick >= 1 ? "OK" : "KO", "J10.0", "SAUVEGARDE_INTERCEPTEE", "S1", "Aucune sauvegarde reelle pendant l audit", {
                    clic: this.saveClick
                });
                this.add(this.error.length ? "KO" : "OK", "J01.2", "ERREUR_ACTIVE", "S1", "Aucune erreur JavaScript pendant les tests", this.error.length ? this.error : "aucune");
                this.add(rest ? "OK" : "KO", "J10.2", "RESTAURATION_ACTIVE", "S1", "Etat initial restaure", {
                    restauration: this.restoration
                });
                this.add(this.copyPanel() ? "OK" : "KO", "J10.3", "COPIE_RAPPORT", "S2", "Bouton de copie disponible", {});
                this.lastReport = this.build("AUDIT_ACTIF");
                this.running = false;
                console.log(this.lastReport);
                return this.lastReport;
            },
            audit: function() {
                return this.passive(false);
            }
        };
        // The test bodies above retain native interactions and assertions. These
        // adapters bind their Webdev integration points to Vualtoo's public API.
                const previous = Object.getOwnPropertyDescriptor(window, "VUALTOO_TEST");
        T.version = "v" + (window.Vualtoo?.version || "0.4.0");
        let destroyed = false, pending = null, guarded = false, guardOldSuppress = false;
        const guardDescriptors = new Map, waiters = new Map;
        const cancelled = new Error("Vualtoo audit cancelled.");
        cancelled.name = "AbortError";
        cancelled.code = "VUALTOO_AUDIT_CANCELLED";
        const cancelledReport = () => "# VUALTOO_TEST_V1\n\n- `STATUS`: CANCELLED\n";
        const requireAlive = () => {
            if (destroyed) throw cancelled;
        };
        T.wait = function(ms) {
            if (destroyed) return Promise.reject(cancelled);
            return new Promise((resolve, reject) => {
                const timer = setTimeout(() => {
                    waiters.delete(timer);
                    if (destroyed) reject(cancelled); else resolve();
                }, ms);
                waiters.set(timer, reject);
            });
        };
        T.step = async function(message, ms) {
            requireAlive();
            this.progress(message);
            await this.wait(ms || 400);
            requireAlive();
            this.track();
        };
        T.waitReady = async function() {
            const started = Date.now();
            while (true) {
                requireAlive();
                if (this.ready()) return true;
                if (Date.now() - started > 8e3) return false;
                await this.wait(80);
            }
        };
        // Preserve the native restoration sequence while making every continuation
        // cancellable. Its original catch writes the suppression global after an
        // interrupted wait, which would otherwise recreate globals after disposal.
                T.restore = async function(snapshot) {
            requireAlive();
            let restored = false;
            try {
                window.WATOO_SUPPRESS_SAVE = true;
                this.apply(snapshot.json);
                if (this.branch() === "full" && window.Watoo.notifyConfigChange) window.Watoo.notifyConfigChange(); else if (window.WatooForceConfigChange) window.WatooForceConfigChange();
                this.setPanel(snapshot.panel);
                snapshot.open ? this.open() : this.close();
                await this.wait(550);
                requireAlive();
                window.scrollTo(snapshot.wx, snapshot.wy);
                if (snapshot.f) {
                    snapshot.f.scrollLeft = snapshot.fx;
                    snapshot.f.scrollTop = snapshot.fy;
                }
                await this.wait(160);
                requireAlive();
                restored = this.norm(this.cfgJSON()) === snapshot.norm && this.barVisible() === snapshot.open;
            } catch (error) {
                if (destroyed) throw cancelled;
                this.error.push(String(error?.stack || error));
            }
            requireAlive();
            window.WATOO_SUPPRESS_SAVE = snapshot.suppress;
            this.restoration = restored ? "OK" : "KO";
            return restored;
        };
        const language = () => (api.state.language || "en").split("-")[0];
        const languages = [ "fr", "en", "es", "de", "ar" ];
        const text = values => values[Math.max(0, languages.indexOf(language()))];
        const messages = {
            A01: [ "Moteur et barre chargés", "Engine and toolbar loaded", "Motor y barra cargados", "Engine und Werkzeugleiste geladen", "تم تحميل المحرك وشريط الأدوات" ],
            A02: [ "Version du moteur Watoo V4 identifiée", "Watoo V4 engine version identified", "Versión del motor Watoo V4 identificada", "Version der Watoo-V4-Engine erkannt", "تم تحديد إصدار محرك Watoo V4" ],
            A03: [ "Mode actif résolu", "Active mode resolved", "Modo activo identificado", "Aktiver Modus erkannt", "تم تحديد الوضع النشط" ],
            B01: [ "Configuration JSON lisible", "Readable JSON configuration", "Configuración JSON legible", "JSON-Konfiguration lesbar", "إعدادات JSON قابلة للقراءة" ],
            B03: [ "Configuration native canonique et historique disponible", "Canonical and legacy native configuration available", "Configuración nativa canónica e histórica disponible", "Kanonische und ältere native Konfiguration verfügbar", "الإعدادات الأصلية الحالية والقديمة متاحة" ],
            B09: [ "Configuration publique conforme au moteur", "Public configuration matches the engine", "La configuración pública coincide con el motor", "Öffentliche Konfiguration entspricht der Engine", "الإعدادات العامة تطابق المحرك" ],
            "B05.1": [ "Ouverture et reset sécurisés disponibles", "Safe open and reset available", "Apertura y reinicio seguros disponibles", "Sicheres Öffnen und Zurücksetzen verfügbar", "الفتح وإعادة الضبط الآمنان متاحان" ],
            F00: [ "Focus table absent du mode Full par conception", "Table focus is absent from Full by design", "El enfoque de tablas no se aplica al modo Full", "Tabellenfokus ist im Full-Modus nicht vorgesehen", "تركيز الجدول غير متاح في الوضع الكامل حسب التصميم" ],
            "G07.1": [ "Structure des onglets selon le mode", "Tab structure for the current mode", "Estructura de pestañas del modo actual", "Registerstruktur für den aktuellen Modus", "بنية علامات التبويب للوضع الحالي" ],
            F01: [ "Bouton Focus table conforme au contenu présent et visible", "Table focus button matches existing and visible content", "El botón de enfoque de tabla corresponde al contenido existente y visible", "Tabellenfokus-Schaltfläche entspricht vorhandenen und sichtbaren Inhalten", "زر تركيز الجدول يطابق المحتوى الموجود والمرئي" ],
            J01: [ "Aucune erreur interne", "No internal errors", "Sin errores internos", "Keine internen Fehler", "لا أخطاء داخلية" ],
            "J10.1": [ "Audit passif sans mutation de configuration", "Passive audit does not change configuration", "La auditoría pasiva no modifica la configuración", "Passive Prüfung verändert die Konfiguration nicht", "التدقيق غير النشط لا يغير الإعدادات" ],
            I01: [ "Diagnostic ARIA natif et rapport disponibles", "Native ARIA diagnostic and report available", "Diagnóstico ARIA nativo e informe disponibles", "Native ARIA-Diagnose und Bericht verfügbar", "تشخيص ARIA الأصلي وتقريره متاحان" ],
            I05: [ "Inventaire typé des éléments hôtes, contrôles internes exclus", "Typed host element inventory excludes internal controls", "Inventario tipado de elementos externos sin controles internos", "Typisiertes Inventar der Seitenelemente ohne interne Bedienelemente", "جرد عناصر الصفحة مع أنواعها يستبعد عناصر التحكم الداخلية" ],
            I06: [ "Autotests sémantiques ARIA natifs", "Native ARIA semantic self-tests", "Autopruebas semánticas ARIA nativas", "Native semantische ARIA-Selbsttests", "اختبارات ARIA الدلالية الأصلية" ],
            I03: [ "Fermeture ARIA par bouton, extérieur et Échap", "ARIA closes by button, outside click and Escape", "Cierre ARIA por botón, clic exterior y Escape", "ARIA schließt per Schaltfläche, Außenklick und Escape", "إغلاق ARIA بالزر والنقر الخارجي ومفتاح Escape" ],
            I04: [ "Sentinelle interne exclue du diagnostic ARIA", "Internal sentinel excluded from the ARIA diagnostic", "Elemento interno de prueba excluido del diagnóstico ARIA", "Internes Prüfelement von der ARIA-Diagnose ausgeschlossen", "عنصر الاختبار الداخلي مستبعد من تشخيص ARIA" ],
            I07: [ "Attributs sémantiques de la page hôte inchangés", "Host page semantic attributes remain unchanged", "Los atributos semánticos de la página no cambian", "Semantische Attribute der Seite bleiben unverändert", "سمات الصفحة الدلالية لم تتغير" ],
            C02: [ "Trois styles de barre appliqués", "Three toolbar styles applied", "Tres estilos de barra aplicados", "Drei Stile der Werkzeugleiste angewendet", "تم تطبيق أنماط شريط الأدوات الثلاثة" ],
            "G07.2": [ "Marquage actif des cinq onglets Full", "Active markers on all five Full tabs", "Marcadores activos en las cinco pestañas Full", "Aktivmarkierungen aller fünf Full-Register", "علامات النشاط في علامات التبويب الخمس للوضع الكامل" ],
            "G07.4": [ "Fonctions sensibles Full activées et désactivées", "Sensitive Full tools turn on and off", "Las herramientas sensibles de Full se activan y desactivan", "Empfindliche Full-Werkzeuge lassen sich ein- und ausschalten", "تشغيل أدوات الوضع الكامل الحساسة وإيقافها" ],
            G02: [ "Taille, interligne, majuscules, règle et lignes Light", "Light text size, line spacing, uppercase, ruler and stripes", "Tamaño, interlineado, mayúsculas, regla y líneas Light", "Light-Textgröße, Zeilenabstand, Großschreibung, Lineal und Streifen", "حجم النص وتباعد الأسطر والأحرف الكبيرة والمسطرة والخطوط في الوضع المبسط" ],
            C05: [ "Cycle complet des contrastes Light", "Complete Light contrast cycle", "Ciclo completo de contrastes Light", "Vollständiger Light-Kontrastzyklus", "دورة التباين الكاملة للوضع المبسط" ],
            D02: [ "Options Images sous les trois contrastes", "Image options under all three contrasts", "Opciones de imagen con los tres contrastes", "Bildoptionen bei allen drei Kontrasten", "خيارات الصور مع أنماط التباين الثلاثة" ],
            E06: [ "Trois modes Images appliqués sous contraste", "Three image modes applied under contrast", "Tres modos de imagen aplicados con contraste", "Drei Bildmodi bei aktivem Kontrast angewendet", "تم تطبيق أوضاع الصور الثلاثة مع التباين" ],
            F02: [ "Parcours Focus table conforme au contexte", "Table focus navigation matches the context", "La navegación de enfoque de tabla corresponde al contexto", "Tabellenfokus-Navigation entspricht dem Kontext", "تنقل تركيز الجدول يطابق السياق" ],
            F03: [ "Défilement restauré à la sortie de Focus table", "Scroll position restored after leaving table focus", "Desplazamiento restaurado al salir del enfoque de tabla", "Scrollposition nach Tabellenfokus wiederhergestellt", "تمت استعادة موضع التمرير بعد الخروج من تركيز الجدول" ],
            "B05.2": [ "Reset Standard, barre ouverte et sauvegarde unique interceptée", "Standard reset keeps the toolbar open and intercepts one save", "Reinicio estándar con barra abierta y un guardado interceptado", "Standard-Reset hält die Leiste offen und fängt genau einen Speichervorgang ab", "إعادة الضبط القياسية تبقي الشريط مفتوحا وتعترض عملية حفظ واحدة" ],
            "J01.1": [ "Exception bloquante pendant les tests actifs", "Blocking exception during active tests", "Excepción bloqueante durante las pruebas activas", "Blockierende Ausnahme während der aktiven Tests", "استثناء يمنع متابعة الاختبارات النشطة" ],
            "B09.1": [ "Configuration publique synchronisée pendant les modifications", "Public configuration stays synchronized during changes", "La configuración pública se sincroniza durante los cambios", "Öffentliche Konfiguration bleibt während Änderungen synchron", "الإعدادات العامة متزامنة أثناء التغييرات" ],
            "B09.2": [ "Configuration publique conforme après restauration", "Public configuration matches after restoration", "La configuración pública coincide tras la restauración", "Öffentliche Konfiguration stimmt nach Wiederherstellung überein", "الإعدادات العامة متطابقة بعد الاستعادة" ],
            "J10.0": [ "Sauvegardes natives interceptées pendant les tests", "Native saves intercepted during tests", "Guardados nativos interceptados durante las pruebas", "Native Speichervorgänge während der Tests abgefangen", "تم اعتراض عمليات الحفظ الأصلية أثناء الاختبارات" ],
            "J01.2": [ "Aucune erreur JavaScript pendant les tests", "No JavaScript errors during tests", "Sin errores JavaScript durante las pruebas", "Keine JavaScript-Fehler während der Tests", "لا أخطاء JavaScript أثناء الاختبارات" ],
            "J10.2": [ "État initial restauré", "Initial state restored", "Estado inicial restaurado", "Ausgangszustand wiederhergestellt", "تمت استعادة الحالة الأولية" ],
            "J10.3": [ "Rapport Markdown disponible et copiable", "Markdown report available to copy", "Informe Markdown disponible para copiar", "Markdown-Bericht zum Kopieren verfügbar", "تقرير Markdown متاح للنسخ" ]
        };
        const nativeAdd = T.add;
        T.add = function(status, code, context, severity, message, evidence) {
            if (destroyed) return;
            if (code === "I05" && window.VUALTOO_ARIA_FIELDS_STATUS === "HTML_INVENTORY") {
                const fields = window.VUALTOO_ARIA_FIELDS;
                const valid = Array.isArray(fields) && fields.every(field => field && field.source === "html" && field.type === "HTML" && typeof field.nom === "string" && typeof field.id === "string" && !this.q(field.id)?.closest("[data-vualtoo-ui],#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay"));
                status = valid ? "OK" : "KO";
                evidence = {
                    source: "HTML_INVENTORY",
                    total: fields?.length || 0,
                    typedHostElements: valid
                };
            }
            return nativeAdd.call(this, status, code, context, severity, messages[code] ? text(messages[code]) : message, evidence);
        };
        T.branch = () => api.state.mode;
        T.ready = function() {
            return !!this.q("vualtoo-bar") && (this.branch() === "full" ? typeof window.Watoo?.getConfigJSON === "function" : typeof window.WatooGetConfigJSON === "function");
        };
        T.fieldCheck = function() {
            const publicJSON = api.getConfiguration(), publicConfig = this.parse(publicJSON), nativeConfig = this.cfg();
            const field = this.q("vualtoo-config-json"), fieldNorm = this.norm(field?.value || "");
            const nativeNorm = this.norm(this.cfgJSON());
            const inactive = this.branch() === "light" ? [ "bold", "font", "mask", "column", "focus", "scrollbar", "loupe", "tab" ] : [];
            const keys = publicConfig ? Object.keys(publicConfig).filter(key => ![ "schema", "schemaVersion", "mode", ...inactive, ...hooks.extensionFields || [] ].includes(key)) : [];
            const equivalent = !!field && !!fieldNorm && fieldNorm === nativeNorm && !!publicConfig && !!nativeConfig && publicConfig.mode === this.branch() && keys.every(key => {
                const value = key === "contrast" ? nativeConfig[key] || "normal" : nativeConfig[key];
                return publicConfig[key] === value;
            });
            return {
                ok: equivalent,
                norm: fieldNorm,
                evidence: {
                    surface: "api.getConfiguration()",
                    field: !!field,
                    fieldMatchesRuntime: !!fieldNorm && fieldNorm === nativeNorm,
                    readable: !!publicConfig,
                    nativeReadable: !!nativeConfig,
                    equivalent: equivalent,
                    comparedKeys: keys
                }
            };
        };
        T.seedVisual = function() {
            const messages = [ [ "Une seule barre, mode attendu, lanceur masqué et aucune erreur JavaScript.", "One toolbar, expected mode, hidden launcher and no JavaScript errors.", "Una barra, modo esperado, lanzador oculto y sin errores JavaScript.", "Eine Leiste, erwarteter Modus, ausgeblendeter Starter und keine JavaScript-Fehler.", "شريط واحد والوضع المتوقع وزر التشغيل مخفي ولا أخطاء JavaScript." ], [ "Étoile et fond distinctif sur chaque onglet contenant une fonction active.", "Distinct star and background on every tab containing an active tool.", "Estrella y fondo distintivos en cada pestaña con una función activa.", "Stern und eigener Hintergrund für jedes Register mit aktivem Werkzeug.", "نجمة وخلفية مميزة لكل علامة تبويب تحتوي على أداة نشطة." ], [ "Table visible : première cellule révélée, navigation puis défilement restauré.", "Visible table: first cell revealed, navigation and restored scroll position.", "Tabla visible: primera celda revelada, navegación y desplazamiento restaurado.", "Sichtbare Tabelle: erste Zelle sichtbar, Navigation und Scrollposition wiederhergestellt.", "جدول مرئي: إظهار الخلية الأولى والتنقل واستعادة التمرير." ], [ "Tables masquées : bouton Focus table visible, grisé et inactif.", "Hidden tables: table focus button visible, dimmed and disabled.", "Tablas ocultas: botón de enfoque visible, atenuado y desactivado.", "Verborgene Tabellen: Fokus-Schaltfläche sichtbar, ausgegraut und deaktiviert.", "جداول مخفية: زر التركيز ظاهر ومعتم وغير نشط." ], [ "Aucune table admissible : bouton Focus table absent.", "No eligible tables: table focus button absent.", "Sin tablas elegibles: botón de enfoque ausente.", "Keine geeigneten Tabellen: Fokus-Schaltfläche nicht vorhanden.", "لا جداول مؤهلة: زر تركيز الجدول غير موجود." ], [ "État, ouverture, style, outils et défilement exactement restaurés.", "State, visibility, style, tools and scroll position exactly restored.", "Estado, visibilidad, estilo, herramientas y desplazamiento restaurados exactamente.", "Zustand, Sichtbarkeit, Stil, Werkzeuge und Scrollposition exakt wiederhergestellt.", "استعادة الحالة والظهور والنمط والأدوات وموضع التمرير بدقة." ] ];
            this.visual = messages.map((message, index) => [ "MAN", "V0" + (index + 1), this.version, index === 1 ? "FULL" : index > 1 && index < 5 ? "LIGHT" : "BRANCHE", "VISUAL", "S1", text(message), "" ].join("|"));
        };
        T.build = function(type) {
            const headers = text([ [ "Statut", "Code", "Version", "Mode", "Contexte", "Sévérité", "Contrôle", "Preuves" ], [ "Status", "Code", "Version", "Mode", "Context", "Severity", "Check", "Evidence" ], [ "Estado", "Código", "Versión", "Modo", "Contexto", "Gravedad", "Control", "Pruebas" ], [ "Status", "Code", "Version", "Modus", "Kontext", "Schwere", "Prüfung", "Nachweis" ], [ "الحالة", "الرمز", "الإصدار", "الوضع", "السياق", "الخطورة", "الفحص", "الأدلة" ] ]);
            const table = rows => [ "| " + headers.join(" | ") + " |", "| " + headers.map(() => "---").join(" | ") + " |", ...rows.map(row => "| " + row.split("|").map(value => value.replaceAll("<", "&lt;").replaceAll(">", "&gt;")).join(" | ") + " |") ].join("\n");
            const restoration = type === "AUDIT_ACTIF" ? this.restoration : "NA";
            const metadata = {
                TYPE: type,
                DATE: (new Date).toISOString(),
                URL: location.href,
                COMPONENT: this.component,
                VERSION: this.version,
                ENGINE_VERSION: window.WATOO_VERSION,
                MODE_TEST: this.mode,
                BRANCH: this.branch().toUpperCase(),
                TEST_CONTEXT: this.context,
                RESTORATION: restoration
            };
            return "# VUALTOO_TEST_V1\n\n" + Object.entries(metadata).map(([key, value]) => "- `" + key + "`: " + this.proof(value)).join("\n") + "\n\n" + table(this.row) + "\n\n## " + text([ "Vérifications visuelles manuelles", "Manual visual checks", "Comprobaciones visuales manuales", "Manuelle Sichtprüfungen", "الفحوصات البصرية اليدوية" ]) + "\n\n" + table(this.visual) + "\n";
        };
        const nativeProgress = T.progress;
        T.progress = function() {
            if (destroyed) return;
            nativeProgress.call(this, text([ "Tests actifs en cours", "Running active tests", "Pruebas activas en curso", "Aktive Tests laufen", "الاختبارات النشطة قيد التنفيذ" ]));
        };
        T.copyReport = async function() {
            if (destroyed || !this.lastReport) return false;
            if (window.navigator.clipboard?.writeText) {
                try {
                    await window.navigator.clipboard.writeText(this.lastReport);
                    return true;
                } catch {/* Use the native fallback. */}
            }
            if (destroyed) return false;
            const field = doc.createElement("textarea");
            field.value = this.lastReport;
            field.style.cssText = "position:fixed;left:-9999px";
            doc.body.append(field);
            field.select();
            try {
                return !!doc.execCommand("copy");
            } catch {
                return false;
            } finally {
                field.remove();
            }
        };
        T.copyPanel = function() {
            if (destroyed) return false;
            let panel = this.q("vualtoo-test-copy-panel");
            if (panel) return true;
            panel = doc.createElement("div");
            panel.id = "vualtoo-test-copy-panel";
            panel.dataset.vualtooUi = "self-test";
            panel.style.cssText = "position:fixed;right:20px;bottom:20px;z-index:2147483647;padding:14px;background:#fff;color:#000;border:2px solid #000";
            const button = doc.createElement("button");
            button.type = "button";
            button.textContent = text([ "Copier le rapport Vualtoo", "Copy Vualtoo report", "Copiar informe Vualtoo", "Vualtoo-Bericht kopieren", "نسخ تقرير Vualtoo" ]);
            button.addEventListener("click", async () => {
                if (await this.copyReport()) panel.remove();
            });
            panel.append(button);
            doc.body.append(panel);
            return true;
        };
        const nativeGuard = T.guard, nativeUnguard = T.unguard, nativeRun = T.runActive;
        T.guard = function() {
            requireAlive();
            guardDescriptors.clear();
            guardOldSuppress = !!window.WATOO_SUPPRESS_SAVE;
            for (const name of [ "WATOO_SUPPRESS_SAVE", "WatooClickSaveButton", "WatooResetSaveMessage", "WatooSetSaveResult" ]) {
                guardDescriptors.set(name, Object.getOwnPropertyDescriptor(window, name));
            }
            if (typeof window.WatooSetSaveResult !== "function") {
                // Exact native acknowledgement read from the same live reference. Its
                // provenance is recorded in self-test.manifest.json. The native guard
                // invokes this acknowledgement instead of performing a real save.
                window.WatooSetSaveResult = function(sRetour) {
                    var r = String(sRetour || ""), u = r.toUpperCase();
                    window.WATOO_SAVE_LAST_RESULT = r;
                    window.WATOO_SAVE_LAST_ERROR = "";
                    window.WATOO_SAVE_LAST_DATE = (new Date).toISOString();
                    if (window.WATOO_RESET_SAVE_PENDING === "1") {
                        window.WATOO_RESET_SAVE_PENDING = "0";
                        if (u === "OK" || u === "RESET_OK") window.WatooResetSaveMessage("OK", ""); else if (u === "IGNORE" || u === "RESET_IGNORE") window.WatooResetSaveMessage("IGNORE", ""); else window.WatooResetSaveMessage("ERREUR", r || "Retour de sauvegarde vide");
                    }
                };
            }
            nativeGuard.call(this);
            guarded = true;
        };
        T.unguard = function(value) {
            if (!guarded) return;
            nativeUnguard.call(this, value);
            for (const [name, descriptor] of guardDescriptors) {
                if (descriptor) Object.defineProperty(window, name, descriptor); else delete window[name];
            }
            guardDescriptors.clear();
            guarded = false;
        };
        const requireOpen = () => {
            if (!api.state.opened) throw new Error(text([ "Ouvrez la barre Vualtoo avant le diagnostic.", "Open the Vualtoo toolbar before running diagnostics.", "Abra la barra Vualtoo antes del diagnóstico.", "Öffnen Sie vor der Diagnose die Vualtoo-Werkzeugleiste.", "افتح شريط Vualtoo قبل تشغيل التشخيص." ]));
        };
        T.runActive = function() {
            if (destroyed) return Promise.resolve(cancelledReport());
            if (pending) return pending;
            try {
                requireOpen();
            } catch (error) {
                return Promise.reject(error);
            }
            const runner = this;
            pending = (async () => {
                let snapshot, began = false, finished = false;
                const nativeSnapshot = runner.capture(), oldSuppress = !!window.WATOO_SUPPRESS_SAVE;
                runner.context = "auto";
                try {
                    snapshot = await (hooks.begin?.());
                    began = true;
                    requireAlive();
                    const report = await nativeRun.call(runner);
                    finished = true;
                    return report;
                } catch (error) {
                    if (destroyed) return runner.lastReport = cancelledReport();
                    throw error;
                } finally {
                    try {
                        if (!destroyed && !finished && began) await runner.restore(nativeSnapshot);
                    } finally {
                        if (guarded) runner.unguard(oldSuppress);
                        runner.errorOff();
                        runner.removeProgress();
                        runner.running = false;
                        try {
                            if (!destroyed && began) await (hooks.end?.(snapshot));
                        } finally {
                            pending = null;
                        }
                    }
                }
            })();
            return pending;
        };
        const nativeAudit = T.audit;
        T.audit = function() {
            if (destroyed) return Promise.resolve(cancelledReport());
            if (pending) return pending;
            try {
                requireOpen();
            } catch (error) {
                return Promise.reject(error);
            }
            this.context = "auto";
            return nativeAudit.call(this);
        };
        T.seedVisual();
        window.VUALTOO_TEST = T;
        return {
            destroy() {
                if (destroyed) return;
                destroyed = true;
                for (const [timer, reject] of waiters) {
                    clearTimeout(timer);
                    reject(cancelled);
                }
                waiters.clear();
                if (guarded) T.unguard(guardOldSuppress);
                T.errorOff();
                T.removeProgress();
                T.running = false;
                T.restoration = "CANCELLED";
                T.lastReport = cancelledReport();
                doc.getElementById("vualtoo-test-copy-panel")?.remove();
                if (window.VUALTOO_TEST === T) {
                    if (previous) Object.defineProperty(window, "VUALTOO_TEST", previous); else delete window.VUALTOO_TEST;
                }
            }
        };
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    // Capture reference-engine resources so edition changes do not duplicate handlers.
        class RuntimeScope {
        constructor(win) {
            this.win = win;
            this.listeners = [];
            this.observers = [];
            this.timers = new Set;
            this.disposed = false;
            this.depth = 0;
            this.globals = new Map(Object.getOwnPropertyNames(win).filter(name => /^(Watoo|watoo|WATOO_|VUALTOO_ARIA_)/.test(name)).map(name => [ name, Object.getOwnPropertyDescriptor(win, name) ]));
        }
        run(fn, ...args) {
            if (this.disposed) return;
            if (this.depth) return fn(...args);
            const scope = this, win = this.win, proto = win.EventTarget.prototype;
            const add = proto.addEventListener, remove = proto.removeEventListener, saved = new Map;
            this.depth++;
            proto.addEventListener = function(type, callback, options) {
                if (!callback) return add.call(this, type, callback, options);
                const capture = typeof options === "boolean" ? options : !!options?.capture;
                let item = scope.listeners.find(x => x.target === this && x.type === type && x.callback === callback && x.capture === capture);
                if (!item) {
                    const target = this;
                    item = {
                        target: target,
                        type: type,
                        callback: callback,
                        capture: capture,
                        wrapped(event) {
                            return scope.run(() => typeof callback === "function" ? callback.call(target, event) : callback.handleEvent(event));
                        }
                    };
                    scope.listeners.push(item);
                }
                return add.call(this, type, item.wrapped, options);
            };
            proto.removeEventListener = function(type, callback, options) {
                const capture = typeof options === "boolean" ? options : !!options?.capture;
                const item = scope.listeners.find(x => x.target === this && x.type === type && x.callback === callback && x.capture === capture);
                return remove.call(this, type, item ? item.wrapped : callback, options);
            };
            for (const name of [ "MutationObserver", "ResizeObserver" ]) {
                const Native = win[name];
                if (!Native) continue;
                saved.set(name, Native);
                win[name] = class extends Native {
                    constructor(callback) {
                        super((...values) => scope.run(callback, ...values));
                        scope.observers.push(this);
                    }
                };
            }
            for (const [name, cancel, repeating] of [ [ "setTimeout", "clearTimeout", false ], [ "setInterval", "clearInterval", true ], [ "requestAnimationFrame", "cancelAnimationFrame", false ] ]) {
                const native = win[name];
                saved.set(name, native);
                win[name] = function(callback, delay, ...values) {
                    const timer = {
                        id: null,
                        cancel: cancel
                    };
                    const wrapped = (...callbackArgs) => {
                        if (!repeating) scope.timers.delete(timer);
                        return scope.run(callback, ...callbackArgs);
                    };
                    timer.id = name === "requestAnimationFrame" ? native.call(win, wrapped) : native.call(win, wrapped, delay, ...values);
                    scope.timers.add(timer);
                    return timer.id;
                };
            }
            try {
                return fn(...args);
            } finally {
                proto.addEventListener = add;
                proto.removeEventListener = remove;
                for (const [name, value] of saved) win[name] = value;
                this.depth--;
            }
        }
        dispose() {
            this.disposed = true;
            for (const item of this.listeners) item.target.removeEventListener(item.type, item.wrapped, item.capture);
            for (const observer of this.observers) observer.disconnect();
            for (const {id: id, cancel: cancel} of this.timers) this.win[cancel](id);
            for (const name of Object.getOwnPropertyNames(this.win).filter(name => /^(Watoo|watoo|WATOO_|VUALTOO_ARIA_)/.test(name))) {
                if (!this.globals.has(name)) delete this.win[name];
            }
            for (const [name, descriptor] of this.globals) Object.defineProperty(this.win, name, descriptor);
        }
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
    // Protocol data lives in the shared DOM, never in another world's window.
        const COEXISTENCE_PROTOCOL = 1;
    const PRESENCE_FIELDS = [ "provider", "protocol", "version", "status", "instance" ];
    const REQUEST_ATTRIBUTE = "data-vualtoo-request";
    const presenceAttribute = name => "data-vualtoo-" + name;
    function presenceError(code, message) {
        return Object.assign(new Error(message), {
            code: code
        });
    }
    function conflict() {
        return presenceError("VUALTOO_COEXISTENCE_CONFLICT", "Vualtoo coexistence: incompatible or changed owner.");
    }
    function duplicate() {
        return presenceError("VUALTOO_ALREADY_INSTALLED", "Vualtoo already exists in this document.");
    }
    function presenceToken(win) {
        return win.crypto?.randomUUID?.() || Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
    }
    function inspectVualtooPresence(doc) {
        const root = doc.documentElement;
        const values = PRESENCE_FIELDS.map(name => root.getAttribute(presenceAttribute(name)));
        return values.every(value => value === null) ? null : Object.fromEntries(PRESENCE_FIELDS.map((name, index) => [ name, values[index] ]));
    }
    function validPresence(value) {
        return value && [ "site", "browser" ].includes(value.provider) && value.protocol === "1" && [ "initializing", "ready" ].includes(value.status) && !!value.instance;
    }
    function readPresenceRequest(root) {
        const raw = root.getAttribute(REQUEST_ATTRIBUTE);
        if (raw === null) return null;
        try {
            const request = JSON.parse(raw);
            if (request?.protocol === 1 && request.provider === "site" && typeof request.id === "string" && request.id) return request;
        } catch {/* A foreign or malformed reservation must never be overwritten. */}
        throw conflict();
    }
    async function acquireVualtooPresence(doc, options = {}) {
        const {provider: provider = "site", version: version = doc.defaultView.Vualtoo?.version || "unknown", onRelease: onRelease, timeoutMs: timeoutMs = 3e3} = options;
        if (![ "site", "browser" ].includes(provider) || typeof version !== "string" || !version || !Number.isFinite(timeoutMs) || timeoutMs <= 0 || timeoutMs > 3e4 || provider === "browser" && typeof onRelease !== "function") {
            throw new TypeError("Invalid Vualtoo coexistence options.");
        }
        const root = doc.documentElement, win = doc.defaultView;
        const instance = presenceToken(win);
        let current = inspectVualtooPresence(doc);
        const pending = readPresenceRequest(root);
        if (pending) {
            if (provider === "browser") return null;
            throw duplicate();
        }
        if (current && !validPresence(current)) throw conflict();
        if (provider === "browser" && current) return null;
        if (provider === "site" && current?.provider === "site") throw duplicate();
        if (current) {
            const previousInstance = current.instance;
            const request = JSON.stringify({
                protocol: COEXISTENCE_PROTOCOL,
                provider: "site",
                id: instance
            });
            // This synchronous reservation also prevents a competing browser or site
            // from claiming the short gap between acknowledgement and our continuation.
                        root.setAttribute(REQUEST_ATTRIBUTE, request);
            try {
                await new Promise((resolve, reject) => {
                    const observer = new win.MutationObserver(check);
                    const timer = win.setTimeout(() => finish(presenceError("VUALTOO_COEXISTENCE_TIMEOUT", "Vualtoo coexistence: browser release was not acknowledged.")), timeoutMs);
                    function finish(error) {
                        observer.disconnect();
                        win.clearTimeout(timer);
                        error ? reject(error) : resolve();
                    }
                    function check() {
                        if (root.getAttribute(REQUEST_ATTRIBUTE) !== request) {
                            finish(conflict());
                            return;
                        }
                        const owner = inspectVualtooPresence(doc);
                        if (!owner) finish(); else if (!validPresence(owner) || owner.instance !== previousInstance) finish(conflict());
                    }
                    observer.observe(root, {
                        attributes: true,
                        attributeFilter: [ ...PRESENCE_FIELDS.map(presenceAttribute), REQUEST_ATTRIBUTE ]
                    });
                    check();
                });
                // Recheck synchronously before taking ownership; no unacknowledged effects.
                                if (inspectVualtooPresence(doc)) throw conflict();
                install();
            } finally {
                if (root.getAttribute(REQUEST_ATTRIBUTE) === request) root.removeAttribute(REQUEST_ATTRIBUTE);
            }
        } else install();
        let released = false, yielding = false, observer;
        const owns = () => !released && root.getAttribute("data-vualtoo-instance") === instance;
        const lease = {
            ready() {
                if (!owns()) throw conflict();
                root.setAttribute("data-vualtoo-status", "ready");
            },
            release() {
                observer?.disconnect();
                if (owns()) for (const field of PRESENCE_FIELDS) root.removeAttribute(presenceAttribute(field));
                released = true;
            }
        };
        if (provider === "browser") {
            observer = new win.MutationObserver(() => {
                if (!owns() || yielding) return;
                let request;
                try {
                    request = readPresenceRequest(root);
                } catch {
                    return;
                }
                if (!request) return;
                yielding = true;
                // onRelease must cancel pending browser work and remove all its effects.
                // Keep ownership on failure; a site must never initialize over them.
                                Promise.resolve().then(() => onRelease()).then(() => lease.release(), error => {
                    win.console.error("Vualtoo coexistence: browser cleanup failed.", error);
                });
            });
            observer.observe(root, {
                attributes: true,
                attributeFilter: [ REQUEST_ATTRIBUTE ]
            });
        }
        return lease;
        function install() {
            const values = {
                provider: provider,
                protocol: String(COEXISTENCE_PROTOCOL),
                version: version,
                status: "initializing",
                instance: instance
            };
            for (const field of PRESENCE_FIELDS) root.setAttribute(presenceAttribute(field), values[field]);
        }
    }
    /* SPDX-License-Identifier: MPL-2.0 — Heirema
 * Auto detection restored from the supplied Watoo V4 bootstrap.
 * Original weights, scan limits, threshold and 30-day resolution are preserved.
 */    function scoreAutoMode(m = {}) {
        return Math.min(35, Math.floor((m.nodes || 0) / 80)) + Math.min(25, Math.floor((m.td || 0) / 25)) + Math.min(18, (m.tables || 0) * 3) + (m.ctz ? 28 : 0) + (m.tb ? 20 : 0) + Math.min(20, (m.overflow || 0) * 4) + Math.min(12, (m.wide || 0) * 2) + Math.min(10, Math.floor((m.inline || 0) / 150)) + (m.depth > 18 ? 8 : 0) + (m.scanMs > 30 ? 10 : 0);
    }
    function detectAutoMode(doc) {
        const win = doc.defaultView;
        const clock = () => win.performance?.now ? win.performance.now() : Date.now();
        const t0 = clock(), all = doc.body ? doc.body.getElementsByTagName("*") : [];
        const max = Math.min(all.length, 1800);
        let tables = 0, tr = 0, td = 0, ctz = 0, tb = 0, overflow = 0, inline = 0, wide = 0, depth = 0;
        for (let i = 0; i < max; i++) {
            const e = all[i], tag = e.tagName?.toUpperCase();
            if (!tag) continue;
            if (tag === "TABLE") tables++;
            if (tag === "TR") tr++;
            if (tag === "TD" || tag === "TH") td++;
            if (e.id && /^ctz/i.test(e.id)) ctz++;
            if (e.id && /_TB$/i.test(e.id)) tb++;
            if (e.getAttribute("style")) inline++;
            try {
                if (i < 900) {
                    const cs = win.getComputedStyle(e);
                    if (/(auto|scroll|overlay)/.test(cs.overflowY + cs.overflowX) && (e.scrollHeight > e.clientHeight + 8 || e.scrollWidth > e.clientWidth + 8)) overflow++;
                    if (e.scrollWidth > e.clientWidth + 80) wide++;
                    let d = 0, n = e;
                    while (n && n !== doc.body && d < 40) {
                        d++;
                        n = n.parentElement;
                    }
                    if (d > depth) depth = d;
                }
            } catch {/* Native Watoo tolerates individual layout-read failures. */}
        }
        const dt = clock() - t0;
        const metrics = {
            nodes: all.length,
            scanned: max,
            tables: tables,
            tr: tr,
            td: td,
            ctz: ctz,
            tb: tb,
            overflow: overflow,
            wide: wide,
            inline: inline,
            depth: depth,
            scanMs: dt
        };
        const score = scoreAutoMode(metrics);
        return {
            ...metrics,
            scanMs: Math.round(dt),
            score: score,
            branch: score >= 70 ? "light" : "full"
        };
    }
    function autoModePageKey(doc) {
        const location = doc.defaultView.location;
        return "VUALTOO_MODE_PAGE::" + location.host + "::" + location.pathname;
    }
    function resolveAutoMode(doc, {persistence: persistence = true, now: now = Date.now()} = {}) {
        const win = doc.defaultView, key = autoModePageKey(doc);
        let stored = {};
        if (persistence) try {
            stored = JSON.parse(win.localStorage?.getItem(key) || "{}") || {};
        } catch {/* Optional storage. */}
        if (stored.modeForce && /^(light|full)$/.test(stored.modeForce)) return {
            score: stored.lastScore || -1,
            branch: stored.modeForce,
            fromStorage: true,
            modeForce: stored.modeForce
        };
        if (/^(light|full)$/.test(stored.lastResolved) && stored.updatedAt) {
            const age = now - Date.parse(stored.updatedAt);
            if (!Number.isNaN(age) && age < 30 * 24 * 3600 * 1e3) return {
                score: stored.lastScore || -1,
                branch: stored.lastResolved,
                fromStorage: true
            };
        }
        const details = detectAutoMode(doc);
        if (persistence) try {
            win.localStorage?.setItem(key, JSON.stringify({
                modeForce: "auto",
                lastResolved: details.branch,
                lastScore: details.score,
                details: details,
                updatedAt: new Date(now).toISOString()
            }));
        } catch {/* Detection remains available when storage is disabled. */}
        return details;
    }
    function forgetAutoMode(doc) {
        const win = doc.defaultView;
        try {
            win.localStorage?.removeItem(autoModePageKey(doc));
        } catch {/* Optional storage. */}
    }
    /*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */    const instances = new WeakMap;
    async function createVualtoo(input = {}) {
        function validateOptions(options) {
            if (options.mode !== undefined && ![ "auto", "light", "full" ].includes(options.mode)) throw validationError("mode");
            if (options.language !== undefined && typeof options.language !== "string") throw validationError("language");
            if (options.persistence !== undefined && typeof options.persistence !== "boolean") throw validationError("persistence");
            if (options.onConfigurationChange !== undefined && typeof options.onConfigurationChange !== "function") throw validationError("callback");
        }
        if (!input || typeof input !== "object" || Array.isArray(input)) throw validationError("object");
        const doc = input.document || document, win = doc.defaultView;
        if (instances.has(doc)) throw Object.assign(new Error("Vualtoo already exists in this document."), {
            code: "VUALTOO_ALREADY_INSTALLED"
        });
        if (!win.__VUALTOO_ENGINES) throw new Error("Vualtoo engines are unavailable.");
        const edition = typeof BUILD_EDITION === "undefined" ? "development" : BUILD_EDITION;
        validateOptions(input);
        for (const key of Object.keys(input)) {
            if (![ "mode", "language", "persistence", "configuration", "onConfigurationChange", "document" ].includes(key)) throw validationError("unknownOption", key);
        }
        let stored;
        try {
            stored = JSON.parse(win.localStorage.getItem(STORAGE_KEY));
        } catch {/* Optional local storage. */}
        if (stored?.schema !== "VUALTOO_PREFERENCES_V1" || stored.persistence !== true) stored = null;
        let savedConfiguration;
        try {
            if (stored) savedConfiguration = parseConfiguration(stored.configuration);
        } catch {
            stored = null;
        }
        const explicitConfiguration = input.configuration === undefined || input.configuration === "" ? null : parseConfiguration(input.configuration);
        const mayRestore = input.persistence !== false && !!stored;
        let requestedMode = input.mode ?? explicitConfiguration?.mode ?? (mayRestore ? stored.mode : null) ?? "full";
        let language = resolveLanguage(input.language ?? (mayRestore ? stored.language : null) ?? doc.documentElement.lang ?? win.navigator.language);
        let persistence = input.persistence ?? mayRestore;
        validateOptions({
            mode: requestedMode,
            language: language,
            persistence: persistence
        });
        if (!doc.body) throw new Error("Vualtoo requires a document body.");
        const presence = await acquireVualtooPresence(doc, {
            provider: "site"
        });
        const rollback = [];
        let stopAttempt = () => {};
        try {
            let scope, sheet, help, localization, ariaDiagnostic, opened = false, destroyed = false, changing = false, transitionView = null;
            stopAttempt = () => {
                destroyed = true;
                changing = true;
            };
            let persistenceActive = false, notifying = false, onConfigurationChange = input.onConfigurationChange;
            let auditing = false, ariaAnnounced = false;
            let modeDetection = requestedMode === "auto" ? resolveAutoMode(doc, {
                persistence: persistence
            }) : {
                branch: requestedMode,
                score: -1,
                forced: true
            };
            let mode = modeDetection.branch;
            let readingSettings, keyboard, mobile, magnifierPointer;
            let readingPreferences = {
                ...READING_DEFAULTS
            };
            let selfAnnounced = false;
            const fullOnly = [ "bold", "font", "mask", "column", "focus", "scrollbar", "loupe", "tab" ];
            let fullPreferences = {}, deferredColumn = false;
            const host = doc.createElement("div");
            host.dataset.vualtooHost = "";
            // Native opener helpers otherwise fall back to document.activeElement and
            // may hide a host field during programmatic opening without a placeholder.
                        const neutralOpener = doc.createElement("button");
            for (const child of [ ...doc.body.childNodes ]) {
                if (child.nodeType === 1 && (child.matches("script,style,link,[data-vualtoo-ui]") || child.id.startsWith("vualtoo-"))) continue;
                host.append(child);
            }
            doc.body.prepend(host);
            rollback.push(() => host.replaceWith(...host.childNodes));
            const installLaunchers = () => createLaunchers(doc, button => {
                if (!selfAnnounced) {
                    selfAnnounced = true;
                    win.console.info("Vualtoo - Self-diagnosis - Execute : VUALTOO_TEST.runActive()");
                }
                open(button);
            }, () => language, LAUNCHER_SVG);
            let launchers = installLaunchers();
            rollback.push(() => launchers.destroy());
            function nativeConfiguration() {
                return scope.run(() => mode === "full" ? win.Watoo.getConfig() : JSON.parse(win.WatooGetConfigJSON()));
            }
            function currentConfiguration() {
                const actual = canonicalConfiguration(nativeConfiguration() || {}, mode);
                if (mode === "full") {
                    for (const key of fullOnly) fullPreferences[key] = key === "column" && deferredColumn ? true : actual[key];
                }
                return {
                    ...actual,
                    ...fullPreferences,
                    ...readingPreferences
                };
            }
            function getConfiguration() {
                return JSON.stringify(currentConfiguration());
            }
            function getOptions() {
                return {
                    mode: requestedMode,
                    language: language,
                    persistence: persistence,
                    configuration: getConfiguration()
                };
            }
            function isOpen() {
                const bar = doc.getElementById("vualtoo-bar");
                return !!bar && win.getComputedStyle(bar).display !== "none";
            }
            function state() {
                opened = isOpen();
                return {
                    ...canonicalConfiguration(nativeConfiguration() || {}, mode),
                    ...readingPreferences,
                    language: language,
                    edition: edition,
                    opened: opened,
                    persistenceActive: persistenceActive,
                    options: getOptions()
                };
            }
            function view() {
                const scroller = mode === "full" && isOpen() ? host : doc.scrollingElement;
                return {
                    x: scroller.scrollLeft,
                    y: scroller.scrollTop
                };
            }
            function restoreView(position) {
                const scroll = {
                    left: position.x,
                    top: position.y,
                    behavior: "instant"
                };
                if (mode === "full" && isOpen()) host.scrollTo(scroll); else win.scrollTo(scroll);
            }
            function reflectPersistence(active) {
                if (persistenceActive === active) return;
                persistenceActive = active;
                scope.run(() => win.WatooSetPersistActif?.(active));
            }
            function syncNativeField() {
                scope.run(() => {
                    const value = mode === "full" ? win.Watoo.getConfigJSON() : win.WatooGetConfigJSON();
                    const field = doc.getElementById("vualtoo-config-json");
                    if (field && field.value !== value) field.value = value;
                });
            }
            function notify() {
                if (changing || destroyed || notifying) return;
                notifying = true;
                try {
                    if (isOpen() && !ariaAnnounced) {
                        ariaAnnounced = true;
                        win.console.info("Vualtoo - Diagnostic ARIA - Execute : VUALTOO_ARIA_Diag()");
                    }
                    if (mode === "full" && isOpen() && deferredColumn) {
                        const requested = currentConfiguration();
                        deferredColumn = false;
                        scope.run(() => win.Watoo.applyConfig(runtimeConfiguration(requested)));
                    }
                    localization?.refresh();
                    launchers.refresh();
                    readingSettings?.refresh();
                    keyboard?.refresh();
                    mobile?.refresh();
                    syncNativeField();
                    if (auditing) return;
                    const options = getOptions();
                    let saved = false;
                    if (persistence) {
                        try {
                            win.localStorage.setItem(STORAGE_KEY, JSON.stringify({
                                schema: "VUALTOO_PREFERENCES_V1",
                                ...options
                            }));
                            saved = true;
                        } catch {/* Keep tools operational if browser storage is denied. */}
                    }
                    reflectPersistence(saved);
                    syncNativeField();
                    doc.dispatchEvent(new win.CustomEvent("vualtoo-change", {
                        detail: state()
                    }));
                    doc.dispatchEvent(new win.CustomEvent("vualtoo-options", {
                        detail: options
                    }));
                    if (onConfigurationChange) onConfigurationChange(options.configuration, {
                        ...options
                    });
                } finally {
                    notifying = false;
                }
            }
            function setNativeConfiguration(configuration) {
                const native = prepareConfiguration(configuration);
                scope.run(() => mode === "full" ? win.Watoo.applyConfig(native) : win.WatooApplyConfigJSON(JSON.stringify(native)));
            }
            function prepareConfiguration(configuration) {
                for (const key of READING_FIELDS) if (configuration[key] !== undefined) readingPreferences[key] = configuration[key];
                for (const key of fullOnly) if (configuration[key] !== undefined) fullPreferences[key] = configuration[key];
                deferredColumn = mode === "full" && !isOpen() && !!configuration.column;
                return runtimeConfiguration({
                    ...configuration,
                    ...deferredColumn ? {
                        column: false
                    } : {}
                });
            }
            function build(configuration = {}) {
                scope = new RuntimeScope(win);
                const engine = win.__VUALTOO_ENGINES[mode];
                sheet = doc.createElement("style");
                sheet.dataset.vualtooUi = "reference";
                sheet.textContent = engine.css;
                doc.head.append(sheet);
                help = doc.createElement("script");
                help.type = "text/plain";
                help.id = "vualtoo-help-md";
                help.textContent = helpMarkdown(language, mode);
                doc.body.append(help);
                scope.run(() => {
                    win.WATOO_MODE = mode;
                    win.WATOO_BRANCH = mode;
                    win.WATOO_PERSIST_ACTIVE = false;
                    win.WATOO_V4_OPENER = launchers.buttons[0] || neutralOpener;
                    win.WATOO_CONFIG_JSON = JSON.stringify(prepareConfiguration(configuration));
                    win.WATOO_OnConfigChange = notify;
                    engine.factory();
                    if (mode === "full") {
                        const core = win.Watoo;
                        core.getAppForm = core.secuHost = () => host;
                        const isNode = core.isWatooNode;
                        core.isWatooNode = function(node) {
                            return !!(node?.nodeType === 1 && node.closest("[data-vualtoo-ui]")) || isNode.call(this, node);
                        };
                        core.markRoots = function() {
                            this.roots = [ host ];
                            host.classList.add("vualtoo-target-root");
                        };
                        const text = core.collectZoomText;
                        core.collectZoomText = function() {
                            return text.call(this).filter(node => !node.closest("[data-vualtoo-ui]"));
                        };
                        // WebDev preserved distance from the bottom of its form. UWT must keep
                        // its absolute reading position when its scrolling host becomes fixed.
                                                core.collectScrollDistances = () => [ {
                            e: host,
                            ...transitionView || view()
                        } ];
                        core.restoreScrollDistances = positions => {
                            if (positions?.[0]) restoreView(positions[0]);
                        };
                        core.init();
                        doc.getElementById("vualtoo-bar").style.display = "none";
                        doc.body.classList.remove("vualtoo-open");
                        core.applyConfigJSON(win.WATOO_CONFIG_JSON);
                        core.configApplied = true;
                    } else {
                        win.WatooInitialise();
                        win.WatooApplyConfigJSON(win.WATOO_CONFIG_JSON);
                        // Do not invoke Light's delayed close wrapper during initialization:
                        // its timeout could remove the offset after an immediate reopening.
                                                doc.getElementById("vualtoo-bar").style.display = "none";
                        doc.body.classList.remove("vualtoo-body-offset", "vualtoo-open");
                    }
                    for (const name of Object.getOwnPropertyNames(win).filter(name => /^Watoo/.test(name) && typeof win[name] === "function")) {
                        const original = win[name];
                        win[name] = function(...args) {
                            return scope.run(() => original.apply(this, args));
                        };
                    }
                    if (mode === "full") for (const [name, original] of Object.entries(win.Watoo)) {
                        if (typeof original === "function") win.Watoo[name] = function(...args) {
                            return scope.run(() => original.apply(this, args));
                        };
                    }
                });
                if (mode === "full") magnifierPointer = scope.run(() => createMagnifierPointer(doc));
                const bar = doc.getElementById("vualtoo-bar");
                bar.dataset.vualtooMode = mode;
                localization = createLocalization(doc, () => language, {
                    brand: "Vualtoo",
                    version: "v" + (win.Vualtoo?.version || "0.4.3")
                });
                ariaDiagnostic = scope.run(() => installAriaDiagnostic(doc, state, () => localization.refresh()));
                const runAria = (...args) => {
                    readingSettings?.close();
                    return scope.run(() => ariaDiagnostic.run(...args));
                };
                win.VUALTOO_ARIA_Diag = win.WatooARIADiag = win.WatooARIA_Diag = runAria;
                if (mode === "light") scope.run(() => {
                    const syncOffset = () => {
                        const visible = isOpen();
                        if (doc.body.classList.contains("vualtoo-body-offset") !== visible) doc.body.classList.toggle("vualtoo-body-offset", visible);
                    };
                    const observer = new win.MutationObserver(syncOffset);
                    observer.observe(bar, {
                        attributes: true,
                        attributeFilter: [ "style" ]
                    });
                    observer.observe(doc.body, {
                        attributes: true,
                        attributeFilter: [ "class" ]
                    });
                });
                scope.run(() => {
                    bar.addEventListener("click", event => {
                        if (event.target.closest("#vualtoo-normal")) {
                            fullPreferences = {};
                            deferredColumn = false;
                        }
                        queueMicrotask(notify);
                    });
                    doc.addEventListener("keydown", event => {
                        if (event.ctrlKey && event.altKey && event.shiftKey && (event.code === "KeyW" || event.key?.toLowerCase() === "w")) {
                            fullPreferences = {};
                            deferredColumn = false;
                            queueMicrotask(notify);
                        }
                        if (event.ctrlKey && event.altKey && event.shiftKey && (event.code === "KeyB" || event.key?.toLowerCase() === "b")) queueMicrotask(notify);
                    }, true);
                });
                persistenceActive = false;
            }
            function clearEngine() {
                scope?.run(() => magnifierPointer?.destroy());
                magnifierPointer = null;
                mobile?.beforeEngineChange();
                readingSettings?.beforeEngineChange();
                keyboard?.beforeEngineChange();
                ariaDiagnostic?.destroy();
                localization?.destroy();
                try {
                    scope?.run(() => {
                        if (mode === "full") {
                            win.Watoo?.reset?.();
                            win.Watoo?.close?.();
                        } else {
                            win.WatooReset?.();
                            win.WatooFerme?.();
                        }
                    });
                } finally {
                    scope?.dispose();
                }
                for (const element of [ ...doc.body.children ]) {
                    if (element === host || element.hasAttribute("data-vualtoo-ui")) continue;
                    if (element.id.startsWith("vualtoo-") || element.className?.toString().includes("vualtoo-")) element.remove();
                }
                for (const element of [ doc.body, doc.documentElement, host ]) {
                    for (const name of [ ...element.classList ]) if (name.startsWith("vualtoo-")) element.classList.remove(name);
                }
                doc.documentElement.style.removeProperty("--vualtoo-offset");
                sheet?.remove();
                help?.remove();
            }
            function open(opener) {
                if (destroyed) return;
                if (isOpen()) {
                    notify();
                    return;
                }
                const position = view();
                const launcher = opener || launchers.buttons[0] || neutralOpener;
                win.WATOO_V4_OPENER = launcher;
                scope.run(() => mode === "full" ? win.Watoo.show(launcher) : win.WatooAffiche(launcher));
                restoreView(position);
                notify();
            }
            function close() {
                if (destroyed) return;
                readingSettings?.close();
                const position = view();
                scope.run(() => mode === "full" ? win.Watoo.close() : win.WatooFerme());
                restoreView(position);
                notify();
            }
            async function setMode(next) {
                validateOptions({
                    mode: next
                });
                if (destroyed) return;
                if (next === "auto" && typeof doc.body.moveBefore !== "function") {
                    throw Object.assign(new Error("Safe Auto reassessment requires Element.moveBefore."), {
                        code: "VUALTOO_AUTO_REEVALUATION_UNSUPPORTED"
                    });
                }
                if (next !== "auto" && next === mode) {
                    requestedMode = next;
                    modeDetection = {
                        branch: next,
                        score: -1,
                        forced: true
                    };
                    notify();
                    return;
                }
                const wasOpen = isOpen(), position = view(), config = currentConfiguration();
                changing = true;
                transitionView = position;
                try {
                    clearEngine();
                    requestedMode = next;
                    // Remove this engine's effects before evaluating the page again.
                                        modeDetection = next === "auto" ? assessPage() : {
                        branch: next,
                        score: -1,
                        forced: true
                    };
                    mode = modeDetection.branch;
                    build(config);
                    if (wasOpen) {
                        const opener = launchers.buttons[0] || neutralOpener;
                        win.WATOO_V4_OPENER = opener;
                        scope.run(() => mode === "full" ? win.Watoo.show(opener) : win.WatooAffiche(opener));
                    }
                    restoreView(position);
                } finally {
                    changing = false;
                    transitionView = null;
                }
                notify();
            }
            function assessPage() {
                // The Watoo bootstrap assesses the page before inserting its toolbar.
                // Recreate that layout temporarily, including body > … CSS selectors.
                launchers.destroy();
                const controls = [ ...doc.querySelectorAll("[data-vualtoo-ui]") ].filter(node => !node.parentElement?.closest("[data-vualtoo-ui]")).map(node => {
                    const anchor = doc.createComment("vualtoo-assessment");
                    node.replaceWith(anchor);
                    return {
                        node: node,
                        anchor: anchor
                    };
                });
                const children = [ ...host.childNodes ], next = host.nextSibling;
                const move = (parent, node, before) => {
                    // The guard above prevents a destructive fallback on older browsers.
                    parent.moveBefore(node, before);
                };
                try {
                    for (const child of children) move(doc.body, child, host);
                    host.remove();
                    return resolveAutoMode(doc, {
                        persistence: persistence
                    });
                } finally {
                    doc.body.insertBefore(host, next?.parentNode === doc.body ? next : null);
                    for (const child of children) move(host, child, null);
                    for (const {node: node, anchor: anchor} of controls) anchor.replaceWith(node);
                    launchers = installLaunchers();
                }
            }
            async function applyConfiguration(value) {
                const parsed = parseConfiguration(value);
                const configuration = {
                    ...currentConfiguration(),
                    ...parsed
                };
                if (parsed.mode && parsed.mode !== mode) await setMode(parsed.mode);
                const position = view();
                changing = true;
                try {
                    setNativeConfiguration(configuration);
                    localization.refresh();
                    restoreView(position);
                } finally {
                    changing = false;
                }
                notify();
            }
            async function setOptions(options) {
                if (!options || typeof options !== "object" || Array.isArray(options)) throw validationError("object");
                const allowed = [ "mode", "language", "persistence", "configuration", "onConfigurationChange" ];
                for (const key of Object.keys(options)) if (!allowed.includes(key)) throw validationError("unknownOption", key);
                validateOptions(options);
                const configuration = options.configuration === undefined ? null : parseConfiguration(options.configuration);
                const nextMode = options.mode ?? (requestedMode === "auto" ? "auto" : configuration?.mode ?? requestedMode);
                if (options.language !== undefined) language = resolveLanguage(options.language);
                if (options.onConfigurationChange !== undefined) onConfigurationChange = options.onConfigurationChange;
                if (options.persistence !== undefined) {
                    persistence = options.persistence;
                    if (!persistence && !auditing) try {
                        win.localStorage.removeItem(STORAGE_KEY);
                    } catch {/* Optional browser storage. */}
                }
                if (nextMode !== requestedMode) await setMode(nextMode);
                if (configuration) await applyConfiguration({
                    ...configuration,
                    mode: mode
                });
                help.textContent = helpMarkdown(language, mode);
                localization.refresh();
                notify();
                return getOptions();
            }
            const api = {
                open: open,
                close: close,
                setMode: setMode,
                setOptions: setOptions,
                getOptions: getOptions,
                applyConfiguration: applyConfiguration,
                getConfiguration: getConfiguration,
                getResolvedMode: () => mode,
                getDetectionDetails: () => ({
                    ...modeDetection
                }),
                forgetPageMode: () => forgetAutoMode(doc),
                get state() {
                    return state();
                },
                destroy() {
                    if (destroyed) return;
                    const position = view();
                    changing = true;
                    selfTest.destroy();
                    try {
                        clearEngine();
                    } finally {
                        mobile.destroy();
                    }
                    destroyed = true;
                    readingSettings.destroy();
                    keyboard.destroy();
                    doc.removeEventListener("keydown", diagnosticKey, true);
                    launchers.destroy();
                    host.replaceWith(...host.childNodes);
                    win.scrollTo({
                        left: position.x,
                        top: position.y,
                        behavior: "instant"
                    });
                    instances.delete(doc);
                    presence.release();
                }
            };
            mobile = createMobileSupport(doc);
            rollback.push(() => mobile.destroy());
            readingSettings = createReadingSettings(doc, {
                getState: () => api.state,
                getConfiguration: () => JSON.parse(getConfiguration()),
                getLanguage: () => language,
                onChange(values) {
                    const parsed = parseConfiguration(values);
                    for (const key of READING_FIELDS) if (parsed[key] !== undefined) readingPreferences[key] = parsed[key];
                    notify();
                }
            });
            rollback.push(() => readingSettings.destroy());
            keyboard = installKeyboard(doc, api, {
                getLanguage: () => language,
                readingSettings: readingSettings,
                resetAids() {
                    fullPreferences = {};
                    deferredColumn = false;
                    scope.run(() => win.WatooV4ResetSecu());
                    queueMicrotask(notify);
                }
            });
            rollback.push(() => keyboard.destroy());
            // Run modal keys before native handlers can deactivate a reading aid or
            // redirect Tab into the page underneath the visible diagnostic report.
                        const diagnosticKey = event => ariaDiagnostic?.handleKey(event);
            doc.addEventListener("keydown", diagnosticKey, true);
            rollback.push(() => doc.removeEventListener("keydown", diagnosticKey, true));
            rollback.push(() => clearEngine());
            changing = true;
            build(explicitConfiguration ?? (mayRestore ? savedConfiguration : {}));
            changing = false;
            async function beginAudit() {
                if (auditing) throw new Error("An active audit is already running.");
                readingSettings.close();
                const snapshot = {
                    configuration: getConfiguration(),
                    fullPreferences: {
                        ...fullPreferences
                    },
                    deferredColumn: deferredColumn,
                    opened: isOpen(),
                    position: view(),
                    requestedMode: requestedMode,
                    modeDetection: modeDetection
                };
                auditing = true;
                return snapshot;
            }
            async function endAudit(snapshot) {
                if (destroyed) return;
                try {
                    await applyConfiguration(snapshot.configuration);
                    if (destroyed) return;
                    requestedMode = snapshot.requestedMode;
                    modeDetection = snapshot.modeDetection;
                    fullPreferences = {
                        ...snapshot.fullPreferences
                    };
                    deferredColumn = snapshot.deferredColumn;
                    if (snapshot.opened && !isOpen()) open(); else if (!snapshot.opened && isOpen()) close();
                    restoreView(snapshot.position);
                    // Native tab/reset handlers publish a zero-delay notification. Drain that
                    // work while persistence and host callbacks are still suspended.
                                        await new Promise(resolve => win.setTimeout(resolve, 0));
                    await new Promise(resolve => win.requestAnimationFrame(() => win.requestAnimationFrame(resolve)));
                    if (!destroyed) restoreView(snapshot.position);
                } finally {
                    auditing = false;
                    if (!destroyed) {
                        localization.refresh();
                        launchers.refresh();
                        readingSettings.refresh();
                        keyboard.refresh();
                        doc.dispatchEvent(new win.CustomEvent("vualtoo-change", {
                            detail: state()
                        }));
                    }
                }
            }
            const selfTest = installSelfTest(doc, api, {
                begin: beginAudit,
                end: endAudit,
                extensionFields: READING_FIELDS
            });
            rollback.push(() => selfTest.destroy());
            instances.set(doc, api);
            notify();
            presence.ready();
            return api;
        } catch (error) {
            stopAttempt();
            // Clean only resources acquired by this attempt, in reverse order. Never
            // leave a failed initialization reserving the page for a future browser.
                        for (const undo of rollback.reverse()) {
                try {
                    undo();
                } catch {/* Continue restoring the other owned resources. */}
            }
            instances.delete(doc);
            presence.release();
            throw error;
        }
    }
    window.Vualtoo = {
        createVualtoo: createVualtoo,
        resolveLanguage: resolveLanguage,
        translate: translate,
        formatError: formatError,
        version: "0.4.6",
        edition: BUILD_EDITION,
        coexistence: {
            protocol: COEXISTENCE_PROTOCOL,
            inspect: inspectVualtooPresence,
            acquire: acquireVualtooPresence
        }
    };
})();
