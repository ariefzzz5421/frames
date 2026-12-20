/* Frontend Frames Animation — A1-A50. */
(function(){
'use strict';
const ITEMS=[
 {id:'a1',code:'A1',title:'Slot Machine Odometer',slug:'slot-machine-odometer',cat:'Typography',tags:['odometer','digits','mechanical'],fpsTarget:60,dur:1.15,ease:'cubic-bezier(.16,1,.3,1)',summary:'Mechanical digit and word reels roll vertically, overshoot a hair, then lock into the next value.',how:'Give every reel a fixed-height window and a translated strip; stagger columns by 70ms and transition transform only. Click the stage to roll the next value.'},
 {id:'a2',code:'A2',title:'Character Scramble Decode',slug:'character-scramble-decode',cat:'Typography',tags:['scramble','decode','text'],fpsTarget:60,dur:1.25,ease:'steps(1,end)',summary:'Symbols churn inside each character slot, then lock left-to-right into the decoded word.',how:'Keep the final string in a data attribute, scramble only unresolved slots on a 42ms tick, and resolve one character every two ticks. Click to decode again.'},
 {id:'a3',code:'A3',title:'Variable Weight Wave',slug:'variable-weight-wave',cat:'Typography',tags:['variable-font','wave','pointer'],fpsTarget:60,dur:2.2,ease:'cubic-bezier(.37,0,.63,1)',summary:'A line of type ripples from light to black as a weight wave travels across its characters.',how:'Split the line into character spans, phase each weight with a negative animation delay, and let pointer proximity locally raise the weight. Move across the stage to conduct it.'},
 {id:'a4',code:'A4',title:'Ink Bleed Reveal',slug:'ink-bleed-reveal',cat:'Typography',tags:['ink','svg-filter','reveal'],fpsTarget:60,dur:1.6,ease:'cubic-bezier(.22,1,.36,1)',summary:'A heading soaks into paper through an SVG blur-and-threshold filter, then sharpens into print.',how:'Run the heading through feGaussianBlur plus a contrast alpha threshold, animate blur down and opacity up, and remove the filter once settled so text stays crisp.'},
 {id:'a5',code:'A5',title:'Marquee Velocity Skew',slug:'marquee-velocity-skew',cat:'Motion',tags:['marquee','velocity','skew','drag'],fpsTarget:60,dur:2.4,ease:'linear',summary:'An endless editorial marquee leans and accelerates with drag velocity, then relaxes back to cruise.',how:'Duplicate the track for a seamless -50% loop, map pointer velocity to skewX and playbackRate, and ease both back to rest on release. Drag the stage to throw it.'} ,
 {id:'a6',code:'A6',title:'Split-Flap Departure',slug:'split-flap-departure',cat:'Typography',tags:['split-flap','board','flip'],fpsTarget:60,dur:1.8,ease:'cubic-bezier(.2,.8,.3,1)',summary:'Airport split-flap characters flip mechanically top-to-bottom until the board settles on its destination.',how:'Split each cell at the hinge line, flip the top half with rotateX and a darkening shade, and stagger cells left-to-right.'},
 {id:'a7',code:'A7',title:'Masked Line Curtain',slug:'masked-line-curtain',cat:'Typography',tags:['mask','lines','stagger'],fpsTarget:60,dur:1.4,ease:'cubic-bezier(.22,1,.36,1)',summary:'Editorial lines slide up from invisible clip masks with a tight stagger, like type rising off the page.',how:'Wrap each line in an overflow-hidden mask, translate the inner line 110% down, then release with 90ms stagger.'},
 {id:'a8',code:'A8',title:'Typewriter Caret Correction',slug:'typewriter-caret-correction',cat:'Typography',tags:['typewriter','caret','typing'],fpsTarget:60,dur:3.2,ease:'steps(1,end)',summary:'A natural typing loop with a typo, a backspace pause, and the corrected word landing clean.',how:'Drive characters from a timed script of type, pause, delete, retype; keep a blinking caret pinned to the text end.'},
 {id:'a9',code:'A9',title:'Circular Text Orbit',slug:'circular-text-orbit',cat:'Typography',tags:['orbit','circular-text','rotate'],fpsTarget:60,dur:2.4,ease:'linear',summary:'A short phrase orbits in a ring around a central mark and eases to a near-stop on hover.',how:'Place text on an SVG textPath circle, rotate the ring with transform only, and slow it via playbackRate on hover.'},
 {id:'a10',code:'A10',title:'Editorial Underline Draw',slug:'editorial-underline-draw',cat:'Typography',tags:['underline','svg','hover'],fpsTarget:60,dur:0.9,ease:'cubic-bezier(.65,0,.35,1)',summary:'A hand-drawn calligraphy underline sweeps left-to-right under editorial links on hover.',how:'Draw an SVG path with stroke-dashoffset, vary stroke width feel with a tapered path, and reverse on leave. Hover the links.'},
 {id:'a11',code:'A11',title:'Magnetic Button Pull',slug:'magnetic-button-pull',cat:'Pointer',tags:['magnetic','spring','pointer'],fpsTarget:60,dur:1.2,ease:'cubic-bezier(.22,1,.36,1)',summary:'The button and its inner label are gently pulled toward the cursor, then spring back home.',how:'Map pointer offset from center to a damped translate, move the label at a deeper factor, and spring both back on leave. Move near the button.'},
 {id:'a12',code:'A12',title:'Spotlight Card Border',slug:'spotlight-card-border',cat:'Pointer',tags:['spotlight','border','glow'],fpsTarget:60,dur:1.2,ease:'ease-out',summary:'A crisp radial glow tracks the pointer along a dark card 1px border, lighting only the nearest edge.',how:'Feed pointer coordinates into CSS variables and paint a radial-gradient masked to the border box. Move across the card.'},
 {id:'a13',code:'A13',title:'Elastic Rubber Band',slug:'elastic-rubber-band',cat:'Pointer',tags:['elastic','svg','drag'],fpsTarget:60,dur:1.4,ease:'cubic-bezier(.34,1.56,.64,1)',summary:'An SVG cord curves elastically toward the pointer and vibrates straight when released.',how:'Redraw a quadratic path control point from the pointer, then animate damped sine offsets back to straight. Drag the cord.'},
 {id:'a14',code:'A14',title:'Inertia Card Tilt 3D',slug:'inertia-card-tilt-3d',cat:'Pointer',tags:['tilt','3d','glare'],fpsTarget:60,dur:1.2,ease:'cubic-bezier(.22,1,.36,1)',summary:'A perspective card tilts smoothly toward the pointer with a subtle travelling light glare.',how:'Convert pointer position to rotateX/rotateY with lerp smoothing and move a glare gradient opposite the tilt. Move across the card.'},
 {id:'a15',code:'A15',title:'Cursor Trail Stamps',slug:'cursor-trail-stamps',cat:'Pointer',tags:['trail','stamps','pointer'],fpsTarget:60,dur:1.6,ease:'ease-out',summary:'The pointer leaves a fading sequence of mini editorial shapes and stamps inside the frame.',how:'Spawn capped stamp nodes at throttled pointer positions, rotate and shrink them out, and remove on animation end. Move inside the frame.'},
 {id:'a16',code:'A16',title:'Gravity Badge Drop',slug:'gravity-badge-drop',cat:'Physics',tags:['gravity','bounce','badges'],fpsTarget:60,dur:2.0,ease:'cubic-bezier(.28,.84,.42,1)',summary:'Pill badges fall from the top, bounce softly off the floor, and settle in a tidy stack.',how:'Animate translateY with squash at impact keyframes, stagger drops, and rest each badge on the floor line.'},
 {id:'a17',code:'A17',title:'Spring Follow Follower',slug:'spring-follow-follower',cat:'Pointer',tags:['spring','follower','dots'],fpsTarget:60,dur:1.6,ease:'cubic-bezier(.22,1,.36,1)',summary:'Three indicator dots trail the cursor with staggered spring damping, like a comet with manners.',how:'Lerp each dot toward the previous one every frame with decreasing stiffness. Move inside the frame.'},
 {id:'a18',code:'A18',title:'Hover Accordion Fan',slug:'hover-accordion-fan',cat:'Layout',tags:['accordion','fan','hover'],fpsTarget:60,dur:1.0,ease:'cubic-bezier(.22,1,.36,1)',summary:'Narrow vertical strips expand smoothly like a folding fan when hovered or tapped.',how:'Animate flex-grow on the active strip only, keep labels rotated until expanded, and ease with a long cubic curve. Hover the strips.'},
 {id:'a19',code:'A19',title:'Repel Dot Matrix',slug:'repel-dot-matrix',cat:'Pointer',tags:['dots','repel','grid'],fpsTarget:60,dur:1.4,ease:'ease-out',summary:'A static dot grid parts into a circular void around the cursor, then heals behind it.',how:'Push each dot away along its vector from the pointer with distance falloff, transform only. Move across the grid.'},
 {id:'a20',code:'A20',title:'Draggable Snap Puck',slug:'draggable-snap-puck',cat:'Physics',tags:['drag','puck','friction'],fpsTarget:60,dur:2.0,ease:'cubic-bezier(.22,1,.36,1)',summary:'A touchable puck you can fling inside the canvas, bouncing off walls with real friction.',how:'Track pointer velocity on release, integrate position per frame, reflect on walls, and decay velocity. Drag and throw the puck.'},
 {id:'a21',code:'A21',title:'Shared Element Expand',slug:'shared-element-expand',cat:'Layout',tags:['shared-element','expand','flip'],fpsTarget:60,dur:1.1,ease:'cubic-bezier(.22,1,.36,1)',summary:'A compact grid card expands seamlessly into a full preview view with no cut or jump.',how:'Animate the same element from grid cell to stage size with transform and border-radius, revealing detail mid-flight. Tap the card.'},
 {id:'a22',code:'A22',title:'Liquid Blob Morph',slug:'liquid-blob-morph',cat:'Ambient',tags:['blob','morph','organic'],fpsTarget:60,dur:2.6,ease:'cubic-bezier(.37,0,.63,1)',summary:'An organic blob gently morphs its contours behind a clean focal mark.',how:'Morph border-radius percentages between asymmetric states on a slow alternate loop, transform scale for breathing.'},
 {id:'a23',code:'A23',title:'Accordion Height Auto',slug:'accordion-height-auto',cat:'Layout',tags:['accordion','height','toggle'],fpsTarget:60,dur:0.8,ease:'cubic-bezier(.22,1,.36,1)',summary:'A collapsible panel animates smoothly between collapsed and its natural content height.',how:'Use the grid-template-rows 0fr to 1fr technique so height animates to auto without measuring. Tap the header.'},
 {id:'a24',code:'A24',title:'Card Flip Perspective',slug:'card-flip-perspective',cat:'Layout',tags:['flip','3d','card'],fpsTarget:60,dur:0.9,ease:'cubic-bezier(.2,.8,.3,1)',summary:'A two-sided card executes a crisp 180 degree Y-axis flip with a shifting mid-turn shadow.',how:'Preserve-3d inner wrapper, backface-hidden faces, and scale the floor shadow at the halfway point. Tap the card.'},
 {id:'a25',code:'A25',title:'Iris Circle Reveal',slug:'iris-circle-reveal',cat:'Transition',tags:['iris','clip-path','theme'],fpsTarget:60,dur:1.1,ease:'cubic-bezier(.65,0,.35,1)',summary:'A theme switch expands as a circular clip-path wave from the exact click point.',how:'Set clip-path circle at the pointer origin and expand radius past the farthest corner. Tap anywhere on the stage.'},
 {id:'a26',code:'A26',title:'Shutter Blade Wipe',slug:'shutter-blade-wipe',cat:'Transition',tags:['shutter','blades','wipe'],fpsTarget:60,dur:1.5,ease:'cubic-bezier(.76,0,.24,1)',summary:'Six staggered camera-shutter blades wipe across the frame to reveal the next slide.',how:'Translate six full-height blades in sequence with 60ms stagger, hold, then wipe back for the loop.'},
 {id:'a27',code:'A27',title:'Paper Fold Unroll',slug:'paper-fold-unroll',cat:'Layout',tags:['fold','paper','list'],fpsTarget:60,dur:1.6,ease:'cubic-bezier(.22,1,.36,1)',summary:'A list panel unfolds downward like a creased accordion brochure, panel by panel.',how:'Rotate each row from -88 degrees around its top edge with alternating shade, staggered down the list.'},
 {id:'a28',code:'A28',title:'Icon State Morph',slug:'icon-state-morph',cat:'Icon',tags:['icon','morph','toggle'],fpsTarget:60,dur:0.8,ease:'cubic-bezier(.65,0,.35,1)',summary:'One SVG icon morphs smoothly between Menu and Close, Play and Pause, Sun and Moon.',how:'Animate shared strokes between states with transform and dash offsets so lines travel instead of swapping. Tap the icon.'},
 {id:'a29',code:'A29',title:'Stacked Modal Depth',slug:'stacked-modal-depth',cat:'Layout',tags:['modal','depth','stack'],fpsTarget:60,dur:1.0,ease:'cubic-bezier(.22,1,.36,1)',summary:'Opening a nested modal scales down and dims the layer beneath, building real depth.',how:'Scale the parent modal to .92 with a dim overlay while the child rises; reverse on close. Tap to nest.'},
 {id:'a30',code:'A30',title:'Pill To Modal Morph',slug:'pill-to-modal-morph',cat:'Layout',tags:['pill','modal','morph'],fpsTarget:60,dur:1.0,ease:'cubic-bezier(.22,1,.36,1)',summary:'A small Feedback pill expands directly in place into a full form card.',how:'Animate width, height, and radius from pill to card while fading fields in after the shell settles. Tap the pill.'},
 {id:'a31',code:'A31',title:'Radar Sonar Sweep',slug:'radar-sonar-sweep',cat:'Ambient',tags:['radar','sonar','sweep','blips'],fpsTarget:60,dur:3.4,ease:'linear',summary:'A rotating radar sweep illuminates blips as it passes, each contact fading until the next pass.',how:'Paint rings and cross axes with layered gradients, rotate a conic-gradient sweep, and phase each blip pulse to the sweep period. Tap the scope to ping.'},
 {id:'a32',code:'A32',title:'Isometric Cube Wave',slug:'isometric-cube-wave',cat:'Ambient',tags:['isometric','cubes','sine','grid'],fpsTarget:60,dur:1.7,ease:'cubic-bezier(.37,0,.63,1)',summary:'A grid of isometric cubes rises and falls in a travelling sine wave across rows and columns.',how:'Clip each cube to a hexagon with three gradient faces, then offset a translateY wave by row plus column so the crest travels diagonally.'},
 {id:'a33',code:'A33',title:'ASCII Noise Field',slug:'ascii-noise-field',cat:'Ambient',tags:['ascii','noise','ripple','text'],fpsTarget:60,dur:2.4,ease:'steps(1,end)',summary:'A live ASCII field ripples outward, characters thickening where the wave crest passes.',how:'Sample a sine of distance minus time per cell, map the value to a density ramp of glyphs, and redraw the pre block on a short tick. Tap to ripple again.'},
 {id:'a34',code:'A34',title:'Blueprint Crosshair Track',slug:'blueprint-crosshair-track',cat:'Pointer',tags:['blueprint','crosshair','coordinates','pointer'],fpsTarget:60,dur:1.2,ease:'ease-out',summary:'Full-height X and Y crosshairs track the pointer over a blueprint grid with a live coordinate readout.',how:'Feed pointer position into CSS variables that place both hairlines and the target ring, and print rounded coordinates in the corner chip. Move or drag inside.'},
 {id:'a35',code:'A35',title:'Audio Bars Synth',slug:'audio-bars-synth',cat:'Ambient',tags:['audio','bars','equalizer','peak'],fpsTarget:60,dur:1.4,ease:'cubic-bezier(.37,0,.63,1)',summary:'Sixteen synth bars dance at staggered tempos while peak dots hover and fall above each column.',how:'Give every bar its own height, duration, and negative delay; scaleY from the baseline and bob a peak dot on the same clock. Tap pause to mute the dance.'},
 {id:'a36',code:'A36',title:'Concentric Ring Pulse',slug:'concentric-ring-pulse',cat:'Ambient',tags:['rings','pulse','breathing','halo'],fpsTarget:60,dur:2.9,ease:'cubic-bezier(.37,0,.63,1)',summary:'Concentric rings breathe outward in sequence from a cobalt core, like a calm sonar heartbeat.',how:'Nest bordered circles with increasing inset, stagger one scale-and-opacity breath per ring, and spawn a halo on tap.'},
 {id:'a37',code:'A37',title:'Matrix Pixel Ripple',slug:'matrix-pixel-ripple',cat:'Pointer',tags:['matrix','pixels','ripple','click'],fpsTarget:60,dur:1.4,ease:'cubic-bezier(.22,1,.36,1)',summary:'Tapping any cell sends a ripple through the pixel matrix, each ring lighting a beat after the last.',how:'On click, measure every cell distance from the tapped cell, store it as a delay variable, and replay one scale-and-glow keyframe across the grid.'},
 {id:'a38',code:'A38',title:'Orbital Path Nodes',slug:'orbital-path-nodes',cat:'Ambient',tags:['orbit','satellites','ellipse','depth'],fpsTarget:60,dur:3.2,ease:'linear',summary:'Three satellites ride tilted elliptical orbits, swelling as they swing in front and shrinking behind.',how:'Place each satellite on an offset-path ellipse inside a tilted wrapper, and sync a scale-and-opacity depth cycle to the same period. Tap to pause the system.'},
 {id:'a39',code:'A39',title:'Scanline CRT Shimmer',slug:'scanline-crt-shimmer',cat:'Ambient',tags:['crt','scanlines','sheen','dark-card'],fpsTarget:60,dur:3.6,ease:'cubic-bezier(.65,0,.35,1)',summary:'A dark CRT card hums with scanlines while a diagonal sheen sweeps the glass.',how:'Layer a repeating-linear-gradient for scanlines, translate a rotated sheen band across on a loop, and flicker the title a single frame. Tap to power down.'},
 {id:'a40',code:'A40',title:'Gradient Mesh Drift',slug:'gradient-mesh-drift',cat:'Ambient',tags:['gradient-mesh','drift','parallax','pointer'],fpsTarget:60,dur:3.0,ease:'cubic-bezier(.37,0,.63,1)',summary:'Cobalt and cream mesh nodes drift slowly behind the headline and lean with the pointer.',how:'Build each node from a soft radial gradient, drift it on a long alternate loop, and parallax the wrappers at different depths from pointer position.'},
 {id:'a41',code:'A41',title:'Confetti Minimal Burst',slug:'confetti-minimal-burst',cat:'Feedback',tags:['confetti','burst','celebration','click'],fpsTarget:60,dur:1.0,ease:'cubic-bezier(.16,1,.3,1)',summary:'A restrained monochrome-and-cobalt geometric burst fires from the tap point and settles clean.',how:'Spawn capped geometric pieces with random angle, distance, and spin variables, animate transform and opacity only, and remove each piece on animation end.'},
 {id:'a42',code:'A42',title:'Checkbox Spring Stroke',slug:'checkbox-spring-stroke',cat:'Feedback',tags:['checkbox','spring','check','stroke'],fpsTarget:60,dur:0.8,ease:'cubic-bezier(.34,1.56,.64,1)',summary:'The checkbox springs with a squash-and-stretch bounce while the check stroke draws itself in.',how:'Toggle a class that fills the box, runs a damped scale keyframe, and draws the check via stroke-dashoffset a beat later. Tap any row.'},
 {id:'a43',code:'A43',title:'Error Shake Damped',slug:'error-shake-damped',cat:'Feedback',tags:['error','shake','validation','form'],fpsTarget:60,dur:0.9,ease:'cubic-bezier(.36,.07,.19,.97)',summary:'An invalid field shakes with damped oscillation, each swing smaller until it settles on the error.',how:'Replay a decaying translateX keyframe, tint the border, and reveal the message; typing a valid value clears the state. Tap Validate to shake again.'},
 {id:'a44',code:'A44',title:'Scroll Parallax Layers',slug:'scroll-parallax-layers',cat:'Scroll',tags:['scroll','parallax','layers','depth'],fpsTarget:60,dur:1.6,ease:'ease-out',summary:'Three layers drift at different speeds inside a scrollable stage, cards floating over orbs and rings.',how:'Read the inner container scrollTop into a CSS variable and translate background, mid, and foreground layers by different negative factors. Scroll inside the stage.'},
 {id:'a45',code:'A45',title:'Progress Path Drawing',slug:'progress-path-drawing',cat:'Scroll',tags:['scroll','svg-path','progress','drawing'],fpsTarget:60,dur:2.2,ease:'cubic-bezier(.65,0,.35,1)',summary:'A winding SVG path draws itself in exact sync with the container scroll, dot riding the tip.',how:'Measure the path length once, map scroll fraction to stroke-dashoffset, and move the tip dot with getPointAtLength. Scroll inside the stage.'},
 {id:'a46',code:'A46',title:'Success Pulse Halo',slug:'success-pulse-halo',cat:'Feedback',tags:['success','save','halo','check'],fpsTarget:60,dur:1.2,ease:'cubic-bezier(.34,1.56,.64,1)',summary:'Save flips to a drawn check while twin halos pulse outward from the button and fade.',how:'Swap label and fill on success, draw the check stroke, and expand two ring copies with a stagger before resetting. Tap Save.'},
 {id:'a47',code:'A47',title:'Skeleton Diagonal Shimmer',slug:'skeleton-diagonal-shimmer',cat:'Layout',tags:['skeleton','shimmer','loading','editorial'],fpsTarget:60,dur:1.9,ease:'cubic-bezier(.65,0,.35,1)',summary:'An editorial skeleton card shimmers diagonally, then crossfades into the loaded story.',how:'Build avatar, lines, and image block from muted shapes, sweep a rotated sheen band, and fade the real content over the ghost. Tap to toggle loaded.'},
 {id:'a48',code:'A48',title:'Notification Bell Swing',slug:'notification-bell-swing',cat:'Icon',tags:['bell','notification','pendulum','badge'],fpsTarget:60,dur:1.45,ease:'cubic-bezier(.36,.07,.19,.97)',summary:'The bell swings like a damped pendulum from its crown while the badge pops with each new alert.',how:'Set transform-origin at the bell crown, decay the rotate keyframes swing by swing, and pop the count badge on the first beat. Tap the bell.'},
 {id:'a49',code:'A49',title:'Battery Charge Flow',slug:'battery-charge-flow',cat:'Feedback',tags:['battery','charge','progress','pulse'],fpsTarget:60,dur:2.4,ease:'ease-out',summary:'The battery fills with a pulsing cobalt flow, percentage counting up to a glowing full charge.',how:'Drive fill width and the counter from one eased value, pulse brightness while charging, and glow the shell at one hundred percent. Tap to recharge.'},
 {id:'a50',code:'A50',title:'Page Turn Corner Peek',slug:'page-turn-corner-peek',cat:'Layout',tags:['page-turn','corner','peek','hover'],fpsTarget:60,dur:1.0,ease:'cubic-bezier(.22,1,.36,1)',summary:'The page corner lifts on hover and folds further on tap, peeking at the next page beneath.',how:'Clip a gradient fold triangle into the corner, grow it on hover and again on toggle, and fade the hidden next-page note in under the fold.'}
];
const esc=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const briefFor=x=>`# ${x.title} — Animation Study

### Project Config
- **Site / Brand Name:** [YOUR_SITE_NAME]
- **Logo / Wordmark:** [YOUR_SVG_LOGO_OR_TEXT_MARK]
- **Theme Tokens:** BG [#YOUR_BG], Surface [#YOUR_SURFACE], Text [#YOUR_TEXT], Accent [#YOUR_ACCENT]
- **Trigger:** [on load / in view / hover / click / drag]

## Mechanic
${x.summary}
${x.how}

## Timing
- Duration: ${x.dur.toFixed(2)}s
- Easing: ${x.ease}
- Category: Animation · ${x.cat}
- Target: ${x.fpsTarget} FPS, transform/opacity/filter only

## Implementation rules
- Keep the settled state fully readable; the animation is an entrance, never a gate.
- Animate transform, opacity, font-variation-settings, and filter only. Do not animate layout properties.
- Let the motion finish and hold the settled state before any preview repeat; never restart mid-cycle.
- Respect prefers-reduced-motion by showing the settled state immediately.
- Verify 360px, 390px, tablet, desktop, rapid retrigger, and zero horizontal overflow.`;
const mark='<svg class="anm-mark" viewBox="0 0 36 36" aria-hidden="true"><rect x="3" y="3" width="21" height="21"/><rect x="12" y="12" width="21" height="21"/><rect class="anm-dot" x="15.5" y="15.5" width="5" height="5"/></svg>';
const reel=(cls,items)=>`<span class="anm-reel ${cls}"><span class="anm-reel-strip">${items.map(v=>`<i>${v}</i>`).join('')}</span></span>`;
function art(x){
 switch(x.id){
  case 'a1':return `<div class="anm-scene anm-slot"><p class="anm-eyebrow">A1 · Value roll</p><div class="anm-slot-row" aria-hidden="true">${reel('anm-reel--d','0123456789'.split(''))}${reel('anm-reel--d','0123456789'.split(''))}${reel('anm-reel--d','0123456789'.split(''))}<span class="anm-slot-unit">FPS</span></div><div class="anm-slot-word" aria-hidden="true">${reel('anm-reel--w',['Design','Motion','Frames','Signal'])}</div><button type="button" class="anm-stage-btn" data-anm-roll>Roll next ↻</button></div>`;
  case 'a2':return `<div class="anm-scene anm-scramble"><p class="anm-eyebrow">A2 · Decrypt reveal</p><p class="anm-scramble-word" data-anm-scramble data-final="DECODED" aria-label="Decoded">DECODED</p><p class="anm-scramble-sub">Symbols lock into meaning, one slot at a time.</p><button type="button" class="anm-stage-btn" data-anm-decode>Decode again ↻</button></div>`;
  case 'a3':return `<div class="anm-scene anm-weight"><p class="anm-eyebrow">A3 · Move to conduct</p><p class="anm-weight-word" aria-label="Variable">${'VARIABLE'.split('').map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}</p><p class="anm-weight-scale" aria-hidden="true"><span>100</span><i></i><span>900</span></p></div>`;
  case 'a4':return `<div class="anm-scene anm-ink"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="anm-ink-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur"/><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter></defs></svg><p class="anm-eyebrow">A4 · Print reveal</p><h4 class="anm-ink-title">Ink becomes<br><em>form.</em></h4><p class="anm-ink-sub">Blur, threshold, settle — then remove the filter.</p></div>`;
  case 'a5':return `<div class="anm-scene anm-marquee"><p class="anm-eyebrow">A5 · Drag to throw</p><div class="anm-marquee-viewport"><div class="anm-marquee-track" data-anm-marquee>${'<span>Frontend Frames ✦ Motion ✦ Editorial ✦ </span>'.repeat(4)}</div></div><div class="anm-marquee-viewport anm-marquee-viewport--rev"><div class="anm-marquee-track anm-marquee-track--rev">${'<span>Velocity · Skew · Ease · Repeat · </span>'.repeat(4)}</div></div></div>`;

  case 'a6':{const rows=[['TOKYO','08:40','ON TIME'],['SEOUL','09:15','BOARDING'],['OSLO','10:05','ON TIME']];return `<div class="anm-scene anm-flap"><p class="anm-eyebrow">A6 · Departures</p><div class="anm-flap-board">${rows.map(r=>`<div class="anm-flap-row">${r.map((c,ci)=>`<span class="anm-flap-cell ${ci===2?'is-status':''}">${c.split('').map((ch,i)=>`<i style="--i:${i}">${ch===' '?'&nbsp;':ch}</i>`).join('')}</span>`).join('')}</div>`).join('')}</div></div>`;}
  case 'a7':return `<div class="anm-scene anm-mask"><p class="anm-eyebrow">A7 · Editorial reveal</p><div class="anm-mask-lines">${['Design is the','silent ambassador','of your brand.'].map((l,i)=>`<span class="anm-mask-line"><span style="--i:${i}">${l}</span></span>`).join('')}</div></div>`;
  case 'a8':return `<div class="anm-scene anm-type"><p class="anm-eyebrow">A8 · Drafting</p><p class="anm-type-line"><span data-anm-type></span><i class="anm-caret"></i></p><p class="anm-type-sub">Typo, pause, correction — human typing.</p></div>`;
  case 'a9':return `<div class="anm-scene anm-orbit"><div class="anm-orbit-ring"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="anm-orbit-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#anm-orbit-path">FRONTEND FRAMES · MOTION STUDIES · EST. 2026 · </textPath></text></svg>${mark}</div><p class="anm-eyebrow">A9 · Hover to slow</p></div>`;
  case 'a10':return `<div class="anm-scene anm-underline"><p class="anm-eyebrow">A10 · Hover the links</p>${['Read the issue','Browse the archive','Copy the brief'].map(t=>`<a class="anm-u-link" href="#" onclick="return false">${t}<svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 9 C 50 3, 120 11, 198 5"/></svg></a>`).join('')}</div>`;
  case 'a11':return `<div class="anm-scene anm-magnetic"><p class="anm-eyebrow">A11 · Move near me</p><button type="button" class="anm-magnet-btn" data-anm-magnet><span>Explore →</span></button></div>`;
  case 'a12':return `<div class="anm-scene anm-spot"><div class="anm-spot-card" data-anm-spot><p class="anm-eyebrow">A12 · Spotlight border</p><h4>Light follows<br>the edge.</h4><p>Move across the card.</p></div></div>`;
  case 'a13':return `<div class="anm-scene anm-cord"><p class="anm-eyebrow">A13 · Drag the cord</p><svg class="anm-cord-svg" viewBox="0 0 320 140" aria-hidden="true"><path data-anm-cord d="M10 70 Q 160 70 310 70"/><circle cx="10" cy="70" r="5"/><circle cx="310" cy="70" r="5"/></svg></div>`;
  case 'a14':return `<div class="anm-scene anm-tilt"><div class="anm-tilt-card" data-anm-tilt><i class="anm-glare"></i><p class="anm-eyebrow">A14 · Inertia tilt</p><h4>Depth,<br>measured.</h4><p>Move to tilt · 60 FPS</p></div></div>`;
  case 'a15':return `<div class="anm-scene anm-trail" data-anm-trail><p class="anm-eyebrow">A15 · Move to stamp</p><h4 class="anm-trail-word">Trail</h4></div>`;
  case 'a16':return `<div class="anm-scene anm-gravity"><p class="anm-eyebrow">A16 · Gravity drop</p><div class="anm-gravity-field">${['NEW','60 FPS','COBALT','EDITORIAL','LIVE'].map((t,i)=>`<span class="anm-badge" style="--i:${i};--x:${8+i*18}%">${t}</span>`).join('')}<i class="anm-floor"></i></div></div>`;
  case 'a17':return `<div class="anm-scene anm-follow" data-anm-follow><p class="anm-eyebrow">A17 · Spring follower</p><h4 class="anm-trail-word">Follow</h4>${'<i class="anm-follow-dot"></i>'.repeat(3)}</div>`;
  case 'a18':return `<div class="anm-scene anm-fan"><p class="anm-eyebrow">A18 · Hover the fan</p><div class="anm-fan-row">${[['Saltwake','#eae4d4'],['Lumora','#141a2e'],['Orvante','#d8e2d0'],['Phoenix','#2a1608'],['Runtime','#101820']].map((t,i)=>`<button type="button" class="anm-fan-strip ${i===1?'is-open':''}" style="--bg:${t[1]}"><span>${t[0]}</span></button>`).join('')}</div></div>`;
  case 'a19':return `<div class="anm-scene anm-repel"><p class="anm-eyebrow">A19 · Repel matrix</p><div class="anm-repel-grid" data-anm-repel>${'<i></i>'.repeat(96)}</div></div>`;
  case 'a20':return `<div class="anm-scene anm-puck-scene"><p class="anm-eyebrow">A20 · Drag &amp; throw</p><div class="anm-puck-field" data-anm-puck-field><button type="button" class="anm-puck" data-anm-puck aria-label="Draggable puck"></button></div></div>`;
  case 'a21':return `<div class="anm-scene anm-expand"><p class="anm-eyebrow">A21 · Tap the card</p><div class="anm-expand-grid">${['Saltwake','Lumora','Orvante'].map((t,i)=>`<button type="button" class="anm-expand-card ${i===1?'is-hero':''}" data-anm-expand><b>${t}</b><span>Case study · 0${i+1}</span><em>Full preview, shared element, zero cut.</em></button>`).join('')}</div></div>`;
  case 'a22':return `<div class="anm-scene anm-blob"><div class="anm-blob-shape"></div>${mark}<p class="anm-eyebrow">A22 · Liquid morph</p></div>`;
  case 'a23':return `<div class="anm-scene anm-acc"><p class="anm-eyebrow">A23 · Height auto</p><div class="anm-acc-box"><button type="button" class="anm-acc-head" data-anm-acc aria-expanded="true">What is inside?<span>−</span></button><div class="anm-acc-body"><div><p>Natural content height, animated smoothly with the grid-rows technique — no measuring, no jump.</p></div></div></div></div>`;
  case 'a24':return `<div class="anm-scene anm-flip"><p class="anm-eyebrow">A24 · Tap to flip</p><button type="button" class="anm-flip-card" data-anm-flip><span class="anm-flip-inner"><span class="anm-flip-face is-front"><b>Front</b><small>Issue 001</small></span><span class="anm-flip-face is-back"><b>Back</b><small>Colophon</small></span></span></button><i class="anm-flip-shadow"></i></div>`;
  case 'a25':return `<div class="anm-scene anm-iris" data-anm-iris><div class="anm-iris-layer is-dark"><p class="anm-eyebrow">A25 · Tap anywhere</p><h4>Dark → Light</h4></div><div class="anm-iris-layer is-light"><p class="anm-eyebrow">A25 · Tap anywhere</p><h4>Light → Dark</h4></div></div>`;
  case 'a26':return `<div class="anm-scene anm-blades"><div class="anm-blades-under"><p class="anm-eyebrow">A26 · Shutter wipe</p><h4>Next slide.</h4></div><div class="anm-blades-row">${'<i></i>'.repeat(6)}</div></div>`;
  case 'a27':return `<div class="anm-scene anm-fold"><p class="anm-eyebrow">A27 · Paper fold</p><div class="anm-fold-list">${['Contents','Core Sites','Animation','Loaders','Icons'].map((t,i)=>`<div class="anm-fold-row" style="--i:${i}"><span>0${i+1}</span>${t}</div>`).join('')}</div></div>`;
  case 'a28':return `<div class="anm-scene anm-iconmorph"><p class="anm-eyebrow">A28 · Tap the icon</p><button type="button" class="anm-morph-btn" data-anm-morph data-state="menu" aria-label="Morph icon"><svg viewBox="0 0 48 48" aria-hidden="true"><path class="m-l1" d="M12 16 H36"/><path class="m-l2" d="M12 24 H36"/><path class="m-l3" d="M12 32 H36"/><circle class="m-sun" cx="24" cy="24" r="7"/></svg></button><p class="anm-morph-label" data-anm-morph-label>Menu → Close</p></div>`;
  case 'a29':return `<div class="anm-scene anm-stack"><p class="anm-eyebrow">A29 · Stacked depth</p><div class="anm-stack-wrap" data-anm-stack><div class="anm-modal is-parent"><b>Settings</b><span>Parent layer</span><button type="button" class="anm-stage-btn" data-anm-nest>Open nested</button></div><div class="anm-modal is-child"><b>Confirm</b><span>Nested layer</span><button type="button" class="anm-stage-btn" data-anm-unnest>Close</button></div></div></div>`;
  case 'a30':return `<div class="anm-scene anm-pill"><p class="anm-eyebrow">A30 · Pill to modal</p><div class="anm-pill-box" data-anm-pill><button type="button" class="anm-pill-btn" data-anm-pill-open>Feedback</button><div class="anm-pill-form"><b>Feedback</b><label>Your note<input type="text" placeholder="Make it cool…" aria-label="Feedback note"></label><button type="button" class="anm-stage-btn" data-anm-pill-close>Send ✓</button></div></div></div>`;
  case 'a31':return `<div class="anm-scene anm-radar" data-anm-radar><p class="anm-eyebrow">A31 · Tap to ping</p><div class="anm-radar-scope">${[[68,30,.55],[30,62,1.7],[78,74,2.5],[44,22,.2],[58,84,2.95]].map(b=>`<i class="anm-blip" style="left:${b[0]}%;top:${b[1]}%;--d:${b[2]}s"></i>`).join('')}</div></div>`;
  case 'a32':return `<div class="anm-scene anm-cubes-scene"><p class="anm-eyebrow">A32 · Sine wave grid</p><div class="anm-cubes" aria-hidden="true">${Array.from({length:24},(_,n)=>`<i class="anm-cube" style="--i:${(n%6)+Math.floor(n/6)}"></i>`).join('')}</div></div>`;
  case 'a33':return `<div class="anm-scene anm-ascii" data-anm-ascii-scene><p class="anm-eyebrow">A33 · Tap to ripple</p><pre class="anm-ascii-field" data-anm-ascii aria-hidden="true"></pre></div>`;
  case 'a34':return `<div class="anm-scene anm-blueprint"><p class="anm-eyebrow">A34 · Move to track</p><div class="anm-blue-field" data-anm-blueprint><span class="anm-blue-note">Plan 01</span><i class="anm-blue-x"></i><i class="anm-blue-y"></i><i class="anm-blue-target"></i><span class="anm-blue-coords" data-anm-coords>X 298 · Y 065</span></div></div>`;
  case 'a35':return `<div class="anm-scene anm-audio" data-anm-audio-scene><p class="anm-eyebrow">A35 · Synth bars</p><div class="anm-bars" aria-hidden="true">${[46,72,58,88,64,96,52,80,42,74,92,60,84,50,70,56].map((h,i)=>`<span class="anm-bar" style="--h:${h}%;--i:${i}"><i></i><b></b></span>`).join('')}</div><button type="button" class="anm-stage-btn" data-anm-audio aria-pressed="false">Pause</button></div>`;
  case 'a36':return `<div class="anm-scene anm-rings" data-anm-rings><p class="anm-eyebrow">A36 · Tap to pulse</p><div class="anm-ring-stack">${[0,1,2,3,4].map(i=>`<i class="anm-ring" style="--i:${i}"></i>`).join('')}<i class="anm-ring-core"></i></div></div>`;
  case 'a37':return `<div class="anm-scene anm-pixels-scene"><p class="anm-eyebrow">A37 · Tap a cell</p><div class="anm-pixels" data-anm-pixels>${Array.from({length:60},(_,n)=>`<button type="button" class="anm-pixel ${[4,5,13,16,22,27,32,37,43,46,54,55].includes(n)?'is-on':''}" data-anm-pixel="${n}" aria-label="Pixel ${n+1}"></button>`).join('')}</div></div>`;
  case 'a38':return `<div class="anm-scene anm-orbital" data-anm-orbital><p class="anm-eyebrow">A38 · Tap to pause</p><div class="anm-orbit-system"><i class="anm-orbit-path" style="--tilt:-16deg"></i><i class="anm-orbit-path" style="--tilt:26deg"></i><i class="anm-orbit-path" style="--tilt:52deg"></i><i class="anm-planet"></i><span class="anm-sat" style="--tilt:-16deg;--od:5.2s"><i></i></span><span class="anm-sat is-b" style="--tilt:26deg;--od:7.4s"><i></i></span><span class="anm-sat is-c" style="--tilt:52deg;--od:9.6s"><i></i></span></div></div>`;
  case 'a39':return `<div class="anm-scene anm-crt"><p class="anm-eyebrow">A39 · Tap the screen</p><div class="anm-crt-card" data-anm-crt role="button" tabindex="0" aria-pressed="false"><p class="anm-eyebrow">Channel 60</p><h4>Signal found.</h4><p>Scanlines · Sheen · 60 FPS</p></div></div>`;
  case 'a40':return `<div class="anm-scene anm-mesh" data-anm-mesh>${[16,-12,9,-7].map((d,i)=>`<span class="anm-mesh-node" style="--depth:${d}px;--i:${i}"><i></i></span>`).join('')}<p class="anm-eyebrow">A40 · Move to lean</p><h4>Mesh drift</h4></div>`;
  case 'a41':return `<div class="anm-scene anm-confetti" data-anm-confetti-scene><p class="anm-eyebrow">A41 · Minimal burst</p><h4>Shipped.</h4><button type="button" class="anm-stage-btn" data-anm-confetti>Celebrate</button><div class="anm-confetti-layer" data-anm-confetti-layer></div></div>`;
  case 'a42':return `<div class="anm-scene anm-checks"><p class="anm-eyebrow">A42 · Tap a row</p><div class="anm-check-list">${['Design the frame','Ship the motion','Verify on phone'].map(t=>`<button type="button" class="anm-check-row" data-anm-check aria-pressed="false"><span class="anm-check-box"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5 L10 18 L19.5 6"/></svg></span><span class="anm-check-label">${t}</span></button>`).join('')}</div></div>`;
  case 'a43':return `<div class="anm-scene anm-error"><p class="anm-eyebrow">A43 · Damped shake</p><div class="anm-error-card is-error" data-anm-error-card><label for="anm-error-input-${x.id}">Email address</label><div class="anm-error-row"><input id="anm-error-input-${x.id}" data-anm-error-input type="text" value="frames@" autocomplete="off" aria-label="Email address"><button type="button" data-anm-validate>Validate</button></div><p class="anm-error-msg" data-anm-error-msg>Enter a valid email address.</p></div></div>`;
  case 'a44':return `<div class="anm-scene anm-parallax"><p class="anm-eyebrow">A44 · Scroll inside</p><div class="anm-scroll-wrap"><span class="anm-scroll-chip">Scroll ↓</span><div class="anm-para-scroll" data-anm-para><div class="anm-para-inner"><div class="anm-para-layer is-bg"><i class="anm-para-orb" style="left:6%;top:26px;width:118px;height:118px"></i><i class="anm-para-orb" style="right:4%;top:210px;width:84px;height:84px"></i><i class="anm-para-orb" style="left:38%;top:330px;width:64px;height:64px"></i></div><div class="anm-para-layer is-mid"><i class="anm-para-ring" style="right:12%;top:52px;width:96px;height:96px"></i><i class="anm-para-ring" style="left:8%;top:238px;width:72px;height:72px"></i><i class="anm-para-ring" style="right:30%;top:356px;width:54px;height:54px"></i></div><div class="anm-para-cards">${[['Layer one','Foreground · 01'],['Layer two','Foreground · 02'],['Layer three','Foreground · 03'],['Layer four','Foreground · 04']].map(c=>`<div class="anm-para-card"><span>${c[1]}</span><b>${c[0]}</b></div>`).join('')}</div></div></div></div></div>`;
  case 'a45':return `<div class="anm-scene anm-pathdraw"><p class="anm-eyebrow">A45 · Scroll the path</p><div class="anm-scroll-wrap"><span class="anm-scroll-chip" data-anm-path-pct>0%</span><div class="anm-path-scroll" data-anm-path-scroll><div class="anm-path-inner"><div class="anm-path-rail"><svg viewBox="0 0 76 176" aria-hidden="true"><path class="anm-path-track" d="M38 8 C 64 38, 12 66, 38 96 S 64 148, 38 168"/><path class="anm-path-prog" data-anm-path-prog d="M38 8 C 64 38, 12 66, 38 96 S 64 148, 38 168"/><circle class="anm-path-dot" data-anm-path-dot cx="38" cy="8" r="5"/></svg></div><div class="anm-path-rows">${[['Sketch','Step · 01'],['Build','Step · 02'],['Polish','Step · 03'],['Ship','Step · 04']].map(c=>`<div class="anm-path-row"><span>${c[1]}</span><b>${c[0]}</b></div>`).join('')}</div></div></div></div></div>`;
  case 'a46':return `<div class="anm-scene anm-success" data-anm-success-scene><p class="anm-eyebrow">A46 · Success halo</p><h4>Save the frame</h4><button type="button" class="anm-save-btn" data-anm-save><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5 L10 18 L19.5 6"/></svg><span data-anm-save-label>Save</span><i class="anm-save-halo"></i><i class="anm-save-halo"></i></button></div>`;
  case 'a47':return `<div class="anm-scene anm-skeleton"><p class="anm-eyebrow">A47 · Tap to load</p><div class="anm-skel-card" data-anm-skel role="button" tabindex="0" aria-pressed="false"><div class="anm-skel-ghost"><div class="anm-skel-head"><i class="anm-skel-avatar"></i><div class="anm-skel-lines"><i></i><i></i></div></div><i class="anm-skel-block"></i><div class="anm-skel-lines is-foot"><i></i><i></i></div></div><div class="anm-skel-real"><p class="anm-eyebrow">Loaded · Issue 001</p><b>The frame arrives.</b><p>Skeleton first, story second — the layout never jumps while content loads.</p></div></div></div>`;
  case 'a48':return `<div class="anm-scene anm-bell-scene"><p class="anm-eyebrow">A48 · Tap the bell</p><button type="button" class="anm-bell-btn" data-anm-bell aria-label="Notification bell"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6 a3 3 0 0 1 3 3 c6 1.6 9 6 9 13 l1.6 9 H10.4 L12 22 c0-7 3-11.4 9-13 a3 3 0 0 1 3-3 Z"/><path d="M19.5 38 a4.8 4.8 0 0 0 9 0"/></svg><span class="anm-bell-badge" data-anm-bell-badge>3</span></button></div>`;
  case 'a49':return `<div class="anm-scene anm-battery" data-anm-battery-scene><p class="anm-eyebrow">A49 · Tap to recharge</p><div class="anm-battery-row"><div class="anm-battery-shell" data-anm-battery><div class="anm-battery-fill"></div><svg class="anm-battery-bolt" viewBox="0 0 24 32" aria-hidden="true"><path d="M14 1 L4 18 H11 L8 31 L21 12 H13.5 Z"/></svg></div><p class="anm-battery-pct"><span data-anm-battery-pct>18</span><small>%</small></p></div></div>`;
  case 'a50':return `<div class="anm-scene anm-page-scene"><p class="anm-eyebrow">A50 · Hover, then tap corner</p><div class="anm-page" data-anm-page><div class="anm-page-front"><p class="anm-eyebrow">Chapter 01</p><b>The corner lifts.</b><p>A peek at what waits on the next page, before you commit to the turn.</p></div><p class="anm-page-next">Next: Chapter 02 — Motion, measured.</p><button type="button" class="anm-page-corner" data-anm-page-corner aria-label="Peek at next page" aria-pressed="false"></button></div></div>`;
 }
 return '';
}
function stage(x,extra=''){
 return `<div class="anm-stage anm-stage--${x.id} ${extra}" data-animation-stage="${x.id}" style="--dur:${x.dur}s;--ease:${x.ease}" role="img" aria-label="Playable preview of ${esc(x.title)}">${art(x)}</div>`;
}
const stories=document.querySelector('#stories');
if(stories){
 const frag=document.createDocumentFragment();
 const onAnimationPage=location.pathname.includes('/animation/');
 ITEMS.forEach(x=>{
  const a=document.createElement('article');
  a.className='story story--animation';a.id=x.id;a.dataset.cat='animation';a.dataset.tags='interactive';
  a.dataset.saveSlug='animation-'+x.slug;
  a.dataset.saveHref=onAnimationPage?'./#'+x.id:'./animation/#'+x.id;
  a.dataset.brief=briefFor(x);
  a.innerHTML=`<div class="story-top micro"><span>${x.code} / Animation</span><span>${esc(x.cat)} · ${x.dur.toFixed(2)}s</span></div>${stage(x)}<div class="story-body"><p class="story-kicker micro">Animation · ${esc(x.cat)}</p><h3>${esc(x.title)}</h3><p class="story-summary">${esc(x.summary)}</p><div class="story-insight"><p>${esc(x.how)}</p></div><div class="story-actions"><button type="button" data-animation-try="${x.id}">Try on site</button><button class="prompt-action" type="button" data-title="${esc(x.title)}" data-number="${x.code}">View &amp; copy brief ↗</button></div></div>`;
  frag.append(a);
 });
 stories.append(frag);
}
window.ANIMATION_CATALOG=ITEMS.map(x=>({code:x.code,name:x.title,icon:'animation',cat:'Animation · '+x.cat,href:'animation/#'+x.id}));
window.ANIMATION_REGISTRY=ITEMS.map(x=>({id:x.id,code:x.code,title:x.title,slug:x.slug,category:'Animation',tags:x.tags,fpsTarget:x.fpsTarget,description:x.summary}));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
/* A1 odometer */
const SLOT_VALUES=[128,256,512,960,384];
function rollSlot(stageEl){
 const reels=[...stageEl.querySelectorAll('.anm-reel--d .anm-reel-strip')];
 const word=stageEl.querySelector('.anm-reel--w .anm-reel-strip');
 if(!reels.length)return;
 const idx=((stageEl._slotIdx??-1)+1)%SLOT_VALUES.length;stageEl._slotIdx=idx;
 const digits=String(SLOT_VALUES[idx]).padStart(3,'0').split('');
 reels.forEach((strip,i)=>{strip.style.transitionDelay=(i*70)+'ms';strip.style.transform=`translateY(${-Number(digits[i])}em)`;});
 if(word){word.style.transitionDelay='210ms';word.style.transform=`translateY(${-idx%4}em)`;}
}
/* A2 scramble */
const GLYPHS='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$§';
function scramble(stageEl){
 const el=stageEl.querySelector('[data-anm-scramble]');if(!el)return;
 const final=el.dataset.final;clearInterval(stageEl._scrTimer);
 if(reduced.matches){el.textContent=final;return;}
 let tick=0;const total=final.length*2+4;
 stageEl._scrTimer=setInterval(()=>{
  tick++;const locked=Math.max(0,Math.floor((tick-4)/2));
  el.textContent=final.split('').map((c,i)=>i<locked?c:GLYPHS[Math.floor(Math.random()*GLYPHS.length)]).join('');
  if(tick>=total){clearInterval(stageEl._scrTimer);el.textContent=final;}
 },42);
}
/* A5 marquee velocity */
function bindMarquee(stageEl){
 if(stageEl._mqBound)return;stageEl._mqBound=true;
 const tracks=[...stageEl.querySelectorAll('.anm-marquee-track')];
 let lastX=null,lastT=0,decay=0;
 const setVel=v=>{
  const skew=Math.max(-14,Math.min(14,v*.55));
  stageEl.style.setProperty('--mq-skew',skew.toFixed(2)+'deg');
  tracks.forEach(t=>t.getAnimations().forEach(a=>{a.playbackRate=Math.max(.35,Math.min(4,1+Math.abs(v)*.09));}));
 };
 stageEl.addEventListener('pointermove',e=>{
  if(!e.buttons&&e.pointerType==='mouse'&&Math.abs(e.movementX)<2)return;
  const now=performance.now();
  if(lastX!==null&&now>lastT)setVel((e.clientX-lastX)/(now-lastT)*16);
  lastX=e.clientX;lastT=now;
  clearTimeout(decay);decay=setTimeout(()=>setVel(0),140);
 });
 stageEl.addEventListener('pointerleave',()=>{lastX=null;setVel(0);});
 stageEl.addEventListener('pointerup',()=>{lastX=null;clearTimeout(decay);decay=setTimeout(()=>setVel(0),120);});
}
/* A3 pointer weight */
function bindWeight(stageEl){
 if(stageEl._wBound)return;stageEl._wBound=true;
 const chars=[...stageEl.querySelectorAll('.anm-weight-word span')];
 stageEl.addEventListener('pointermove',e=>{
  const r=stageEl.getBoundingClientRect();const pos=(e.clientX-r.left)/r.width*(chars.length-1);
  chars.forEach((c,i)=>{const d=Math.abs(i-pos);c.style.fontVariationSettings=`"wght" ${Math.round(900-Math.min(1,d/3.2)*720)}`;c.style.fontWeight=String(Math.round(900-Math.min(1,d/3.2)*720));});
 });
 stageEl.addEventListener('pointerleave',()=>chars.forEach(c=>{c.style.fontVariationSettings='';c.style.fontWeight='';}));
}

/* A8 typewriter */
function typeLoop(stageEl){
 const el=stageEl.querySelector('[data-anm-type]');if(!el)return;
 clearTimeout(stageEl._typeTimer);
 if(reduced.matches){el.textContent='Make it cool.';return;}
 const script=[['Make it col',70],['Make it co',420],['Make it cool.',60]];
 let phase=0,i=0;
 const step=()=>{
  const [target,pause]=script[phase];
  if(el.textContent.length<target.length&&target.startsWith(el.textContent)){el.textContent=target.slice(0,el.textContent.length+1);stageEl._typeTimer=setTimeout(step,74);return;}
  if(el.textContent.length>target.length){el.textContent=el.textContent.slice(0,-1);stageEl._typeTimer=setTimeout(step,46);return;}
  phase++;if(phase>=script.length)return;
  stageEl._typeTimer=setTimeout(step,pause);
 };
 el.textContent='';step();
}
/* Pointer binds A11-A15, A17, A19, A20 */
function bindPointer(stageEl){
 if(stageEl._pBound)return;stageEl._pBound=true;
 const id=stageEl.dataset.animationStage;
 if(id==='a11'){
  const btn=stageEl.querySelector('[data-anm-magnet]'),label=btn.querySelector('span');
  stageEl.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const d=Math.hypot(dx,dy);if(d<150){btn.style.transform=`translate(${dx*.32}px,${dy*.32}px)`;label.style.transform=`translate(${dx*.14}px,${dy*.14}px)`;}});
  stageEl.addEventListener('pointerleave',()=>{btn.style.transform='';label.style.transform='';});
 }
 if(id==='a12'||id==='a14'){
  const card=stageEl.querySelector('[data-anm-spot],[data-anm-tilt]');
  card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--mx',(x*100)+'%');card.style.setProperty('--my',(y*100)+'%');if(id==='a14')card.style.transform=`perspective(700px) rotateX(${((.5-y)*12).toFixed(2)}deg) rotateY(${((x-.5)*14).toFixed(2)}deg)`;});
  card.addEventListener('pointerleave',()=>{card.style.transform='';});
 }
 if(id==='a13'){
  const path=stageEl.querySelector('[data-anm-cord]');let drag=false;
  const set=(x,y)=>path.setAttribute('d',`M10 70 Q ${x} ${y} 310 70`);
  stageEl.addEventListener('pointerdown',e=>{drag=true;stageEl.setPointerCapture?.(e.pointerId);});
  stageEl.addEventListener('pointermove',e=>{if(!drag)return;const r=stageEl.getBoundingClientRect();set((e.clientX-r.left)/r.width*320,(e.clientY-r.top)/r.height*140);});
  const release=()=>{if(!drag)return;drag=false;let t=0;const vib=()=>{t+=.16;const off=Math.sin(t*9)*34*Math.exp(-t*2.4);set(160,70+off);if(t<1.6)requestAnimationFrame(vib);else set(160,70);};vib();};
  stageEl.addEventListener('pointerup',release);stageEl.addEventListener('pointercancel',release);
 }
 if(id==='a15'){
  const zone=stageEl.querySelector('[data-anm-trail]');let last=0,n=0;const shapes=['✦','●','■','▲','◆'];
  zone.addEventListener('pointermove',e=>{const now=performance.now();if(now-last<56)return;last=now;const r=zone.getBoundingClientRect(),st=document.createElement('i');st.className='anm-stamp';st.textContent=shapes[n++%shapes.length];st.style.left=(e.clientX-r.left)+'px';st.style.top=(e.clientY-r.top)+'px';st.style.setProperty('--rot',((n*47)%70-35)+'deg');zone.append(st);st.addEventListener('animationend',()=>st.remove());while(zone.querySelectorAll('.anm-stamp').length>26)zone.querySelector('.anm-stamp').remove();});
 }
 if(id==='a17'){
  const zone=stageEl.querySelector('[data-anm-follow]'),dots=[...zone.querySelectorAll('.anm-follow-dot')];
  let tx=0,ty=0,pts=dots.map(()=>({x:0,y:0})),raf=0,active=false;
  const loop=()=>{let px=tx,py=ty;dots.forEach((d,i)=>{const k=.34-i*.09;pts[i].x+=(px-pts[i].x)*k;pts[i].y+=(py-pts[i].y)*k;d.style.transform=`translate(${pts[i].x}px,${pts[i].y}px)`;px=pts[i].x;py=pts[i].y;});if(active)raf=requestAnimationFrame(loop);};
  zone.addEventListener('pointermove',e=>{const r=zone.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;if(!active){active=true;dots.forEach(d=>d.style.opacity='1');loop();}});
  zone.addEventListener('pointerleave',()=>{active=false;cancelAnimationFrame(raf);dots.forEach(d=>d.style.opacity='0');});
 }
 if(id==='a19'){
  const grid=stageEl.querySelector('[data-anm-repel]'),dots=[...grid.children];
  grid.addEventListener('pointermove',e=>{const r=grid.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;dots.forEach(d=>{const dx=d.offsetLeft+3-mx,dy=d.offsetTop+3-my,dist=Math.hypot(dx,dy)||1,f=Math.max(0,1-dist/86)*22;d.style.transform=`translate(${dx/dist*f}px,${dy/dist*f}px)`;d.style.opacity=String(.35+Math.min(.65,f/34));});});
  grid.addEventListener('pointerleave',()=>dots.forEach(d=>{d.style.transform='';d.style.opacity='';}));
 }
 if(id==='a20'){
  const field=stageEl.querySelector('[data-anm-puck-field]'),puck=stageEl.querySelector('[data-anm-puck]');
  let x=40,y=30,vx=2.4,vy=1.6,drag=false,lx=0,ly=0,raf=0;
  const place=()=>puck.style.transform=`translate(${x}px,${y}px)`;
  const physics=()=>{if(drag)return;const w=field.clientWidth-46,h=field.clientHeight-46;x+=vx;y+=vy;if(x<0||x>w){vx*=-.82;x=Math.max(0,Math.min(w,x));}if(y<0||y>h){vy*=-.82;y=Math.max(0,Math.min(h,y));}vx*=.985;vy*=.985;place();if(Math.hypot(vx,vy)>.12)raf=requestAnimationFrame(physics);};
  puck.addEventListener('pointerdown',e=>{drag=true;cancelAnimationFrame(raf);puck.setPointerCapture?.(e.pointerId);lx=e.clientX;ly=e.clientY;vx=vy=0;e.preventDefault();});
  puck.addEventListener('pointermove',e=>{if(!drag)return;const r=field.getBoundingClientRect();vx=e.clientX-lx;vy=e.clientY-ly;lx=e.clientX;ly=e.clientY;x=Math.max(0,Math.min(field.clientWidth-46,e.clientX-r.left-23));y=Math.max(0,Math.min(field.clientHeight-46,e.clientY-r.top-23));place();});
  const up=()=>{if(!drag)return;drag=false;physics();};
  puck.addEventListener('pointerup',up);puck.addEventListener('pointercancel',up);
  place();physics();
 }
}

