/* @ds-bundle: {"format":3,"namespace":"LexWhistleDesignSystem_dc692c","components":[],"sourceHashes":{"slides/deck-stage.js":"0de1efd241e5","ui_kits/employee-mobile/AnonChat.jsx":"2719903004f2","ui_kits/employee-mobile/Chrome.jsx":"f68e54b8cfbc","ui_kits/employee-mobile/Screens.jsx":"db8c65fcf14b","ui_kits/landing/Landing1.jsx":"6d50ddd7e853","ui_kits/landing/Landing2.jsx":"91eed34bbc3d","ui_kits/landing/Styles.jsx":"3f1c4ba76198","ui_kits/manager-dashboard/CaseDetail.jsx":"4605df87d15e","ui_kits/manager-dashboard/CaseList.jsx":"753a9753c582","ui_kits/manager-dashboard/Shell.jsx":"881184f61960"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LexWhistleDesignSystem_dc692c = window.LexWhistleDesignSystem_dc692c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// slides/deck-stage.js
try { (() => {
/* BEGIN USAGE */
/**
 * <deck-stage> — reusable web component for HTML decks.
 *
 * Handles:
 *  (a) speaker notes — reads <script type="application/json" id="speaker-notes">
 *      and posts {slideIndexChanged: N} to the parent window on nav.
 *  (b) keyboard navigation — ←/→, PgUp/PgDn, Space, Home/End, number keys.
 *      On touch devices, tapping the left/right half of the stage goes
 *      prev/next — taps on links, buttons and other interactive slide
 *      content are left alone.
 *  (c) press R to reset to slide 0 (with a tasteful keyboard hint).
 *  (d) bottom-center overlay showing slide count + hints, fades out on idle.
 *  (e) auto-scaling — inner canvas is a fixed design size (default 1920×1080)
 *      scaled with `transform: scale()` to fit the viewport, letterboxed.
 *      Set the `noscale` attribute to render at authored size (1:1) — the
 *      PPTX exporter sets this so its DOM capture sees unscaled geometry.
 *  (f) print — `@media print` lays every slide out as its own page at the
 *      design size, so the browser's Print → Save as PDF produces a clean
 *      one-page-per-slide PDF with no extra setup.
 *  (g) thumbnail rail — resizable left-hand column of per-slide thumbnails
 *      (static clones). Click to navigate; ↑/↓ with a thumbnail focused to
 *      step between slides; drag to reorder; right-click for
 *      Skip / Move up / Move down / Delete (opens a Cancel/Delete confirm
 *      dialog). Drag the rail's right edge to resize; width persists to
 *      localStorage. Skipped slides carry `data-deck-skip`, are dimmed in
 *      the rail, omitted from prev/next navigation, and hidden at print.
 *      The rail is suppressed in presenting mode, in the host's Preview
 *      mode (ViewerMode='none'), on `noscale`, on narrow viewports
 *      (≤640px), and via the `no-rail` attribute. Rail mutations dispatch
 *      a `deckchange`
 *      CustomEvent on the element: detail = {action, from, to, slide}.
 *
 * Slides are HIDDEN, not unmounted. Non-active slides stay in the DOM with
 * `visibility: hidden` + `opacity: 0`, so their state (videos, iframes,
 * form inputs, React trees) is preserved across navigation.
 *
 * Lifecycle event — the component dispatches a `slidechange` CustomEvent on
 * itself whenever the active slide changes (including the initial mount).
 * The event bubbles and composes out of shadow DOM, so you can listen on
 * the <deck-stage> element or on document:
 *
 *   document.querySelector('deck-stage').addEventListener('slidechange', (e) => {
 *     e.detail.index         // new 0-based index
 *     e.detail.previousIndex // previous index, or -1 on init
 *     e.detail.total         // total slide count
 *     e.detail.slide         // the new active slide element
 *     e.detail.previousSlide // the prior slide element, or null on init
 *     e.detail.reason        // 'init' | 'keyboard' | 'click' | 'tap' | 'api'
 *   });
 *
 * Persistence: none at the deck level. The host app keeps the current slide
 * in its own URL (?slide=) and re-delivers it via location.hash on load, so a
 * bare load with no hash always starts at slide 1.
 *
 * Usage:
 *   <style>deck-stage:not(:defined){visibility:hidden}</style>
 *   <deck-stage width="1920" height="1080">
 *     <section data-label="Title">...</section>
 *     <section data-label="Agenda">...</section>
 *   </deck-stage>
 *   <script src="deck-stage.js"></script>
 *
 * The :not(:defined) rule prevents a flash of the first slide at its
 * authored styles before this script runs and attaches the shadow root.
 *
 * Slides are the direct element children of <deck-stage>. Each slide is
 * automatically tagged with:
 *   - data-screen-label="NN Label"   (1-indexed, for comment flow)
 *   - data-om-validate="no_overflowing_text,no_overlapping_text,slide_sized_text"
 *
 * Speaker notes stay in sync because the component posts {slideIndexChanged: N}
 * to the parent — just include the #speaker-notes script tag if asked for notes.
 *
 * Authoring guidance:
 *   - Write slide bodies as static HTML inside <deck-stage>, with sizing via
 *     CSS custom properties in a <style> block rather than JS constants.
 *     Static slide markup is what lets the user click a heading in edit mode
 *     and retype it directly; a slide rendered through <script type="text/babel">,
 *     React, or a loop over a JS array has to round-trip every tweak through a
 *     chat message instead. Reach for script-generated slides only when the
 *     content genuinely needs interactive behaviour static HTML can't express.
 *   - Do NOT set position/inset/width/height on the slide <section> elements —
 *     the component absolutely positions every slotted child for you.
 */
/* END USAGE */

