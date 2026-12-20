/* Intro Frames catalog: 50 distinct playable intro studies injected before magazine.js transforms. */
(function(){
'use strict';
const ITEMS=[{"id":"I01","name":"Five-Panel Shutter","cat":"Shutters","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Five vertical panels lift in a crisp left-to-right stagger.","how":"Logo lock first, then panels exit upward with 60ms stagger and pointer-events disabled.","pattern":"panels-up"},{"id":"I02","name":"Venetian Blind","cat":"Shutters","trigger":"Instant","dur":1.1,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Eight horizontal slats fold away like editorial blinds.","how":"Alternate slat origins so the reveal ripples instead of sliding as one block.","pattern":"panels-fold"},{"id":"I03","name":"Center Split Doors","cat":"Shutters","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Two doors part from the center around the wordmark.","how":"Keep the seam aligned to the logo, then translate both halves outward.","pattern":"panels-split"},{"id":"I04","name":"Edge-In Curtain","cat":"Shutters","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Outer curtains sweep inward, pause, then release the page.","how":"Use two phases: cover quickly, hold the mark, exit toward the edges.","pattern":"panels-edges"},{"id":"I05","name":"Diagonal Blade","cat":"Shutters","trigger":"Instant","dur":1.05,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Angled blades slice diagonally across the viewport.","how":"Skew each panel slightly and stagger along the diagonal axis.","pattern":"panels-diagonal"},{"id":"I06","name":"Zipper Reveal","cat":"Shutters","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Alternating columns unzip upward and downward.","how":"Alternate direction by index for a mechanical zipper rhythm.","pattern":"panels-zipper"},{"id":"I07","name":"Letterbox Shutter","cat":"Shutters","trigger":"Session-Gated","dur":1.15,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Cinema bars expand from a narrow letterbox to full frame.","how":"Animate clip-path inset from 42% vertical to zero.","pattern":"panels-letterbox"},{"id":"I08","name":"Corner Shutters","cat":"Shutters","trigger":"Instant","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Four corner plates retreat diagonally to their corners.","how":"Anchor each plate to its own corner and scale down as it leaves.","pattern":"panels-corners"},{"id":"I09","name":"Logo Stroke Draw","cat":"Splash","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"The overlapping-frame emblem draws itself before the wordmark rises.","how":"Stroke-dashoffset the mark, pop the accent dot, then unmask upward.","pattern":"splash-draw"},{"id":"I10","name":"Wordmark Mask Rise","cat":"Splash","trigger":"Session-Gated","dur":1.1,"ease":"cubic-bezier(.22,1,.36,1)","summary":"The serif wordmark slides out of a tight overflow mask.","how":"Clip the title line and translate it from 110% to zero.","pattern":"splash-word"},{"id":"I11","name":"Accent Dot Bloom","cat":"Splash","trigger":"Instant","dur":1.0,"ease":"cubic-bezier(.22,1,.36,1)","summary":"A single accent dot blooms into the full opening canvas.","how":"Scale a circular mask from the logo dot while fading the mark.","pattern":"splash-dot"},{"id":"I12","name":"Concentric Ring Splash","cat":"Splash","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Three rings expand from the emblem and clear the stage.","how":"Stagger ring scale and opacity; never use blur for the glow.","pattern":"splash-rings"},{"id":"I13","name":"Monogram Stamp","cat":"Splash","trigger":"Instant","dur":0.95,"ease":"cubic-bezier(.34,1.56,.64,1)","summary":"The monogram stamps in with a tactile overshoot.","how":"Scale from 1.18 to 1 with a short settle and hairline flash.","pattern":"splash-stamp"},{"id":"I14","name":"Orbit Emblem","cat":"Splash","trigger":"Interactive","dur":1.4,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A satellite dot orbits the emblem before the curtain lifts.","how":"Rotate a wrapper while counter-rotating the dot to keep it crisp.","pattern":"splash-orbit"},{"id":"I15","name":"Blueprint Splash","cat":"Splash","trigger":"Session-Gated","dur":1.35,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Registration marks and ruler ticks assemble around the logo.","how":"Draw corner marks first, then reveal the page through the frame.","pattern":"splash-blueprint"},{"id":"I16","name":"Quiet Fade Splash","cat":"Splash","trigger":"Instant","dur":0.9,"ease":"ease-out","summary":"A calm logo hold dissolves directly into the homepage.","how":"Fade and translate the overlay only; ideal for reduced-motion fallback.","pattern":"splash-fade"},{"id":"I17","name":"Radial Iris","cat":"Masks","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A circular iris opens from the center of the screen.","how":"Animate clip-path circle from 0% to 75% at the logo center.","pattern":"mask-circle"},{"id":"I18","name":"Diamond Aperture","cat":"Masks","trigger":"Interactive","dur":1.15,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A diamond window expands until its points leave the frame.","how":"Use a polygon clip-path and scale beyond the viewport diagonal.","pattern":"mask-diamond"},{"id":"I19","name":"Archway Reveal","cat":"Masks","trigger":"Session-Gated","dur":1.3,"ease":"cubic-bezier(.22,1,.36,1)","summary":"An editorial arch grows upward like a doorway.","how":"Clip with an inset arch radius and ease the height before width.","pattern":"mask-arch"},{"id":"I20","name":"Vertical Slit","cat":"Masks","trigger":"Instant","dur":1.05,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A hairline slit widens into the full page.","how":"Start at 2px wide, hold, then expand symmetrically.","pattern":"mask-slit"},{"id":"I21","name":"Horizontal Aperture","cat":"Masks","trigger":"Instant","dur":1.05,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A horizon line opens into a widescreen frame.","how":"Expand clip-path vertically from the optical center.","pattern":"mask-horizon"},{"id":"I22","name":"Blob Mask","cat":"Masks","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.65,0,.35,1)","summary":"An organic blob mask morphs open without blur.","how":"Morph border-radius on a scaled mask layer, transform only.","pattern":"mask-blob"},{"id":"I23","name":"Triangle Wedge","cat":"Masks","trigger":"Interactive","dur":1.15,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A triangular wedge sweeps the cover away.","how":"Rotate the clip polygon origin from the lower-left corner.","pattern":"mask-triangle"},{"id":"I24","name":"Keyhole Reveal","cat":"Masks","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"The page is glimpsed through a keyhole before it expands.","how":"Combine a small circle with a narrow stem, then scale the mask.","pattern":"mask-keyhole"},{"id":"I25","name":"Split-Line Title","cat":"Typography","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Two headline lines slide in from opposite sides.","how":"Translate each line on X with opposing signs and a shared mask.","pattern":"type-split"},{"id":"I26","name":"Character Cascade","cat":"Typography","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Letters rise one by one in a measured cascade.","how":"Split text accessibly, stagger 24ms, keep the full label for AT.","pattern":"type-chars"},{"id":"I27","name":"Outline to Fill","cat":"Typography","trigger":"Instant","dur":1.1,"ease":"ease-out","summary":"Outlined display type fills with ink from left to right.","how":"Layer stroked and filled text; clip the filled copy progressively.","pattern":"type-fill"},{"id":"I28","name":"Marquee Gate","cat":"Typography","trigger":"Interactive","dur":1.4,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A mono marquee band crosses, then splits to reveal.","how":"Move one band horizontally while the cover exits vertically.","pattern":"type-marquee"},{"id":"I29","name":"Stacked Issue Title","cat":"Typography","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Issue number, title, and subtitle stack into place.","how":"Reveal metadata first, title second, rule last.","pattern":"type-stack"},{"id":"I30","name":"Underline Draw","cat":"Typography","trigger":"Instant","dur":1.0,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A cobalt rule draws beneath the wordmark and opens the page.","how":"ScaleX the rule from the logo dot, then fade the overlay.","pattern":"type-underline"},{"id":"I31","name":"Rotating Word Wheel","cat":"Typography","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Three words rotate through a vertical slot before settling.","how":"Translate a word column in steps with a masked viewport.","pattern":"type-wheel"},{"id":"I32","name":"Scramble Settle","cat":"Typography","trigger":"Interactive","dur":1.2,"ease":"steps(12,end)","summary":"Mono glyphs scramble, then settle into the brand name.","how":"Use stepped opacity/translate swaps; final text remains real DOM.","pattern":"type-scramble"},{"id":"I33","name":"Tabular Percent","cat":"Counters","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A large tabular percentage counts with a hairline track.","how":"Drive number and fill from one eased value; never fake stages.","pattern":"count-percent"},{"id":"I34","name":"Segmented Counter","cat":"Counters","trigger":"Instant","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Segmented progress fills beside a live percentage.","how":"Light segments from the same progress value as the number.","pattern":"count-segments"},{"id":"I35","name":"Ring Counter","cat":"Counters","trigger":"Interactive","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Progress travels around a ring around the emblem.","how":"Use stroke-dashoffset synced to the displayed count.","pattern":"count-ring"},{"id":"I36","name":"Odometer Roll","cat":"Counters","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Digits roll like a mechanical odometer to 100.","how":"Translate digit columns with different durations per place.","pattern":"count-odometer"},{"id":"I37","name":"Step Counter","cat":"Counters","trigger":"Session-Gated","dur":1.15,"ease":"steps(10,end)","summary":"Ten discrete steps tick from 00 to 100.","how":"Use stepped timing for a technical, deliberate cadence.","pattern":"count-steps"},{"id":"I38","name":"Year Counter","cat":"Counters","trigger":"Instant","dur":1.25,"ease":"cubic-bezier(.22,1,.36,1)","summary":"An issue year counts up before the cover lifts.","how":"Count to the configured year, then reveal on the final tick.","pattern":"count-year"},{"id":"I39","name":"Corner Counter","cat":"Counters","trigger":"Interactive","dur":1.1,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A small corner counter expands into the full frame.","how":"Scale the counter block from the corner as progress completes.","pattern":"count-corner"},{"id":"I40","name":"Tile Wave","cat":"Grids","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Grid tiles flip away in a diagonal wave.","how":"Delay tiles by row plus column for a traveling wave.","pattern":"grid-wave"},{"id":"I41","name":"Column Grid","cat":"Grids","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Six columns drop at different speeds like a skyline.","how":"Vary column duration slightly while keeping one exit direction.","pattern":"grid-columns"},{"id":"I42","name":"Checker Dissolve","cat":"Grids","trigger":"Instant","dur":1.15,"ease":"ease-out","summary":"Checkerboard cells dissolve in alternating phases.","how":"Fade black and white cells in two offset groups.","pattern":"grid-checker"},{"id":"I43","name":"Mosaic Reveal","cat":"Grids","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Mosaic blocks shrink toward their centers.","how":"Scale each tile down with radial distance delay.","pattern":"grid-mosaic"},{"id":"I44","name":"Blueprint Grid","cat":"Grids","trigger":"Session-Gated","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A drafting grid draws itself, then folds away.","how":"Animate hairlines before tiles exit along the grid axes.","pattern":"grid-blueprint"},{"id":"I45","name":"Pixel Steps","cat":"Grids","trigger":"Instant","dur":1.1,"ease":"steps(8,end)","summary":"Chunky pixel blocks step off in retro increments.","how":"Use stepped transforms and a coarse 8-column grid.","pattern":"grid-pixels"},{"id":"I46","name":"Frame Lock Signature","cat":"Signature","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Frames glide into alignment, wordmark rises, shutters unmask.","how":"The complete signature: lock, rise, hairline, staggered exit.","pattern":"sig-lock"},{"id":"I47","name":"Editorial Issue Open","cat":"Signature","trigger":"Session-Gated","dur":1.35,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Cover lines assemble like a magazine front page.","how":"Metadata, serif title, rule, then page reveal in reading order.","pattern":"sig-editorial"},{"id":"I48","name":"Cobalt Sweep Signature","cat":"Signature","trigger":"Instant","dur":1.15,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A cobalt leading edge sweeps the cover off-screen.","how":"One accent beam leads a full-bleed wipe with a calm settle.","pattern":"sig-sweep"},{"id":"I49","name":"Archive Card Flip","cat":"Signature","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"The intro card flips like an archive index card.","how":"RotateY the cover with backface hidden and a soft shadow shift.","pattern":"sig-flip"},{"id":"I50","name":"Zoom Through Frame","cat":"Signature","trigger":"Interactive","dur":1.2,"ease":"cubic-bezier(.76,0,.24,1)","summary":"The camera pushes through the overlapping-frame emblem.","how":"Scale the mark past the viewport while the page settles from 1.02.","pattern":"sig-zoom"}];
const esc=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const briefFor=x=>`# ${x.name} — Site-Opening Intro

### Project Config
- **Site / Brand Name:** [YOUR_SITE_NAME]
- **Logo / Wordmark:** [YOUR_SVG_LOGO_OR_TEXT_MARK]
- **Theme Tokens:** BG [#YOUR_BG], Surface [#YOUR_SURFACE], Text [#YOUR_TEXT], Accent [#YOUR_ACCENT]
- **Trigger / Session Key:** [sessionStorage: your-app-intro-seen]

## Mechanic
${x.summary}
${x.how}

## Timing
- Duration: ${x.dur.toFixed(2)}s
- Easing: ${x.ease}
- Trigger: ${x.trigger}
- Pattern: ${x.pattern}

## Implementation rules
- Keep the real page mounted behind the overlay; never delay SSR or hide main content.
- Pre-paint gate checks the session key and prefers-reduced-motion; skip instantly when either applies.
- Provide Skip and Escape, set pointer-events:none during exit, then unmount completely.
- Show progress or percentage only when the mechanic itself is a counter; otherwise keep the stage clean.
- Let the reveal finish and hold the settled page before any preview repeat; never restart mid-exit.
- Animate transform, opacity, and clip-path only. Keep the miniature/real layout readable at 360px.
- Verify fresh session, refresh skip, replay, reduced motion, and zero horizontal overflow.`;
const mark=(cls='intro-mark')=>`<svg class="${cls}" viewBox="0 0 36 36" aria-hidden="true"><rect x="3" y="3" width="21" height="21"/><rect x="12" y="12" width="21" height="21"/><rect class="intro-dot" x="15.5" y="15.5" width="5" height="5"/></svg>`;
const word=`<strong class="intro-word"><span>Frontend</span><span>Frames.</span></strong>`;
const lockup=`<span class="intro-lockup">${mark()}${word}</span>`;
const chars=text=>[...text].map((c,i)=>`<i style="--i:${i}">${c===' '?'&nbsp;':esc(c)}</i>`).join('');
function centerFor(x){
  const p=x.pattern;
  const wrap=inner=>`<div class="intro-center intro-center--${p}">${inner}</div>`;
  switch(p){
    case 'panels-up': return wrap(`<span class="intro-corner-lockup">${mark('intro-mark intro-mark--small')}<b>Frontend Frames.</b></span>`);
    case 'panels-fold': return wrap(`<span class="intro-top-lockup">${mark('intro-mark intro-mark--small')}<b>Frontend Frames</b></span>`);
    case 'panels-split': return wrap(`<strong class="intro-split-word"><span>Frontend</span><span>Frames.</span></strong>`);
    case 'panels-edges': return wrap(mark('intro-mark intro-mark--large'));
    case 'panels-diagonal': return wrap(`<span class="intro-diagonal-word">Frontend <em>Frames.</em></span>`);
    case 'panels-zipper': return wrap(`<span class="intro-side-word">FRONTEND FRAMES</span>`);
    case 'panels-letterbox': return wrap(`<span class="intro-letterbox-title">Frontend Frames.</span>`);
    case 'panels-corners': return wrap(`<span class="intro-corner-marks"><i></i><i></i><i></i><i></i></span>${mark('intro-mark intro-mark--small')}`);
    case 'splash-draw': return wrap(`${mark('intro-mark intro-mark--draw')}<span class="intro-rise-word"><b>Frontend Frames.</b></span>`);
    case 'splash-word': return wrap(`<span class="intro-mask-word"><b>Frontend Frames.</b></span>`);
    case 'splash-dot': return wrap(`<span class="intro-bloom-dot"></span>`);
    case 'splash-rings': return wrap(`<span class="intro-rings"><i></i><i></i><i></i>${mark('intro-mark intro-mark--small')}</span>`);
    case 'splash-stamp': return wrap(`<span class="intro-stamp">${mark('intro-mark intro-mark--small')}<b>FF</b></span>`);
    case 'splash-orbit': return wrap(`<span class="intro-orbit">${mark()}<i></i></span>`);
    case 'splash-blueprint': return wrap(`<span class="intro-blueprint"><i class="bp-tl"></i><i class="bp-tr"></i><i class="bp-bl"></i><i class="bp-br"></i>${lockup}</span>`);
    case 'splash-fade': return wrap(lockup);
    case 'mask-circle': return wrap(`<span class="intro-aperture intro-aperture--circle">${mark('intro-mark intro-mark--small')}</span>`);
    case 'mask-diamond': return wrap(`<span class="intro-aperture intro-aperture--diamond"></span>`);
    case 'mask-arch': return wrap(`<span class="intro-arch-word">Frontend<br><em>Frames.</em></span>`);
    case 'mask-slit': return wrap(`<span class="intro-vertical-word">FRAMES</span>`);
    case 'mask-horizon': return wrap(`<span class="intro-horizon"><i></i><b>Frontend Frames.</b></span>`);
    case 'mask-blob': return wrap(mark('intro-mark intro-mark--blob'));
    case 'mask-triangle': return wrap(`<span class="intro-triangle-lockup">${mark('intro-mark intro-mark--small')}<b>Frames.</b></span>`);
    case 'mask-keyhole': return wrap(`<span class="intro-keyhole"><i></i><b></b></span>`);
    case 'type-split': return wrap(`<strong class="intro-type-split"><span>Frontend</span><span>Frames.</span></strong>`);
    case 'type-chars': return wrap(`<strong class="intro-type-chars" aria-label="Frontend Frames.">${chars('Frontend Frames.')}</strong>`);
    case 'type-fill': return wrap(`<strong class="intro-type-fill"><span>Frontend Frames.</span><span aria-hidden="true">Frontend Frames.</span></strong>`);
    case 'type-marquee': return wrap(`<span class="intro-marquee"><b>FRONTEND FRAMES · INTERFACE MAGAZINE · FRONTEND FRAMES ·</b></span>`);
    case 'type-stack': return wrap(`<span class="intro-type-stack"><small>ISSUE 01</small><b>Frontend<br>Frames.</b><i></i></span>`);
    case 'type-underline': return wrap(`<span class="intro-underline">${word}<i></i></span>`);
    case 'type-wheel': return wrap(`<span class="intro-wheel"><span><b>Design</b><b>Motion</b><b>Frontend Frames.</b></span></span>`);
    case 'type-scramble': return wrap(`<strong class="intro-scramble" data-scramble="Frontend Frames.">Frontend Frames.</strong>`);
    case 'count-percent': return wrap(`<b class="intro-count" data-count-value>0%</b><span class="intro-count-track"><i data-count-fill></i></span>`);
    case 'count-segments': return wrap(`<span class="intro-seg-count"><b class="intro-count" data-count-value>0%</b><span class="intro-segments">${'<i></i>'.repeat(10)}</span></span>`);
    case 'count-ring': return wrap(`<span class="intro-ring-count"><svg viewBox="0 0 100 100"><circle class="ring-track" cx="50" cy="50" r="44"/><circle class="ring-value" data-count-ring cx="50" cy="50" r="44"/></svg>${mark('intro-mark intro-mark--small')}<b class="intro-count" data-count-value>0%</b></span>`);
    case 'count-odometer': return wrap(`<span class="intro-odometer"><b class="intro-count" data-count-value>000</b><small>FRAMES</small></span>`);
    case 'count-steps': return wrap(`<span class="intro-step-count"><span class="intro-steps">${'<i></i>'.repeat(10)}</span><b class="intro-count" data-count-value>0%</b></span>`);
    case 'count-year': return wrap(`<span class="intro-year-count"><small>ISSUE</small><b class="intro-count" data-count-value>2016</b></span>`);
    case 'count-corner': return wrap(`<span class="intro-corner-count"><b class="intro-count" data-count-value>0%</b></span>`);
    case 'grid-wave': return wrap(mark('intro-mark intro-mark--small'));
    case 'grid-columns': return wrap(`<span class="intro-bottom-word">Frontend Frames.</span>`);
    case 'grid-checker': return wrap('');
    case 'grid-mosaic': return wrap(`<span class="intro-mosaic-mark">${mark('intro-mark intro-mark--small')}</span>`);
    case 'grid-blueprint': return wrap(`<span class="intro-blueprint intro-blueprint--grid"><i class="bp-tl"></i><i class="bp-tr"></i><i class="bp-bl"></i><i class="bp-br"></i>${mark()}</span>`);
    case 'grid-pixels': return wrap(`<span class="intro-pixel-word">FRAMES</span>`);
    case 'sig-lock': return wrap(`<span class="intro-sig-lock"><i></i><i></i>${lockup}<b></b></span>`);
    case 'sig-editorial': return wrap(`<span class="intro-editorial"><small>INTERFACE MAGAZINE</small><b>Frontend<br>Frames.</b><i></i></span>`);
    case 'sig-sweep': return wrap(`<span class="intro-sweep-word">Frontend <em>Frames.</em></span>`);
    case 'sig-flip': return wrap(`<span class="intro-archive-card"><small>ARCHIVE / 01</small>${mark('intro-mark intro-mark--small')}<b>Frontend Frames.</b></span>`);
    case 'sig-zoom': return wrap(mark('intro-mark intro-mark--zoom'));
    default: return wrap(lockup);
  }
}
const mini=`<div class="intro-mini" aria-hidden="true">
  <div class="intro-mini-nav"><span class="intro-mini-brand">${mark()}<b>Frontend Frames</b></span><span class="intro-mini-links">Collection&nbsp;&nbsp;Animation&nbsp;&nbsp;Components&nbsp;&nbsp;Icons</span><span class="intro-mini-search">⌘K&nbsp; Search</span></div>
  <div class="intro-mini-hero">
    <div class="intro-mini-copy"><p class="intro-mini-kicker">INTERFACE MAGAZINE · ISSUE 01</p><h4>Frames in<br><em>motion.</em></h4><p class="intro-mini-sub">A living archive of interface studies — intros, loaders, themes and components, each one playable.</p><div class="intro-mini-cta"><span class="is-solid">Explore collection</span><span>View briefs</span></div></div>
    <figure class="intro-mini-feature"><div class="intro-mini-feature-art"><span class="intro-mini-feature-mark">${mark('intro-mark intro-mark--large')}</span><b>Intro<br>Frames.</b></div><figcaption><span>I01 / Shutters</span><span>50 studies</span></figcaption></figure>
  </div>
  <div class="intro-mini-cards"><article><small>ANIMATION</small><b>Slot Odometer</b><span>A1 · Typography</span></article><article><small>COMPONENTS</small><b>Paper Receipt</b><span>C1 · Interactive</span></article><article><small>ICONS</small><b>610 glyphs</b><span>Search · Copy · Tray</span></article></div>
</div>`;
const panelCounts={'panels-up':5,'panels-fold':8,'panels-split':2,'panels-edges':4,'panels-diagonal':6,'panels-zipper':10,'panels-letterbox':2,'panels-corners':4};
const gridCounts={'grid-wave':24,'grid-columns':6,'grid-checker':24,'grid-mosaic':20,'grid-blueprint':24,'grid-pixels':24};
const overlay=x=>{
  const panels=panelCounts[x.pattern]||0;
  const tiles=gridCounts[x.pattern]||0;
  return `<div class="intro-overlay" aria-hidden="true">${panels?`<div class="intro-panels">${'<i></i>'.repeat(panels)}</div>`:''}${tiles?`<div class="intro-grid">${'<i></i>'.repeat(tiles)}</div>`:''}<div class="intro-shape"></div>${centerFor(x)}</div>`;
};
function stage(x,extra='',transparent=false){return `<div class="intro-preview intro-${x.id.toLowerCase()} pat-${x.pattern} ${extra}" data-intro-stage="${x.id}" data-intro-pattern="${x.pattern}" style="--dur:${x.dur}s;--ease:${x.ease}" role="img" aria-label="Playable preview of ${esc(x.name)}">${transparent?'':mini}${overlay(x)}</div>`}
const stories=document.querySelector('#stories');
if(stories){
  const frag=document.createDocumentFragment();
  ITEMS.forEach(x=>{
    const a=document.createElement('article');
    a.className='story story--intro';a.id=x.id.toLowerCase();a.dataset.cat='intros';a.dataset.tags='interactive';
    a.dataset.introCat=x.cat.toLowerCase();a.dataset.introTrigger=x.trigger.toLowerCase();a.dataset.saveSlug='intro-'+x.id.toLowerCase();a.dataset.saveHref='./?cat=intros#'+x.id.toLowerCase();a.dataset.brief=briefFor(x);
    a.innerHTML=`<div class="story-top micro"><span>${x.id} / ${esc(x.cat)}</span><span>${esc(x.trigger)} · ${x.dur.toFixed(2)}s</span></div>${stage(x)}<div class="story-body"><p class="story-kicker micro">Intro · ${esc(x.cat)}</p><h3>${esc(x.name)}</h3><p class="story-summary">${esc(x.summary)}</p><div class="story-insight"><p>${esc(x.how)} Timing ${x.dur.toFixed(2)}s · ${esc(x.ease)}.</p></div><div class="story-actions"><button type="button" data-intro-try="${x.id}">Try on site</button><button class="prompt-action" type="button" data-title="${esc(x.name)}" data-number="${x.id}">View &amp; copy brief ↗</button></div></div>`;
    frag.append(a);
  });
  stories.append(frag);
}
window.INTRO_CATALOG=ITEMS.map(x=>({code:x.id,name:x.name,icon:'intros',cat:'Intro · '+x.cat,href:'?cat=intros#'+x.id.toLowerCase()}));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const itemFor=stageEl=>ITEMS.find(x=>x.id===stageEl?.dataset.introStage);
function setCount(stageEl,p){
  const x=itemFor(stageEl); if(!x)return;
  const value=stageEl.querySelector('[data-count-value]');
  const pct=Math.round(p*100);
  if(value){
    if(x.pattern==='count-year') value.textContent=String(2016+Math.round(p*10));
    else if(x.pattern==='count-odometer') value.textContent=String(pct).padStart(3,'0');
    else if(x.pattern==='count-steps') value.textContent=(Math.floor(p*10)*10)+'%';
    else value.textContent=pct+'%';
  }
  const fill=stageEl.querySelector('[data-count-fill]'); if(fill) fill.style.transform=`scaleX(${p})`;
  const ring=stageEl.querySelector('[data-count-ring]');
  if(ring){const c=2*Math.PI*44;ring.style.strokeDasharray=String(c);ring.style.strokeDashoffset=String(c*(1-p));}
  stageEl.querySelectorAll('.intro-segments i,.intro-steps i').forEach((el,i)=>el.classList.toggle('is-on',p>=(i+1)/10));
}
function stopStage(stageEl){
  if(!stageEl)return;
  clearTimeout(stageEl._introTimer);stageEl._introTimer=null;
  if(stageEl._introRaf)cancelAnimationFrame(stageEl._introRaf);stageEl._introRaf=null;
  clearInterval(stageEl._introScramble);stageEl._introScramble=null;
}
function play(stageEl){
  const x=itemFor(stageEl); if(!stageEl||!x||reduced.matches)return 0;
  stopStage(stageEl);
  stageEl.classList.remove('is-playing','is-settled');void stageEl.offsetWidth;
  setCount(stageEl,0);
  stageEl.classList.add('is-playing');
  const total=Math.round(x.dur*1000)+180;
  if(x.pattern.startsWith('count-')){
    const countDur=Math.round(x.dur*680);let t0=null;
    const tick=t=>{
      if(t0===null)t0=t;
      const raw=Math.min(1,(t-t0)/countDur);
      const eased=x.pattern==='count-steps'?Math.floor(raw*10)/10:1-Math.pow(1-raw,3);
      setCount(stageEl,raw>=1?1:eased);
      if(raw<1&&stageEl.isConnected)stageEl._introRaf=requestAnimationFrame(tick);
      else stageEl._introRaf=null;
    };
    stageEl._introRaf=requestAnimationFrame(tick);
  }
  const scramble=stageEl.querySelector('[data-scramble]');
  if(scramble){
    const finalText=scramble.dataset.scramble,glyphs='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';
    let frame=0;
    stageEl._introScramble=setInterval(()=>{
      frame++;
      const settled=Math.floor(frame/2);
      scramble.textContent=[...finalText].map((c,i)=>i<settled||c===' '?c:glyphs[(frame*7+i*11)%glyphs.length]).join('');
      if(settled>=finalText.length){scramble.textContent=finalText;clearInterval(stageEl._introScramble);stageEl._introScramble=null;}
    },42);
  }
  stageEl._introTimer=setTimeout(()=>{
    stageEl.classList.remove('is-playing');stageEl.classList.add('is-settled');stageEl._introTimer=null;
  },total);
  return total;
}
function openFull(x,capture=false){
  document.querySelector('.intro-full')?.remove();
  const wrap=document.createElement('div');wrap.className='intro-full'+(capture?' is-capture':' is-transparent');
  wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label',x.name+' intro preview');
  wrap.innerHTML=stage(x,'intro-preview--full',!capture)+(capture?'':'<button type="button" class="intro-skip">Skip ↵</button>');
  document.body.append(wrap);document.body.style.overflow='hidden';
  const st=wrap.querySelector('[data-intro-stage]');
  requestAnimationFrame(()=>play(st));
  let closed=false,autoTimer=null;
  const close=()=>{if(closed)return;closed=true;clearTimeout(autoTimer);stopStage(st);wrap.classList.add('is-leaving');setTimeout(()=>{wrap.remove();document.body.style.overflow=''},220);removeEventListener('keydown',keys)};
  const keys=e=>{if(e.key==='Escape')close();if(capture&&(e.key==='r'||e.key==='R'))play(st)};
  addEventListener('keydown',keys);
  wrap.querySelector('.intro-skip')?.addEventListener('click',close);
  if(!capture)autoTimer=setTimeout(close,reduced.matches?350:(x.dur*1000+1050));
  return close;
}
document.addEventListener('click',e=>{
  const full=e.target.closest('[data-intro-try]');
  if(full){e.preventDefault();e.stopPropagation();const x=ITEMS.find(i=>i.id===full.dataset.introTry);if(x)openFull(x)}
});
/* Subcategory + trigger filters */
const tools=document.querySelector('#intro-tools');
if(tools){
  tools.addEventListener('click',e=>{
    const b=e.target.closest('[data-intro-filter],[data-intro-trigger-filter]');if(!b)return;
    if(b.dataset.introFilter!==undefined){window.__introFilter=b.dataset.introFilter;tools.querySelectorAll('[data-intro-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}
    else{window.__introTrigger=b.dataset.introTriggerFilter;tools.querySelectorAll('[data-intro-trigger-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}
    document.querySelector('#collection-search')?.dispatchEvent(new Event('input',{bubbles:true}));
  });
}
/* Clean lifecycle: finish -> settled hold -> repeat only while still visible. */
const visibleStages=new Set();
const SETTLED_HOLD=2800;
function scheduleStage(stageEl,initialDelay=0){
  stopStage(stageEl);
  if(reduced.matches||document.hidden||!visibleStages.has(stageEl))return;
  stageEl._introTimer=setTimeout(function cycle(){
    if(!visibleStages.has(stageEl)||document.hidden)return;
    const total=play(stageEl);
    /* play() owns _introTimer until settled; queue the next cycle after it. */
    const waitForSettled=()=>{
      if(!visibleStages.has(stageEl)||document.hidden)return;
      if(stageEl.classList.contains('is-playing')){stageEl._introTimer=setTimeout(waitForSettled,120);return;}
      stageEl._introTimer=setTimeout(cycle,SETTLED_HOLD);
    };
    stageEl._introTimer=setTimeout(waitForSettled,total+40);
  },initialDelay);
}
if('IntersectionObserver' in window&&!reduced.matches){
  const stages=[...document.querySelectorAll('#stories [data-intro-stage]')];
  const io=new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting){
      visibleStages.add(en.target);
      scheduleStage(en.target,(stages.indexOf(en.target)%5)*140);
    }else{
      visibleStages.delete(en.target);stopStage(en.target);
      en.target.classList.remove('is-playing');en.target.classList.add('is-settled');
    }
  }),{threshold:.35});
  stages.forEach(s=>io.observe(s));
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)visibleStages.forEach(stopStage);
    else visibleStages.forEach((s,i)=>scheduleStage(s,i%5*140));
  });
}
const capture=new URLSearchParams(location.search).get('capture');
if(capture){const x=ITEMS.find(i=>i.id.toLowerCase()===capture.toLowerCase());if(x)openFull(x,true)}
})();