/* A33 ASCII field */
function asciiField(stageEl,staticOnly=false){
 const el=stageEl.querySelector('[data-anm-ascii]');if(!el)return;
 clearInterval(stageEl._asciiTimer);
 const ramp=' .·:;+*#@',cols=30,rows=9;
 const frame=t=>{
  let out='';
  for(let y=0;y<rows;y++){for(let x=0;x<cols;x++){
   const dx=(x-cols/2)/(cols/2),dy=(y-rows/2)/(rows/2),d=Math.hypot(dx,dy*1.7);
   const v=.5+.5*Math.sin(d*10-t*4.2+Math.sin(x*.32)*.7);
   out+=ramp[Math.min(ramp.length-1,Math.floor(v*ramp.length))];
  }out+='\n';}
  el.textContent=out.trimEnd();
 };
 if(reduced.matches||staticOnly){frame(1.2);return;}
 let tick=0;frame(0);
 stageEl._asciiTimer=setInterval(()=>{tick++;frame(tick*.24);if(tick>=26)clearInterval(stageEl._asciiTimer);},90);
}
/* A37 pixel ripple */
function ripplePixels(stageEl,idx=27){
 const grid=stageEl.querySelector('[data-anm-pixels]');if(!grid)return;
 const cx=idx%10,cy=Math.floor(idx/10);
 [...grid.children].forEach((cell,n)=>{cell.style.setProperty('--d',Math.round(Math.hypot(n%10-cx,Math.floor(n/10)-cy)));});
 grid.classList.remove('is-rippling');void grid.offsetWidth;grid.classList.add('is-rippling');
 clearTimeout(stageEl._rippleTimer);stageEl._rippleTimer=setTimeout(()=>grid.classList.remove('is-rippling'),1600);
}
/* A41 confetti burst */
function confettiBurst(stageEl,xPct=50,yPct=42){
 const layer=stageEl.querySelector('[data-anm-confetti-layer]');if(!layer||reduced.matches)return;
 const colors=['#0d0f14','#2f5bff','#7da6ff','#c9c4b4'],shapes=['','is-circle','is-tri','is-bar'];
 for(let n=0;n<30;n++){
  const piece=document.createElement('i'),angle=Math.random()*Math.PI*2,dist=70+Math.random()*150;
  piece.className='anm-confetto '+shapes[n%shapes.length];
  piece.style.left=xPct+'%';piece.style.top=yPct+'%';
  piece.style.setProperty('--c',colors[n%colors.length]);
  piece.style.setProperty('--tx',(Math.cos(angle)*dist).toFixed(0)+'px');
  piece.style.setProperty('--ty',(Math.sin(angle)*dist*.72+44).toFixed(0)+'px');
  piece.style.setProperty('--rot',((Math.random()*560-280)|0)+'deg');
  layer.append(piece);piece.addEventListener('animationend',()=>piece.remove());
 }
 while(layer.children.length>90)layer.firstChild.remove();
}
/* A43 error shake */
function shakeError(stageEl){
 const card=stageEl.querySelector('[data-anm-error-card]'),input=stageEl.querySelector('[data-anm-error-input]'),msg=stageEl.querySelector('[data-anm-error-msg]');
 if(!card||!input)return;
 const valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
 card.classList.toggle('is-valid',valid);card.classList.toggle('is-error',!valid);
 msg.textContent=valid?'Looks good — address accepted.':'Enter a valid email address.';
 if(valid||reduced.matches)return;
 card.classList.remove('is-shaking');void card.offsetWidth;card.classList.add('is-shaking');
 card.addEventListener('animationend',()=>card.classList.remove('is-shaking'),{once:true});
}
/* A46 success halo */
function successPulse(stageEl){
 const scene=stageEl.querySelector('[data-anm-success-scene]'),label=stageEl.querySelector('[data-anm-save-label]');
 if(!scene)return;
 clearTimeout(stageEl._succTimer);
 scene.classList.remove('is-success');void scene.offsetWidth;scene.classList.add('is-success');
 if(label)label.textContent='Saved';
 stageEl._succTimer=setTimeout(()=>{scene.classList.remove('is-success');if(label)label.textContent='Save';},2500);
}
/* A48 bell swing */
function ringBell(stageEl,increment=false){
 const btn=stageEl.querySelector('[data-anm-bell]'),badge=stageEl.querySelector('[data-anm-bell-badge]');
 if(!btn)return;
 if(increment&&badge)badge.textContent=String(Math.min(9,(parseInt(badge.textContent,10)||0)+1));
 btn.classList.remove('is-ringing');void btn.offsetWidth;btn.classList.add('is-ringing');
 btn.addEventListener('animationend',()=>btn.classList.remove('is-ringing'),{once:true});
}
/* A49 battery charge */
function chargeBattery(stageEl){
 const shell=stageEl.querySelector('[data-anm-battery]'),pct=stageEl.querySelector('[data-anm-battery-pct]');
 if(!shell||!pct)return;
 clearInterval(stageEl._battTimer);
 const set=v=>{shell.style.setProperty('--charge',v+'%');pct.textContent=String(v);};
 if(reduced.matches){set(100);shell.classList.add('is-full');shell.classList.remove('is-charging');return;}
 shell.classList.remove('is-full');shell.classList.add('is-charging');set(18);
 let tick=0;const total=52;
 stageEl._battTimer=setInterval(()=>{
  tick++;const t=Math.min(1,tick/total),v=Math.round(18+82*(1-Math.pow(1-t,3)));
  set(v);
  if(t>=1){clearInterval(stageEl._battTimer);shell.classList.remove('is-charging');shell.classList.add('is-full');}
 },42);
}
/* A47 skeleton load cycle */
function skeletonCycle(stageEl){
 const card=stageEl.querySelector('[data-anm-skel]');if(!card)return;
 clearTimeout(stageEl._skelTimer);
 if(reduced.matches){card.classList.add('is-loaded');card.setAttribute('aria-pressed','true');return;}
 card.classList.remove('is-loaded');card.setAttribute('aria-pressed','false');
 stageEl._skelTimer=setTimeout(()=>{card.classList.add('is-loaded');card.setAttribute('aria-pressed','true');},1550);
}
/* A45 path sync + auto scroll */
function pathSync(stageEl){
 const scroller=stageEl.querySelector('[data-anm-path-scroll]'),prog=stageEl.querySelector('[data-anm-path-prog]'),dot=stageEl.querySelector('[data-anm-path-dot]'),pct=stageEl.querySelector('[data-anm-path-pct]');
 if(!scroller||!prog)return;
 let len=260;try{len=prog.getTotalLength()||260;}catch(_err){}
 const max=Math.max(1,scroller.scrollHeight-scroller.clientHeight);
 const frac=Math.max(0,Math.min(1,scroller.scrollTop/max));
 prog.style.strokeDasharray=String(len);prog.style.strokeDashoffset=String(len*(1-frac));
 try{const pt=prog.getPointAtLength(len*frac);dot.setAttribute('cx',pt.x.toFixed(1));dot.setAttribute('cy',pt.y.toFixed(1));}catch(_err){}
 if(pct)pct.textContent=Math.round(frac*100)+'%';
}
function pathAuto(stageEl){
 const scroller=stageEl.querySelector('[data-anm-path-scroll]');if(!scroller)return;
 cancelAnimationFrame(stageEl._pathRaf);
 const max=Math.max(0,scroller.scrollHeight-scroller.clientHeight);
 if(reduced.matches){scroller.scrollTop=max;pathSync(stageEl);return;}
 const start=performance.now(),dur=1900;scroller.scrollTop=0;pathSync(stageEl);
 const step=now=>{
  const t=Math.min(1,(now-start)/dur),ease=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  scroller.scrollTop=max*ease;pathSync(stageEl);
  if(t<1)stageEl._pathRaf=requestAnimationFrame(step);
 };
 stageEl._pathRaf=requestAnimationFrame(step);
}
/* Pointer / scroll binds A34, A40, A43, A44, A45 */
function bindNew(stageEl){
 if(stageEl._nBound)return;stageEl._nBound=true;
 const id=stageEl.dataset.animationStage;
 if(id==='a34'){
  const field=stageEl.querySelector('[data-anm-blueprint]'),coords=stageEl.querySelector('[data-anm-coords]');
  const move=e=>{const r=field.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));field.style.setProperty('--cx',(x*100)+'%');field.style.setProperty('--cy',(y*100)+'%');coords.textContent='X '+String(Math.round(x*480)).padStart(3,'0')+' · Y '+String(Math.round(y*172)).padStart(3,'0');};
  field.addEventListener('pointermove',move);field.addEventListener('pointerdown',move);
 }
 if(id==='a40'){
  const scene=stageEl.querySelector('[data-anm-mesh]');
  scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect();scene.style.setProperty('--mx',(((e.clientX-r.left)/r.width-.5)*2).toFixed(3));scene.style.setProperty('--my',(((e.clientY-r.top)/r.height-.5)*2).toFixed(3));});
  scene.addEventListener('pointerleave',()=>{scene.style.setProperty('--mx','0');scene.style.setProperty('--my','0');});
 }
 if(id==='a43'){
  const input=stageEl.querySelector('[data-anm-error-input]');
  input.addEventListener('input',()=>{
   const card=stageEl.querySelector('[data-anm-error-card]'),msg=stageEl.querySelector('[data-anm-error-msg]');
   const valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
   card.classList.toggle('is-valid',valid);card.classList.toggle('is-error',!valid);
   msg.textContent=valid?'Looks good — address accepted.':'Enter a valid email address.';
  });
 }
 if(id==='a44'){
  const scroller=stageEl.querySelector('[data-anm-para]');
  const sync=()=>scroller.style.setProperty('--sy',String(Math.round(scroller.scrollTop)));
  scroller.addEventListener('scroll',sync,{passive:true});sync();
 }
 if(id==='a45'){
  const scroller=stageEl.querySelector('[data-anm-path-scroll]');
  scroller.addEventListener('scroll',()=>pathSync(stageEl),{passive:true});
  ['wheel','touchstart','pointerdown'].forEach(ev=>scroller.addEventListener(ev,()=>cancelAnimationFrame(stageEl._pathRaf),{passive:true}));
  pathSync(stageEl);
 }
}
function play(stageEl){
 const x=ITEMS.find(i=>i.id===stageEl?.dataset.animationStage);if(!stageEl||!x)return 0;
 clearTimeout(stageEl._anmTimer);
 stageEl.classList.remove('is-playing','is-settled');void stageEl.offsetWidth;
 if(x.id==='a1')rollSlot(stageEl);
 if(x.id==='a2')scramble(stageEl);
 if(x.id==='a3')bindWeight(stageEl);
 if(x.id==='a5')bindMarquee(stageEl);
 if(x.id==='a8')typeLoop(stageEl);
 if(['a11','a12','a13','a14','a15','a17','a19','a20'].includes(x.id))bindPointer(stageEl);
 if(['a34','a40','a43','a44','a45'].includes(x.id))bindNew(stageEl);
 if(x.id==='a33')asciiField(stageEl);
 if(x.id==='a37')ripplePixels(stageEl);
 if(x.id==='a41')confettiBurst(stageEl);
 if(x.id==='a42'){const row=stageEl.querySelector('[data-anm-check]');if(row){row.classList.add('is-checked');row.setAttribute('aria-pressed','true');}}
 if(x.id==='a43')shakeError(stageEl);
 if(x.id==='a45')pathAuto(stageEl);
 if(x.id==='a46')successPulse(stageEl);
 if(x.id==='a47')skeletonCycle(stageEl);
 if(x.id==='a48')ringBell(stageEl);
 if(x.id==='a49')chargeBattery(stageEl);
 if(reduced.matches){stageEl.classList.add('is-settled');return 0;}
 stageEl.classList.add('is-playing');
 const total=Math.round(x.dur*1000)+160;
 stageEl._anmTimer=setTimeout(()=>{stageEl.classList.remove('is-playing');stageEl.classList.add('is-settled');},total);
 return total;
}
const visible=new Set();
function schedule(stageEl,delay=0){
 clearTimeout(stageEl._anmTimer);
 if(reduced.matches||document.hidden||!visible.has(stageEl))return;
 stageEl._anmTimer=setTimeout(function cycle(){
  if(!visible.has(stageEl)||document.hidden)return;
  const total=play(stageEl);
  stageEl._anmTimer=setTimeout(cycle,total+2600);
 },delay);
}
if('IntersectionObserver' in window&&!reduced.matches){
 const stages=[...document.querySelectorAll('#stories [data-animation-stage]')];
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){visible.add(entry.target);schedule(entry.target,(stages.indexOf(entry.target)%5)*130);}
  else{visible.delete(entry.target);clearTimeout(entry.target._anmTimer);entry.target.classList.remove('is-playing');entry.target.classList.add('is-settled');}
 }),{threshold:.35});
 stages.forEach(s=>io.observe(s));
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)visible.forEach(s=>clearTimeout(s._anmTimer));
  else visible.forEach((s,i)=>schedule(s,(i%5)*130));
 });
}else{
 document.querySelectorAll('[data-animation-stage]').forEach(s=>{s.classList.add('is-settled');if(s.dataset.animationStage==='a1')rollSlot(s);});
}
document.querySelectorAll('#stories [data-animation-stage]').forEach(s=>{
 if(['a34','a40','a43','a44','a45'].includes(s.dataset.animationStage))bindNew(s);
 if(s.dataset.animationStage==='a33')asciiField(s,true);
});
function openFull(x){
 document.querySelector('.anm-full')?.remove();
 const wrap=document.createElement('div');wrap.className='anm-full';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label',x.title+' full preview');
 wrap.innerHTML=stage(x,'anm-stage--full')+'<button type="button" class="anm-close">Close ×</button>';
 document.body.append(wrap);document.body.style.overflow='hidden';
 const st=wrap.querySelector('[data-animation-stage]'),closeBtn=wrap.querySelector('.anm-close');
 requestAnimationFrame(()=>play(st));closeBtn.focus();
 let closed=false,auto=0;
 const close=()=>{if(closed)return;closed=true;clearTimeout(auto);clearTimeout(st._anmTimer);clearInterval(st._scrTimer);clearInterval(st._asciiTimer);clearInterval(st._battTimer);clearTimeout(st._skelTimer);clearTimeout(st._succTimer);clearTimeout(st._rippleTimer);cancelAnimationFrame(st._pathRaf);wrap.classList.add('is-leaving');setTimeout(()=>{wrap.remove();document.body.style.overflow='';},200);removeEventListener('keydown',keys);};
 const keys=e=>{if(e.key==='Escape')close();};
 addEventListener('keydown',keys);closeBtn.addEventListener('click',close);
 auto=setTimeout(close,reduced.matches?400:x.dur*1000+2600);
}
document.addEventListener('keydown',e=>{const card=e.target.closest?.('[data-anm-crt],[data-anm-skel]');if(card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();card.click();}});
document.addEventListener('pointerover',e=>{const fan=e.target.closest?.('.anm-fan-strip');if(fan)fan.parentElement.querySelectorAll('.anm-fan-strip').forEach(el=>el.classList.toggle('is-open',el===fan));});
document.addEventListener('click',e=>{
 const roll=e.target.closest('[data-anm-roll]');
 if(roll){e.preventDefault();e.stopPropagation();rollSlot(roll.closest('[data-animation-stage]'));return;}
 const dec=e.target.closest('[data-anm-decode]');
 if(dec){e.preventDefault();e.stopPropagation();scramble(dec.closest('[data-animation-stage]'));return;}

 const fan=e.target.closest('.anm-fan-strip');
 if(fan){fan.parentElement.querySelectorAll('.anm-fan-strip').forEach(el=>el.classList.toggle('is-open',el===fan));return;}
 const exp=e.target.closest('[data-anm-expand]');
 if(exp){const grid=exp.parentElement,was=exp.classList.contains('is-expanded');grid.querySelectorAll('.anm-expand-card').forEach(el=>el.classList.remove('is-expanded'));grid.classList.toggle('has-expanded',!was);if(!was)exp.classList.add('is-expanded');return;}
 const acc=e.target.closest('[data-anm-acc]');
 if(acc){const box=acc.closest('.anm-acc-box'),open=box.classList.toggle('is-closed');acc.setAttribute('aria-expanded',String(!open));acc.querySelector('span').textContent=open?'+':'−';return;}
 const flip=e.target.closest('[data-anm-flip]');
 if(flip){flip.classList.toggle('is-flipped');return;}
 const iris=e.target.closest('[data-anm-iris]');
 if(iris&&!e.target.closest('button')){const r=iris.getBoundingClientRect();iris.style.setProperty('--ix',((e.clientX-r.left)/r.width*100)+'%');iris.style.setProperty('--iy',((e.clientY-r.top)/r.height*100)+'%');iris.classList.toggle('is-light');return;}
 const morph=e.target.closest('[data-anm-morph]');
 if(morph){const states=['menu','close','play','pause','sun','moon'],labels=['Menu → Close','Close → Play','Play → Pause','Pause → Sun','Sun → Moon','Moon → Menu'];const next=(states.indexOf(morph.dataset.state)+1)%states.length;morph.dataset.state=states[next];morph.closest('.anm-scene').querySelector('[data-anm-morph-label]').textContent=labels[next];return;}
 const nest=e.target.closest('[data-anm-nest]');
 if(nest){nest.closest('[data-anm-stack]').classList.add('is-nested');return;}
 const unnest=e.target.closest('[data-anm-unnest]');
 if(unnest){unnest.closest('[data-anm-stack]').classList.remove('is-nested');return;}
 const pillOpen=e.target.closest('[data-anm-pill-open]');
 if(pillOpen){pillOpen.closest('[data-anm-pill]').classList.add('is-open');return;}
 const pillClose=e.target.closest('[data-anm-pill-close]');
 if(pillClose){pillClose.closest('[data-anm-pill]').classList.remove('is-open');return;}
 const radar=e.target.closest('[data-anm-radar]');
 if(radar){const scope=radar.querySelector('.anm-radar-scope'),r=scope.getBoundingClientRect(),ping=document.createElement('i');ping.className='anm-ping';ping.style.left=((e.clientX-r.left)/r.width*100)+'%';ping.style.top=((e.clientY-r.top)/r.height*100)+'%';scope.append(ping);ping.addEventListener('animationend',()=>ping.remove());return;}
 const ascii=e.target.closest('[data-anm-ascii-scene]');
 if(ascii){asciiField(ascii.closest('[data-animation-stage]'));return;}
 const audioBtn=e.target.closest('[data-anm-audio]');
 if(audioBtn){const scene=audioBtn.closest('[data-anm-audio-scene]'),muted=scene.classList.toggle('is-muted');audioBtn.textContent=muted?'Play':'Pause';audioBtn.setAttribute('aria-pressed',String(muted));return;}
 const rings=e.target.closest('[data-anm-rings]');
 if(rings){const stack=rings.querySelector('.anm-ring-stack'),halo=document.createElement('i');halo.className='anm-halo-pop';stack.append(halo);halo.addEventListener('animationend',()=>halo.remove());return;}
 const pixel=e.target.closest('[data-anm-pixel]');
 if(pixel){ripplePixels(pixel.closest('[data-animation-stage]'),Number(pixel.dataset.anmPixel));return;}
 const orbital=e.target.closest('[data-anm-orbital]');
 if(orbital){orbital.classList.toggle('is-paused');return;}
 const crt=e.target.closest('[data-anm-crt]');
 if(crt){const off=crt.classList.toggle('is-off');crt.setAttribute('aria-pressed',String(off));return;}
 const confettiBtn=e.target.closest('[data-anm-confetti]');
 if(confettiBtn){const stageEl=confettiBtn.closest('[data-animation-stage]'),r=stageEl.getBoundingClientRect();confettiBurst(stageEl,(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100);return;}
 const check=e.target.closest('[data-anm-check]');
 if(check){const on=check.classList.toggle('is-checked');check.setAttribute('aria-pressed',String(on));return;}
 const validate=e.target.closest('[data-anm-validate]');
 if(validate){shakeError(validate.closest('[data-animation-stage]'));return;}
 const save=e.target.closest('[data-anm-save]');
 if(save){const stageEl=save.closest('[data-animation-stage]'),scene=save.closest('[data-anm-success-scene]');if(scene.classList.contains('is-success')){clearTimeout(stageEl._succTimer);scene.classList.remove('is-success');save.querySelector('[data-anm-save-label]').textContent='Save';}else successPulse(stageEl);return;}
 const skel=e.target.closest('[data-anm-skel]');
 if(skel){const stageEl=skel.closest('[data-animation-stage]');clearTimeout(stageEl._skelTimer);const loaded=skel.classList.toggle('is-loaded');skel.setAttribute('aria-pressed',String(loaded));return;}
 const bell=e.target.closest('[data-anm-bell]');
 if(bell){ringBell(bell.closest('[data-animation-stage]'),true);return;}
 const battery=e.target.closest('[data-anm-battery-scene]');
 if(battery){chargeBattery(battery.closest('[data-animation-stage]'));return;}
 const corner=e.target.closest('[data-anm-page-corner]');
 if(corner){const page=corner.closest('[data-anm-page]'),open=page.classList.toggle('is-open');corner.setAttribute('aria-pressed',String(open));return;}
 const btn=e.target.closest('[data-animation-try]');if(!btn)return;
 e.preventDefault();e.stopPropagation();
 const x=ITEMS.find(i=>i.id===btn.dataset.animationTry);if(x)openFull(x);
});
})();