(() => {
  const DESIGN_W_DEFAULT = 1920;
  const DESIGN_H_DEFAULT = 1080;
  const OVERLAY_HIDE_MS = 1800;
  const VALIDATE_ATTR = 'no_overflowing_text,no_overlapping_text,slide_sized_text';
  const FINE_POINTER_MQ = matchMedia('(hover: hover) and (pointer: fine)');
  const NARROW_MQ = matchMedia('(max-width: 640px)');
  // Slide-authored controls that should keep a tap instead of it navigating.
  const INTERACTIVE_SEL = 'a[href], button, input, select, textarea, summary, label, video[controls], audio[controls], [role="button"], [onclick], [tabindex]:not([tabindex^="-"]), [contenteditable]:not([contenteditable="false" i])';
  const pad2 = n => String(n).padStart(2, '0');

  // Label precedence: data-label → data-screen-label (number stripped) → first heading → "Slide".
  const getSlideLabel = el => {
    const explicit = el.getAttribute('data-label');
    if (explicit) return explicit;
    const existing = el.getAttribute('data-screen-label');
    if (existing) return existing.replace(/^\s*\d+\s*/, '').trim() || existing;
    const h = el.querySelector('h1, h2, h3, [data-title]');
    const t = h && (h.textContent || '').trim().slice(0, 40);
    if (t) return t;
    return 'Slide';
  };
  const stylesheet = `
    :host {
      position: fixed;
      inset: 0;
      display: block;
      background: #000;
      color: #fff;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif;
      overflow: hidden;
      -webkit-tap-highlight-color: transparent;
    }
    /* connectedCallback holds this until document.fonts.ready (capped 2s) so
     * the first visible paint has the deck's real typography + final rail
     * layout. opacity (not visibility) so the active slide can't un-hide
     * itself via the ::slotted([data-deck-active]) visibility:visible rule.
     * Only the stage/rail hide — the black :host background stays, so the
     * iframe doesn't flash the page's default white. */
    :host([data-fonts-pending]) .stage,
    :host([data-fonts-pending]) .rail { opacity: 0; pointer-events: none; }

    .stage {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .canvas {
      position: relative;
      transform-origin: center center;
      flex-shrink: 0;
      background: #fff;
      will-change: transform;
    }

    /* Slides live in light DOM (via <slot>) so authored CSS still applies.
       We absolutely position each slotted child to stack them. */
    ::slotted(*) {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      box-sizing: border-box !important;
      overflow: hidden;
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
    }
    ::slotted([data-deck-active]) {
      opacity: 1;
      pointer-events: auto;
      visibility: visible;
    }

    .overlay {
      position: fixed;
      left: 50%;
      bottom: 22px;
      transform: translate(-50%, 6px) scale(0.92);
      filter: blur(6px);
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px;
      background: #000;
      color: #fff;
      border-radius: 999px;
      font-size: 12px;
      font-feature-settings: "tnum" 1;
      letter-spacing: 0.01em;
      opacity: 0;
      pointer-events: none;
      transition: opacity 260ms ease, transform 260ms cubic-bezier(.2,.8,.2,1), filter 260ms ease;
      transform-origin: center bottom;
      z-index: 2147483000;
      user-select: none;
    }
    .overlay[data-visible] {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, 0) scale(1);
      filter: blur(0);
    }

    .btn {
      appearance: none;
      -webkit-appearance: none;
      background: transparent;
      border: 0;
      margin: 0;
      padding: 0;
      color: inherit;
      font: inherit;
      cursor: default;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 28px;
      min-width: 28px;
      border-radius: 999px;
      color: rgba(255,255,255,0.72);
      transition: background 140ms ease, color 140ms ease;
      -webkit-tap-highlight-color: transparent;
    }
    .btn:hover { background: rgba(255,255,255,0.12); color: #fff; }
    .btn:active { background: rgba(255,255,255,0.18); }
    .btn:focus { outline: none; }
    .btn:focus-visible { outline: none; }
    .btn::-moz-focus-inner { border: 0; }
    .btn svg { width: 14px; height: 14px; display: block; }
    .btn.reset {
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.02em;
      padding: 0 10px 0 12px;
      gap: 6px;
      color: rgba(255,255,255,0.72);
    }
    .btn.reset .kbd {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
      font-size: 10px;
      line-height: 1;
      color: rgba(255,255,255,0.88);
      background: rgba(255,255,255,0.12);
      border-radius: 4px;
    }

    .count {
      font-variant-numeric: tabular-nums;
      color: #fff;
      font-weight: 500;
      padding: 0 8px;
      min-width: 42px;
      text-align: center;
      font-size: 12px;
    }
    .count .sep { color: rgba(255,255,255,0.45); margin: 0 3px; font-weight: 400; }
    .count .total { color: rgba(255,255,255,0.55); }

    .divider {
      width: 1px;
      height: 14px;
      background: rgba(255,255,255,0.18);
      margin: 0 2px;
    }

    /* ── Thumbnail rail ──────────────────────────────────────────────────
       Fixed column on the left; each thumbnail is a static deep-clone of
       the light-DOM slide scaled into a 16:9 (or design-aspect) frame. The
       stage re-fits around it (see _fit); hidden during present / noscale
       / print so capture geometry and fullscreen output are unchanged. */
    .rail {
      position: fixed;
      left: 0;
      top: 0;
      bottom: 0;
      width: var(--deck-rail-w, 188px);
      background: #141414;
      border-right: 1px solid rgba(255,255,255,0.08);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 12px 10px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 12px;
      z-index: 2147482500;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,0.18) transparent;
    }
    .rail::-webkit-scrollbar { width: 8px; }
    .rail::-webkit-scrollbar-track { background: transparent; margin: 2px; }
    .rail::-webkit-scrollbar-thumb {
      background: rgba(255,255,255,0.18);
      border-radius: 4px;
      border: 2px solid transparent;
      background-clip: content-box;
    }
    .rail::-webkit-scrollbar-thumb:hover {
      background: rgba(255,255,255,0.28);
      border: 2px solid transparent;
      background-clip: content-box;
    }
    :host([no-rail]) .rail,
    :host([noscale]) .rail { display: none; }
    .rail[data-presenting] { display: none; }
    @media (max-width: 640px) {
      .rail, .rail-resize { display: none; }
    }
    /* User-driven show/hide (the TweaksPanel toggle) slides instead of
       popping. Transitions are gated on :host([data-rail-anim]) — set only
       for the 200ms around the toggle — so window-resize and rail-width
       drag (which also call _fit) don't lag behind the cursor. */
    .rail[data-user-hidden] { transform: translateX(-100%); }
    :host([data-rail-anim]) .rail { transition: transform 200ms cubic-bezier(.3,.7,.4,1); }
    :host([data-rail-anim]) .stage { transition: left 200ms cubic-bezier(.3,.7,.4,1); }
    :host([data-rail-anim]) .canvas { transition: transform 200ms cubic-bezier(.3,.7,.4,1); }
    /* transition shorthand replaces rather than merges — repeat the base
       .overlay opacity/transform/filter transitions so visibility changes
       during the 200ms toggle window still fade instead of popping. */
    :host([data-rail-anim]) .overlay {
      transition: margin-left 200ms cubic-bezier(.3,.7,.4,1),
                  opacity 260ms ease,
                  transform 260ms cubic-bezier(.2,.8,.2,1),
                  filter 260ms ease;
    }

    .thumb {
      position: relative;
      display: flex;
      align-items: flex-start;
      gap: 8px;
      cursor: pointer;
      user-select: none;
    }
    .thumb .num {
      width: 16px;
      flex-shrink: 0;
      font-size: 11px;
      font-weight: 500;
      text-align: right;
      color: rgba(255,255,255,0.55);
      padding-top: 2px;
      font-variant-numeric: tabular-nums;
    }
    .thumb .frame {
      position: relative;
      flex: 1;
      min-width: 0;
      aspect-ratio: var(--deck-aspect);
      background: #fff;
      border-radius: 4px;
      outline: 2px solid transparent;
      outline-offset: 0;
      overflow: hidden;
      transition: outline-color 120ms ease;
    }
    .thumb:hover .frame { outline-color: rgba(255,255,255,0.25); }
    .thumb { outline: none; }
    .thumb:focus-visible .frame { outline-color: rgba(255,255,255,0.5); }
    .thumb[data-current] .num { color: #fff; }
    .thumb[data-current] .frame { outline-color: #D97757; }
    .thumb[data-dragging] { opacity: 0.35; }
    .thumb::before {
      content: '';
      position: absolute;
      left: 24px;
      right: 0;
      height: 3px;
      border-radius: 2px;
      background: #D97757;
      opacity: 0;
      pointer-events: none;
    }
    .thumb[data-drop="before"]::before { top: -8px; opacity: 1; }
    .thumb[data-drop="after"]::before { bottom: -8px; opacity: 1; }
    .thumb[data-skip] .frame { opacity: 0.35; }
    .thumb[data-skip] .frame::after {
      content: 'Skipped';
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.45);
      color: #fff;
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.04em;
    }

    .ctxmenu {
      position: fixed;
      min-width: 150px;
      padding: 4px;
      background: #242424;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 7px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.45);
      z-index: 2147483100;
      display: none;
      font-size: 12px;
    }
    .ctxmenu[data-open] { display: block; }
    .ctxmenu button {
      display: block;
      width: 100%;
      appearance: none;
      border: 0;
      background: transparent;
      color: #e8e8e8;
      font: inherit;
      text-align: left;
      padding: 6px 10px;
      border-radius: 4px;
      cursor: pointer;
    }
    .ctxmenu button:hover:not(:disabled) { background: rgba(255,255,255,0.08); }
    .ctxmenu button:disabled { opacity: 0.35; cursor: default; }
    .ctxmenu hr {
      border: 0;
      border-top: 1px solid rgba(255,255,255,0.1);
      margin: 4px 2px;
    }

    .rail-resize {
      position: fixed;
      left: calc(var(--deck-rail-w, 188px) - 3px);
      top: 0;
      bottom: 0;
      width: 6px;
      cursor: col-resize;
      z-index: 2147482600;
      touch-action: none;
    }
    .rail-resize:hover,
    .rail-resize[data-dragging] { background: rgba(255,255,255,0.12); }
    :host([no-rail]) .rail-resize,
    :host([noscale]) .rail-resize,
    .rail[data-presenting] + .rail-resize,
    .rail[data-user-hidden] + .rail-resize { display: none; }

    /* Delete-confirm popup — matches the SPA's ConfirmDialog layout
       (title + message body, depressed footer with Cancel / Delete). */
    .confirm-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.45);
      z-index: 2147483200;
      display: none;
      align-items: center;
      justify-content: center;
    }
    .confirm-backdrop[data-open] { display: flex; }
    .confirm {
      width: 320px;
      max-width: calc(100vw - 32px);
      background: #2a2a2a;
      color: #e8e8e8;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 12px;
      box-shadow: 0 12px 32px rgba(0,0,0,0.5);
      overflow: hidden;
      font-family: inherit;
      animation: deck-confirm-in 0.18s ease;
    }
    @keyframes deck-confirm-in {
      from { opacity: 0; transform: scale(0.96); }
      to { opacity: 1; transform: scale(1); }
    }
    .confirm .body { padding: 20px 20px 16px; }
    .confirm .title { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
    .confirm .msg { font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.65); }
    .confirm .footer {
      padding: 14px 20px;
      background: #1f1f1f;
      border-top: 1px solid rgba(255,255,255,0.08);
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }
    .confirm button {
      appearance: none;
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      padding: 8px 16px;
      border-radius: 8px;
      cursor: pointer;
    }
    .confirm .cancel {
      background: transparent;
      border: 0;
      color: rgba(255,255,255,0.8);
    }
    .confirm .cancel:hover { background: rgba(255,255,255,0.08); }
    .confirm .danger {
      background: #c96442;
      border: 1px solid rgba(0,0,0,0.15);
      color: #fff;
      box-shadow: 0 1px 3px rgba(166,50,68,0.3), 0 2px 6px rgba(166,50,68,0.18);
    }
    .confirm .danger:hover { background: #b5563a; }

    /* ── Print: one page per slide, no chrome ────────────────────────────
       The screen layout stacks every slide at inset:0 inside a scaled
       canvas; for print we want them in document flow at the authored
       design size so the browser paginates one slide per sheet. The
       @page size is set from the width/height attributes via the inline
       <style id="deck-stage-print-page"> that connectedCallback injects
       into <head> (the @page at-rule has no effect inside shadow DOM). */
    @media print {
      :host {
        position: static;
        inset: auto;
        background: none;
        overflow: visible;
        color: inherit;
      }
      .stage { position: static; display: block; }
      .canvas {
        transform: none !important;
        width: auto !important;
        height: auto !important;
        background: none;
        will-change: auto;
      }
      ::slotted(*) {
        position: relative !important;
        inset: auto !important;
        width: var(--deck-design-w) !important;
        height: var(--deck-design-h) !important;
        box-sizing: border-box !important;
        opacity: 1 !important;
        visibility: visible !important;
        pointer-events: auto;
        break-after: page;
        page-break-after: always;
        break-inside: avoid;
        overflow: hidden;
      }
      /* :last-child alone isn't enough once data-deck-skip hides the
         trailing slide(s) — the last *visible* slide still carries
         break-after:page and prints a blank sheet. _markLastVisible()
         maintains data-deck-last-visible on the last non-skipped slide. */
      ::slotted(*:last-child),
      ::slotted([data-deck-last-visible]) {
        break-after: auto;
        page-break-after: auto;
      }
      ::slotted([data-deck-skip]) { display: none !important; }
      .overlay, .rail, .rail-resize, .ctxmenu, .confirm-backdrop { display: none !important; }
    }
  `;
  class DeckStage extends HTMLElement {
    static get observedAttributes() {
      return ['width', 'height', 'noscale', 'no-rail'];
    }
    constructor() {
      super();
      this._root = this.attachShadow({
        mode: 'open'
      });
      this._index = 0;
      this._slides = [];
      this._notes = [];
      this._hideTimer = null;
      this._mouseIdleTimer = null;
      this._menuIndex = -1;
      this._onKey = this._onKey.bind(this);
      this._onResize = this._onResize.bind(this);
      this._onSlotChange = this._onSlotChange.bind(this);
      this._onMouseMove = this._onMouseMove.bind(this);
      this._onTap = this._onTap.bind(this);
      this._onMessage = this._onMessage.bind(this);
      // Capture-phase close so a click anywhere dismisses the menu, but
      // ignore clicks that land inside the menu itself — otherwise the
      // capture handler runs before the menu's own (bubble) handler and
      // clears _menuIndex out from under it.
      this._onDocClick = e => {
        if (this._menu && e.composedPath && e.composedPath().includes(this._menu)) return;
        this._closeMenu();
      };
    }
    get designWidth() {
      return parseInt(this.getAttribute('width'), 10) || DESIGN_W_DEFAULT;
    }
    get designHeight() {
      return parseInt(this.getAttribute('height'), 10) || DESIGN_H_DEFAULT;
    }
    connectedCallback() {
      // Presenter-view popup loads deckUrl?_snthumb=...#N for its prev/cur/
      // next thumbnails — the rail has no business rendering inside those
      // (wrong scale, and it offsets the stage so the thumb shows a gutter).
      if (/[?&]_snthumb=/.test(location.search)) this.setAttribute('no-rail', '');
      this._render();
      this._loadNotes();
      this._syncPrintPageRule();
      window.addEventListener('keydown', this._onKey);
      window.addEventListener('resize', this._onResize);
      window.addEventListener('mousemove', this._onMouseMove, {
        passive: true
      });
      window.addEventListener('message', this._onMessage);
      window.addEventListener('click', this._onDocClick, true);
      this.addEventListener('click', this._onTap);
      // Initial collection + layout happens via slotchange, which fires on mount.
      this._enableRail();
      // Hold the stage hidden until webfonts are ready so the first visible
      // paint has the deck's real typography — the :not(:defined) guard in
      // the page HTML only covers custom-element upgrade, not font load.
      // Capped so a 404'd font URL can't blank the deck indefinitely.
      this.setAttribute('data-fonts-pending', '');
      const reveal = () => this.removeAttribute('data-fonts-pending');
      // rAF first: fonts.ready is a pre-resolved promise until layout has
      // resolved the slotted text's font-family and pushed a FontFace into
      // 'loading'. Reading it here in connectedCallback (parse-time) would
      // settle the race in a microtask before any font fetch starts.
      requestAnimationFrame(() => {
        Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 2000))]).then(reveal, reveal);
      });
    }
    _enableRail() {
      // Idempotent — older host builds still post __omelette_rail_enabled.
      // no-rail guard keeps the observers/stylesheet walk off the cheap path
      // for presenter-popup thumbnail iframes (up to 9 per view).
      if (this._railEnabled || this.hasAttribute('no-rail')) return;
      this._railEnabled = true;
      // Per-viewer preference — restored alongside rail width. Default on;
      // only a stored '0' (from the TweaksPanel toggle) hides it.
      this._railVisible = true;
      try {
        if (localStorage.getItem('deck-stage.railVisible') === '0') this._railVisible = false;
      } catch (e) {}
      // Live thumbnail updates: watch the light-DOM slides for content
      // edits and re-clone just the affected thumb(s), debounced. Ignore
      // the data-deck-* / data-screen-label / data-om-validate attributes
      // this component itself writes so nav and skip don't trigger
      // spurious refreshes.
      const OWN_ATTRS = /^data-(deck-|screen-label$|om-validate$)/;
      this._liveDirty = new Set();
      this._liveObserver = new MutationObserver(records => {
        for (const r of records) {
          if (r.type === 'attributes' && OWN_ATTRS.test(r.attributeName || '')) continue;
          let n = r.target;
          while (n && n.parentElement !== this) n = n.parentElement;
          if (n && this._slideSet && this._slideSet.has(n)) this._liveDirty.add(n);
        }
        if (this._liveDirty.size && !this._liveTimer) {
          this._liveTimer = setTimeout(() => {
            this._liveTimer = null;
            this._liveDirty.forEach(s => this._refreshThumb(s));
            this._liveDirty.clear();
          }, 200);
        }
      });
      this._liveObserver.observe(this, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true
      });
      // Lazy thumbnail materialization — clone the slide only when its
      // frame scrolls into (or near) the rail viewport. rootMargin gives
      // ~4 thumbs of pre-load so fast scrolling doesn't flash blanks.
      this._railObserver = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting && e.target.__deckThumb) {
            this._materialize(e.target.__deckThumb);
          }
        });
      }, {
        root: this._rail,
        rootMargin: '400px 0px'
      });
      // Tweaks typically change CSS vars / attrs OUTSIDE <deck-stage>
      // (on <html>, <body>, a wrapper div, or a <style> tag), which
      // _liveObserver can't see. Re-snapshot author CSS (constructable
      // sheet is shared by reference, so one replaceSync updates every
      // thumb shadow root) and re-sync each thumb host's attrs + custom
      // properties. In-slide DOM mutations are _liveObserver's job.
      // Debounced so slider drags don't thrash.
      this._onTweakChange = () => {
        clearTimeout(this._tweakTimer);
        this._tweakTimer = setTimeout(() => {
          this._snapshotAuthorCss();
          // One getComputedStyle for the whole batch — each
          // getPropertyValue read below reuses the same computed style
          // as long as nothing invalidates layout between thumbs.
          const cs = getComputedStyle(this);
          (this._thumbs || []).forEach(t => {
            if (t.host) this._syncThumbHostAttrs(t.host, cs);
          });
        }, 120);
      };
      window.addEventListener('tweakchange', this._onTweakChange);
      this._snapshotAuthorCss();
      // Build the rail now that it's enabled — slotchange already fired,
      // so _renderRail's early-return skipped the initial build.
      this._syncRailHidden();
      this._renderRail();
      this._fit();
    }

    /** Snapshot document stylesheets into a constructable sheet that each
     *  thumbnail's nested shadow root adopts — so author CSS styles the
     *  cloned slide content without touching this component's chrome.
     *  Cross-origin sheets throw on .cssRules — skip them. Re-callable:
     *  the existing constructable sheet is reused via replaceSync so every
     *  already-adopted shadow root picks up the fresh CSS without re-adopt. */
    _snapshotAuthorCss() {
      // :root in an adopted sheet inside a shadow root matches nothing
      // (only the document root qualifies), so author rules like
      // `:root[data-voice="modern"] .serif` never reach the clones.
      // Rewrite :root → :host and mirror <html>'s data-*/class/lang onto
      // each thumb host (see _syncThumbHostAttrs) so the same selectors
      // match inside the thumbnail's shadow tree.
      const authorCss = Array.from(document.styleSheets).map(sh => {
        try {
          return Array.from(sh.cssRules).map(r => r.cssText).join('\n');
        } catch (e) {
          return '';
        }
      }).join('\n')
      // The shadow host is featureless outside the functional :host(...)
      // form, so any compound on :root — [attr], .class, #id, :pseudo —
      // must become :host(<compound>) not :host<compound>. Same for the
      // html type selector (Tailwind class-strategy dark mode emits
      // html.dark; Pico uses html[data-theme]), which has nothing to
      // match inside the thumb's shadow tree.
      .replace(/:root((?:\[[^\]]*\]|[.#][-\w]+|:[-\w]+(?:\([^)]*\))?)+)/g, ':host($1)').replace(/:root\b/g, ':host').replace(/(^|[\s,>~+(}])html((?:\[[^\]]*\]|[.#][-\w]+|:[-\w]+(?:\([^)]*\))?)+)(?![-\w])/g, '$1:host($2)').replace(/(^|[\s,>~+(}])html(?![-\w])/g, '$1:host');
      // Every custom property the author references. _syncThumbHostAttrs
      // mirrors each one's *computed* value at <deck-stage> onto the
      // thumb host so the live value wins over the :host default above
      // regardless of which ancestor the tweak wrote to (<html>, <body>,
      // a wrapper div, or the deck-stage element itself all inherit
      // down to getComputedStyle(this)).
      this._authorVars = new Set(authorCss.match(/--[\w-]+/g) || []);
      try {
        if (!this._adoptedSheet) this._adoptedSheet = new CSSStyleSheet();
        this._adoptedSheet.replaceSync(authorCss);
      } catch (e) {
        this._adoptedSheet = null;
        this._authorCss = authorCss;
      }
    }
    _syncThumbHostAttrs(host, cs) {
      const de = document.documentElement;
      // setAttribute overwrites but can't delete — an attr removed from
      // <html> (toggleAttribute off, classList emptied) would linger on
      // the host and :host([data-*]) / :host(.foo) rules would keep
      // matching. Remove stale mirrored attrs first; iterate backward
      // because removeAttribute mutates the live NamedNodeMap.
      for (let i = host.attributes.length - 1; i >= 0; i--) {
        const n = host.attributes[i].name;
        if ((n.startsWith('data-') || n === 'class' || n === 'lang') && !de.hasAttribute(n)) {
          host.removeAttribute(n);
        }
      }
      for (const a of de.attributes) {
        if (a.name.startsWith('data-') || a.name === 'class' || a.name === 'lang') {
          host.setAttribute(a.name, a.value);
        }
      }
      // The :root→:host rewrite in _snapshotAuthorCss pins each custom
      // property to its stylesheet default on the thumb host, shadowing
      // the live value that would otherwise inherit. Tweaks can write the
      // live value on any ancestor — <html>, <body>, a wrapper div, the
      // deck-stage element — so read it as the *computed* value at
      // <deck-stage> (which sees the whole inheritance chain) rather than
      // trying to guess which element the author wrote to. Inline on the
      // host beats the :host{} rule. remove-stale covers vars dropped
      // from the stylesheet between snapshots.
      const vars = this._authorVars || new Set();
      for (let i = host.style.length - 1; i >= 0; i--) {
        const p = host.style[i];
        if (p.startsWith('--') && !vars.has(p)) host.style.removeProperty(p);
      }
      const live = cs || getComputedStyle(this);
      vars.forEach(p => {
        const v = live.getPropertyValue(p);
        if (v) host.style.setProperty(p, v.trim());else host.style.removeProperty(p);
      });
    }
    disconnectedCallback() {
      window.removeEventListener('keydown', this._onKey);
      window.removeEventListener('resize', this._onResize);
      window.removeEventListener('mousemove', this._onMouseMove);
      window.removeEventListener('message', this._onMessage);
      window.removeEventListener('click', this._onDocClick, true);
      this.removeEventListener('click', this._onTap);
      if (this._hideTimer) clearTimeout(this._hideTimer);
      if (this._mouseIdleTimer) clearTimeout(this._mouseIdleTimer);
      if (this._liveTimer) clearTimeout(this._liveTimer);
      if (this._tweakTimer) clearTimeout(this._tweakTimer);
      if (this._railAnimTimer) clearTimeout(this._railAnimTimer);
      if (this._scaleRaf) cancelAnimationFrame(this._scaleRaf);
      if (this._liveObserver) this._liveObserver.disconnect();
      if (this._railObserver) this._railObserver.disconnect();
      if (this._onTweakChange) window.removeEventListener('tweakchange', this._onTweakChange);
    }
    attributeChangedCallback() {
      if (this._canvas) {
        this._canvas.style.width = this.designWidth + 'px';
        this._canvas.style.height = this.designHeight + 'px';
        this._canvas.style.setProperty('--deck-design-w', this.designWidth + 'px');
        this._canvas.style.setProperty('--deck-design-h', this.designHeight + 'px');
        if (this._rail) {
          this._rail.style.setProperty('--deck-aspect', this.designWidth + '/' + this.designHeight);
        }
        this._fit();
        this._scaleThumbs();
        this._syncPrintPageRule();
      }
    }
    _render() {
      const style = document.createElement('style');
      style.textContent = stylesheet;
      const stage = document.createElement('div');
      stage.className = 'stage';
      const canvas = document.createElement('div');
      canvas.className = 'canvas';
      canvas.style.width = this.designWidth + 'px';
      canvas.style.height = this.designHeight + 'px';
      canvas.style.setProperty('--deck-design-w', this.designWidth + 'px');
      canvas.style.setProperty('--deck-design-h', this.designHeight + 'px');
      const slot = document.createElement('slot');
      slot.addEventListener('slotchange', this._onSlotChange);
      canvas.appendChild(slot);
      stage.appendChild(canvas);

      // Overlay: compact, solid black, with clickable controls.
      const overlay = document.createElement('div');
      overlay.className = 'overlay export-hidden';
      overlay.setAttribute('role', 'toolbar');
      overlay.setAttribute('aria-label', 'Deck controls');
      overlay.setAttribute('data-omelette-chrome', '');
      overlay.innerHTML = `
        <button class="btn prev" type="button" aria-label="Previous slide" title="Previous (←)">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>
        </button>
        <span class="count" aria-live="polite"><span class="current">1</span><span class="sep">/</span><span class="total">1</span></span>
        <button class="btn next" type="button" aria-label="Next slide" title="Next (→)">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>
        </button>
        <span class="divider"></span>
        <button class="btn reset" type="button" aria-label="Reset to first slide" title="Reset (R)">Reset<span class="kbd">R</span></button>
      `;
      overlay.querySelector('.prev').addEventListener('click', () => this._advance(-1, 'click'));
      overlay.querySelector('.next').addEventListener('click', () => this._advance(1, 'click'));
      overlay.querySelector('.reset').addEventListener('click', () => this._go(0, 'click'));

      // Thumbnail rail + context menu. Thumbnails are populated in
      // _renderRail() after _collectSlides().
      const rail = document.createElement('div');
      rail.className = 'rail export-hidden';
      rail.setAttribute('data-omelette-chrome', '');
      rail.style.setProperty('--deck-aspect', this.designWidth + '/' + this.designHeight);
      // Edge auto-scroll while dragging a thumb near the rail's top/bottom
      // so off-screen drop targets are reachable. Native dragover fires
      // continuously while the pointer is stationary, so a per-event nudge
      // (ramped by edge proximity) is enough — no rAF loop needed.
      rail.addEventListener('dragover', e => {
        if (this._dragFrom == null) return;
        const r = rail.getBoundingClientRect();
        const EDGE = 40;
        const dt = e.clientY - r.top;
        const db = r.bottom - e.clientY;
        if (dt < EDGE) rail.scrollTop -= Math.ceil((EDGE - dt) / 3);else if (db < EDGE) rail.scrollTop += Math.ceil((EDGE - db) / 3);
      });
      const menu = document.createElement('div');
      menu.className = 'ctxmenu export-hidden';
      menu.setAttribute('data-omelette-chrome', '');
      menu.innerHTML = `
        <button type="button" data-act="skip">Skip slide</button>
        <button type="button" data-act="up">Move up</button>
        <button type="button" data-act="down">Move down</button>
        <hr>
        <button type="button" data-act="delete">Delete slide</button>
      `;
      menu.addEventListener('click', e => {
        const act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
        if (!act) return;
        const i = this._menuIndex;
        this._closeMenu();
        if (act === 'skip') this._toggleSkip(i);else if (act === 'up') this._moveSlide(i, i - 1);else if (act === 'down') this._moveSlide(i, i + 1);else if (act === 'delete') this._openConfirm(i);
      });
      menu.addEventListener('contextmenu', e => e.preventDefault());

      // Rail resize handle — drag to set --deck-rail-w, persisted to
      // localStorage so the width survives reloads.
      const resize = document.createElement('div');
      resize.className = 'rail-resize export-hidden';
      resize.setAttribute('data-omelette-chrome', '');
      resize.addEventListener('pointerdown', e => {
        e.preventDefault();
        resize.setPointerCapture(e.pointerId);
        resize.setAttribute('data-dragging', '');
        const move = ev => this._setRailWidth(ev.clientX);
        const up = () => {
          resize.removeEventListener('pointermove', move);
          resize.removeEventListener('pointerup', up);
          resize.removeEventListener('pointercancel', up);
          resize.removeAttribute('data-dragging');
          try {
            localStorage.setItem('deck-stage.railWidth', String(this._railPx));
          } catch (err) {}
        };
        resize.addEventListener('pointermove', move);
        resize.addEventListener('pointerup', up);
        resize.addEventListener('pointercancel', up);
      });

      // Delete-confirm dialog — mirrors the SPA's ConfirmDialog layout.
      const confirm = document.createElement('div');
      confirm.className = 'confirm-backdrop export-hidden';
      confirm.setAttribute('data-omelette-chrome', '');
      confirm.innerHTML = `
        <div class="confirm" role="dialog" aria-modal="true">
          <div class="body">
            <div class="title">Delete slide?</div>
            <div class="msg">This slide will be removed from the deck.</div>
          </div>
          <div class="footer">
            <button type="button" class="cancel">Cancel</button>
            <button type="button" class="danger">Delete</button>
          </div>
        </div>
      `;
      confirm.addEventListener('click', e => {
        if (e.target === confirm) this._closeConfirm();
      });
      confirm.querySelector('.cancel').addEventListener('click', () => this._closeConfirm());
      confirm.querySelector('.danger').addEventListener('click', () => {
        const i = this._confirmIndex;
        this._closeConfirm();
        this._deleteSlide(i);
      });
      this._root.append(style, rail, resize, stage, overlay, menu, confirm);
      this._canvas = canvas;
      this._stage = stage;
      this._slot = slot;
      this._overlay = overlay;
      this._rail = rail;
      this._resize = resize;
      this._menu = menu;
      this._confirm = confirm;
      this._countEl = overlay.querySelector('.current');
      this._totalEl = overlay.querySelector('.total');

      // Restore persisted rail width.
      let rw = 188;
      try {
        const s = localStorage.getItem('deck-stage.railWidth');
        if (s) rw = parseInt(s, 10) || rw;
      } catch (err) {}
      this._setRailWidth(rw);
      this._syncRailHidden();
    }
    _setRailWidth(px) {
      const w = Math.max(120, Math.min(360, Math.round(px)));
      this._railPx = w;
      this.style.setProperty('--deck-rail-w', w + 'px');
      this._fit();
      // _scaleThumbs forces a sync layout (frame.offsetWidth) then writes
      // N transforms. During a resize drag this runs per-pointermove;
      // coalesce to one per frame.
      if (!this._scaleRaf) {
        this._scaleRaf = requestAnimationFrame(() => {
          this._scaleRaf = null;
          this._scaleThumbs();
        });
      }
    }

    /** @page must live in the document stylesheet — it's a no-op inside
     *  shadow DOM. Inject/update a single <head> style tag so the print
     *  sheet matches the design size and Save-as-PDF yields one slide per
     *  page with no margins. */
    _syncPrintPageRule() {
      const id = 'deck-stage-print-page';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
        document.head.appendChild(tag);
      }
      tag.textContent = '@page { size: ' + this.designWidth + 'px ' + this.designHeight + 'px; margin: 0; } ' + '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; overflow: visible !important; height: auto !important; } ' + '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }';
    }
    _onSlotChange() {
      // Rail mutations (delete/move) already reconcile synchronously and
      // emit slidechange with reason 'api'; skip the async slotchange that
      // would otherwise re-broadcast with reason 'init'.
      if (this._squelchSlotChange) {
        this._squelchSlotChange = false;
        return;
      }
      this._collectSlides();
      this._restoreIndex();
      this._applyIndex({
        showOverlay: false,
        broadcast: true,
        reason: 'init'
      });
      this._fit();
    }
    _collectSlides() {
      const assigned = this._slot.assignedElements({
        flatten: true
      });
      this._slides = assigned.filter(el => {
        // Skip template/style/script nodes even if someone slots them.
        const tag = el.tagName;
        return tag !== 'TEMPLATE' && tag !== 'SCRIPT' && tag !== 'STYLE';
      });
      this._slideSet = new Set(this._slides);
      this._slides.forEach((slide, i) => {
        const n = i + 1;
        slide.setAttribute('data-screen-label', `${pad2(n)} ${getSlideLabel(slide)}`);

        // Validation attribute for comment flow / auto-checks.
        if (!slide.hasAttribute('data-om-validate')) {
          slide.setAttribute('data-om-validate', VALIDATE_ATTR);
        }
        slide.setAttribute('data-deck-slide', String(i));
      });
      if (this._totalEl) this._totalEl.textContent = String(this._slides.length || 1);
      if (this._index >= this._slides.length) this._index = Math.max(0, this._slides.length - 1);
      this._markLastVisible();
      this._renderRail();
    }

    /** Tag the last non-skipped slide so print CSS can drop its
     *  break-after (see the @media print comment above — :last-child
     *  alone matches a hidden skipped slide). */
    _markLastVisible() {
      let last = null;
      this._slides.forEach(s => {
        s.removeAttribute('data-deck-last-visible');
        if (!s.hasAttribute('data-deck-skip')) last = s;
      });
      if (last) last.setAttribute('data-deck-last-visible', '');
    }
    _loadNotes() {
      const tag = document.getElementById('speaker-notes');
      if (!tag) {
        this._notes = [];
        return;
      }
      try {
        const parsed = JSON.parse(tag.textContent || '[]');
        if (Array.isArray(parsed)) this._notes = parsed;
      } catch (e) {
        console.warn('[deck-stage] Failed to parse #speaker-notes JSON:', e);
        this._notes = [];
      }
    }
    _restoreIndex() {
      // The host's ?slide= param is delivered as a #<int> hash (1-indexed) on
      // the iframe src. No hash → slide 1; the deck itself keeps no position
      // state across loads.
      const h = (location.hash || '').match(/^#(\d+)$/);
      if (h) {
        const n = parseInt(h[1], 10) - 1;
        if (n >= 0 && n < this._slides.length) this._index = n;
      }
    }
    _applyIndex({
      showOverlay = true,
      broadcast = true,
      reason = 'init'
    } = {}) {
      if (!this._slides.length) return;
      const prev = this._prevIndex == null ? -1 : this._prevIndex;
      const curr = this._index;
      // Keep the iframe's own hash in sync so an in-iframe location.reload()
      // (reload banner path in viewer-handle.ts) lands on the current slide,
      // not the stale deep-link hash from initial load.
      try {
        history.replaceState(null, '', '#' + (curr + 1));
      } catch (e) {}
      this._slides.forEach((s, i) => {
        if (i === curr) s.setAttribute('data-deck-active', '');else s.removeAttribute('data-deck-active');
      });
      if (this._countEl) this._countEl.textContent = String(curr + 1);
      // Follow-scroll on every navigation (init deep-link, keyboard, click,
      // tap, external goTo) — the only time we *don't* want the rail to
      // track current is after a rail-internal mutation, where _renderRail
      // has already restored the user's scroll position and yanking back to
      // current would undo it.
      this._syncRail(reason !== 'mutation');
      if (broadcast) {
        // (1) Legacy: host-window postMessage for speaker-notes renderers.
        try {
          window.postMessage({
            slideIndexChanged: curr,
            deckTotal: this._slides.length,
            deckSkipped: this._skippedIndices()
          }, '*');
        } catch (e) {}

        // (2) In-page CustomEvent on the <deck-stage> element itself.
        //     Bubbles and composes out of shadow DOM so slide code can listen:
        //       document.querySelector('deck-stage').addEventListener('slidechange', e => {
        //         e.detail.index, e.detail.previousIndex, e.detail.total, e.detail.slide, e.detail.reason
        //       });
        const detail = {
          index: curr,
          previousIndex: prev,
          total: this._slides.length,
          slide: this._slides[curr] || null,
          previousSlide: prev >= 0 ? this._slides[prev] || null : null,
          reason: reason // 'init' | 'keyboard' | 'click' | 'tap' | 'api'
        };
        this.dispatchEvent(new CustomEvent('slidechange', {
          detail,
          bubbles: true,
          composed: true
        }));
      }
      this._prevIndex = curr;
      if (showOverlay) this._flashOverlay();
    }
    _flashOverlay() {
      // Host posts __omelette_presenting while in fullscreen/tab presentation
      // mode — suppress the nav footer entirely (both hover and slide-change
      // flash) so the audience sees clean slides.
      if (!this._overlay || this._presenting) return;
      this._overlay.setAttribute('data-visible', '');
      if (this._hideTimer) clearTimeout(this._hideTimer);
      this._hideTimer = setTimeout(() => {
        this._overlay.removeAttribute('data-visible');
      }, OVERLAY_HIDE_MS);
    }
    _railWidth() {
      // State-based, no offsetWidth: the first _fit() can run before the
      // rail has had layout on some load paths, and a 0 there paints the
      // slide full-width for one frame before the post-slotchange _fit()
      // corrects it.
      if (!this._railEnabled || !this._railVisible || this.hasAttribute('no-rail') || this.hasAttribute('noscale') || this._presenting || this._previewMode || NARROW_MQ.matches) return 0;
      return this._railPx || 0;
    }
    _fit() {
      if (!this._canvas) return;
      const stage = this._canvas.parentElement;
      // PPTX export sets noscale so the DOM capture sees authored-size
      // geometry — the scaled canvas is in shadow DOM, so the exporter's
      // resetTransformSelector can't reach .canvas.style.transform directly.
      if (this.hasAttribute('noscale')) {
        this._canvas.style.transform = 'none';
        if (stage) stage.style.left = '0';
        if (this._overlay) this._overlay.style.marginLeft = '0';
        return;
      }
      const rw = this._railWidth();
      if (stage) stage.style.left = rw + 'px';
      // Overlay is centred on the viewport via left:50% + translate(-50%);
      // marginLeft shifts the centre by rw/2 so it lands in the middle of
      // the [rw, innerWidth] stage region.
      if (this._overlay) this._overlay.style.marginLeft = rw / 2 + 'px';
      const vw = window.innerWidth - rw;
      const vh = window.innerHeight;
      const s = Math.min(vw / this.designWidth, vh / this.designHeight);
      this._canvas.style.transform = `scale(${s})`;
    }
    _onResize() {
      this._fit();
      // Crossing the narrow-viewport breakpoint reveals the rail — rerun the
      // thumbnail scale the same way _setRailWidth does.
      if (!this._scaleRaf) {
        this._scaleRaf = requestAnimationFrame(() => {
          this._scaleRaf = null;
          this._scaleThumbs();
        });
      }
    }
    _onMouseMove() {
      // Keep overlay visible while mouse moves; hide after idle.
      this._flashOverlay();
    }
    _onMessage(e) {
      const d = e.data;
      if (d && typeof d.__omelette_presenting === 'boolean') {
        this._presenting = d.__omelette_presenting;
        if (this._presenting && this._overlay) {
          this._overlay.removeAttribute('data-visible');
          if (this._hideTimer) clearTimeout(this._hideTimer);
        }
        this._syncRailHidden();
        this._closeMenu();
        this._closeConfirm();
        this._fit();
        this._scaleThumbs();
      }
      // Host's Preview segment (ViewerMode='none'): the rail's drag-reorder /
      // right-click skip-delete affordances are editing chrome, so hide it
      // while the user is just looking at the deck. Same hard-hide path as
      // presenting; independent of the user's _railVisible preference so
      // returning to Edit restores whatever they had.
      if (d && typeof d.__omelette_preview_mode === 'boolean') {
        if (d.__omelette_preview_mode === this._previewMode) return;
        this._previewMode = d.__omelette_preview_mode;
        this._syncRailHidden();
        this._closeMenu();
        this._closeConfirm();
        this._fit();
        this._scaleThumbs();
      }
      // Per-viewer show/hide, driven by the TweaksPanel's auto-injected
      // "Thumbnail rail" toggle (or any author script). Independent of
      // whether the Tweaks panel itself is open — closing the panel
      // doesn't change rail visibility. Persists alongside rail width.
      if (d && d.type === '__deck_rail_visible' && typeof d.on === 'boolean') {
        if (d.on === this._railVisible) return;
        this._railVisible = d.on;
        try {
          localStorage.setItem('deck-stage.railVisible', d.on ? '1' : '0');
        } catch (e) {}
        // Arm the transition, commit it, then flip state — otherwise the
        // browser coalesces both writes and nothing animates on show.
        this.setAttribute('data-rail-anim', '');
        void (this._rail && this._rail.offsetHeight);
        this._syncRailHidden();
        this._fit();
        this._scaleThumbs();
        clearTimeout(this._railAnimTimer);
        this._railAnimTimer = setTimeout(() => this.removeAttribute('data-rail-anim'), 220);
      }
      if (d && d.type === '__omelette_rail_enabled') this._enableRail();
    }
    _syncRailHidden() {
      if (!this._rail) return;
      // data-presenting is the hard hide (display:none) for flag-off,
      // presentation mode, and the host's Preview segment — instant, no
      // transition. data-user-hidden is the soft hide (translateX(-100%))
      // for the viewer's rail toggle, so show/hide slides under
      // :host([data-rail-anim]).
      const hard = !this._railEnabled || this._presenting || this._previewMode;
      if (hard) this._rail.setAttribute('data-presenting', '');else this._rail.removeAttribute('data-presenting');
      if (!this._railVisible) this._rail.setAttribute('data-user-hidden', '');else this._rail.removeAttribute('data-user-hidden');
      // translateX hide leaves thumbs (tabIndex=0) in the tab order —
      // inert keeps them unfocusable while the rail is off-screen.
      this._rail.inert = hard || !this._railVisible;
    }
    _onTap(e) {
      // Touch-only — keyboard + the overlay toolbar cover nav on desktop.
      if (FINE_POINTER_MQ.matches) return;
      // Only taps that land on the stage (slide content or letterbox); the
      // overlay / rail / menus are siblings with their own click handlers.
      const path = e.composedPath();
      if (!this._stage || !path.includes(this._stage)) return;
      // Let interactive slide content keep the tap. composedPath (not
      // e.target.closest) so we see through open shadow roots — a <button>
      // inside a slide-authored custom element retargets e.target to the
      // host but still appears in the composed path.
      if (e.defaultPrevented) return;
      for (const n of path) {
        if (n === this._stage) break;
        if (n.matches && n.matches(INTERACTIVE_SEL)) return;
      }
      e.preventDefault();
      const rw = this._railWidth();
      const mid = rw + (window.innerWidth - rw) / 2;
      this._advance(e.clientX < mid ? -1 : 1, 'tap');
    }
    _onKey(e) {
      // Ignore when the user is typing.
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      // Confirm dialog swallows nav keys while open; Escape cancels. Enter
      // is left to the focused button's native activation so Tab→Cancel
      // →Enter activates Cancel, not the window-level confirm path.
      if (this._confirm && this._confirm.hasAttribute('data-open')) {
        if (e.key === 'Escape') {
          this._closeConfirm();
          e.preventDefault();
        }
        return;
      }
      if (e.key === 'Escape' && this._menu && this._menu.hasAttribute('data-open')) {
        this._closeMenu();
        e.preventDefault();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key;
      let handled = true;
      if (key === 'ArrowRight' || key === 'PageDown' || key === ' ' || key === 'Spacebar') {
        this._advance(1, 'keyboard');
      } else if (key === 'ArrowLeft' || key === 'PageUp') {
        this._advance(-1, 'keyboard');
      } else if (key === 'Home') {
        this._go(0, 'keyboard');
      } else if (key === 'End') {
        this._go(this._slides.length - 1, 'keyboard');
      } else if (key === 'r' || key === 'R') {
        this._go(0, 'keyboard');
      } else if (/^[0-9]$/.test(key)) {
        // 1..9 jump to that slide; 0 jumps to 10.
        const n = key === '0' ? 9 : parseInt(key, 10) - 1;
        if (n < this._slides.length) this._go(n, 'keyboard');
      } else {
        handled = false;
      }
      if (handled) {
        e.preventDefault();
        this._flashOverlay();
      }
    }
    _go(i, reason = 'api') {
      if (!this._slides.length) return;
      const clamped = Math.max(0, Math.min(this._slides.length - 1, i));
      if (clamped === this._index) {
        this._flashOverlay();
        return;
      }
      this._index = clamped;
      this._applyIndex({
        showOverlay: true,
        broadcast: true,
        reason
      });
    }

    /** Step forward/back skipping any slide marked data-deck-skip. Falls
     *  back to _go's clamp-at-ends behaviour (flash overlay) when there's
     *  nothing further in that direction. */
    _advance(dir, reason) {
      if (!this._slides.length) return;
      let i = this._index + dir;
      while (i >= 0 && i < this._slides.length && this._slides[i].hasAttribute('data-deck-skip')) {
        i += dir;
      }
      if (i < 0 || i >= this._slides.length) {
        this._flashOverlay();
        return;
      }
      this._go(i, reason);
    }

    // ── Thumbnail rail ────────────────────────────────────────────────────
    //
    // Thumbs are keyed by slide element and reused across _renderRail()
    // calls, so a reorder/delete is an O(changed) DOM shuffle instead of an
    // O(N) teardown-and-re-clone. Each thumb starts as a lightweight shell
    // (num + empty frame); the clone is materialized lazily by an
    // IntersectionObserver when the frame scrolls into (or near) view, so
    // only visible-ish slides pay the clone + image-decode cost.

    _renderRail() {
      if (!this._rail || !this._railEnabled) {
        this._thumbs = [];
        return;
      }
      // FLIP: record each *materialized* thumb's top before the reconcile.
      // Off-screen (non-materialized) thumbs don't need the animation and
      // skipping their getBoundingClientRect saves a forced layout per
      // off-screen thumb on large decks.
      const prevTops = new Map();
      (this._thumbs || []).forEach(({
        thumb,
        slide,
        host
      }) => {
        if (host) prevTops.set(slide, thumb.getBoundingClientRect().top);
      });
      const st = this._rail.scrollTop;

      // Reconcile: reuse thumbs that already exist for a slide, create
      // shells for new slides, drop thumbs for removed slides.
      const bySlide = new Map();
      (this._thumbs || []).forEach(t => bySlide.set(t.slide, t));
      const next = [];
      this._slides.forEach(slide => {
        let t = bySlide.get(slide);
        if (t) bySlide.delete(slide);else t = this._makeThumb(slide);
        next.push(t);
      });
      // Orphans — slides removed since last render.
      bySlide.forEach(t => {
        if (this._railObserver) this._railObserver.unobserve(t.frame);
        t.thumb.remove();
      });
      // Put thumbs into document order to match _slides. insertBefore on
      // an already-correctly-placed node is a no-op, so this is cheap
      // when nothing moved.
      next.forEach((t, i) => {
        const want = t.thumb;
        const at = this._rail.children[i];
        if (at !== want) this._rail.insertBefore(want, at || null);
        t.i = i;
        t.num.textContent = String(i + 1);
        if (t.slide.hasAttribute('data-deck-skip')) t.thumb.setAttribute('data-skip', '');else t.thumb.removeAttribute('data-skip');
      });
      this._thumbs = next;
      this._rail.scrollTop = st;
      if (prevTops.size) {
        const moved = [];
        this._thumbs.forEach(({
          thumb,
          slide
        }) => {
          const old = prevTops.get(slide);
          if (old == null) return;
          const dy = old - thumb.getBoundingClientRect().top;
          if (Math.abs(dy) < 1) return;
          thumb.style.transition = 'none';
          thumb.style.transform = `translateY(${dy}px)`;
          moved.push(thumb);
        });
        if (moved.length) {
          // Commit the inverted positions before flipping the transition
          // on — otherwise the browser coalesces both style writes and
          // nothing animates.
          void this._rail.offsetHeight;
          moved.forEach(t => {
            t.style.transition = 'transform 180ms cubic-bezier(.2,.7,.3,1)';
            t.style.transform = '';
          });
          setTimeout(() => moved.forEach(t => {
            t.style.transition = '';
          }), 220);
        }
      }
      requestAnimationFrame(() => this._scaleThumbs());
      this._syncRail(false);
    }

    /** Create a lightweight thumb shell for one slide. The clone is
     *  materialized later by the IntersectionObserver. Event handlers
     *  look up the thumb's *current* index (via _thumbs.indexOf) so the
     *  same element can be reused across reorders. */
    _makeThumb(slide) {
      const thumb = document.createElement('div');
      thumb.className = 'thumb';
      thumb.tabIndex = 0;
      const num = document.createElement('div');
      num.className = 'num';
      const frame = document.createElement('div');
      frame.className = 'frame';
      thumb.append(num, frame);
      const entry = {
        thumb,
        num,
        frame,
        slide,
        clone: null,
        host: null,
        i: -1
      };
      // entry.i is refreshed on every _renderRail reconcile pass, so
      // handlers read the thumb's current position without an O(N) scan.
      const idx = () => entry.i;
      thumb.addEventListener('click', () => this._go(idx(), 'click'));
      // ↑/↓ step through the rail when a thumb has focus. _go clamps at the
      // ends and _applyIndex→_syncRail scrolls the new current thumb into
      // view; we move focus to it (preventScroll — _syncRail already
      // scrolled) so a held key walks the whole list. stopPropagation keeps
      // this out of the window-level _onKey nav handler.
      thumb.addEventListener('keydown', e => {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        e.preventDefault();
        e.stopPropagation();
        this._go(idx() + (e.key === 'ArrowDown' ? 1 : -1), 'keyboard');
        const cur = this._thumbs && this._thumbs[this._index];
        if (cur) cur.thumb.focus({
          preventScroll: true
        });
      });
      thumb.addEventListener('contextmenu', e => {
        e.preventDefault();
        this._openMenu(idx(), e.clientX, e.clientY);
      });
      thumb.draggable = true;
      thumb.addEventListener('dragstart', e => {
        this._dragFrom = idx();
        thumb.setAttribute('data-dragging', '');
        e.dataTransfer.effectAllowed = 'move';
        try {
          e.dataTransfer.setData('text/plain', String(this._dragFrom));
        } catch (err) {}
      });
      thumb.addEventListener('dragend', () => {
        thumb.removeAttribute('data-dragging');
        this._clearDrop();
        this._dragFrom = null;
      });
      thumb.addEventListener('dragover', e => {
        if (this._dragFrom == null) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        const r = thumb.getBoundingClientRect();
        this._setDrop(idx(), e.clientY < r.top + r.height / 2 ? 'before' : 'after');
      });
      thumb.addEventListener('drop', e => {
        if (this._dragFrom == null) return;
        e.preventDefault();
        const i = idx();
        const r = thumb.getBoundingClientRect();
        let to = e.clientY >= r.top + r.height / 2 ? i + 1 : i;
        if (this._dragFrom < to) to--;
        const from = this._dragFrom;
        this._clearDrop();
        this._dragFrom = null;
        if (to !== from) this._moveSlide(from, to);
      });
      if (this._railObserver) this._railObserver.observe(frame);
      frame.__deckThumb = entry;
      return entry;
    }

    /** Lazily build the clone for a thumb that has scrolled into view. */
    _materialize(entry) {
      if (entry.host) return;
      const dw = this.designWidth,
        dh = this.designHeight;
      let clone = entry.slide.cloneNode(true);
      clone.removeAttribute('id');
      clone.removeAttribute('data-deck-active');
      clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      // Neuter heavy media; replace <video> with its poster so the box
      // keeps a visual. <iframe>/<audio> become empty placeholders.
      clone.querySelectorAll('iframe, audio, object, embed').forEach(el => {
        el.removeAttribute('src');
        el.removeAttribute('srcdoc');
        el.removeAttribute('data');
        el.innerHTML = '';
      });
      clone.querySelectorAll('video').forEach(el => {
        if (!el.poster) {
          el.removeAttribute('src');
          el.innerHTML = '';
          return;
        }
        const img = document.createElement('img');
        img.src = el.poster;
        img.alt = '';
        img.style.cssText = el.style.cssText + ';object-fit:cover;width:100%;height:100%;';
        img.className = el.className;
        el.replaceWith(img);
      });
      // Images: defer decode and let the browser pick the smallest
      // srcset candidate for the ~140px thumb. Same-URL clones reuse the
      // slide's decoded bitmap (URL-keyed cache), so the remaining cost
      // is paint/composite — lazy+async keeps that off the main thread.
      clone.querySelectorAll('img').forEach(el => {
        el.loading = 'lazy';
        el.decoding = 'async';
        if (el.srcset) el.sizes = (this._railPx || 188) + 'px';
      });
      // Custom elements inside the slide would have their
      // connectedCallback fire when the clone is appended. Replace them
      // with inert boxes so a component-heavy deck doesn't run N copies
      // of each component's mount logic in the rail. Children are
      // preserved so layout-wrapper elements (<my-column><h2>…</h2>)
      // still show their authored content; the querySelectorAll NodeList
      // is static, so nested custom elements in the moved subtree are
      // still visited on later iterations.
      const neuter = el => {
        const box = document.createElement('div');
        box.style.cssText = (el.getAttribute('style') || '') + ';background:rgba(0,0,0,0.06);border:1px dashed rgba(0,0,0,0.15);';
        box.className = el.className;
        // Preserve theming/i18n hooks so [data-*] / :lang() / [dir]
        // descendant selectors still match the neutered root.
        for (const a of el.attributes) {
          const n = a.name;
          if (n.startsWith('data-') || n.startsWith('aria-') || n === 'lang' || n === 'dir' || n === 'role' || n === 'title') {
            box.setAttribute(n, a.value);
          }
        }
        while (el.firstChild) box.appendChild(el.firstChild);
        return box;
      };
      // querySelectorAll('*') returns descendants only — a custom-element
      // slide root (<my-slide>…</my-slide>) would slip through and upgrade
      // on append. Swap the root first.
      if (clone.tagName.includes('-')) clone = neuter(clone);
      clone.querySelectorAll('*').forEach(el => {
        if (el.tagName.includes('-')) el.replaceWith(neuter(el));
      });
      clone.style.cssText += ';position:absolute;top:0;left:0;transform-origin:0 0;' + 'pointer-events:none;width:' + dw + 'px;height:' + dh + 'px;' + 'box-sizing:border-box;overflow:hidden;visibility:visible;opacity:1;';
      const host = document.createElement('div');
      host.style.cssText = 'position:absolute;inset:0;';
      this._syncThumbHostAttrs(host);
      const sr = host.attachShadow({
        mode: 'open'
      });
      if (this._adoptedSheet) sr.adoptedStyleSheets = [this._adoptedSheet];else {
        const st = document.createElement('style');
        st.textContent = this._authorCss || '';
        sr.appendChild(st);
      }
      sr.appendChild(clone);
      entry.frame.appendChild(host);
      entry.host = host;
      entry.clone = clone;
      if (this._thumbScale) clone.style.transform = 'scale(' + this._thumbScale + ')';
      // Once materialized the IO callback is a no-op early-return —
      // unobserve so scroll doesn't keep firing it.
      if (this._railObserver) this._railObserver.unobserve(entry.frame);
    }

    /** Re-clone a single thumb (live-update path). No-op if the thumb
     *  hasn't been materialized yet — it'll pick up current content when
     *  it scrolls into view. */
    _refreshThumb(slide) {
      const entry = (this._thumbs || []).find(t => t.slide === slide);
      if (!entry || !entry.host) return;
      entry.host.remove();
      entry.host = entry.clone = null;
      this._materialize(entry);
    }
    _scaleThumbs() {
      if (!this._thumbs || !this._thumbs.length) return;
      // Every frame is the same width; if it reads 0 the rail is
      // display:none (noscale / no-rail / presenting / print) — leave the
      // clones as-is and re-run when the rail is revealed.
      const fw = this._thumbs[0].frame.offsetWidth;
      if (!fw) return;
      this._thumbScale = fw / this.designWidth;
      this._thumbs.forEach(({
        clone
      }) => {
        if (clone) clone.style.transform = 'scale(' + this._thumbScale + ')';
      });
    }
    _setDrop(i, where) {
      // dragover fires at pointer-event rate; touch only the previous
      // and new target rather than sweeping all N thumbs.
      const t = this._thumbs && this._thumbs[i];
      if (this._dropOn && this._dropOn !== t) {
        this._dropOn.thumb.removeAttribute('data-drop');
      }
      if (t) t.thumb.setAttribute('data-drop', where);
      this._dropOn = t || null;
    }
    _clearDrop() {
      if (this._dropOn) this._dropOn.thumb.removeAttribute('data-drop');
      this._dropOn = null;
    }
    _syncRail(follow) {
      if (!this._thumbs) return;
      this._thumbs.forEach(({
        thumb
      }, i) => {
        if (i === this._index) {
          thumb.setAttribute('data-current', '');
          if (follow && typeof thumb.scrollIntoView === 'function') {
            thumb.scrollIntoView({
              block: 'nearest'
            });
          }
        } else {
          thumb.removeAttribute('data-current');
        }
      });
    }
    _openMenu(i, x, y) {
      if (!this._menu) return;
      this._menuIndex = i;
      const slide = this._slides[i];
      const skip = slide && slide.hasAttribute('data-deck-skip');
      this._menu.querySelector('[data-act="skip"]').textContent = skip ? 'Unskip slide' : 'Skip slide';
      this._menu.querySelector('[data-act="up"]').disabled = i <= 0;
      this._menu.querySelector('[data-act="down"]').disabled = i >= this._slides.length - 1;
      this._menu.querySelector('[data-act="delete"]').disabled = this._slides.length <= 1;
      // Place, then clamp to viewport after it's measurable.
      this._menu.style.left = x + 'px';
      this._menu.style.top = y + 'px';
      this._menu.setAttribute('data-open', '');
      const r = this._menu.getBoundingClientRect();
      const nx = Math.min(x, window.innerWidth - r.width - 4);
      const ny = Math.min(y, window.innerHeight - r.height - 4);
      this._menu.style.left = Math.max(4, nx) + 'px';
      this._menu.style.top = Math.max(4, ny) + 'px';
    }
    _closeMenu() {
      if (this._menu) this._menu.removeAttribute('data-open');
      this._menuIndex = -1;
    }
    _openConfirm(i) {
      if (!this._confirm) return;
      this._confirmIndex = i;
      this._confirm.querySelector('.title').textContent = 'Delete slide ' + (i + 1) + '?';
      this._confirm.setAttribute('data-open', '');
      const btn = this._confirm.querySelector('.danger');
      if (btn && btn.focus) btn.focus();
    }
    _closeConfirm() {
      if (this._confirm) this._confirm.removeAttribute('data-open');
      this._confirmIndex = -1;
    }
    _emitDeckChange(detail) {
      this.dispatchEvent(new CustomEvent('deckchange', {
        detail,
        bubbles: true,
        composed: true
      }));
    }
    _deleteSlide(i) {
      const slide = this._slides[i];
      if (!slide || this._slides.length <= 1) return;
      const wasCurrent = i === this._index;
      if (i < this._index || wasCurrent && i === this._slides.length - 1) this._index--;
      this._squelchSlotChange = true;
      slide.remove();
      this._emitDeckChange({
        action: 'delete',
        from: i,
        slide
      });
      this._collectSlides();
      this._applyIndex({
        showOverlay: true,
        broadcast: true,
        reason: 'mutation'
      });
    }
    _toggleSkip(i) {
      const slide = this._slides[i];
      if (!slide) return;
      const on = !slide.hasAttribute('data-deck-skip');
      if (on) slide.setAttribute('data-deck-skip', '');else slide.removeAttribute('data-deck-skip');
      if (this._thumbs && this._thumbs[i]) {
        if (on) this._thumbs[i].thumb.setAttribute('data-skip', '');else this._thumbs[i].thumb.removeAttribute('data-skip');
      }
      this._markLastVisible();
      this._emitDeckChange({
        action: on ? 'skip' : 'unskip',
        from: i,
        slide
      });
      // Re-broadcast so the presenter popup's prev/next thumbnails re-pick
      // the nearest non-skipped slide without waiting for a nav event.
      try {
        window.postMessage({
          slideIndexChanged: this._index,
          deckTotal: this._slides.length,
          deckSkipped: this._skippedIndices()
        }, '*');
      } catch (e) {}
    }
    _skippedIndices() {
      const out = [];
      for (let i = 0; i < this._slides.length; i++) {
        if (this._slides[i].hasAttribute('data-deck-skip')) out.push(i);
      }
      return out;
    }
    _moveSlide(i, j) {
      if (j < 0 || j >= this._slides.length || j === i) return;
      const slide = this._slides[i];
      const ref = j < i ? this._slides[j] : this._slides[j].nextSibling;
      // Track the active slide across the reorder so the same content
      // stays on screen.
      const cur = this._index;
      if (cur === i) this._index = j;else if (i < cur && j >= cur) this._index = cur - 1;else if (i > cur && j <= cur) this._index = cur + 1;
      this._squelchSlotChange = true;
      this.insertBefore(slide, ref);
      this._emitDeckChange({
        action: 'move',
        from: i,
        to: j,
        slide
      });
      this._collectSlides();
      this._applyIndex({
        showOverlay: false,
        broadcast: true,
        reason: 'mutation'
      });
    }

    // Public API ------------------------------------------------------------

    /** Current slide index (0-based). */
    get index() {
      return this._index;
    }
    /** Total slide count. */
    get length() {
      return this._slides.length;
    }
    /** Programmatically navigate. */
    goTo(i) {
      this._go(i, 'api');
    }
    next() {
      this._advance(1, 'api');
    }
    prev() {
      this._advance(-1, 'api');
    }
    reset() {
      this._go(0, 'api');
    }
  }
  if (!customElements.get('deck-stage')) {
    customElements.define('deck-stage', DeckStage);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/deck-stage.js", error: String((e && e.message) || e) }); }

// ui_kits/employee-mobile/AnonChat.jsx
try { (() => {
/* ===== LexWhistle employee mobile — anonymous chat (whistleblower side) ===== */

function AnonChat({
  caseId,
  messages,
  onSend
}) {
  const [draft, setDraft] = React.useState("");
  const endRef = React.useRef(null);
  React.useEffect(() => {
    if (endRef.current) endRef.current.scrollTop = endRef.current.scrollHeight;
  }, [messages]);
  const send = () => {
    if (draft.trim()) {
      onSend(draft.trim());
      setDraft("");
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      height: 620
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: chatStyles.head
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "#0F172A"
    }
  }, "Anonymer Chat"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "#94A3B8"
    }
  }, caseId)), /*#__PURE__*/React.createElement("span", {
    style: chatStyles.secure
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 12,
    color: "#047857"
  }), "Verschl\xFCsselt")), /*#__PURE__*/React.createElement("div", {
    ref: endRef,
    style: chatStyles.thread
  }, /*#__PURE__*/React.createElement("div", {
    style: chatStyles.daySep
  }, "Heute"), messages.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      justifyContent: m.from === "me" ? "flex-end" : "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...chatStyles.bubble,
      ...(m.from === "me" ? chatStyles.mine : chatStyles.theirs)
    }
  }, m.from !== "me" && /*#__PURE__*/React.createElement("div", {
    style: chatStyles.sender
  }, "Fallbearbeiter"), m.text, /*#__PURE__*/React.createElement("span", {
    style: {
      ...chatStyles.time,
      color: m.from === "me" ? "rgba(255,255,255,.7)" : "#94A3B8"
    }
  }, m.time))))), /*#__PURE__*/React.createElement("div", {
    style: chatStyles.composer
  }, /*#__PURE__*/React.createElement("input", {
    value: draft,
    onChange: e => setDraft(e.target.value),
    onKeyDown: e => e.key === "Enter" && send(),
    placeholder: "Anonym antworten\u2026",
    style: chatStyles.input
  }), /*#__PURE__*/React.createElement("button", {
    onClick: send,
    style: chatStyles.sendBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up",
    size: 20,
    color: "#fff",
    strokeWidth: 2.4
  }))));
}
const chatStyles = {
  head: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 22px",
    borderBottom: "1px solid #F1F5F9"
  },
  secure: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 11.5,
    fontWeight: 600,
    color: "#047857",
    background: "#ECFDF5",
    padding: "4px 9px",
    borderRadius: 999
  },
  thread: {
    flex: 1,
    overflowY: "auto",
    padding: "18px 18px",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    background: "#F8FAFC"
  },
  daySep: {
    textAlign: "center",
    fontSize: 11.5,
    color: "#94A3B8",
    margin: "2px 0 8px"
  },
  bubble: {
    maxWidth: "78%",
    fontSize: 14.5,
    lineHeight: 1.45,
    padding: "10px 13px 18px",
    borderRadius: 18,
    position: "relative"
  },
  mine: {
    background: "#3B82F6",
    color: "#fff",
    borderBottomRightRadius: 5
  },
  theirs: {
    background: "#fff",
    color: "#0F172A",
    border: "1px solid #E2E8F0",
    borderBottomLeftRadius: 5
  },
  sender: {
    fontSize: 11,
    fontWeight: 600,
    color: "#64748B",
    marginBottom: 3
  },
  time: {
    position: "absolute",
    right: 12,
    bottom: 5,
    fontSize: 10
  },
  composer: {
    display: "flex",
    gap: 9,
    alignItems: "center",
    padding: "12px 16px",
    borderTop: "1px solid #F1F5F9",
    background: "#fff"
  },
  input: {
    flex: 1,
    fontFamily: "var(--font-sans)",
    fontSize: 15,
    color: "#0F172A",
    background: "#F1F5F9",
    border: "1px solid transparent",
    borderRadius: 999,
    padding: "11px 16px",
    outline: "none"
  },
  sendBtn: {
    width: 40,
    height: 40,
    flexShrink: 0,
    borderRadius: "50%",
    background: "#3B82F6",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer"
  }
};
Object.assign(window, {
  AnonChat
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/employee-mobile/AnonChat.jsx", error: String((e && e.message) || e) }); }

// ui_kits/employee-mobile/Chrome.jsx
try { (() => {
/* ===== Shared chrome for the LexWhistle employee mobile kit =====
   Exposes: PhoneFrame, BrandHeader, ReassureBar, Field, BigButton, lucide helper */

function Icon({
  name,
  size = 20,
  color = "currentColor",
  strokeWidth = 1.9,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = "";
      const el = document.createElement("i");
      el.setAttribute("data-lucide", name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        attrs: {
          width: size,
          height: size,
          stroke: color,
          "stroke-width": strokeWidth
        },
        nameAttr: "data-lucide"
      });
    }
  }, [name, size, color, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      display: "inline-flex",
      lineHeight: 0,
      ...style
    }
  });
}

/* iPhone-style frame, no app chrome — it's a mobile *web page* */
function PhoneFrame({
  children,
  url = "melden.musterfirma.de"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: pmStyles.frame
  }, /*#__PURE__*/React.createElement("div", {
    style: pmStyles.notch
  }), /*#__PURE__*/React.createElement("div", {
    style: pmStyles.statusbar
  }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "signal",
    size: 15,
    color: "#0F172A"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "wifi",
    size: 15,
    color: "#0F172A"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "battery-full",
    size: 17,
    color: "#0F172A"
  }))), /*#__PURE__*/React.createElement("div", {
    style: pmStyles.urlbar
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 12,
    color: "#10B981"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#64748B",
      fontSize: 13
    }
  }, url)), /*#__PURE__*/React.createElement("div", {
    style: pmStyles.screen
  }, children));
}

