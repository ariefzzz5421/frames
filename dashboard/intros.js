/* Intro Frames catalog: 100 distinct playable intro studies injected before magazine.js transforms. */
(function(){
'use strict';
const ITEMS=[{"id":"I01","name":"Five-Panel Shutter","cat":"Shutters","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Five vertical panels lift in a crisp left-to-right stagger.","how":"Logo lock first, then panels exit upward with 60ms stagger and pointer-events disabled.","pattern":"panels-up"},{"id":"I02","name":"Venetian Blind","cat":"Shutters","trigger":"Instant","dur":1.1,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Eight horizontal slats fold away like editorial blinds.","how":"Alternate slat origins so the reveal ripples instead of sliding as one block.","pattern":"panels-fold"},{"id":"I03","name":"Center Split Doors","cat":"Shutters","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Two doors part from the center around the wordmark.","how":"Keep the seam aligned to the logo, then translate both halves outward.","pattern":"panels-split"},{"id":"I04","name":"Edge-In Curtain","cat":"Shutters","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Outer curtains sweep inward, pause, then release the page.","how":"Use two phases: cover quickly, hold the mark, exit toward the edges.","pattern":"panels-edges"},{"id":"I05","name":"Diagonal Blade","cat":"Shutters","trigger":"Instant","dur":1.05,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Angled blades slice diagonally across the viewport.","how":"Skew each panel slightly and stagger along the diagonal axis.","pattern":"panels-diagonal"},{"id":"I06","name":"Zipper Reveal","cat":"Shutters","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Alternating columns unzip upward and downward.","how":"Alternate direction by index for a mechanical zipper rhythm.","pattern":"panels-zipper"},{"id":"I07","name":"Letterbox Shutter","cat":"Shutters","trigger":"Session-Gated","dur":1.15,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Cinema bars expand from a narrow letterbox to full frame.","how":"Animate clip-path inset from 42% vertical to zero.","pattern":"panels-letterbox"},{"id":"I08","name":"Corner Shutters","cat":"Shutters","trigger":"Instant","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Four corner plates retreat diagonally to their corners.","how":"Anchor each plate to its own corner and scale down as it leaves.","pattern":"panels-corners"},{"id":"I09","name":"Logo Stroke Draw","cat":"Splash","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"The overlapping-frame emblem draws itself before the wordmark rises.","how":"Stroke-dashoffset the mark, pop the accent dot, then unmask upward.","pattern":"splash-draw"},{"id":"I10","name":"Wordmark Mask Rise","cat":"Splash","trigger":"Session-Gated","dur":1.1,"ease":"cubic-bezier(.22,1,.36,1)","summary":"The serif wordmark slides out of a tight overflow mask.","how":"Clip the title line and translate it from 110% to zero.","pattern":"splash-word"},{"id":"I11","name":"Accent Dot Bloom","cat":"Splash","trigger":"Instant","dur":1.0,"ease":"cubic-bezier(.22,1,.36,1)","summary":"A single accent dot blooms into the full opening canvas.","how":"Scale a circular mask from the logo dot while fading the mark.","pattern":"splash-dot"},{"id":"I12","name":"Concentric Ring Splash","cat":"Splash","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Three rings expand from the emblem and clear the stage.","how":"Stagger ring scale and opacity; never use blur for the glow.","pattern":"splash-rings"},{"id":"I13","name":"Monogram Stamp","cat":"Splash","trigger":"Instant","dur":0.95,"ease":"cubic-bezier(.34,1.56,.64,1)","summary":"The monogram stamps in with a tactile overshoot.","how":"Scale from 1.18 to 1 with a short settle and hairline flash.","pattern":"splash-stamp"},{"id":"I14","name":"Orbit Emblem","cat":"Splash","trigger":"Interactive","dur":1.4,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A satellite dot orbits the emblem before the curtain lifts.","how":"Rotate a wrapper while counter-rotating the dot to keep it crisp.","pattern":"splash-orbit"},{"id":"I15","name":"Blueprint Splash","cat":"Splash","trigger":"Session-Gated","dur":1.35,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Registration marks and ruler ticks assemble around the logo.","how":"Draw corner marks first, then reveal the page through the frame.","pattern":"splash-blueprint"},{"id":"I16","name":"Quiet Fade Splash","cat":"Splash","trigger":"Instant","dur":0.9,"ease":"ease-out","summary":"A calm logo hold dissolves directly into the homepage.","how":"Fade and translate the overlay only; ideal for reduced-motion fallback.","pattern":"splash-fade"},{"id":"I17","name":"Radial Iris","cat":"Masks","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A circular iris opens from the center of the screen.","how":"Animate clip-path circle from 0% to 75% at the logo center.","pattern":"mask-circle"},{"id":"I18","name":"Diamond Aperture","cat":"Masks","trigger":"Interactive","dur":1.15,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A diamond window expands until its points leave the frame.","how":"Use a polygon clip-path and scale beyond the viewport diagonal.","pattern":"mask-diamond"},{"id":"I19","name":"Archway Reveal","cat":"Masks","trigger":"Session-Gated","dur":1.3,"ease":"cubic-bezier(.22,1,.36,1)","summary":"An editorial arch grows upward like a doorway.","how":"Clip with an inset arch radius and ease the height before width.","pattern":"mask-arch"},{"id":"I20","name":"Vertical Slit","cat":"Masks","trigger":"Instant","dur":1.05,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A hairline slit widens into the full page.","how":"Start at 2px wide, hold, then expand symmetrically.","pattern":"mask-slit"},{"id":"I21","name":"Horizontal Aperture","cat":"Masks","trigger":"Instant","dur":1.05,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A horizon line opens into a widescreen frame.","how":"Expand clip-path vertically from the optical center.","pattern":"mask-horizon"},{"id":"I22","name":"Blob Mask","cat":"Masks","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.65,0,.35,1)","summary":"An organic blob mask morphs open without blur.","how":"Morph border-radius on a scaled mask layer, transform only.","pattern":"mask-blob"},{"id":"I23","name":"Triangle Wedge","cat":"Masks","trigger":"Interactive","dur":1.15,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A triangular wedge sweeps the cover away.","how":"Rotate the clip polygon origin from the lower-left corner.","pattern":"mask-triangle"},{"id":"I24","name":"Keyhole Reveal","cat":"Masks","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"The page is glimpsed through a keyhole before it expands.","how":"Combine a small circle with a narrow stem, then scale the mask.","pattern":"mask-keyhole"},{"id":"I25","name":"Split-Line Title","cat":"Typography","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Two headline lines slide in from opposite sides.","how":"Translate each line on X with opposing signs and a shared mask.","pattern":"type-split"},{"id":"I26","name":"Character Cascade","cat":"Typography","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Letters rise one by one in a measured cascade.","how":"Split text accessibly, stagger 24ms, keep the full label for AT.","pattern":"type-chars"},{"id":"I27","name":"Outline to Fill","cat":"Typography","trigger":"Instant","dur":1.1,"ease":"ease-out","summary":"Outlined display type fills with ink from left to right.","how":"Layer stroked and filled text; clip the filled copy progressively.","pattern":"type-fill"},{"id":"I28","name":"Marquee Gate","cat":"Typography","trigger":"Interactive","dur":1.4,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A mono marquee band crosses, then splits to reveal.","how":"Move one band horizontally while the cover exits vertically.","pattern":"type-marquee"},{"id":"I29","name":"Stacked Issue Title","cat":"Typography","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Issue number, title, and subtitle stack into place.","how":"Reveal metadata first, title second, rule last.","pattern":"type-stack"},{"id":"I30","name":"Underline Draw","cat":"Typography","trigger":"Instant","dur":1.0,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A cobalt rule draws beneath the wordmark and opens the page.","how":"ScaleX the rule from the logo dot, then fade the overlay.","pattern":"type-underline"},{"id":"I31","name":"Rotating Word Wheel","cat":"Typography","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Three words rotate through a vertical slot before settling.","how":"Translate a word column in steps with a masked viewport.","pattern":"type-wheel"},{"id":"I32","name":"Scramble Settle","cat":"Typography","trigger":"Interactive","dur":1.2,"ease":"steps(12,end)","summary":"Mono glyphs scramble, then settle into the brand name.","how":"Use stepped opacity/translate swaps; final text remains real DOM.","pattern":"type-scramble"},{"id":"I33","name":"Tabular Percent","cat":"Counters","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A large tabular percentage counts with a hairline track.","how":"Drive number and fill from one eased value; never fake stages.","pattern":"count-percent"},{"id":"I34","name":"Segmented Counter","cat":"Counters","trigger":"Instant","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Segmented progress fills beside a live percentage.","how":"Light segments from the same progress value as the number.","pattern":"count-segments"},{"id":"I35","name":"Ring Counter","cat":"Counters","trigger":"Interactive","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Progress travels around a ring around the emblem.","how":"Use stroke-dashoffset synced to the displayed count.","pattern":"count-ring"},{"id":"I36","name":"Odometer Roll","cat":"Counters","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Digits roll like a mechanical odometer to 100.","how":"Translate digit columns with different durations per place.","pattern":"count-odometer"},{"id":"I37","name":"Step Counter","cat":"Counters","trigger":"Session-Gated","dur":1.15,"ease":"steps(10,end)","summary":"Ten discrete steps tick from 00 to 100.","how":"Use stepped timing for a technical, deliberate cadence.","pattern":"count-steps"},{"id":"I38","name":"Year Counter","cat":"Counters","trigger":"Instant","dur":1.25,"ease":"cubic-bezier(.22,1,.36,1)","summary":"An issue year counts up before the cover lifts.","how":"Count to the configured year, then reveal on the final tick.","pattern":"count-year"},{"id":"I39","name":"Corner Counter","cat":"Counters","trigger":"Interactive","dur":1.1,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A small corner counter expands into the full frame.","how":"Scale the counter block from the corner as progress completes.","pattern":"count-corner"},{"id":"I40","name":"Tile Wave","cat":"Grids","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Grid tiles flip away in a diagonal wave.","how":"Delay tiles by row plus column for a traveling wave.","pattern":"grid-wave"},{"id":"I41","name":"Column Grid","cat":"Grids","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Six columns drop at different speeds like a skyline.","how":"Vary column duration slightly while keeping one exit direction.","pattern":"grid-columns"},{"id":"I42","name":"Checker Dissolve","cat":"Grids","trigger":"Instant","dur":1.15,"ease":"ease-out","summary":"Checkerboard cells dissolve in alternating phases.","how":"Fade black and white cells in two offset groups.","pattern":"grid-checker"},{"id":"I43","name":"Mosaic Reveal","cat":"Grids","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Mosaic blocks shrink toward their centers.","how":"Scale each tile down with radial distance delay.","pattern":"grid-mosaic"},{"id":"I44","name":"Blueprint Grid","cat":"Grids","trigger":"Session-Gated","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A drafting grid draws itself, then folds away.","how":"Animate hairlines before tiles exit along the grid axes.","pattern":"grid-blueprint"},{"id":"I45","name":"Pixel Steps","cat":"Grids","trigger":"Instant","dur":1.1,"ease":"steps(8,end)","summary":"Chunky pixel blocks step off in retro increments.","how":"Use stepped transforms and a coarse 8-column grid.","pattern":"grid-pixels"},{"id":"I46","name":"Frame Lock Signature","cat":"Signature","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Frames glide into alignment, wordmark rises, shutters unmask.","how":"The complete signature: lock, rise, hairline, staggered exit.","pattern":"sig-lock"},{"id":"I47","name":"Editorial Issue Open","cat":"Signature","trigger":"Session-Gated","dur":1.35,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Cover lines assemble like a magazine front page.","how":"Metadata, serif title, rule, then page reveal in reading order.","pattern":"sig-editorial"},{"id":"I48","name":"Cobalt Sweep Signature","cat":"Signature","trigger":"Instant","dur":1.15,"ease":"cubic-bezier(.76,0,.24,1)","summary":"A cobalt leading edge sweeps the cover off-screen.","how":"One accent beam leads a full-bleed wipe with a calm settle.","pattern":"sig-sweep"},{"id":"I49","name":"Archive Card Flip","cat":"Signature","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"The intro card flips like an archive index card.","how":"RotateY the cover with backface hidden and a soft shadow shift.","pattern":"sig-flip"},{"id":"I50","name":"Zoom Through Frame","cat":"Signature","trigger":"Interactive","dur":1.2,"ease":"cubic-bezier(.76,0,.24,1)","summary":"The camera pushes through the overlapping-frame emblem.","how":"Scale the mark past the viewport while the page settles from 1.02.","pattern":"sig-zoom"},{"id":"I51","name":"Slingshot Launch","cat":"Kinetic","trigger":"Interactive","dur":1.15,"ease":"cubic-bezier(.34,1.56,.64,1)","summary":"The lockup is pulled back, stretched, then launched into place.","how":"Compress scaleX on the pull, release past center, and settle with one overshoot.","pattern":"kin-slingshot"},{"id":"I52","name":"Pendulum Swing","cat":"Kinetic","trigger":"Session-Gated","dur":1.4,"ease":"cubic-bezier(.65,0,.35,1)","summary":"The wordmark swings from a hairline string and settles level.","how":"Rotate from a top-center origin with decaying angles; never swing past the frame.","pattern":"kin-pendulum"},{"id":"I53","name":"Gravity Drop","cat":"Kinetic","trigger":"Instant","dur":1.1,"ease":"cubic-bezier(.34,1.56,.64,1)","summary":"The wordmark drops in, squashes on landing, and recovers.","how":"Pair the fall with a ground shadow that widens as the type lands.","pattern":"kin-gravity"},{"id":"I54","name":"Recoil Kick","cat":"Kinetic","trigger":"Interactive","dur":0.95,"ease":"cubic-bezier(.22,1,.36,1)","summary":"The lockup kicks backward like a fired mechanism, then returns.","how":"One fast recoil, an accent flash, and a calm return to the exact lockup.","pattern":"kin-recoil"},{"id":"I55","name":"Spiral Vortex","cat":"Kinetic","trigger":"Session-Gated","dur":1.3,"ease":"cubic-bezier(.76,0,.24,1)","summary":"The emblem spirals in from a point before the wordmark rises.","how":"Rotate and scale the mark on one curve so it unwinds into alignment.","pattern":"kin-spiral"},{"id":"I56","name":"Waveform Letters","cat":"Kinetic","trigger":"Interactive","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Letters ride a traveling sine wave into the wordmark.","how":"Stagger each glyph on the same up-down keyframe for a continuous wave.","pattern":"kin-wave"},{"id":"I57","name":"Domino Fall","cat":"Kinetic","trigger":"Instant","dur":1.2,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Five bars topple in sequence and knock the wordmark awake.","how":"Rotate each bar from its base with a short stagger; the last one triggers the pop.","pattern":"kin-domino"},{"id":"I58","name":"Elastic Snap","cat":"Kinetic","trigger":"Interactive","dur":1.05,"ease":"cubic-bezier(.34,1.56,.64,1)","summary":"The wordmark stretches wide, then snaps back to true width.","how":"Anchor scaleX left so the stretch reads as tension, not zoom.","pattern":"kin-elastic"},{"id":"I59","name":"Ricochet Mark","cat":"Kinetic","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.65,0,.35,1)","summary":"The emblem ricochets corner to corner before landing center.","how":"Keyframe three impact points with squash, then reveal the wordmark on landing.","pattern":"kin-ricochet"},{"id":"I60","name":"Tumble Roll","cat":"Kinetic","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"The lockup rolls in from the left and stops upright.","how":"Couple one full rotation to the travel distance so the roll feels grounded.","pattern":"kin-tumble"},{"id":"I61","name":"Kaleidoscope Converge","cat":"Optical","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Four rotated emblems converge into a single centered mark.","how":"Mirror the mark at quarter turns and collapse all copies to one point.","pattern":"opt-kaleidoscope"},{"id":"I62","name":"Prism Split","cat":"Optical","trigger":"Instant","dur":1.1,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Offset color copies of the wordmark align into one sharp lockup.","how":"Start with accent and ink copies displaced, then register them exactly.","pattern":"opt-prism"},{"id":"I63","name":"Focus Pull","cat":"Optical","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A soft, oversized lockup pulls into crisp focus inside brackets.","how":"Use scale and opacity only \u2014 no blur \u2014 while corner brackets close in.","pattern":"opt-focus"},{"id":"I64","name":"Scanline Reveal","cat":"Optical","trigger":"Instant","dur":1.15,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A cobalt scanline sweeps down and prints the wordmark line by line.","how":"Clip the type in sync with the moving scanline so the reveal tracks it.","pattern":"opt-scanline"},{"id":"I65","name":"Moir\u00e9 Interference","cat":"Optical","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Two striped fields rotate against each other around the emblem.","how":"Counter-rotate fine line patterns slowly; keep the mark still at center.","pattern":"opt-moire"},{"id":"I66","name":"Halftone Dissolve","cat":"Optical","trigger":"Instant","dur":1.2,"ease":"ease-out","summary":"A halftone dot field shrinks away to leave the wordmark.","how":"Scale dot tiles down in sequence over the logo canvas, then pop the type.","pattern":"opt-halftone"},{"id":"I67","name":"Aperture Blades","cat":"Optical","trigger":"Interactive","dur":1.25,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Six aperture blades rotate open around the emblem.","how":"Rotate a blade ring while scaling it out so the opening widens mechanically.","pattern":"opt-aperture"},{"id":"I68","name":"Mirror Fold","cat":"Optical","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"A mirrored wordmark folds up and merges with the original.","how":"Flip the reflection on the baseline axis and fade it as the two meet.","pattern":"opt-mirror"},{"id":"I69","name":"Strobe Frames","cat":"Optical","trigger":"Interactive","dur":1.05,"ease":"steps(6,end)","summary":"The emblem strobes through three positions before locking center.","how":"Use stepped timing for hard cuts between ghost positions, no tweening.","pattern":"opt-strobe"},{"id":"I70","name":"Parallax Depth","cat":"Optical","trigger":"Session-Gated","dur":1.35,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Three frame layers drift at different depths into alignment.","how":"Offset each layer by depth, then converge them on the wordmark.","pattern":"opt-parallax"},{"id":"I71","name":"Drop Cap Open","cat":"Editorial","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"An oversized drop cap lands and the rest of the name slides out.","how":"Let the initial set the baseline, then reveal the remaining letters behind it.","pattern":"ed-dropcap"},{"id":"I72","name":"Column Rules","cat":"Editorial","trigger":"Session-Gated","dur":1.3,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Newspaper columns drop away column by column.","how":"Three ruled panels exit downward at staggered delays over the masthead.","pattern":"ed-columns"},{"id":"I73","name":"Broadsheet Unfold","cat":"Editorial","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A broadsheet page unfolds from its top edge.","how":"RotateX from the top hinge with perspective, masthead printed on the sheet.","pattern":"ed-broadsheet"},{"id":"I74","name":"Redaction Lift","cat":"Editorial","trigger":"Interactive","dur":1.15,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Black redaction bars slide off the wordmark to disclose it.","how":"Cover each word with its own bar and withdraw them in reading order.","pattern":"ed-redaction"},{"id":"I75","name":"Footnote Rise","cat":"Editorial","trigger":"Instant","dur":1.1,"ease":"cubic-bezier(.22,1,.36,1)","summary":"A footnote rule draws and its note rises beneath the wordmark.","how":"Title first, rule second, small-print note last \u2014 true editorial order.","pattern":"ed-footnote"},{"id":"I76","name":"Index Tabs","cat":"Editorial","trigger":"Interactive","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Archive index tabs stagger in beside the wordmark.","how":"Slide numbered tabs from the left edge in sequence, then set the title.","pattern":"ed-tabs"},{"id":"I77","name":"Pull Quote","cat":"Editorial","trigger":"Session-Gated","dur":1.2,"ease":"cubic-bezier(.22,1,.36,1)","summary":"A giant quote mark sets an italic wordmark like a pull quote.","how":"Scale the quote glyph in first, then rise the italic line beneath it.","pattern":"ed-pullquote"},{"id":"I78","name":"Typewriter Byline","cat":"Editorial","trigger":"Interactive","dur":1.3,"ease":"steps(16,end)","summary":"The byline types itself in mono with a blinking caret.","how":"Reveal with a stepped clip so characters appear one keystroke at a time.","pattern":"ed-typewriter"},{"id":"I79","name":"Page Spread Turn","cat":"Editorial","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Two pages swing open like a magazine spread.","how":"Hinge each page on the center spine and rotate them outward in 3D.","pattern":"ed-spread"},{"id":"I80","name":"Crop Marks Close","cat":"Editorial","trigger":"Session-Gated","dur":1.15,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Print crop marks travel inward to frame the wordmark exactly.","how":"Start marks at the sheet corners and close them onto the lockup bounds.","pattern":"ed-crop"},{"id":"I81","name":"Gear Mesh","cat":"Mechanical","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Two toothed gears mesh and turn the emblem into place.","how":"Counter-rotate dashed gear rings at matched speed around the mark.","pattern":"mech-gears"},{"id":"I82","name":"Piston Pump","cat":"Mechanical","trigger":"Instant","dur":1.15,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Three pistons pump in alternation and lift the wordmark.","how":"Offset each piston's cycle by a third so the motion never stalls.","pattern":"mech-pistons"},{"id":"I83","name":"Conveyor Belt","cat":"Mechanical","trigger":"Interactive","dur":1.25,"ease":"linear","summary":"The wordmark rides a ticked conveyor belt into center frame.","how":"Move belt ticks and type at the same rate, then brake together.","pattern":"mech-conveyor"},{"id":"I84","name":"Lever Pull","cat":"Mechanical","trigger":"Interactive","dur":1.2,"ease":"cubic-bezier(.34,1.56,.64,1)","summary":"A lever is pulled down and drops the wordmark into place.","how":"Rotate the lever first; the title falls on the lever's release beat.","pattern":"mech-lever"},{"id":"I85","name":"Ratchet Dial","cat":"Mechanical","trigger":"Instant","dur":1.1,"ease":"steps(8,end)","summary":"The emblem clicks around a ratchet ring in eight hard steps.","how":"Stepped rotation with a tick ring sells the mechanical detents.","pattern":"mech-ratchet"},{"id":"I86","name":"Spring Coil","cat":"Mechanical","trigger":"Interactive","dur":1.2,"ease":"cubic-bezier(.34,1.56,.64,1)","summary":"The wordmark bounces on a compressing spring coil.","how":"Scale the coil vertically in counterpoint to the type's bounce.","pattern":"mech-spring"},{"id":"I87","name":"Gauge Sweep","cat":"Mechanical","trigger":"Session-Gated","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A gauge needle sweeps its arc and settles on the wordmark.","how":"Overshoot the needle past center, then let it fall back to rest.","pattern":"mech-gauge"},{"id":"I88","name":"Film Sprocket","cat":"Mechanical","trigger":"Session-Gated","dur":1.35,"ease":"linear","summary":"A film strip scrolls past its sprocket holes to the title frame.","how":"Scroll the strip background while the framed wordmark holds center.","pattern":"mech-film"},{"id":"I89","name":"Toggle Switch","cat":"Mechanical","trigger":"Interactive","dur":1.05,"ease":"cubic-bezier(.34,1.56,.64,1)","summary":"A chunky toggle flips on and powers up the wordmark.","how":"Slide the knob with overshoot; the title lights as the switch seats.","pattern":"mech-toggle"},{"id":"I90","name":"Key Turn","cat":"Mechanical","trigger":"Interactive","dur":1.2,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A key turns a quarter rotation and unlocks the wordmark.","how":"Rotate the key 90 degrees, then rise the title as the lock releases.","pattern":"mech-key"},{"id":"I91","name":"Isometric Stack","cat":"Spatial","trigger":"Session-Gated","dur":1.3,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Three isometric frame layers stack into one solid emblem.","how":"Offset layers on the isometric axis, then collapse them into register.","pattern":"spa-isometric"},{"id":"I92","name":"Cube Roll","cat":"Spatial","trigger":"Interactive","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"The emblem cube rolls through two faces and settles front.","how":"Sequence rotateY then rotateX so the cube tumbles in 3D space.","pattern":"spa-cube"},{"id":"I93","name":"Depth Tunnel","cat":"Spatial","trigger":"Interactive","dur":1.35,"ease":"cubic-bezier(.76,0,.24,1)","summary":"Nested frames rush past like a tunnel toward the wordmark.","how":"Scale frames beyond the viewport in stagger; the title stays centered.","pattern":"spa-tunnel"},{"id":"I94","name":"Gravity Well","cat":"Spatial","trigger":"Session-Gated","dur":1.3,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Rings contract into a gravity well that pulls the emblem down.","how":"Contract rings toward center while the mark sinks and settles.","pattern":"spa-gravity"},{"id":"I95","name":"Floating Cards","cat":"Spatial","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.22,1,.36,1)","summary":"Three floating cards drift down and stack behind the wordmark.","how":"Give each card its own tilt and landing delay for a hand-placed feel.","pattern":"spa-cards"},{"id":"I96","name":"Perspective Floor","cat":"Spatial","trigger":"Session-Gated","dur":1.35,"ease":"linear","summary":"A perspective grid floor rolls toward a horizon wordmark.","how":"Tilt the grid plane and scroll its lines toward the viewer.","pattern":"spa-floor"},{"id":"I97","name":"Door Swing","cat":"Spatial","trigger":"Interactive","dur":1.25,"ease":"cubic-bezier(.65,0,.35,1)","summary":"A single door swings open on its hinge to reveal the wordmark.","how":"RotateY from the left hinge with perspective; type waits behind it.","pattern":"spa-door"},{"id":"I98","name":"Elevator Arrival","cat":"Spatial","trigger":"Instant","dur":1.3,"ease":"cubic-bezier(.34,1.56,.64,1)","summary":"An elevator cab rises, brakes with a bounce, and opens on the title.","how":"Travel up past floor ticks, overshoot slightly, then settle level.","pattern":"spa-elevator"},{"id":"I99","name":"Constellation Link","cat":"Spatial","trigger":"Session-Gated","dur":1.4,"ease":"cubic-bezier(.65,0,.35,1)","summary":"Stars connect by drawn lines into the emblem's constellation.","how":"Stroke-draw the connecting lines dot to dot, then set the wordmark.","pattern":"spa-constellation"},{"id":"I100","name":"Portal Ring","cat":"Spatial","trigger":"Interactive","dur":1.3,"ease":"cubic-bezier(.76,0,.24,1)","summary":"The wordmark passes through a rotating portal ring into frame.","how":"Scale the type up through a dashed ring that spins as it opens.","pattern":"spa-portal"}];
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
- Preview canvas is logo-only: centered emblem + wordmark, no miniature navbar, masthead, search, or cards.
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
    case 'kin-slingshot': return wrap(`<span class="n-sling"><i></i>${lockup}</span>`);
    case 'kin-pendulum': return wrap(`<span class="n-pend"><i></i>${lockup}</span>`);
    case 'kin-gravity': return wrap(`<span class="n-drop">${word}<i></i></span>`);
    case 'kin-recoil': return wrap(`<span class="n-recoil">${lockup}<i></i></span>`);
    case 'kin-spiral': return wrap(`<span class="n-stack n-spiral">${mark('intro-mark intro-mark--large')}${word}</span>`);
    case 'kin-wave': return wrap(`<strong class="nw n-wave" aria-label="Frontend Frames.">${chars('Frontend Frames.')}</strong>`);
    case 'kin-domino': return wrap(`<span class="n-stack"><span class="n-domino"><i></i><i></i><i></i><i></i><i></i></span>${word}</span>`);
    case 'kin-elastic': return wrap(`<span class="n-stack n-elastic">${word}<i></i></span>`);
    case 'kin-ricochet': return wrap(`<span class="n-rico">${mark('intro-mark intro-mark--small')}<b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'kin-tumble': return wrap(`<span class="n-tumble">${lockup}</span>`);
    case 'opt-kaleidoscope': return wrap(`<span class="n-stack"><span class="n-kaleid">${mark()}${mark()}${mark()}${mark()}</span><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'opt-prism': return wrap(`<span class="n-prism"><b class="nw">Frontend Frames.</b><b class="nw" aria-hidden="true">Frontend Frames.</b><b class="nw" aria-hidden="true">Frontend Frames.</b></span>`);
    case 'opt-focus': return wrap(`<span class="n-focus"><i></i>${lockup}</span>`);
    case 'opt-scanline': return wrap(`<span class="n-scan"><b class="nw">Frontend <em>Frames.</em></b><i></i></span>`);
    case 'opt-moire': return wrap(`<span class="n-stack"><span class="n-moire"><i></i><i></i>${mark('intro-mark intro-mark--small')}</span><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'opt-halftone': return wrap(`<span class="n-halftone">${word}</span>`);
    case 'opt-aperture': return wrap(`<span class="n-stack"><span class="n-aperture"><i></i><i></i><i></i><i></i><i></i><i></i>${mark('intro-mark intro-mark--small')}</span><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'opt-mirror': return wrap(`<span class="n-mirror"><b class="nw">Frontend <em>Frames.</em></b><b class="nw" aria-hidden="true">Frontend <em>Frames.</em></b></span>`);
    case 'opt-strobe': return wrap(`<span class="n-stack"><span class="n-strobe">${mark()}${mark()}${mark()}</span>${word}</span>`);
    case 'opt-parallax': return wrap(`<span class="n-parallax"><i></i><i></i><i></i><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'ed-dropcap': return wrap(`<span class="n-dropcap"><b>F</b><span><strong>rontend</strong><em>Frames.</em><small class="nmono">Interface Magazine</small></span></span>`);
    case 'ed-columns': return wrap(`<span class="n-stack"><small class="nmono">The Daily Frame</small>${word}</span>`);
    case 'ed-broadsheet': return wrap(`<span class="n-broad"><small class="nmono">Interface Magazine</small><b class="nw">Frontend <em>Frames.</em></b><i></i><i></i></span>`);
    case 'ed-redaction': return wrap(`<span class="n-redact"><b class="nw"><span>Frontend<i></i></span><span>Frames.<i></i></span></b></span>`);
    case 'ed-footnote': return wrap(`<span class="n-foot">${word}<i></i><small class="nmono">* Set in serif, printed in cobalt</small></span>`);
    case 'ed-tabs': return wrap(`<span class="n-tabs"><span class="n-tablist"><i>01</i><i>02</i><i>03</i><i>04</i></span>${word}</span>`);
    case 'ed-pullquote': return wrap(`<span class="n-quote"><b>&ldquo;</b><em>Frontend Frames.</em></span>`);
    case 'ed-typewriter': return wrap(`<span class="n-typew"><b>Frontend Frames.</b><i></i></span>`);
    case 'ed-spread': return wrap(`<span class="n-spread"><i></i><i></i><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'ed-crop': return wrap(`<span class="n-crop"><i></i><i></i><i></i><i></i>${lockup}</span>`);
    case 'mech-gears': return wrap(`<span class="n-stack"><span class="n-gears"><i></i><i></i>${mark('intro-mark intro-mark--small')}</span><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'mech-pistons': return wrap(`<span class="n-stack"><span class="n-pistons"><i></i><i></i><i></i></span>${word}</span>`);
    case 'mech-conveyor': return wrap(`<span class="n-conveyor">${word}<i></i></span>`);
    case 'mech-lever': return wrap(`<span class="n-lever"><span class="n-lever-arm"><i></i></span>${word}</span>`);
    case 'mech-ratchet': return wrap(`<span class="n-stack"><span class="n-ratchet"><i></i>${mark()}</span>${word}</span>`);
    case 'mech-spring': return wrap(`<span class="n-spring">${word}<svg viewBox="0 0 120 36" aria-hidden="true"><polyline points="4,4 16,32 28,4 40,32 52,4 64,32 76,4 88,32 100,4 112,32 116,18"/></svg></span>`);
    case 'mech-gauge': return wrap(`<span class="n-gauge"><span class="n-gauge-arc"><i></i></span>${word}</span>`);
    case 'mech-film': return wrap(`<span class="n-film"><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'mech-toggle': return wrap(`<span class="n-toggle"><span class="n-toggle-track"><i></i></span>${word}</span>`);
    case 'mech-key': return wrap(`<span class="n-key"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="20" r="12"/><path d="M28 28 L54 54 M44 44 L54 38 M50 50 L60 44"/></svg>${word}</span>`);
    case 'spa-isometric': return wrap(`<span class="n-stack"><span class="n-iso"><i></i><i></i><i></i></span><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'spa-cube': return wrap(`<span class="n-stack"><span class="n-cube">${mark('intro-mark intro-mark--large')}</span>${word}</span>`);
    case 'spa-tunnel': return wrap(`<span class="n-tunnel"><i></i><i></i><i></i><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'spa-gravity': return wrap(`<span class="n-stack"><span class="n-well"><i></i><i></i><i></i>${mark('intro-mark intro-mark--small')}</span><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'spa-cards': return wrap(`<span class="n-cards"><i></i><i></i><i></i><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'spa-floor': return wrap(`<span class="n-floor"><b class="nw">Frontend <em>Frames.</em></b><i></i></span>`);
    case 'spa-door': return wrap(`<span class="n-door"><b class="nw">Frontend <em>Frames.</em></b><i></i></span>`);
    case 'spa-elevator': return wrap(`<span class="n-elev"><span class="n-elev-ticks"><i></i><i></i><i></i><i></i></span><span class="n-elev-cab">${mark('intro-mark intro-mark--small')}<b>Frontend Frames.</b></span></span>`);
    case 'spa-constellation': return wrap(`<span class="n-stack"><svg class="n-const" viewBox="0 0 180 90" aria-hidden="true"><polyline points="14,70 48,30 84,52 118,18 152,44 166,74"/><circle cx="14" cy="70" r="3"/><circle cx="48" cy="30" r="3"/><circle cx="84" cy="52" r="3"/><circle cx="118" cy="18" r="3"/><circle cx="152" cy="44" r="3"/><circle cx="166" cy="74" r="3"/></svg><b class="nw">Frontend <em>Frames.</em></b></span>`);
    case 'spa-portal': return wrap(`<span class="n-portal"><i></i><b class="nw">Frontend <em>Frames.</em></b></span>`);
    default: return wrap(lockup);
  }
}
/* Logo-only preview canvas: emblem + wordmark, no mini navbar/masthead/search/cards. */
const mini=`<div class="intro-mini intro-mini--logo" aria-hidden="true"><span class="intro-mini-lockup">${mark('intro-mark intro-mini-mark')}<strong class="intro-mini-word"><span>Frontend</span><span>Frames.</span></strong></span></div>`;
const panelCounts={'ed-columns':3,'panels-up':5,'panels-fold':8,'panels-split':2,'panels-edges':4,'panels-diagonal':6,'panels-zipper':10,'panels-letterbox':2,'panels-corners':4};
const gridCounts={'opt-halftone':24,'grid-wave':24,'grid-columns':6,'grid-checker':24,'grid-mosaic':20,'grid-blueprint':24,'grid-pixels':24};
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
  const catRow=tools.querySelector('[aria-label="Intro categories"]');
  if(catRow){const counts={};ITEMS.forEach(x=>counts[x.cat]=(counts[x.cat]||0)+1);
    catRow.innerHTML=`<button class="chip" type="button" data-intro-filter="all" aria-pressed="true">All (${ITEMS.length})</button>`+Object.entries(counts).map(([c,n])=>`<button class="chip" type="button" data-intro-filter="${c.toLowerCase()}" aria-pressed="false">${esc(c)} (${n})</button>`).join('');}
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
