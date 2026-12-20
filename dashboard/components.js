/* Frontend Frames Components — C1-C30.
   Self-contained interactive studies injected before magazine.js so the
   existing filters, bookmarks, brief dialog, and unified card actions apply. */
(function(){
'use strict';
const ITEMS=[
 {id:'c1',code:'C1',title:'Paper Tear Receipt',slug:'paper-tear-receipt',category:'Components',tags:['receipt','commerce','print','copy'],fpsTarget:60,description:'Interactive digital receipt with torn edges, quantity controls, a rolling total, and print/copy actions.',how:'Change quantities and watch the total roll. Print stamps the receipt; Copy writes a plain-text receipt to the clipboard.'},
 {id:'c2',code:'C2',title:'Magazine Index Card',slug:'magazine-index-card',category:'Components',tags:['editorial','index','navigation','print'],fpsTarget:60,description:'Print-style table of contents with dotted leaders and page-number reveal on hover, focus, and selection.',how:'Hover or tab through entries to reveal page numbers; select one to pin the active chapter.'},
 {id:'c3',code:'C3',title:'Ticket Stub Pass',slug:'ticket-stub-pass',category:'Components',tags:['ticket','barcode','perforation','event'],fpsTarget:60,description:'Event pass with perforated holes, a generated barcode, and a clickable tear-off stub.',how:'Tear the stub to admit the pass, then reset it. The barcode is generated from the pass code.'},
 {id:'c4',code:'C4',title:'Bento Live Clock',slug:'bento-live-clock',category:'Components',tags:['clock','timezone','bento','live-data'],fpsTarget:60,description:'Hybrid analog-digital bento clock tracking Jakarta, London, and New York with smooth second motion.',how:'The analog hand and all three digital zones read the real clock through Intl time-zone formatting.'},
 {id:'c5',code:'C5',title:'Folded Corner Note',slug:'folded-corner-note',category:'Components',tags:['note','peel','editorial','drag'],fpsTarget:60,description:'Editorial sticky note whose corner fold peels open to reveal a hidden message.',how:'Drag the peel control, use arrow keys, or tap the corner to open and close the fold.'},
 {id:'c6',code:'C6',title:'Blueprint Spec Card',slug:'blueprint-spec-card',category:'Components',tags:['blueprint', 'spec', 'grid'],fpsTarget:60,description:'Architectural technical spec card with grid lines, px dimensions, and arrow callouts.',how:'Toggle the dimension layer to inspect measurements against the blueprint grid.'},
 {id:'c7',code:'C7',title:'Vinyl Sleeve Player',slug:'vinyl-sleeve-player',category:'Components',tags:['vinyl', 'audio', 'player'],fpsTarget:60,description:'Mini audio player where the vinyl disc slides halfway out of the sleeve when playing.',how:'Press play: the disc slides out and spins, the tonearm drops, and progress advances.'},
 {id:'c8',code:'C8',title:'Newspaper Clipping Quote',slug:'newspaper-clipping-quote',category:'Components',tags:['newspaper', 'quote', 'editorial'],fpsTarget:60,description:'Quote card with newsprint texture, a highlighter underline, and italic citation.',how:'Tap the clipping to sweep the highlighter across the key phrase.'},
 {id:'c9',code:'C9',title:'Polaroid Stack Deck',slug:'polaroid-stack-deck',category:'Components',tags:['polaroid', 'stack', 'deck'],fpsTarget:60,description:'Tilted Polaroid stack where clicking cycles the top photo to the back of the deck.',how:'Click or press next to send the top Polaroid to the back with a shuffle motion.'},
 {id:'c10',code:'C10',title:'Stamp Badge Seal',slug:'stamp-badge-seal',category:'Components',tags:['stamp', 'seal', 'badge'],fpsTarget:60,description:'Circular ink stamp that tilts and fades like a wet seal on click.',how:'Cycle Verified, Beta, and Archived; each stamp lands with a press and ink fade.'},
 {id:'c11',code:'C11',title:'Tactile Detent Slider',slug:'tactile-detent-slider',category:'Components',tags:['slider', 'detent', 'ticks'],fpsTarget:60,description:'Range slider with tick marks and a magnetic snap feel at major intervals.',how:'Drag the thumb; it snaps magnetically to major detents and reports the value.'},
 {id:'c12',code:'C12',title:'Dual Unit Scrub Input',slug:'dual-unit-scrub-input',category:'Components',tags:['input', 'scrub', 'units'],fpsTarget:60,description:'Numeric input scrubbed left and right by dragging its label, with dual units.',how:'Drag the PX label to scrub the value; the REM readout follows live.'},
 {id:'c13',code:'C13',title:'Mechanical Keycap Toggle',slug:'mechanical-keycap-toggle',category:'Components',tags:['keycap', 'toggle', '3d'],fpsTarget:60,description:'3D mechanical keycap toggle switch that physically depresses on press.',how:'Press the keycap; it depresses, clicks state, and lights its legend.'},
 {id:'c14',code:'C14',title:'Radial Dial Knob',slug:'radial-dial-knob',category:'Components',tags:['knob', 'dial', 'led'],fpsTarget:60,description:'Analog rotary knob for volume with surrounding LED dot indicators.',how:'Drag vertically or use arrow keys; LED dots light around the dial.'},
 {id:'c15',code:'C15',title:'OTP Flip Slots',slug:'otp-flip-slots',category:'Components',tags:['otp', 'input', 'flip'],fpsTarget:60,description:'Six-digit OTP input where each box flips on entry and shakes on invalid input.',how:'Type the demo code 246810; wrong digits shake, the right code verifies.'},
 {id:'c16',code:'C16',title:'Color Harmony Picker',slug:'color-harmony-picker',category:'Components',tags:['color', 'contrast', 'wcag'],fpsTarget:60,description:'Compact color picker with live WCAG contrast ratio and AA/AAA pass badges.',how:'Pick a swatch; contrast against paper is computed live with pass badges.'},
 {id:'c17',code:'C17',title:'Hotkey Pill Recorder',slug:'hotkey-pill-recorder',category:'Components',tags:['hotkey', 'keyboard', 'record'],fpsTarget:60,description:'Input pill that records live keyboard shortcuts as you press them.',how:'Click record, then press any key combination to capture the shortcut.'},
 {id:'c18',code:'C18',title:'Hold To Confirm Button',slug:'hold-to-confirm-button',category:'Components',tags:['hold', 'confirm', 'destructive'],fpsTarget:60,description:'Destructive button requiring a 1.5s press-and-hold with an internal fill bar.',how:'Press and hold for 1.5 seconds; releasing early cancels safely.'},
 {id:'c19',code:'C19',title:'Magnetic Segmented Control',slug:'magnetic-segmented-control',category:'Components',tags:['segmented', 'tabs', 'indicator'],fpsTarget:60,description:'Pill tab group whose dark indicator glides elastically and resizes to text width.',how:'Switch tabs; the indicator glides and resizes to each label width.'},
 {id:'c20',code:'C20',title:'Range Time Scrubber',slug:'range-time-scrubber',category:'Components',tags:['timeline', 'range', 'hours'],fpsTarget:60,description:'Horizontal schedule timeline with two draggable handles for start and end hours.',how:'Drag both handles to set a work window; duration updates live.'},
 {id:'c21',code:'C21',title:'Command Palette Lite',slug:'command-palette-lite',category:'Components',tags:['command', 'search', 'keyboard'],fpsTarget:60,description:'Lightweight command modal with fuzzy search, grouped results, and arrow-key navigation.',how:'Type to filter commands, arrow through results, Enter to run one.'},
 {id:'c22',code:'C22',title:'Breadcrumb Folder Path',slug:'breadcrumb-folder-path',category:'Components',tags:['breadcrumb', 'path', 'terminal'],fpsTarget:60,description:'Terminal-style path breadcrumb with per-segment dropdowns.',how:'Open any segment to jump sideways in the folder tree.'},
 {id:'c23',code:'C23',title:'Corner Radial FAB',slug:'corner-radial-fab',category:'Components',tags:['fab', 'radial', 'actions'],fpsTarget:60,description:'Floating action button that fans out four icons along a quarter-circle arc.',how:'Tap the FAB; actions fan out along the arc and report selection.'},
 {id:'c24',code:'C24',title:'Context Menu Cursor',slug:'context-menu-cursor',category:'Components',tags:['context-menu', 'cursor', 'submenu'],fpsTarget:60,description:'Custom right-click menu with nested submenus, hairline dividers, and shortcut hints.',how:'Right-click or tap the canvas; hover Share for its nested submenu.'},
 {id:'c25',code:'C25',title:'Step Rail Indicator',slug:'step-rail-indicator',category:'Components',tags:['steps', 'rail', 'progress'],fpsTarget:60,description:'Vertical multi-step rail whose connecting line fills smoothly with progress.',how:'Advance or go back; the rail line fills to the active step.'},
 {id:'c26',code:'C26',title:'Split Pane Resizer',slug:'split-pane-resizer',category:'Components',tags:['split', 'resizer', 'panes'],fpsTarget:60,description:'Dual-pane layout splitter with a draggable hairline handle and live ratio readout.',how:'Drag the hairline to resize panes; the ratio readout follows.'},
 {id:'c27',code:'C27',title:'Floating Bottom Dock',slug:'floating-bottom-dock',category:'Components',tags:['dock', 'magnify', 'icons'],fpsTarget:60,description:'Floating icon dock with smooth fisheye magnification based on cursor proximity.',how:'Move across the dock; nearby icons magnify with fisheye falloff.'},
 {id:'c28',code:'C28',title:'TOC Scrollspy Pill',slug:'toc-scrollspy-pill',category:'Components',tags:['toc', 'scrollspy', 'progress'],fpsTarget:60,description:'Compact side pill showing reading progress inside a mini circular ring.',how:'Scroll the mini article; the ring and active heading track progress.'},
 {id:'c29',code:'C29',title:'Inline Toast Stack',slug:'inline-toast-stack',category:'Components',tags:['toast', 'stack', 'notifications'],fpsTarget:60,description:'Corner toast stack that fans out cleanly into individual cards on hover.',how:'Hover or tap to fan the stack; dismiss toasts one by one.'},
 {id:'c30',code:'C30',title:'Quick Peek Drawer',slug:'quick-peek-drawer',category:'Components',tags:['drawer', 'sheet', 'gesture'],fpsTarget:60,description:'Bottom sheet drawer that supports drag-down-to-dismiss gestures.',how:'Open the sheet, then drag it down or tap close to dismiss.'}
];
const esc=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const briefFor=x=>`# ${x.title} — Interactive Component

### Project Config
- **Site / Brand Name:** [YOUR_SITE_NAME]
- **Logo / Wordmark:** [YOUR_SVG_LOGO_OR_TEXT_MARK]
- **Theme Tokens:** BG [#YOUR_BG], Surface [#YOUR_SURFACE], Text [#YOUR_TEXT], Accent [#YOUR_ACCENT]
- **Typography:** Display [YOUR_SERIF], Body [YOUR_SANS], Mono [YOUR_MONO]
- **Placement:** [YOUR_CARD_OR_PAGE_SLOT]

## Registry
- Code: ${x.code}
- Slug: ${x.slug}
- Category: Components
- Tags: ${x.tags.join(', ')}
- FPS target: 60

## Component
${x.description}
${x.how}

## Implementation rules
- Build it as a self-contained component in the host stack; scope every selector so no styles leak globally.
- Use the host theme tokens in light and dark mode. Paper-like surfaces may stay light only when their ink contrast remains readable.
- Every control must be a real button/input with a visible focus ring, at least a 40px touch target where space allows, and touch-action: manipulation.
- Animate transform and opacity only; respect prefers-reduced-motion by settling instantly.
- Keep the component fully usable at 360px, 390px, tablet, and desktop widths with zero horizontal overflow.
- Do not use external images, fake live data, or placeholder controls. Every visible action must work.
- Verify keyboard operation, rapid repeated taps, theme switching, and the settled state after each interaction.`;

const receiptItems=[
 ['Interface study',18],['Motion pass',12],['Archive print',9]
];
function receiptHTML(){
 return `<div class="cmp-receipt" data-receipt>
  <div class="cmp-receipt-head"><span>FRAME / RECEIPT</span><b>No. 001</b></div>
  <h4>Paper<br>Tear.</h4>
  <div class="cmp-receipt-lines">${receiptItems.map((item,i)=>`
   <div class="cmp-receipt-line" data-price="${item[1]}">
    <span>${item[0]}</span>
    <span class="cmp-qty"><button type="button" data-qty="-1" aria-label="Decrease ${item[0]} quantity">−</button><b data-qty-value>1</b><button type="button" data-qty="1" aria-label="Increase ${item[0]} quantity">+</button></span>
    <strong data-line-total>$${item[1].toFixed(2)}</strong>
   </div>`).join('')}</div>
  <div class="cmp-receipt-total"><span>Total</span><strong data-receipt-total>$39.00</strong></div>
  <div class="cmp-receipt-actions"><button type="button" data-receipt-print>Print</button><button type="button" data-receipt-copy>Copy</button></div>
  <span class="cmp-receipt-stamp" aria-hidden="true">Printed</span>
  <p class="cmp-status" data-receipt-status role="status">Adjust a quantity</p>
 </div>`;
}
const chapters=[
 ['The Cover System','04'],['Motion in Margins','18'],['Frames & Rules','32'],['The Living Index','47'],['Colophon','61']
];
function indexHTML(){
 return `<div class="cmp-index" data-index-card>
  <div class="cmp-index-head"><span>Contents</span><b>Issue 01</b></div>
  <div class="cmp-index-list">${chapters.map((c,i)=>`
   <button type="button" class="cmp-index-row${i===0?' is-active':''}" data-chapter="${esc(c[0])}" data-page="${c[1]}" aria-pressed="${i===0}">
    <span class="cmp-index-no">${String(i+1).padStart(2,'0')}</span><span class="cmp-index-title">${esc(c[0])}</span><i aria-hidden="true"></i><b>${c[1]}</b>
   </button>`).join('')}</div>
  <div class="cmp-index-foot"><span data-index-current>The Cover System</span><strong data-index-page>p.04</strong></div>
 </div>`;
}
function barcodeHTML(seed){
 let bars='',x=seed;
 for(let i=0;i<42;i++){x=(x*9301+49297)%233280;const w=1+(x%4);bars+=`<i style="width:${w}px"></i>`;}
 return bars;
}
function ticketHTML(){
 return `<div class="cmp-ticket" data-ticket>
  <div class="cmp-ticket-main">
   <span class="cmp-ticket-kicker">Admit one · Frame night</span>
   <h4>Interface<br>Magazine</h4>
   <div class="cmp-ticket-meta"><span>Row<b>F</b></span><span>Seat<b>05</b></span><span>Gate<b>C3</b></span></div>
   <button type="button" data-ticket-tear aria-expanded="false">Tear stub</button>
  </div>
  <div class="cmp-ticket-stub" aria-hidden="true">
   <span>Stub</span><div class="cmp-barcode">${barcodeHTML(3505)}</div><b>FF · C3 · 005</b>
  </div>
  <span class="cmp-ticket-stamp" aria-hidden="true">Admitted</span>
  <p class="cmp-status" data-ticket-status role="status">Stub attached</p>
 </div>`;
}
function clockHTML(){
 return `<div class="cmp-clock" data-clock>
  <div class="cmp-clock-face" aria-hidden="true">
   <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="55"/><g class="cmp-clock-ticks">${Array.from({length:12},(_,i)=>`<line x1="60" y1="9" x2="60" y2="${i%3===0?18:14}" transform="rotate(${i*30} 60 60)"/>`).join('')}</g><line class="cmp-hand cmp-hand--hour" data-hour-hand x1="60" y1="60" x2="60" y2="34"/><line class="cmp-hand cmp-hand--minute" data-minute-hand x1="60" y1="60" x2="60" y2="24"/><line class="cmp-hand cmp-hand--second" data-second-hand x1="60" y1="68" x2="60" y2="18"/><circle class="cmp-clock-pin" cx="60" cy="60" r="4"/></svg>
  </div>
  <div class="cmp-clock-zones">
   ${[['Jakarta','Asia/Jakarta'],['London','Europe/London'],['New York','America/New_York']].map(z=>`<div class="cmp-zone"><span>${z[0]}</span><strong data-zone="${z[1]}">--:--:--</strong><small data-zone-date="${z[1]}">—</small></div>`).join('')}
  </div>
 </div>`;
}
function noteHTML(){
 return `<div class="cmp-note" data-note style="--peel:.18">
  <span class="cmp-note-kicker">Editor's note</span>
  <h4>Keep the<br>margin<br>alive.</h4>
  <p>Rules, rulers, and one cobalt accent are enough.</p>
  <div class="cmp-note-secret" aria-hidden="true"><span>Hidden line</span><b>Ship the quiet detail.</b></div>
  <button class="cmp-note-corner" type="button" data-note-toggle aria-expanded="false" aria-label="Peel note corner"><span></span></button>
  <label class="cmp-note-control"><span>Peel</span><input type="range" min="0" max="100" value="18" data-note-range aria-label="Peel amount"></label>
 </div>`;
}
function genericHTML(id){
 const W=(cls,inner)=>`<div class="cmp-x ${cls}" data-cmp="${id}">${inner}</div>`;
 switch(id){
 case 'c6':return W('cmp-blueprint',`<div class="cmp-bp-head"><span>DWG · C6</span><button type="button" data-bp-toggle aria-pressed="true">Dimensions</button></div><div class="cmp-bp-drawing"><i class="cmp-bp-frame"></i><i class="cmp-bp-circle"></i><span class="cmp-bp-dim is-w">← 320px →</span><span class="cmp-bp-dim is-h">200px</span><span class="cmp-bp-callout">R48 · cobalt</span></div>`);
 case 'c7':return W('cmp-vinyl',`<div class="cmp-vinyl-sleeve"><div class="cmp-vinyl-disc"><i></i></div><b>Blue<br>Note</b><span>Side A · 33⅓</span></div><div class="cmp-vinyl-ctl"><button type="button" data-vinyl-play aria-pressed="false">▶ Play</button><div class="cmp-vinyl-bar"><i data-vinyl-progress></i></div><span data-vinyl-time>0:00 / 3:24</span></div>`);
 case 'c8':return W('cmp-news',`<p class="cmp-news-kicker">The Daily Frame · Est. 2026</p><blockquote>“Good design is <mark>quiet</mark> until it needs to speak.”</blockquote><cite>— Editorial, page 04</cite><button type="button" data-news-highlight>Highlight</button>`);
 case 'c9':return W('cmp-polaroid',`<div class="cmp-pol-stack" data-pol-stack>${[['Saltwake','#eae4d4'],['Lumora','#141a2e'],['Orvante','#d8e2d0'],['Phoenix','#3a1e0c']].map((t,i)=>`<button type="button" class="cmp-pol" style="--i:${i};--bg:${t[1]}" data-pol><i></i><span>${t[0]}</span></button>`).join('')}</div><p class="cmp-x-status" data-pol-status>Saltwake · tap to cycle</p>`);
 case 'c10':return W('cmp-stamp',`<div class="cmp-stamp-seal" data-stamp-seal><b data-stamp-word>Verified</b><span>Frontend Frames</span></div><div class="cmp-x-row">${['Verified','Beta','Archived'].map((t,i)=>`<button type="button" data-stamp="${t}" class="${i===0?'is-on':''}">${t}</button>`).join('')}</div>`);
 case 'c11':return W('cmp-detent',`<div class="cmp-x-head"><span>Intensity</span><b data-detent-value>50</b></div><input type="range" min="0" max="100" step="1" value="50" data-detent aria-label="Intensity"><div class="cmp-detent-ticks">${'<i></i>'.repeat(21)}</div><p class="cmp-x-status">Magnetic detents every 25</p>`);
 case 'c12':return W('cmp-scrub',`<label class="cmp-scrub-field"><span data-scrub-label title="Drag to scrub">PX ↔</span><input type="number" value="24" min="0" max="200" data-scrub-input aria-label="Pixels"></label><p class="cmp-scrub-rem">= <b data-scrub-rem>1.500</b> rem</p><p class="cmp-x-status">Drag the PX label</p>`);
 case 'c13':return W('cmp-keycap',`<button type="button" class="cmp-key" data-keycap aria-pressed="false"><span class="cmp-key-top"><b>FF</b><small data-key-state>OFF</small></span></button><p class="cmp-x-status">Mechanical · tactile switch</p>`);
 case 'c14':return W('cmp-knob',`<div class="cmp-knob-wrap"><div class="cmp-knob-leds">${Array.from({length:11},(_,i)=>`<i style="--a:${-135+i*27}deg"></i>`).join('')}</div><button type="button" class="cmp-knob-dial" data-knob aria-label="Volume knob"><i></i></button></div><p class="cmp-x-status">Volume <b data-knob-value>40</b> · drag ↕</p>`);
 case 'c15':return W('cmp-otp',`<p class="cmp-x-head"><span>Enter code</span><b>Demo 246810</b></p><div class="cmp-otp-row">${'<input inputmode="numeric" maxlength="1" aria-label="Digit">'.repeat(6)}</div><p class="cmp-x-status" data-otp-status role="status">Six digits</p>`);
 case 'c16':return W('cmp-color',`<div class="cmp-color-preview" data-color-preview><b>Aa</b><span data-color-hex>#2F5BFF</span></div><div class="cmp-color-row">${['#2f5bff','#0d0f14','#b45309','#047857','#be123c','#7c3aed','#f59e0b','#94a3b8'].map(c=>`<button type="button" data-color="${c}" style="--c:${c}" aria-label="Color ${c}"></button>`).join('')}</div><p class="cmp-x-status" data-color-status></p>`);
 case 'c17':return W('cmp-hotkey',`<button type="button" class="cmp-hotkey-pill" data-hotkey>Click, then press keys</button><p class="cmp-x-status" data-hotkey-status>No shortcut recorded</p>`);
 case 'c18':return W('cmp-hold',`<button type="button" class="cmp-hold-btn" data-hold><i></i><span data-hold-label>Hold to delete</span></button><p class="cmp-x-status" data-hold-status>Press and hold 1.5s</p>`);
 case 'c19':return W('cmp-seg',`<div class="cmp-seg-track" data-seg><i class="cmp-seg-ind"></i>${['Day','Week','Month','Year'].map((t,i)=>`<button type="button" class="${i===1?'is-on':''}">${t}</button>`).join('')}</div><p class="cmp-x-status" data-seg-status>Week view</p>`);
 case 'c20':return W('cmp-time',`<div class="cmp-x-head"><span>Work window</span><b data-time-label>09:00 – 17:00</b></div><div class="cmp-time-track" data-time-track><i class="cmp-time-fill"></i><button type="button" class="cmp-time-handle is-start" data-time-handle="start" aria-label="Start hour"></button><button type="button" class="cmp-time-handle is-end" data-time-handle="end" aria-label="End hour"></button></div><div class="cmp-time-scale"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div><p class="cmp-x-status" data-time-status>8 hours</p>`);
 case 'c21':return W('cmp-cmd',`<label class="cmp-cmd-search"><span>⌘K</span><input type="search" placeholder="Type a command…" data-cmd-input aria-label="Command search"></label><div class="cmp-cmd-list" data-cmd-list></div><p class="cmp-x-status" data-cmd-status>↑↓ navigate · Enter run</p>`);
 case 'c22':return W('cmp-crumb',`<nav class="cmp-crumb-path" aria-label="Breadcrumb"><span>~</span>${[['frames',['animation','components','loaders']],['components',['dock','drawer','toast']],['dock',['index','styles','brief']]].map(s=>`<i>/</i><span class="cmp-crumb-seg"><button type="button" data-crumb>${s[0]} ▾</button><span class="cmp-crumb-menu">${s[1].map(m=>`<button type="button" data-crumb-item>${m}</button>`).join('')}</span></span>`).join('')}</nav><p class="cmp-x-status" data-crumb-status>~/frames/components/dock</p>`);
 case 'c23':return W('cmp-fab',`<div class="cmp-fab-zone"><div class="cmp-fab-actions">${[['✎','Edit'],['⧉','Copy'],['↗','Share'],['♥','Save']].map((a,i)=>`<button type="button" style="--i:${i}" data-fab-action="${a[1]}" aria-label="${a[1]}">${a[0]}</button>`).join('')}</div><button type="button" class="cmp-fab-main" data-fab aria-expanded="false" aria-label="Open actions">+</button></div><p class="cmp-x-status" data-fab-status>Tap the FAB</p>`);
 case 'c24':return W('cmp-ctx',`<div class="cmp-ctx-canvas" data-ctx tabindex="0"><span>Right-click here</span><div class="cmp-ctx-menu" data-ctx-menu hidden><button type="button" data-ctx-item="Open">Open <kbd>↵</kbd></button><button type="button" data-ctx-item="Rename">Rename <kbd>F2</kbd></button><span class="cmp-ctx-sub"><button type="button">Share <kbd>›</kbd></button><span class="cmp-ctx-submenu"><button type="button" data-ctx-item="Copy link">Copy link</button><button type="button" data-ctx-item="Send to friend">Send to friend</button></span></span><i></i><button type="button" class="is-danger" data-ctx-item="Delete">Delete <kbd>⌫</kbd></button></div></div><p class="cmp-x-status" data-ctx-status>Context menu ready</p>`);
 case 'c25':return W('cmp-steps',`<div class="cmp-steps-rail" data-steps><i class="cmp-steps-line"><b></b></i>${['Brief','Build','Verify','Ship'].map((t,i)=>`<div class="cmp-step ${i===0?'is-on':''}"><i>${i+1}</i><span>${t}</span></div>`).join('')}</div><div class="cmp-x-row"><button type="button" data-step="-1">Back</button><button type="button" data-step="1">Next</button></div>`);
 case 'c26':return W('cmp-split',`<div class="cmp-split-panes" data-split><div class="cmp-pane is-a"><b>Preview</b><span data-split-a>60%</span></div><button type="button" class="cmp-split-handle" data-split-handle aria-label="Resize panes"></button><div class="cmp-pane is-b"><b>Brief</b><span data-split-b>40%</span></div></div><p class="cmp-x-status" data-split-status>60 / 40 · drag the hairline</p>`);
 case 'c27':return W('cmp-dock',`<div class="cmp-dock-bar" data-dock>${['⌂','▦','◐','✎','♪','⚙'].map((t,i)=>`<button type="button" data-dock-icon aria-label="Dock app ${i+1}">${t}</button>`).join('')}</div><p class="cmp-x-status">Move across the dock</p>`);
 case 'c28':return W('cmp-toc',`<div class="cmp-toc-article" data-toc-article tabindex="0">${['Intro','Motion','Layout','Colophon'].map((t,i)=>`<section data-toc-sec="${t}"><h5>${t}</h5><p>Editorial systems stay calm when spacing, rules, and one accent do the talking. Scroll to move the spy.</p></section>`).join('')}</div><div class="cmp-toc-pill"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"/><circle class="cmp-toc-ring" data-toc-ring cx="18" cy="18" r="15"/></svg><span data-toc-label>Intro</span></div>`);
 case 'c29':return W('cmp-toast',`<div class="cmp-toast-stack" data-toast-stack tabindex="0">${[['Saved','Brief copied to clipboard'],['Deployed','Live in 10 seconds'],['Synced','All frames up to date']].map((t,i)=>`<div class="cmp-toast" style="--i:${i}"><b>${t[0]}</b><span>${t[1]}</span><button type="button" data-toast-close aria-label="Dismiss ${t[0]}">×</button></div>`).join('')}</div><p class="cmp-x-status">Hover or tap to fan out</p>`);
 case 'c30':return W('cmp-drawer',`<button type="button" class="cmp-drawer-open" data-drawer-open>Open sheet ↑</button><div class="cmp-drawer-sheet" data-drawer><i class="cmp-drawer-grab" data-drawer-grab></i><b>Quick peek</b><p>Drag down to dismiss, or close below.</p><button type="button" data-drawer-close>Close</button></div>`);
 }
 return '';
}

const ART={c1:receiptHTML,c2:indexHTML,c3:ticketHTML,c4:clockHTML,c5:noteHTML};
ITEMS.slice(5).forEach(x=>{ART[x.id]=()=>genericHTML(x.id);});
function stage(x,extra=''){
 return `<div class="cmp-stage cmp-stage--${x.id} ${extra}" data-component-stage="${x.id}">
  <div class="cmp-stage-bar"><span>~/frames/${x.slug}</span><b>${x.code} · 60 FPS</b></div>
  <div class="cmp-stage-body">${ART[x.id]()}</div>
 </div>`;
}
const stories=document.querySelector('#stories');
if(stories){
 const frag=document.createDocumentFragment();
 ITEMS.forEach(x=>{
  const a=document.createElement('article');
  a.className='story story--component';a.id=x.slug;a.dataset.cat='components';a.dataset.tags='interactive';
  a.dataset.saveSlug='component-'+x.slug;a.dataset.saveHref='./?cat=components#'+x.slug;a.dataset.brief=briefFor(x);
  a.innerHTML=`<div class="story-top micro"><span>${x.code} / Components</span><span>Interactive</span></div>${stage(x)}<div class="story-body"><p class="story-kicker micro">Components · ${x.tags.slice(0,2).join(' · ')}</p><h3>${esc(x.title)}</h3><p class="story-summary">${esc(x.description)}</p><div class="story-insight"><p>${esc(x.how)}</p></div><div class="story-actions"><button type="button" data-component-try="${x.id}">Try on site</button><button class="prompt-action" type="button" data-title="${esc(x.title)}" data-number="${x.code}">View &amp; copy brief ↗</button></div></div>`;
  frag.append(a);
 });
 stories.append(frag);
}
window.COMPONENT_CATALOG=ITEMS.map(x=>({code:x.code,name:x.title,icon:'components',cat:'Components',href:'?cat=components#'+x.slug}));
window.COMPONENT_REGISTRY=ITEMS;

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
async function copyText(text){
 if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return;}
 const helper=document.createElement('textarea');helper.value=text;helper.style.position='fixed';helper.style.left='-9999px';
 document.body.append(helper);helper.select();const ok=document.execCommand('copy');helper.remove();
 if(!ok)throw new Error('Copy failed');
}
function initReceipt(root){
 const receipt=root.querySelector('[data-receipt]');if(!receipt||receipt.dataset.ready)return;receipt.dataset.ready='1';
 const totalEl=receipt.querySelector('[data-receipt-total]'),status=receipt.querySelector('[data-receipt-status]');
 let displayed=39,raf=0;
 const render=()=>{
  let total=0;
  receipt.querySelectorAll('.cmp-receipt-line').forEach(line=>{
   const qty=Number(line.querySelector('[data-qty-value]').textContent),price=Number(line.dataset.price);
   total+=qty*price;line.querySelector('[data-line-total]').textContent='$'+(qty*price).toFixed(2);
  });
  cancelAnimationFrame(raf);
  if(reduced.matches){displayed=total;totalEl.textContent='$'+total.toFixed(2);return;}
  const from=displayed,t0=performance.now();
  const tick=t=>{const p=Math.min(1,(t-t0)/420),e=1-Math.pow(1-p,3);displayed=from+(total-from)*e;totalEl.textContent='$'+displayed.toFixed(2);if(p<1)raf=requestAnimationFrame(tick);};
  raf=requestAnimationFrame(tick);
 };
 receipt.addEventListener('click',async e=>{
  const qtyBtn=e.target.closest('[data-qty]');
  if(qtyBtn){
   const value=qtyBtn.closest('.cmp-receipt-line').querySelector('[data-qty-value]');
   value.textContent=String(Math.max(0,Math.min(9,Number(value.textContent)+Number(qtyBtn.dataset.qty))));
   receipt.classList.remove('is-printed');status.textContent='Total updated';render();return;
  }
  if(e.target.closest('[data-receipt-print]')){
   receipt.classList.remove('is-printed');void receipt.offsetWidth;receipt.classList.add('is-printed');status.textContent='Printed';return;
  }
  if(e.target.closest('[data-receipt-copy]')){
   const lines=[...receipt.querySelectorAll('.cmp-receipt-line')].map(line=>`${line.querySelector('span').textContent} × ${line.querySelector('[data-qty-value]').textContent} — ${line.querySelector('[data-line-total]').textContent}`);
   try{await copyText(['Paper Tear Receipt',...lines,'Total '+totalEl.textContent].join('\n'));status.textContent='Receipt copied';}
   catch{status.textContent='Copy blocked';}
  }
 });
}
function initIndex(root){
 const card=root.querySelector('[data-index-card]');if(!card||card.dataset.ready)return;card.dataset.ready='1';
 card.addEventListener('click',e=>{
  const row=e.target.closest('[data-chapter]');if(!row)return;
  card.querySelectorAll('[data-chapter]').forEach(r=>{r.classList.toggle('is-active',r===row);r.setAttribute('aria-pressed',String(r===row));});
  card.querySelector('[data-index-current]').textContent=row.dataset.chapter;
  card.querySelector('[data-index-page]').textContent='p.'+row.dataset.page;
 });
}
function initTicket(root){
 const ticket=root.querySelector('[data-ticket]');if(!ticket||ticket.dataset.ready)return;ticket.dataset.ready='1';
 const btn=ticket.querySelector('[data-ticket-tear]'),status=ticket.querySelector('[data-ticket-status]');
 btn.addEventListener('click',()=>{
  const torn=ticket.classList.toggle('is-torn');
  btn.textContent=torn?'Reset pass':'Tear stub';btn.setAttribute('aria-expanded',String(torn));
  status.textContent=torn?'Admitted · stub removed':'Stub attached';
 });
}
function initClock(root){
 const clock=root.querySelector('[data-clock]');if(!clock||clock.dataset.ready)return;clock.dataset.ready='1';
 const hour=clock.querySelector('[data-hour-hand]'),minute=clock.querySelector('[data-minute-hand]'),second=clock.querySelector('[data-second-hand]');
 const formatters=new Map(),dateFormatters=new Map();
 clock.querySelectorAll('[data-zone]').forEach(el=>{
  formatters.set(el.dataset.zone,new Intl.DateTimeFormat('en-GB',{timeZone:el.dataset.zone,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}));
  dateFormatters.set(el.dataset.zone,new Intl.DateTimeFormat('en-GB',{timeZone:el.dataset.zone,weekday:'short',day:'2-digit',month:'short'}));
 });
 let timer=0,lastSecond=-1;
 const tick=()=>{
  if(!clock.isConnected)return;
  const now=new Date(),jakarta=new Date(now.getTime()+(7*60+now.getTimezoneOffset())*60000),ms=jakarta.getMilliseconds(),s=jakarta.getSeconds()+ms/1000,m=jakarta.getMinutes()+s/60,h=(jakarta.getHours()%12)+m/60;
  second.setAttribute('transform',`rotate(${s*6} 60 60)`);
  minute.setAttribute('transform',`rotate(${m*6} 60 60)`);
  hour.setAttribute('transform',`rotate(${h*30} 60 60)`);
  if(now.getSeconds()!==lastSecond){
   lastSecond=now.getSeconds();
   clock.querySelectorAll('[data-zone]').forEach(el=>el.textContent=formatters.get(el.dataset.zone).format(now));
   clock.querySelectorAll('[data-zone-date]').forEach(el=>el.textContent=dateFormatters.get(el.dataset.zoneDate).format(now));
  }
  
 };
 const start=()=>{clearInterval(timer);tick();if(!document.hidden)timer=setInterval(tick,16);};
 document.addEventListener('visibilitychange',start);start();
 clock._stopClock=()=>{clearInterval(timer);document.removeEventListener('visibilitychange',start);};
}
function initNote(root){
 const note=root.querySelector('[data-note]');if(!note||note.dataset.ready)return;note.dataset.ready='1';
 const range=note.querySelector('[data-note-range]'),toggle=note.querySelector('[data-note-toggle]');
 const set=value=>{
  const v=Math.max(0,Math.min(100,Number(value)));
  range.value=String(v);note.style.setProperty('--peel',String(v/100));
  note.classList.toggle('is-open',v>62);toggle.setAttribute('aria-expanded',String(v>62));
  note.querySelector('.cmp-note-secret').setAttribute('aria-hidden',String(v<=62));
 };
 range.addEventListener('input',()=>set(range.value));
 toggle.addEventListener('click',()=>set(Number(range.value)>62?18:100));
 set(18);
}
function initGeneric(root){
 const box=root.querySelector('[data-cmp]');if(!box||box.dataset.ready)return;box.dataset.ready='1';
 const id=box.dataset.cmp,q=s=>box.querySelector(s),qa=s=>[...box.querySelectorAll(s)];
 if(id==='c6'){const b=q('[data-bp-toggle]');b.addEventListener('click',()=>{const on=box.classList.toggle('is-plain');b.setAttribute('aria-pressed',String(!on));});}
 if(id==='c7'){const b=q('[data-vinyl-play]'),bar=q('[data-vinyl-progress]'),time=q('[data-vinyl-time]');let sec=0,timer=0;
  b.addEventListener('click',()=>{const on=box.classList.toggle('is-playing');b.setAttribute('aria-pressed',String(on));b.textContent=on?'❚❚ Pause':'▶ Play';clearInterval(timer);if(on)timer=setInterval(()=>{sec=(sec+1)%205;bar.style.width=(sec/204*100)+'%';time.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+' / 3:24';},500);});}
 if(id==='c8'){q('[data-news-highlight]').addEventListener('click',()=>box.classList.toggle('is-marked'));}
 if(id==='c9'){const stack=q('[data-pol-stack]'),status=q('[data-pol-status]');const cycle=()=>{const top=stack.firstElementChild;top.classList.add('is-leaving');setTimeout(()=>{top.classList.remove('is-leaving');stack.append(top);[...stack.children].forEach((el,i)=>el.style.setProperty('--i',i));status.textContent=stack.firstElementChild.querySelector('span').textContent+' · tap to cycle';},320);};stack.addEventListener('click',cycle);}
 if(id==='c10'){const seal=q('[data-stamp-seal]'),word=q('[data-stamp-word]');qa('[data-stamp]').forEach(b=>b.addEventListener('click',()=>{qa('[data-stamp]').forEach(x=>x.classList.toggle('is-on',x===b));word.textContent=b.dataset.stamp;seal.classList.remove('is-stamping');void seal.offsetWidth;seal.classList.add('is-stamping');}));}
 if(id==='c11'){const r=q('[data-detent]'),v=q('[data-detent-value]');r.addEventListener('input',()=>{let n=Number(r.value);const snap=[0,25,50,75,100].find(d=>Math.abs(d-n)<=6);if(snap!==undefined){n=snap;r.value=String(n);box.classList.add('is-snapped');setTimeout(()=>box.classList.remove('is-snapped'),160);}v.textContent=String(n);r.style.setProperty('--fill',n+'%');});r.dispatchEvent(new Event('input'));}
 if(id==='c12'){const label=q('[data-scrub-label]'),input=q('[data-scrub-input]'),rem=q('[data-scrub-rem]');const sync=()=>rem.textContent=(Number(input.value||0)/16).toFixed(3);input.addEventListener('input',sync);sync();
  let drag=false,lx=0;label.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;label.setPointerCapture?.(e.pointerId);e.preventDefault();});
  label.addEventListener('pointermove',e=>{if(!drag)return;const d=Math.round(e.clientX-lx);if(d){input.value=String(Math.max(0,Math.min(200,Number(input.value)+d)));lx=e.clientX;sync();}});
  label.addEventListener('pointerup',()=>drag=false);}
 if(id==='c13'){const b=q('[data-keycap]'),st=q('[data-key-state]');b.addEventListener('click',()=>{const on=b.classList.toggle('is-on');b.setAttribute('aria-pressed',String(on));st.textContent=on?'ON':'OFF';});}
 if(id==='c14'){const dial=q('[data-knob]'),val=q('[data-knob-value]'),leds=qa('.cmp-knob-leds i');let v=40;
  const render=()=>{dial.style.setProperty('--rot',(-135+v*2.7)+'deg');val.textContent=String(Math.round(v));leds.forEach((l,i)=>l.classList.toggle('is-lit',i<=v/10));};render();
  let drag=false,ly=0;dial.addEventListener('pointerdown',e=>{drag=true;ly=e.clientY;dial.setPointerCapture?.(e.pointerId);e.preventDefault();});
  dial.addEventListener('pointermove',e=>{if(!drag)return;v=Math.max(0,Math.min(100,v+(ly-e.clientY)*.6));ly=e.clientY;render();});
  dial.addEventListener('pointerup',()=>drag=false);
  dial.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowRight'){v=Math.min(100,v+5);render();e.preventDefault();}if(e.key==='ArrowDown'||e.key==='ArrowLeft'){v=Math.max(0,v-5);render();e.preventDefault();}});}
 if(id==='c15'){const inputs=qa('.cmp-otp-row input'),status=q('[data-otp-status]');
  inputs.forEach((inp,i)=>{inp.addEventListener('input',()=>{inp.value=inp.value.replace(/\D/g,'').slice(-1);inp.classList.toggle('is-filled',!!inp.value);if(inp.value&&i<5)inputs[i+1].focus();
   const code=inputs.map(x=>x.value).join('');if(code.length===6){if(code==='246810'){status.textContent='✓ Verified';box.classList.add('is-ok');box.classList.remove('is-bad');}else{status.textContent='Wrong code — try 246810';box.classList.remove('is-ok');box.classList.add('is-bad');setTimeout(()=>box.classList.remove('is-bad'),500);}}else status.textContent=code.length+' / 6 digits';});
   inp.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!inp.value&&i>0)inputs[i-1].focus();});});}
 if(id==='c16'){const prev=q('[data-color-preview]'),hex=q('[data-color-hex]'),status=q('[data-color-status]');
  const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2];};
  const pick=h=>{prev.style.background=h;hex.textContent=h.toUpperCase();const ratio=(lum('#f3f1ea')+.05)/(lum(h)+.05);status.textContent='Contrast vs paper '+ratio.toFixed(2)+':1 · AA '+(ratio>=4.5?'✓':'✗')+' · AAA '+(ratio>=7?'✓':'✗');qa('[data-color]').forEach(b=>b.classList.toggle('is-on',b.dataset.color===h));};
  qa('[data-color]').forEach(b=>b.addEventListener('click',()=>pick(b.dataset.color)));pick('#2f5bff');}
 if(id==='c17'){const pill=q('[data-hotkey]'),status=q('[data-hotkey-status]');let recording=false;
  pill.addEventListener('click',()=>{recording=true;pill.textContent='Press keys…';pill.classList.add('is-recording');pill.focus();});
  pill.addEventListener('keydown',e=>{if(!recording)return;e.preventDefault();if(['Shift','Control','Alt','Meta'].includes(e.key))return;
   const parts=[];if(e.metaKey)parts.push('⌘');if(e.ctrlKey)parts.push('Ctrl');if(e.altKey)parts.push('Alt');if(e.shiftKey)parts.push('Shift');parts.push(e.key.length===1?e.key.toUpperCase():e.key);
   pill.textContent=parts.join(' + ');status.textContent='Recorded · click to re-record';recording=false;pill.classList.remove('is-recording');});}
 if(id==='c18'){const b=q('[data-hold]'),label=q('[data-hold-label]'),status=q('[data-hold-status]');let timer=0,done=false;
  const start=e=>{if(done)return;e.preventDefault();b.classList.add('is-holding');timer=setTimeout(()=>{done=true;b.classList.add('is-done');label.textContent='Deleted ✓';status.textContent='Confirmed after 1.5s hold';},1500);};
  const cancel=()=>{if(done)return;clearTimeout(timer);b.classList.remove('is-holding');};
  b.addEventListener('pointerdown',start);b.addEventListener('pointerup',cancel);b.addEventListener('pointerleave',cancel);b.addEventListener('pointercancel',cancel);}
 if(id==='c19'){const track=q('[data-seg]'),ind=q('.cmp-seg-ind'),status=q('[data-seg-status]'),btns=qa('[data-seg] button');
  const move=b=>{ind.style.width=b.offsetWidth+'px';ind.style.transform='translateX('+b.offsetLeft+'px)';btns.forEach(x=>x.classList.toggle('is-on',x===b));status.textContent=b.textContent+' view';};
  btns.forEach(b=>b.addEventListener('click',()=>move(b)));requestAnimationFrame(()=>move(btns[1]));}
 if(id==='c20'){const track=q('[data-time-track]'),fill=q('.cmp-time-fill'),label=q('[data-time-label]'),status=q('[data-time-status]');let start=9,end=17;
  const fmt=h=>String(Math.floor(h)).padStart(2,'0')+':'+(h%1?'30':'00');
  const render=()=>{fill.style.left=(start/24*100)+'%';fill.style.width=((end-start)/24*100)+'%';q('[data-time-handle="start"]').style.left=(start/24*100)+'%';q('[data-time-handle="end"]').style.left=(end/24*100)+'%';label.textContent=fmt(start)+' – '+fmt(end);status.textContent=(end-start)+' hours';};render();
  qa('[data-time-handle]').forEach(h=>{let drag=false;h.addEventListener('pointerdown',e=>{drag=true;h.setPointerCapture?.(e.pointerId);e.preventDefault();});
   h.addEventListener('pointermove',e=>{if(!drag)return;const r=track.getBoundingClientRect();let hour=Math.round(((e.clientX-r.left)/r.width*24)*2)/2;hour=Math.max(0,Math.min(24,hour));
    if(h.dataset.timeHandle==='start')start=Math.min(hour,end-1);else end=Math.max(hour,start+1);render();});
   h.addEventListener('pointerup',()=>drag=false);});}
 if(id==='c21'){const input=q('[data-cmd-input]'),list=q('[data-cmd-list]'),status=q('[data-cmd-status]');
  const cmds=[['Navigation','Open Animation'],['Navigation','Open Components'],['Navigation','Open Icons'],['Actions','Copy brief'],['Actions','Toggle theme'],['Actions','Replay intro']];
  let active=0,shown=cmds;
  const render=()=>{list.innerHTML=shown.length?shown.map((c,i)=>`<button type="button" class="cmp-cmd-item ${i===active?'is-active':''}" data-cmd-run="${c[1]}"><span>${c[0]}</span>${c[1]}</button>`).join(''):'<p class="cmp-cmd-empty">No commands</p>';
   list.querySelectorAll('[data-cmd-run]').forEach(b=>b.addEventListener('click',()=>status.textContent='Ran: '+b.dataset.cmdRun));};
  input.addEventListener('input',()=>{const t=input.value.toLowerCase();shown=cmds.filter(c=>(c[0]+' '+c[1]).toLowerCase().includes(t));active=0;render();});
  input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){active=Math.min(shown.length-1,active+1);render();e.preventDefault();}if(e.key==='ArrowUp'){active=Math.max(0,active-1);render();e.preventDefault();}
   if(e.key==='Enter'&&shown[active])status.textContent='Ran: '+shown[active][1];});
  render();}
 if(id==='c22'){const status=q('[data-crumb-status]');qa('[data-crumb]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const seg=b.closest('.cmp-crumb-seg'),was=seg.classList.contains('is-open');qa('.cmp-crumb-seg').forEach(s=>s.classList.remove('is-open'));seg.classList.toggle('is-open',!was);}));
  qa('[data-crumb-item]').forEach(b=>b.addEventListener('click',()=>{status.textContent='Jumped to '+b.textContent;qa('.cmp-crumb-seg').forEach(s=>s.classList.remove('is-open'));}));}
 if(id==='c23'){const main=q('[data-fab]'),status=q('[data-fab-status]');main.addEventListener('click',()=>{const on=box.classList.toggle('is-open');main.setAttribute('aria-expanded',String(on));main.textContent=on?'×':'+';});
  qa('[data-fab-action]').forEach(b=>b.addEventListener('click',()=>{status.textContent=b.dataset.fabAction+' selected';box.classList.remove('is-open');main.textContent='+';}));}
 if(id==='c24'){const canvas=q('[data-ctx]'),menu=q('[data-ctx-menu]'),status=q('[data-ctx-status]');
  const open=(x,y)=>{menu.hidden=false;const r=canvas.getBoundingClientRect();menu.style.left=Math.min(x-r.left,r.width-190)+'px';menu.style.top=Math.min(y-r.top,r.height-170)+'px';};
  canvas.addEventListener('contextmenu',e=>{e.preventDefault();open(e.clientX,e.clientY);});
  canvas.addEventListener('click',e=>{if(e.target===canvas||e.target.tagName==='SPAN'&&e.target.parentElement===canvas){const r=canvas.getBoundingClientRect();open(r.left+40,r.top+36);}});
  qa('[data-ctx-item]').forEach(b=>b.addEventListener('click',()=>{status.textContent=b.dataset.ctxItem+' chosen';menu.hidden=true;}));}
 if(id==='c25'){let step=0;const steps=qa('.cmp-step'),fill=q('.cmp-steps-line b');
  const render=()=>{steps.forEach((s,i)=>s.classList.toggle('is-on',i<=step));fill.style.height=(step/(steps.length-1)*100)+'%';};render();
  qa('[data-step]').forEach(b=>b.addEventListener('click',()=>{step=Math.max(0,Math.min(steps.length-1,step+Number(b.dataset.step)));render();}));}
 if(id==='c26'){const panes=q('[data-split]'),handle=q('[data-split-handle]'),status=q('[data-split-status]');let ratio=60;
  const render=()=>{panes.style.setProperty('--split',ratio+'%');q('[data-split-a]').textContent=Math.round(ratio)+'%';q('[data-split-b]').textContent=Math.round(100-ratio)+'%';status.textContent=Math.round(ratio)+' / '+Math.round(100-ratio)+' · drag the hairline';};render();
  let drag=false;handle.addEventListener('pointerdown',e=>{drag=true;handle.setPointerCapture?.(e.pointerId);e.preventDefault();});
  handle.addEventListener('pointermove',e=>{if(!drag)return;const r=panes.getBoundingClientRect();ratio=Math.max(22,Math.min(78,(e.clientX-r.left)/r.width*100));render();});
  handle.addEventListener('pointerup',()=>drag=false);}
 if(id==='c27'){const icons=qa('[data-dock-icon]');q('[data-dock]').addEventListener('pointermove',e=>{icons.forEach(ic=>{const r=ic.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));const s=1+Math.max(0,1-d/110)*.85;ic.style.transform=`translateY(${-(s-1)*14}px) scale(${s})`;});});
  q('[data-dock]').addEventListener('pointerleave',()=>icons.forEach(ic=>ic.style.transform=''));}
 if(id==='c28'){const art=q('[data-toc-article]'),ring=q('[data-toc-ring]'),label=q('[data-toc-label]'),secs=qa('[data-toc-sec]');
  const sync=()=>{const max=art.scrollHeight-art.clientHeight,p=max>0?art.scrollTop/max:0;ring.style.strokeDashoffset=String(94.2*(1-p));
   let current=secs[0].dataset.tocSec;secs.forEach(s=>{if(s.offsetTop-art.offsetTop<=art.scrollTop+30)current=s.dataset.tocSec;});label.textContent=current;};
  art.addEventListener('scroll',sync,{passive:true});sync();}
 if(id==='c29'){const stack=q('[data-toast-stack]');stack.addEventListener('click',e=>{if(e.target.closest('[data-toast-close]'))return;stack.classList.toggle('is-fanned');});
  qa('[data-toast-close]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();b.closest('.cmp-toast').classList.add('is-gone');setTimeout(()=>b.closest('.cmp-toast').remove(),300);}));}
 if(id==='c30'){const sheet=q('[data-drawer]'),grab=q('[data-drawer-grab]');
  q('[data-drawer-open]').addEventListener('click',()=>sheet.classList.add('is-open'));
  q('[data-drawer-close]').addEventListener('click',()=>sheet.classList.remove('is-open'));
  let drag=false,sy=0,dy=0;grab.addEventListener('pointerdown',e=>{drag=true;sy=e.clientY;dy=0;grab.setPointerCapture?.(e.pointerId);e.preventDefault();});
  grab.addEventListener('pointermove',e=>{if(!drag)return;dy=Math.max(0,e.clientY-sy);sheet.style.transform=`translateY(${dy}px)`;});
  grab.addEventListener('pointerup',()=>{drag=false;sheet.style.transform='';if(dy>64)sheet.classList.remove('is-open');});}
}

function initStage(root){
 if(!root)return;
 initReceipt(root);initIndex(root);initTicket(root);initClock(root);initNote(root);initGeneric(root);
}
document.querySelectorAll('[data-component-stage]').forEach(initStage);

function openFull(x){
 document.querySelector('.cmp-full')?.remove();
 const wrap=document.createElement('div');wrap.className='cmp-full';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label',x.title+' full preview');
 wrap.innerHTML=stage(x,'cmp-stage--full')+'<button type="button" class="cmp-close">Close ×</button>';
 document.body.append(wrap);document.body.style.overflow='hidden';initStage(wrap);
 const closeBtn=wrap.querySelector('.cmp-close');closeBtn.focus();
 let closed=false;
 const close=()=>{if(closed)return;closed=true;wrap.querySelector('[data-clock]')?._stopClock?.();wrap.classList.add('is-leaving');setTimeout(()=>{wrap.remove();document.body.style.overflow='';},200);removeEventListener('keydown',keys);};
 const keys=e=>{if(e.key==='Escape')close();};
 addEventListener('keydown',keys);closeBtn.addEventListener('click',close);
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-component-try]');if(!btn)return;
 e.preventDefault();e.stopPropagation();
 const x=ITEMS.find(i=>i.id===btn.dataset.componentTry);if(x)openFull(x);
});
})();