/* Whitelabel header — customer's own logo sits here */
function BrandHeader({
  company = "Muster GmbH"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: pmStyles.brandHeader
  }, /*#__PURE__*/React.createElement("div", {
    style: pmStyles.custLogo
  }, /*#__PURE__*/React.createElement("div", {
    style: pmStyles.custMark
  }, company.charAt(0)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 15,
      color: "#0F172A"
    }
  }, company)), /*#__PURE__*/React.createElement("span", {
    style: pmStyles.poweredBy
  }, "Meldekanal \xB7 ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "#334155"
    }
  }, "LexWhistle")));
}
function ReassureBar() {
  return /*#__PURE__*/React.createElement("div", {
    style: pmStyles.reassure
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "eye-off",
    size: 16,
    color: "#047857"
  }), /*#__PURE__*/React.createElement("span", null, "100 % anonym \u2014 keine IP-Adresse, kein Name, kein Ger\xE4t wird gespeichert."));
}
function Field({
  label,
  hint,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: pmStyles.label
  }, label), children, hint && /*#__PURE__*/React.createElement("div", {
    style: pmStyles.hint
  }, hint));
}
function BigButton({
  children,
  onClick,
  disabled,
  icon,
  variant = "primary",
  busy
}) {
  const base = variant === "primary" ? pmStyles.btnPrimary : pmStyles.btnGhost;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    disabled: disabled || busy,
    style: {
      ...pmStyles.bigBtn,
      ...base,
      ...(disabled ? pmStyles.btnDisabled : {})
    }
  }, busy ? /*#__PURE__*/React.createElement("span", {
    style: pmStyles.spinner
  }) : icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 19,
    color: variant === "primary" ? "#fff" : "#0F172A"
  }), children);
}
const pmStyles = {
  frame: {
    width: 390,
    background: "#fff",
    borderRadius: 46,
    padding: "0 0 14px",
    position: "relative",
    boxShadow: "0 30px 70px -20px rgba(15,23,42,.45), 0 0 0 11px #0F172A, 0 0 0 12px #1E293B",
    overflow: "hidden",
    fontFamily: "var(--font-sans)"
  },
  notch: {
    position: "absolute",
    top: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: 150,
    height: 30,
    background: "#0F172A",
    borderRadius: "0 0 18px 18px",
    zIndex: 5
  },
  statusbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 28px 6px",
    fontSize: 14,
    fontWeight: 600,
    color: "#0F172A"
  },
  urlbar: {
    display: "flex",
    gap: 7,
    alignItems: "center",
    justifyContent: "center",
    padding: "8px 0 10px",
    background: "#F1F5F9",
    margin: "0 14px",
    borderRadius: 10
  },
  screen: {
    padding: "0",
    maxHeight: 720,
    overflowY: "auto"
  },
  brandHeader: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    alignItems: "center",
    padding: "26px 24px 18px",
    borderBottom: "1px solid #F1F5F9"
  },
  custLogo: {
    display: "flex",
    alignItems: "center",
    gap: 10
  },
  custMark: {
    width: 34,
    height: 34,
    borderRadius: 9,
    background: "#0F172A",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 16
  },
  poweredBy: {
    fontSize: 11,
    color: "#94A3B8",
    letterSpacing: ".02em"
  },
  reassure: {
    display: "flex",
    gap: 9,
    alignItems: "flex-start",
    background: "#ECFDF5",
    color: "#047857",
    fontSize: 12.5,
    lineHeight: 1.45,
    padding: "11px 13px",
    borderRadius: 12,
    margin: "0 0 22px"
  },
  label: {
    display: "block",
    fontSize: 14,
    fontWeight: 600,
    color: "#0F172A",
    marginBottom: 8
  },
  hint: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 6
  },
  bigBtn: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    fontFamily: "var(--font-sans)",
    fontSize: 16,
    fontWeight: 600,
    borderRadius: 13,
    padding: "15px 18px",
    cursor: "pointer",
    border: "1px solid transparent",
    transition: "all .15s ease"
  },
  btnPrimary: {
    background: "#3B82F6",
    color: "#fff"
  },
  btnGhost: {
    background: "#fff",
    color: "#0F172A",
    border: "1px solid #CBD5E1"
  },
  btnDisabled: {
    background: "#E2E8F0",
    color: "#94A3B8",
    cursor: "not-allowed"
  },
  spinner: {
    width: 17,
    height: 17,
    border: "2.5px solid rgba(255,255,255,.4)",
    borderTopColor: "#fff",
    borderRadius: "50%",
    animation: "spin .7s linear infinite"
  }
};
Object.assign(window, {
  Icon,
  PhoneFrame,
  BrandHeader,
  ReassureBar,
  Field,
  BigButton,
  pmStyles
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/employee-mobile/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/employee-mobile/Screens.jsx
try { (() => {
/* ===== LexWhistle employee mobile — the screens ===== */

const CATEGORIES = ["Diebstahl / Betrug", "Mobbing / Belästigung", "Sicherheitsverstoß", "Korruption / Bestechung", "Datenschutz", "Sonstiges"];
function ReportForm({
  state,
  set,
  onSubmit
}) {
  const valid = state.category && state.message.trim().length > 12;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "22px 24px 8px"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: scrStyles.h1
  }, "Ihre Meldung"), /*#__PURE__*/React.createElement("p", {
    style: scrStyles.sub
  }, "Beschreiben Sie den Missstand. Niemand kann R\xFCckschl\xFCsse auf Sie ziehen."), /*#__PURE__*/React.createElement(ReassureBar, null), /*#__PURE__*/React.createElement(Field, {
    label: "Kategorie"
  }, /*#__PURE__*/React.createElement("div", {
    style: scrStyles.chips
  }, CATEGORIES.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    onClick: () => set({
      category: c
    }),
    style: {
      ...scrStyles.chip,
      ...(state.category === c ? scrStyles.chipOn : {})
    }
  }, c)))), /*#__PURE__*/React.createElement(Field, {
    label: "Ihre Meldung",
    hint: `${state.message.length} Zeichen · mind. 12`
  }, /*#__PURE__*/React.createElement("textarea", {
    value: state.message,
    onChange: e => set({
      message: e.target.value
    }),
    placeholder: "Was ist passiert? Wann und wo? Wer ist beteiligt?",
    style: scrStyles.textarea
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Anhang (optional)"
  }, /*#__PURE__*/React.createElement("button", {
    style: scrStyles.attach
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "paperclip",
    size: 16,
    color: "#64748B"
  }), "Foto oder Dokument hinzuf\xFCgen")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6
    }
  }), /*#__PURE__*/React.createElement(BigButton, {
    icon: "send",
    disabled: !valid,
    onClick: onSubmit
  }, "Anonym absenden"), /*#__PURE__*/React.createElement("p", {
    style: scrStyles.legal
  }, "Mit dem Absenden best\xE4tigen Sie, dass Ihre Angaben nach bestem Wissen erfolgen."));
}
function Submitting() {
  return /*#__PURE__*/React.createElement("div", {
    style: scrStyles.center
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...pmStyles.spinner,
      width: 34,
      height: 34,
      borderWidth: 3,
      borderColor: "rgba(59,130,246,.25)",
      borderTopColor: "#3B82F6"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "#64748B",
      fontSize: 15,
      marginTop: 22
    }
  }, "Meldung wird verschl\xFCsselt \xFCbermittelt\u2026"));
}
function Confirmation({
  caseId,
  onTrack
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "30px 24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: scrStyles.successBurst
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 34,
    color: "#fff",
    strokeWidth: 2.6
  })), /*#__PURE__*/React.createElement("h1", {
    style: {
      ...scrStyles.h1,
      textAlign: "center",
      marginTop: 22
    }
  }, "Meldung \xFCbermittelt"), /*#__PURE__*/React.createElement("p", {
    style: {
      ...scrStyles.sub,
      textAlign: "center"
    }
  }, "Vielen Dank. Ihre Meldung ist sicher beim Verantwortlichen eingegangen."), /*#__PURE__*/React.createElement("div", {
    style: scrStyles.idCard
  }, /*#__PURE__*/React.createElement("span", {
    style: scrStyles.idLabel
  }, "Ihre vertrauliche Fall-ID"), /*#__PURE__*/React.createElement("span", {
    style: scrStyles.idValue
  }, caseId), /*#__PURE__*/React.createElement("span", {
    style: scrStyles.idHint
  }, "Notieren Sie diese ID. Nur damit k\xF6nnen Sie anonym auf R\xFCckfragen antworten.")), /*#__PURE__*/React.createElement("div", {
    style: scrStyles.steps
  }, /*#__PURE__*/React.createElement("div", {
    style: scrStyles.stepRow
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield-check",
    size: 18,
    color: "#10B981"
  }), /*#__PURE__*/React.createElement("span", null, "Ihre Identit\xE4t bleibt gesch\xFCtzt \u2014 immer.")), /*#__PURE__*/React.createElement("div", {
    style: scrStyles.stepRow
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-square",
    size: 18,
    color: "#3B82F6"
  }), /*#__PURE__*/React.createElement("span", null, "Antworten Sie auf R\xFCckfragen im anonymen Chat.")), /*#__PURE__*/React.createElement("div", {
    style: scrStyles.stepRow
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 18,
    color: "#64748B"
  }), /*#__PURE__*/React.createElement("span", null, "Sie erhalten innerhalb von 7 Tagen eine Eingangsbest\xE4tigung."))), /*#__PURE__*/React.createElement(BigButton, {
    icon: "message-square",
    onClick: onTrack
  }, "Zum anonymen Chat"));
}
const scrStyles = {
  h1: {
    margin: 0,
    fontSize: 26,
    fontWeight: 700,
    letterSpacing: "-.02em",
    color: "#0F172A"
  },
  sub: {
    margin: "6px 0 20px",
    fontSize: 14.5,
    lineHeight: 1.5,
    color: "#64748B"
  },
  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8
  },
  chip: {
    fontFamily: "var(--font-sans)",
    fontSize: 13,
    fontWeight: 500,
    color: "#334155",
    background: "#fff",
    border: "1px solid #CBD5E1",
    borderRadius: 999,
    padding: "8px 13px",
    cursor: "pointer",
    transition: "all .12s ease"
  },
  chipOn: {
    background: "#0F172A",
    color: "#fff",
    borderColor: "#0F172A"
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    fontFamily: "var(--font-sans)",
    fontSize: 15,
    lineHeight: 1.5,
    color: "#0F172A",
    background: "#fff",
    border: "1px solid #CBD5E1",
    borderRadius: 12,
    padding: "13px 14px",
    minHeight: 120,
    resize: "none",
    outline: "none"
  },
  attach: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    color: "#64748B",
    background: "#F8FAFC",
    border: "1px dashed #CBD5E1",
    borderRadius: 12,
    padding: "13px",
    cursor: "pointer"
  },
  legal: {
    fontSize: 11.5,
    color: "#94A3B8",
    textAlign: "center",
    lineHeight: 1.5,
    margin: "14px 4px 0"
  },
  center: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 420
  },
  successBurst: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: "#10B981",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "8px auto 0",
    boxShadow: "0 0 0 8px #ECFDF5",
    animation: "pop .4s cubic-bezier(.2,1.2,.4,1)"
  },
  idCard: {
    background: "#F8FAFC",
    border: "1px solid #E2E8F0",
    borderRadius: 16,
    padding: "18px 18px",
    textAlign: "center",
    margin: "24px 0"
  },
  idLabel: {
    display: "block",
    fontSize: 11.5,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: ".05em",
    color: "#94A3B8"
  },
  idValue: {
    display: "block",
    fontFamily: "var(--font-mono)",
    fontSize: 26,
    fontWeight: 600,
    color: "#0F172A",
    letterSpacing: ".04em",
    margin: "8px 0 10px"
  },
  idHint: {
    display: "block",
    fontSize: 12,
    color: "#64748B",
    lineHeight: 1.45
  },
  steps: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    margin: "4px 0 26px"
  },
  stepRow: {
    display: "flex",
    gap: 11,
    alignItems: "center",
    fontSize: 13.5,
    color: "#334155",
    lineHeight: 1.4
  }
};
Object.assign(window, {
  ReportForm,
  Submitting,
  Confirmation,
  CATEGORIES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/employee-mobile/Screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Landing1.jsx
try { (() => {
/* ===== LexWhistle landing — nav, hero, problem, steps ===== */

function Icon({
  name,
  size = 18,
  color = "currentColor",
  strokeWidth = 1.9,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = "";
      const el = document.createElement("i");
      el.setAttribute("data-lucide", name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        attrs: {
          width: size,
          height: size,
          stroke: color,
          "stroke-width": strokeWidth
        }
      });
    }
  }, [name, size, color, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      display: "inline-flex",
      lineHeight: 0,
      ...style
    }
  });
}
function Nav() {
  return /*#__PURE__*/React.createElement("header", {
    style: lpStyles.nav
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.navInner
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-wordmark-dark.svg",
    style: {
      height: 30
    },
    alt: "LexWhistle"
  }), /*#__PURE__*/React.createElement("nav", {
    style: lpStyles.navLinks
  }, /*#__PURE__*/React.createElement("a", {
    style: lpStyles.navLink,
    href: "#problem"
  }, "Gesetz"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.navLink,
    href: "#steps"
  }, "So funktioniert's"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.navLink,
    href: "#pricing"
  }, "Preise"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.navLink,
    href: "#contact"
  }, "Kontakt")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("a", {
    style: {
      ...lpStyles.navLink,
      fontWeight: 600
    },
    href: "#"
  }, "Anmelden"), /*#__PURE__*/React.createElement("a", {
    href: "#contact",
    style: lpStyles.navCta
  }, "Live-Demo"))));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: lpStyles.hero
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.heroGlow
  }), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.heroInner
  }, /*#__PURE__*/React.createElement("span", {
    style: lpStyles.eyebrow
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "#10B981"
    }
  }), "Konform mit dem Hinweisgeberschutzgesetz"), /*#__PURE__*/React.createElement("h1", {
    style: lpStyles.heroH1
  }, "In 5 Minuten zu", /*#__PURE__*/React.createElement("br", null), "100 % rechtssicher."), /*#__PURE__*/React.createElement("p", {
    style: lpStyles.heroSub
  }, "Der anonyme Meldekanal f\xFCr Ihr Unternehmen \u2014 ohne App, ohne IT-Projekt, ohne juristisches Risiko. Pflicht f\xFCr alle Unternehmen ab 50 Mitarbeitern."), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.heroCtas
  }, /*#__PURE__*/React.createElement("a", {
    href: "#pricing",
    style: lpStyles.ctaPrimary
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield-check",
    size: 19,
    color: "#fff"
  }), "Jetzt rechtssicher werden"), /*#__PURE__*/React.createElement("a", {
    href: "#steps",
    style: lpStyles.ctaSecondary
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "play",
    size: 17,
    color: "#fff"
  }), "Live-Demo ansehen")), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.trustRow
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 15,
    color: "#10B981"
  }), "Keine Installation"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 15,
    color: "#10B981"
  }), "DSGVO-konform, Server in DE"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 15,
    color: "#10B981"
  }), "In 5 Minuten startklar"))), /*#__PURE__*/React.createElement(HeroMock, null));
}
function HeroMock() {
  return /*#__PURE__*/React.createElement("div", {
    style: lpStyles.mock
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.mockBar
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: lpStyles.dot
  }), /*#__PURE__*/React.createElement("span", {
    style: lpStyles.dot
  }), /*#__PURE__*/React.createElement("span", {
    style: lpStyles.dot
  })), /*#__PURE__*/React.createElement("span", {
    style: lpStyles.mockUrl
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 11,
    color: "#10B981"
  }), "app.lexwhistle.de"), /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.mockBody
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.mockRow
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#94A3B8",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: ".04em"
    }
  }, "Sicherheitsversto\xDF"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "#0F172A",
      marginTop: 3
    }
  }, "Blockierte Fluchtwege")), /*#__PURE__*/React.createElement("span", {
    style: lpStyles.mockBadge
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "#3B82F6"
    }
  }), "Neu")), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.mockBubbleL
  }, "Ich m\xF6chte ungern auffallen, daher schreibe ich anonym."), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.mockBubbleR
  }, "Vielen Dank. In welcher Halle war das?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "#94A3B8",
      marginTop: 4
    }
  }, "LW-7Q4F-2025 \xB7 Anonym")));
}
function Problem() {
  return /*#__PURE__*/React.createElement("section", {
    id: "problem",
    style: lpStyles.problem
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.sectionInner
  }, /*#__PURE__*/React.createElement("span", {
    style: lpStyles.eyebrowDark
  }, "Die gesetzliche Pflicht"), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.problemGrid
  }, /*#__PURE__*/React.createElement("h2", {
    style: lpStyles.h2
  }, "Kein Meldekanal?", /*#__PURE__*/React.createElement("br", null), "Bis zu ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#E11D48"
    }
  }, "20.000 \u20AC Bu\xDFgeld.")), /*#__PURE__*/React.createElement("p", {
    style: lpStyles.problemText
  }, "Seit Ende 2023 verpflichtet das Hinweisgeberschutzgesetz alle Unternehmen ab 50 Mitarbeitern, einen internen, anonymen Meldekanal bereitzustellen. Wer keinen einrichtet, riskiert empfindliche Bu\xDFgelder \u2014 und verliert das Vertrauen der eigenen Belegschaft.")), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.statRow
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.stat
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.statNum
  }, "20.000 \u20AC"), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.statLbl
  }, "Bu\xDFgeld bei Versto\xDF")), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.stat
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.statNum
  }, "50+"), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.statLbl
  }, "Mitarbeiter = Pflicht")), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.stat
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.statNum
  }, "5 Min."), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.statLbl
  }, "bis Sie konform sind")))));
}
const STEPS = [{
  icon: "qr-code",
  n: "01",
  title: "QR-Code aushängen",
  text: "Sie erhalten ein fertiges Plakat für den Pausenraum. Mitarbeiter scannen den Code mit dem Smartphone."
}, {
  icon: "eye-off",
  n: "02",
  title: "Anonyme Meldung",
  text: "Ohne App, ohne Login: Der Hinweisgeber meldet den Missstand vollständig anonym in unter einer Minute."
}, {
  icon: "message-square",
  n: "03",
  title: "Rechtssicherer Chat",
  text: "Sie klären den Fall über einen verschlüsselten, anonymen Echtzeit-Chat — revisionssicher dokumentiert."
}];
function Steps() {
  return /*#__PURE__*/React.createElement("section", {
    id: "steps",
    style: lpStyles.steps
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.sectionInner
  }, /*#__PURE__*/React.createElement("span", {
    style: lpStyles.eyebrow
  }, "So funktioniert's"), /*#__PURE__*/React.createElement("h2", {
    style: {
      ...lpStyles.h2,
      color: "#0F172A",
      marginBottom: 8
    }
  }, "Drei Schritte. Null Aufwand."), /*#__PURE__*/React.createElement("p", {
    style: {
      ...lpStyles.lead,
      maxWidth: 560,
      marginBottom: 48
    }
  }, "Vom Aushang bis zur Aufkl\xE4rung \u2014 alles in einem System, das ein 60-j\xE4hriger Handwerksmeister ohne Erkl\xE4rung bedient."), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.stepGrid
  }, STEPS.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    style: lpStyles.stepCard
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.stepIcon
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.icon,
    size: 22,
    color: "#3B82F6"
  })), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.stepN
  }, s.n), /*#__PURE__*/React.createElement("h3", {
    style: lpStyles.stepTitle
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: lpStyles.stepText
  }, s.text))))));
}
Object.assign(window, {
  Icon,
  Nav,
  Hero,
  Problem,
  Steps
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Landing1.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Landing2.jsx
try { (() => {
/* ===== LexWhistle landing — pricing, contact, footer ===== */

const PLANS = [{
  name: "Start",
  price: "99",
  desc: "Für Unternehmen bis 100 Mitarbeiter.",
  cta: "Auswählen",
  feat: ["1 Meldekanal", "Anonymer Echtzeit-Chat", "QR-Plakat (Druckvorlage)", "Server in Deutschland", "E-Mail-Support"],
  featured: false
}, {
  name: "Business",
  price: "199",
  desc: "Der Standard für den Mittelstand.",
  cta: "Jetzt starten",
  feat: ["Bis 3 Meldekanäle", "Mehrere Fallbearbeiter", "Whitelabeling (Ihr Logo)", "Revisionssichere Doku", "Statistiken & Export", "Prioritäts-Support"],
  featured: true
}, {
  name: "Enterprise",
  price: "299",
  desc: "Für Konzerne & mehrere Standorte.",
  cta: "Vertrieb kontaktieren",
  feat: ["Unbegrenzte Meldekanäle", "SSO & Rollen", "Eigene Domain", "Individuelle Kategorien", "Persönlicher Ansprechpartner", "SLA 99,9 %"],
  featured: false
}];
function Check({
  on
}) {
  return /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 17,
    color: on ? "#10B981" : "#10B981",
    strokeWidth: 2.4,
    style: {
      marginTop: 1,
      flexShrink: 0
    }
  });
}
function Pricing() {
  return /*#__PURE__*/React.createElement("section", {
    id: "pricing",
    style: lpStyles.pricing
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.sectionInner
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.pricingHead
  }, /*#__PURE__*/React.createElement("span", {
    style: lpStyles.eyebrowDark
  }, "Transparente Preise. Keine versteckten Kosten."), /*#__PURE__*/React.createElement("h2", {
    style: lpStyles.h2
  }, "Ein Preis. Volle Rechtssicherheit.")), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.pricingGrid
  }, PLANS.map(p => {
    const feat = p.featured;
    const c = feat ? "#fff" : "#0F172A";
    const muted = feat ? "#94A3B8" : "#64748B";
    return /*#__PURE__*/React.createElement("div", {
      key: p.name,
      style: feat ? lpStyles.priceCardFeat : lpStyles.priceCard
    }, feat && /*#__PURE__*/React.createElement("span", {
      style: lpStyles.popBadge
    }, "Beliebt"), /*#__PURE__*/React.createElement("span", {
      style: {
        ...lpStyles.planName,
        color: feat ? "#94A3B8" : "#3B82F6"
      }
    }, p.name), /*#__PURE__*/React.createElement("div", {
      style: {
        ...lpStyles.planPrice,
        color: c
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: lpStyles.planNum
    }, p.price, " \u20AC"), /*#__PURE__*/React.createElement("span", {
      style: {
        ...lpStyles.planPer,
        color: muted
      }
    }, "/ Monat")), /*#__PURE__*/React.createElement("p", {
      style: {
        ...lpStyles.planDesc,
        color: muted
      }
    }, p.desc), /*#__PURE__*/React.createElement("ul", {
      style: lpStyles.featList
    }, p.feat.map(f => /*#__PURE__*/React.createElement("li", {
      key: f,
      style: {
        ...lpStyles.featItem,
        color: feat ? "#E2E8F0" : "#334155"
      }
    }, /*#__PURE__*/React.createElement(Check, null), f))), /*#__PURE__*/React.createElement("a", {
      href: "#contact",
      style: {
        ...lpStyles.planCta,
        color: feat ? "#0F172A" : "#fff",
        background: feat ? "#fff" : "#0F172A"
      }
    }, p.cta));
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      marginTop: 28,
      fontSize: 14,
      color: "#94A3B8"
    }
  }, "Alle Preise zzgl. MwSt. \xB7 Monatlich k\xFCndbar \xB7 14 Tage kostenlos testen")));
}
function Contact() {
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    id: "contact",
    style: lpStyles.contact
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: -120,
      right: -160,
      width: 800,
      height: 660,
      borderRadius: "50%",
      background: "radial-gradient(circle,rgba(96,165,250,.40) 0%,transparent 64%)",
      filter: "blur(20px)",
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...lpStyles.sectionInner,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.contactGrid
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      ...lpStyles.eyebrow
    }
  }, "Live-Demo"), /*#__PURE__*/React.createElement("h2", {
    style: {
      ...lpStyles.h2,
      color: "#fff",
      marginTop: 22
    }
  }, "Sehen Sie LexWhistle in Aktion."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17.5,
      lineHeight: 1.6,
      color: "#94A3B8",
      marginTop: 18,
      maxWidth: 420
    }
  }, "In 15 Minuten zeigen wir Ihnen, wie Sie Ihr Unternehmen rechtssicher machen. Unverbindlich und kostenlos."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14,
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      color: "#CBD5E1",
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield-check",
    size: 19,
    color: "#10B981"
  }), "DSGVO-konform, gehostet in Deutschland"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      color: "#CBD5E1",
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 19,
    color: "#10B981"
  }), "Pers\xF6nliche Beratung auf Deutsch"))), /*#__PURE__*/React.createElement("form", {
    style: lpStyles.contactForm,
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "30px 10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 60,
      height: 60,
      borderRadius: "50%",
      background: "#10B981",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 18px",
      boxShadow: "0 0 0 7px #ECFDF5"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 30,
    color: "#fff",
    strokeWidth: 2.6
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 21,
      fontWeight: 700,
      color: "#0F172A"
    }
  }, "Vielen Dank!"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "8px 0 0",
      fontSize: 15,
      color: "#64748B"
    }
  }, "Wir melden uns innerhalb von 24 Stunden bei Ihnen.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.formRow
  }, /*#__PURE__*/React.createElement("label", {
    style: lpStyles.formLabel
  }, "Unternehmen"), /*#__PURE__*/React.createElement("input", {
    style: lpStyles.input,
    placeholder: "Muster GmbH"
  })), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.formRow
  }, /*#__PURE__*/React.createElement("label", {
    style: lpStyles.formLabel
  }, "Ihr Name"), /*#__PURE__*/React.createElement("input", {
    style: lpStyles.input,
    placeholder: "Max Mustermann"
  })), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.formRow
  }, /*#__PURE__*/React.createElement("label", {
    style: lpStyles.formLabel
  }, "E-Mail"), /*#__PURE__*/React.createElement("input", {
    style: lpStyles.input,
    placeholder: "name@firma.de"
  })), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.formRow
  }, /*#__PURE__*/React.createElement("label", {
    style: lpStyles.formLabel
  }, "Mitarbeiterzahl"), /*#__PURE__*/React.createElement("input", {
    style: lpStyles.input,
    placeholder: "z. B. 142"
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    style: lpStyles.submitBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar-check",
    size: 18,
    color: "#fff"
  }), "Demo-Termin anfragen"))))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: lpStyles.footer
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.footerInner
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 280
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-wordmark-dark.svg",
    style: {
      height: 28
    },
    alt: "LexWhistle"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.6,
      color: "#64748B",
      marginTop: 16
    }
  }, "Der anonyme Meldekanal nach dem Hinweisgeberschutzgesetz. Made & hosted in Germany.")), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.footerLinks
  }, /*#__PURE__*/React.createElement("div", {
    style: lpStyles.footerCol
  }, /*#__PURE__*/React.createElement("span", {
    style: lpStyles.footerHead
  }, "Produkt"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.footerLink,
    href: "#steps"
  }, "So funktioniert's"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.footerLink,
    href: "#pricing"
  }, "Preise"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.footerLink,
    href: "#"
  }, "Sicherheit")), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.footerCol
  }, /*#__PURE__*/React.createElement("span", {
    style: lpStyles.footerHead
  }, "Rechtliches"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.footerLink,
    href: "#"
  }, "Impressum"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.footerLink,
    href: "#"
  }, "Datenschutz"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.footerLink,
    href: "#"
  }, "AGB")), /*#__PURE__*/React.createElement("div", {
    style: lpStyles.footerCol
  }, /*#__PURE__*/React.createElement("span", {
    style: lpStyles.footerHead
  }, "Kontakt"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.footerLink,
    href: "#"
  }, "kontakt@lexwhistle.de"), /*#__PURE__*/React.createElement("a", {
    style: lpStyles.footerLink,
    href: "#"
  }, "+49 30 1234567")))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...WRAP_FOOT
    }
  }, "\xA9 2025 LexWhistle GmbH \xB7 Alle Rechte vorbehalten"));
}
const WRAP_FOOT = {
  maxWidth: 1120,
  margin: "40px auto 0",
  padding: "20px 32px 0",
  borderTop: "1px solid #43608F",
  fontSize: 13,
  color: "#94A3B8"
};
Object.assign(window, {
  Pricing,
  Contact,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Landing2.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Styles.jsx
try { (() => {
/* ===== LexWhistle landing — shared style tokens (window.lpStyles) ===== */
const WRAP = {
  maxWidth: 1120,
  margin: "0 auto",
  padding: "0 32px"
};
const lpStyles = {
  /* nav */
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    background: "rgba(42,62,105,.78)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid rgba(255,255,255,.1)"
  },
  navInner: {
    ...WRAP,
    height: 68,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  navLinks: {
    display: "flex",
    gap: 30
  },
  navLink: {
    fontFamily: "var(--font-sans)",
    fontSize: 14.5,
    color: "#CBD5E1",
    textDecoration: "none",
    fontWeight: 500,
    whiteSpace: "nowrap"
  },
  navCta: {
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    fontWeight: 600,
    color: "#0F172A",
    background: "#fff",
    padding: "9px 16px",
    borderRadius: 9,
    textDecoration: "none",
    whiteSpace: "nowrap"
  },
  /* hero */
  hero: {
    position: "relative",
    background: "linear-gradient(180deg,#3A568F 0%,#2A3E69 58%,#22325A 100%)",
    overflow: "hidden",
    paddingBottom: 90
  },
  heroGlow: {
    position: "absolute",
    top: -180,
    left: "50%",
    transform: "translateX(-50%)",
    width: 1040,
    height: 700,
    background: "radial-gradient(circle,rgba(96,165,250,.42) 0%,transparent 64%)",
    filter: "blur(16px)",
    pointerEvents: "none"
  },
  heroInner: {
    ...WRAP,
    position: "relative",
    textAlign: "center",
    paddingTop: 80
  },
  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontFamily: "var(--font-sans)",
    fontSize: 13,
    fontWeight: 600,
    color: "#CBD5E1",
    background: "rgba(255,255,255,.06)",
    border: "1px solid rgba(255,255,255,.1)",
    padding: "7px 14px",
    borderRadius: 999,
    letterSpacing: ".01em"
  },
  heroH1: {
    margin: "26px 0 0",
    fontSize: 60,
    lineHeight: 1.05,
    fontWeight: 700,
    letterSpacing: "-.03em",
    color: "#fff",
    textWrap: "balance"
  },
  heroSub: {
    margin: "22px auto 0",
    maxWidth: 600,
    fontSize: 19,
    lineHeight: 1.55,
    color: "#94A3B8",
    textWrap: "pretty"
  },
  heroCtas: {
    display: "flex",
    gap: 13,
    justifyContent: "center",
    marginTop: 34
  },
  ctaPrimary: {
    display: "inline-flex",
    alignItems: "center",
    gap: 9,
    fontFamily: "var(--font-sans)",
    fontSize: 16,
    fontWeight: 600,
    color: "#fff",
    background: "#3B82F6",
    padding: "14px 24px",
    borderRadius: 12,
    textDecoration: "none",
    boxShadow: "0 8px 24px -6px rgba(59,130,246,.5)"
  },
  ctaSecondary: {
    display: "inline-flex",
    alignItems: "center",
    gap: 9,
    fontFamily: "var(--font-sans)",
    fontSize: 16,
    fontWeight: 600,
    color: "#fff",
    background: "rgba(255,255,255,.08)",
    border: "1px solid rgba(255,255,255,.15)",
    padding: "14px 22px",
    borderRadius: 12,
    textDecoration: "none"
  },
  trustRow: {
    display: "flex",
    gap: 26,
    justifyContent: "center",
    marginTop: 30,
    flexWrap: "wrap",
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    color: "#CBD5E1"
  },
  /* hero product mock */
  mock: {
    ...WRAP,
    position: "relative",
    marginTop: 56,
    maxWidth: 720,
    background: "#fff",
    borderRadius: 18,
    padding: 0,
    overflow: "hidden",
    boxShadow: "0 40px 90px -30px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.06)"
  },
  mockBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 18px",
    borderBottom: "1px solid #E2E8F0",
    background: "#F8FAFC"
  },
  dot: {
    width: 11,
    height: 11,
    borderRadius: "50%",
    background: "#E2E8F0"
  },
  mockUrl: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontFamily: "var(--font-mono)",
    fontSize: 12.5,
    color: "#64748B"
  },
  mockBody: {
    padding: "22px 26px 26px",
    display: "flex",
    flexDirection: "column",
    gap: 12
  },
  mockRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  mockBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12,
    fontWeight: 600,
    padding: "4px 11px",
    borderRadius: 999,
    background: "#DBEAFE",
    color: "#1D4ED8"
  },
  mockBubbleL: {
    alignSelf: "flex-start",
    maxWidth: "70%",
    fontSize: 14.5,
    lineHeight: 1.45,
    padding: "10px 14px",
    borderRadius: 16,
    borderBottomLeftRadius: 5,
    background: "#F1F5F9",
    color: "#0F172A"
  },
  mockBubbleR: {
    alignSelf: "flex-end",
    maxWidth: "70%",
    fontSize: 14.5,
    lineHeight: 1.45,
    padding: "10px 14px",
    borderRadius: 16,
    borderBottomRightRadius: 5,
    background: "#3B82F6",
    color: "#fff"
  },
  /* problem */
  problem: {
    background: "#fff",
    padding: "96px 0"
  },
  sectionInner: {
    ...WRAP
  },
  eyebrowDark: {
    display: "inline-block",
    fontFamily: "var(--font-sans)",
    fontSize: 12.5,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: ".06em",
    color: "#3B82F6",
    marginBottom: 18
  },
  problemGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 48,
    alignItems: "center"
  },
  h2: {
    margin: 0,
    fontSize: 40,
    lineHeight: 1.12,
    fontWeight: 700,
    letterSpacing: "-.025em",
    color: "#0F172A",
    textWrap: "balance"
  },
  problemText: {
    margin: 0,
    fontSize: 17,
    lineHeight: 1.65,
    color: "#64748B",
    textWrap: "pretty"
  },
  statRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 20,
    marginTop: 56
  },
  stat: {
    background: "#F8FAFC",
    border: "1px solid #E2E8F0",
    borderRadius: 16,
    padding: "28px 26px"
  },
  statNum: {
    fontFamily: "var(--font-sans)",
    fontSize: 38,
    fontWeight: 700,
    letterSpacing: "-.03em",
    color: "#0F172A"
  },
  statLbl: {
    fontSize: 14.5,
    color: "#64748B",
    marginTop: 6
  },
  /* steps */
  steps: {
    background: "#F8FAFC",
    padding: "96px 0",
    borderTop: "1px solid #E2E8F0",
    borderBottom: "1px solid #E2E8F0"
  },
  lead: {
    fontSize: 18,
    lineHeight: 1.6,
    color: "#64748B"
  },
  stepGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 22
  },
  stepCard: {
    position: "relative",
    background: "#fff",
    border: "1px solid #E2E8F0",
    borderRadius: 18,
    padding: "30px 28px",
    boxShadow: "var(--shadow-sm)"
  },
  stepIcon: {
    width: 50,
    height: 50,
    borderRadius: 13,
    background: "#EFF6FF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20
  },
  stepN: {
    position: "absolute",
    top: 28,
    right: 28,
    fontFamily: "var(--font-mono)",
    fontSize: 14,
    fontWeight: 600,
    color: "#CBD5E1"
  },
  stepTitle: {
    margin: "0 0 8px",
    fontSize: 20,
    fontWeight: 600,
    letterSpacing: "-.01em",
    color: "#0F172A"
  },
  stepText: {
    margin: 0,
    fontSize: 15,
    lineHeight: 1.6,
    color: "#64748B"
  },
  /* pricing */
  pricing: {
    background: "#fff",
    padding: "96px 0"
  },
  pricingHead: {
    textAlign: "center",
    marginBottom: 56
  },
  pricingGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 20,
    alignItems: "stretch"
  },
  priceCard: {
    display: "flex",
    flexDirection: "column",
    background: "#fff",
    border: "1px solid #E2E8F0",
    borderRadius: 20,
    padding: "32px 30px"
  },
  priceCardFeat: {
    display: "flex",
    flexDirection: "column",
    background: "#2A3E69",
    border: "1px solid #43608F",
    borderRadius: 20,
    padding: "32px 30px",
    boxShadow: "0 24px 50px -18px rgba(34,50,90,.5)",
    position: "relative"
  },
  popBadge: {
    position: "absolute",
    top: 24,
    right: 24,
    fontSize: 11.5,
    fontWeight: 700,
    color: "#0F172A",
    background: "#10B981",
    padding: "4px 11px",
    borderRadius: 999
  },
  planName: {
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: ".02em",
    textTransform: "uppercase"
  },
  planPrice: {
    display: "flex",
    alignItems: "baseline",
    gap: 4,
    margin: "14px 0 4px"
  },
  planNum: {
    fontSize: 46,
    fontWeight: 700,
    letterSpacing: "-.03em"
  },
  planPer: {
    fontSize: 15,
    fontWeight: 500
  },
  planDesc: {
    fontSize: 14.5,
    lineHeight: 1.5,
    marginBottom: 24
  },
  featList: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 28px",
    display: "flex",
    flexDirection: "column",
    gap: 13,
    flex: 1
  },
  featItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    fontSize: 14.5,
    lineHeight: 1.4
  },
  planCta: {
    display: "block",
    textAlign: "center",
    fontFamily: "var(--font-sans)",
    fontSize: 15,
    fontWeight: 600,
    padding: "13px",
    borderRadius: 11,
    textDecoration: "none"
  },
  /* contact */
  contact: {
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(180deg,#2A3E69,#22325A)",
    padding: "96px 0"
  },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 64,
    alignItems: "center"
  },
  contactForm: {
    background: "#fff",
    borderRadius: 20,
    padding: "32px 30px",
    boxShadow: "0 30px 70px -25px rgba(0,0,0,.5)"
  },
  formRow: {
    marginBottom: 16
  },
  formLabel: {
    display: "block",
    fontSize: 13.5,
    fontWeight: 600,
    color: "#0F172A",
    marginBottom: 7
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    fontFamily: "var(--font-sans)",
    fontSize: 14.5,
    color: "#0F172A",
    background: "#fff",
    border: "1px solid #CBD5E1",
    borderRadius: 10,
    padding: "11px 13px",
    outline: "none"
  },
  submitBtn: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontFamily: "var(--font-sans)",
    fontSize: 15.5,
    fontWeight: 600,
    color: "#fff",
    background: "#3B82F6",
    border: "none",
    borderRadius: 11,
    padding: "14px",
    cursor: "pointer",
    marginTop: 4
  },
  /* footer */
  footer: {
    background: "#22325A",
    padding: "56px 0 40px",
    borderTop: "1px solid #43608F"
  },
  footerInner: {
    ...WRAP,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 40,
    flexWrap: "wrap"
  },
  footerLinks: {
    display: "flex",
    gap: 60,
    flexWrap: "wrap"
  },
  footerCol: {
    display: "flex",
    flexDirection: "column",
    gap: 11
  },
  footerHead: {
    fontSize: 12.5,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: ".06em",
    color: "#64748B",
    marginBottom: 4
  },
  footerLink: {
    fontSize: 14,
    color: "#94A3B8",
    textDecoration: "none"
  }
};
Object.assign(window, {
  lpStyles
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Styles.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manager-dashboard/CaseDetail.jsx
try { (() => {
/* ===== LexWhistle manager dashboard — case detail + anonymous chat (right pane) ===== */

function MetaPill({
  icon,
  label,
  value
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: detailStyles.meta
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 15,
    color: "#94A3B8"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#94A3B8"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#334155",
      fontWeight: 500
    }
  }, value));
}
function CaseDetail({
  c,
  onSend,
  onAdvance
}) {
  const [draft, setDraft] = React.useState("");
  const threadRef = React.useRef(null);
  React.useEffect(() => {
    if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight;
  }, [c.messages]);
  if (!c) return null;
  const send = () => {
    if (draft.trim()) {
      onSend(c.id, draft.trim());
      setDraft("");
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: detailStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: detailStyles.header
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: ".04em",
      color: "#94A3B8"
    }
  }, c.category), /*#__PURE__*/React.createElement(StatusBadge, {
    s: c.status
  })), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 19,
      fontWeight: 700,
      letterSpacing: "-.02em",
      color: "#0F172A"
    }
  }, c.title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: detailStyles.ghostBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "archive",
    size: 16,
    color: "#475569"
  }), "Archivieren"), c.status !== "zu" && /*#__PURE__*/React.createElement("button", {
    style: detailStyles.primaryBtn,
    onClick: () => onAdvance(c.id)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16,
    color: "#fff"
  }), c.status === "neu" ? "Bearbeiten" : "Fall schließen"))), /*#__PURE__*/React.createElement("div", {
    style: detailStyles.metaRow
  }, /*#__PURE__*/React.createElement(MetaPill, {
    icon: "hash",
    label: "Fall-ID",
    value: c.id
  }), /*#__PURE__*/React.createElement(MetaPill, {
    icon: "calendar",
    label: "Eingegangen",
    value: c.received
  }), /*#__PURE__*/React.createElement(MetaPill, {
    icon: "eye-off",
    label: "Melder",
    value: "Anonym"
  }), /*#__PURE__*/React.createElement(MetaPill, {
    icon: "map-pin",
    label: "Standort",
    value: c.location
  })), /*#__PURE__*/React.createElement("div", {
    ref: threadRef,
    style: detailStyles.thread
  }, /*#__PURE__*/React.createElement("div", {
    style: detailStyles.original
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      fontWeight: 600,
      color: "#94A3B8",
      marginBottom: 7,
      textTransform: "uppercase",
      letterSpacing: ".04em"
    }
  }, "Urspr\xFCngliche Meldung"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 14.5,
      lineHeight: 1.6,
      color: "#334155"
    }
  }, c.body)), /*#__PURE__*/React.createElement("div", {
    style: detailStyles.daySep
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: "#F8FAFC",
      padding: "0 12px",
      fontSize: 11.5,
      color: "#94A3B8",
      position: "relative",
      zIndex: 1
    }
  }, "Anonymer Chat \xB7 verschl\xFCsselt"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      top: "50%",
      height: 1,
      background: "#E2E8F0"
    }
  })), c.messages.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      justifyContent: m.from === "me" ? "flex-end" : "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...detailStyles.bubble,
      ...(m.from === "me" ? detailStyles.mine : detailStyles.theirs)
    }
  }, m.text, /*#__PURE__*/React.createElement("span", {
    style: {
      ...detailStyles.time,
      color: m.from === "me" ? "rgba(255,255,255,.7)" : "#94A3B8"
    }
  }, m.time))))), /*#__PURE__*/React.createElement("div", {
    style: detailStyles.composer
  }, /*#__PURE__*/React.createElement("input", {
    value: draft,
    onChange: e => setDraft(e.target.value),
    onKeyDown: e => e.key === "Enter" && send(),
    placeholder: "Nachricht an den anonymen Melder\u2026",
    style: detailStyles.input
  }), /*#__PURE__*/React.createElement("button", {
    onClick: send,
    style: detailStyles.sendBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "send",
    size: 17,
    color: "#fff"
  }), "Senden")));
}
const detailStyles = {
  wrap: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    background: "#F8FAFC",
    minWidth: 0
  },
  header: {
    display: "flex",
    alignItems: "flex-start",
    gap: 16,
    padding: "20px 26px 16px",
    background: "#fff",
    borderBottom: "1px solid #E2E8F0"
  },
  ghostBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontFamily: "var(--font-sans)",
    fontSize: 13,
    fontWeight: 600,
    color: "#475569",
    background: "#fff",
    border: "1px solid #CBD5E1",
    borderRadius: 9,
    padding: "8px 13px",
    cursor: "pointer",
    whiteSpace: "nowrap"
  },
  primaryBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontFamily: "var(--font-sans)",
    fontSize: 13,
    fontWeight: 600,
    color: "#fff",
    background: "#3B82F6",
    border: "1px solid transparent",
    borderRadius: 9,
    padding: "8px 13px",
    cursor: "pointer",
    whiteSpace: "nowrap"
  },
  metaRow: {
    display: "flex",
    gap: 22,
    flexWrap: "wrap",
    padding: "13px 26px",
    background: "#fff",
    borderBottom: "1px solid #E2E8F0"
  },
  meta: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12.5,
    fontFamily: "var(--font-sans)"
  },
  thread: {
    flex: 1,
    overflowY: "auto",
    padding: "22px 26px",
    display: "flex",
    flexDirection: "column",
    gap: 10
  },
  original: {
    background: "#fff",
    border: "1px solid #E2E8F0",
    borderRadius: 14,
    padding: "16px 18px",
    boxShadow: "var(--shadow-xs)"
  },
  daySep: {
    textAlign: "center",
    margin: "8px 0",
    position: "relative"
  },
  bubble: {
    maxWidth: "62%",
    fontSize: 14.5,
    lineHeight: 1.45,
    padding: "10px 14px 17px",
    borderRadius: 16,
    position: "relative"
  },
  mine: {
    background: "#3B82F6",
    color: "#fff",
    borderBottomRightRadius: 5
  },
  theirs: {
    background: "#fff",
    color: "#0F172A",
    border: "1px solid #E2E8F0",
    borderBottomLeftRadius: 5
  },
  time: {
    position: "absolute",
    right: 13,
    bottom: 5,
    fontSize: 10
  },
  composer: {
    display: "flex",
    gap: 10,
    padding: "14px 26px",
    background: "#fff",
    borderTop: "1px solid #E2E8F0"
  },
  input: {
    flex: 1,
    fontFamily: "var(--font-sans)",
    fontSize: 14.5,
    color: "#0F172A",
    background: "#F1F5F9",
    border: "1px solid transparent",
    borderRadius: 10,
    padding: "11px 15px",
    outline: "none"
  },
  sendBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    fontWeight: 600,
    color: "#fff",
    background: "#0F172A",
    border: "none",
    borderRadius: 10,
    padding: "0 18px",
    cursor: "pointer"
  }
};
Object.assign(window, {
  CaseDetail
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manager-dashboard/CaseDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manager-dashboard/CaseList.jsx
try { (() => {
/* ===== LexWhistle manager dashboard — case list (left pane) ===== */

const STATUS = {
  neu: {
    label: "Neu",
    dot: "#3B82F6",
    bg: "#DBEAFE",
    fg: "#1D4ED8"
  },
  bearb: {
    label: "In Bearbeitung",
    dot: "#F59E0B",
    bg: "#FEF3C7",
    fg: "#B45309"
  },
  zu: {
    label: "Geschlossen",
    dot: "#10B981",
    bg: "#D1FAE5",
    fg: "#047857"
  },
  over: {
    label: "Überfällig",
    dot: "#E11D48",
    bg: "#FFE4E6",
    fg: "#BE123C"
  }
};
function StatusBadge({
  s
}) {
  const v = STATUS[s];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      fontSize: 11.5,
      fontWeight: 600,
      padding: "3px 9px",
      borderRadius: 999,
      background: v.bg,
      color: v.fg
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: v.dot
    }
  }), v.label);
}
const FILTERS = [["offen", "Offen"], ["all", "Alle"], ["zu", "Geschlossen"]];
function CaseList({
  cases,
  activeId,
  onSelect
}) {
  const [filter, setFilter] = React.useState("offen");
  const shown = cases.filter(c => filter === "all" ? true : filter === "zu" ? c.status === "zu" : c.status !== "zu");
  return /*#__PURE__*/React.createElement("div", {
    style: listStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: listStyles.tabs
  }, FILTERS.map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    onClick: () => setFilter(id),
    style: {
      ...listStyles.tab,
      ...(filter === id ? listStyles.tabOn : {})
    }
  }, label))), /*#__PURE__*/React.createElement("div", {
    style: listStyles.scroll
  }, shown.map(c => /*#__PURE__*/React.createElement("button", {
    key: c.id,
    onClick: () => onSelect(c.id),
    style: {
      ...listStyles.row,
      ...(activeId === c.id ? listStyles.rowOn : {})
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: listStyles.cat
  }, c.category), /*#__PURE__*/React.createElement("span", {
    style: listStyles.time
  }, c.time)), /*#__PURE__*/React.createElement("div", {
    style: listStyles.title
  }, c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: listStyles.id
  }, c.id), /*#__PURE__*/React.createElement(StatusBadge, {
    s: c.status
  })), c.unread > 0 && /*#__PURE__*/React.createElement("span", {
    style: listStyles.unread
  })))));
}
const listStyles = {
  wrap: {
    width: 360,
    flexShrink: 0,
    borderRight: "1px solid #E2E8F0",
    background: "#fff",
    display: "flex",
    flexDirection: "column"
  },
  tabs: {
    display: "flex",
    gap: 6,
    padding: "14px 16px",
    borderBottom: "1px solid #F1F5F9"
  },
  tab: {
    fontFamily: "var(--font-sans)",
    fontSize: 13,
    fontWeight: 500,
    color: "#64748B",
    background: "transparent",
    border: "none",
    borderRadius: 8,
    padding: "6px 11px",
    cursor: "pointer"
  },
  tabOn: {
    background: "#0F172A",
    color: "#fff"
  },
  scroll: {
    flex: 1,
    overflowY: "auto",
    padding: "8px 10px"
  },
  row: {
    position: "relative",
    width: "100%",
    textAlign: "left",
    border: "1px solid transparent",
    borderRadius: 12,
    padding: "13px 14px",
    background: "transparent",
    cursor: "pointer",
    marginBottom: 2,
    transition: "all .1s ease"
  },
  rowOn: {
    background: "#F8FAFC",
    border: "1px solid #E2E8F0",
    boxShadow: "var(--shadow-xs)"
  },
  cat: {
    fontSize: 11.5,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: ".04em",
    color: "#94A3B8"
  },
  time: {
    fontSize: 11.5,
    color: "#94A3B8"
  },
  title: {
    fontSize: 14.5,
    fontWeight: 600,
    color: "#0F172A",
    lineHeight: 1.35,
    letterSpacing: "-.01em"
  },
  id: {
    fontFamily: "var(--font-mono)",
    fontSize: 12,
    color: "#94A3B8"
  },
  unread: {
    position: "absolute",
    top: 15,
    right: 0,
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "#3B82F6"
  }
};
Object.assign(window, {
  CaseList,
  StatusBadge,
  STATUS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manager-dashboard/CaseList.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manager-dashboard/Shell.jsx
try { (() => {
/* ===== LexWhistle manager dashboard — shell (sidebar, topbar, icon) ===== */

function Icon({
  name,
  size = 18,
  color = "currentColor",
  strokeWidth = 1.9,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = "";
      const el = document.createElement("i");
      el.setAttribute("data-lucide", name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        attrs: {
          width: size,
          height: size,
          stroke: color,
          "stroke-width": strokeWidth
        }
      });
    }
  }, [name, size, color, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      display: "inline-flex",
      lineHeight: 0,
      ...style
    }
  });
}
const NAV = [{
  id: "inbox",
  label: "Posteingang",
  icon: "inbox",
  badge: 3
}, {
  id: "all",
  label: "Alle Fälle",
  icon: "folder"
}, {
  id: "stats",
  label: "Statistiken",
  icon: "bar-chart-3"
}, {
  id: "channel",
  label: "Meldekanal",
  icon: "qr-code"
}, {
  id: "settings",
  label: "Einstellungen",
  icon: "settings"
}];
function Sidebar({
  active,
  setActive
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: shellStyles.sidebar
  }, /*#__PURE__*/React.createElement("div", {
    style: shellStyles.brand
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    style: {
      width: 30,
      height: 30
    },
    alt: ""
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 16,
      color: "#fff",
      letterSpacing: "-.01em"
    }
  }, "Lex", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#3B82F6",
      fontWeight: 600
    }
  }, "Whistle"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      padding: "0 12px"
    }
  }, NAV.map(n => /*#__PURE__*/React.createElement("button", {
    key: n.id,
    onClick: () => setActive(n.id),
    style: {
      ...shellStyles.navItem,
      ...(active === n.id ? shellStyles.navOn : {})
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: n.icon,
    size: 18,
    color: active === n.id ? "#fff" : "#94A3B8"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: "left"
    }
  }, n.label), n.badge && /*#__PURE__*/React.createElement("span", {
    style: shellStyles.navBadge
  }, n.badge)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: shellStyles.org
  }, /*#__PURE__*/React.createElement("div", {
    style: shellStyles.orgMark
  }, "M"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "#E2E8F0",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, "Muster GmbH"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "#64748B"
    }
  }, "Business \xB7 142 MA")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevrons-up-down",
    size: 15,
    color: "#64748B"
  })));
}
function TopBar({
  title,
  count
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: shellStyles.topbar
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: "-.01em",
      color: "#0F172A"
    }
  }, title), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "#94A3B8"
    }
  }, count, " F\xE4lle")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: shellStyles.search
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 16,
    color: "#94A3B8"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Fall-ID oder Stichwort\u2026",
    style: shellStyles.searchInput
  })), /*#__PURE__*/React.createElement("button", {
    style: shellStyles.iconBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 18,
    color: "#475569"
  })), /*#__PURE__*/React.createElement("div", {
    style: shellStyles.avatar
  }, "GF")));
}
const shellStyles = {
  sidebar: {
    width: 234,
    flexShrink: 0,
    background: "#0F172A",
    display: "flex",
    flexDirection: "column",
    padding: "20px 0",
    borderRight: "1px solid #1E293B"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "0 20px 22px"
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: 11,
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    fontWeight: 500,
    color: "#94A3B8",
    background: "transparent",
    border: "none",
    borderRadius: 9,
    padding: "9px 11px",
    cursor: "pointer",
    transition: "all .12s ease"
  },
  navOn: {
    background: "#1E293B",
    color: "#fff"
  },
  navBadge: {
    background: "#3B82F6",
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
    padding: "1px 7px",
    borderRadius: 999
  },
  org: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    margin: "0 12px",
    padding: "10px 11px",
    borderRadius: 11,
    background: "#1E293B",
    cursor: "pointer"
  },
  orgMark: {
    width: 30,
    height: 30,
    borderRadius: 8,
    background: "#3B82F6",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 14
  },
  topbar: {
    height: 62,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    background: "rgba(255,255,255,.85)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid #E2E8F0"
  },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "#F1F5F9",
    borderRadius: 9,
    padding: "8px 12px",
    width: 240
  },
  searchInput: {
    border: "none",
    background: "transparent",
    outline: "none",
    fontFamily: "var(--font-sans)",
    fontSize: 13.5,
    color: "#0F172A",
    width: "100%"
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 9,
    border: "1px solid #E2E8F0",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer"
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#0F172A",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    fontWeight: 600
  }
};
Object.assign(window, {
  Icon,
  Sidebar,
  TopBar,
  NAV,
  shellStyles
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manager-dashboard/Shell.jsx", error: String((e && e.message) || e) }); }

})();
