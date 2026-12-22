/* Loaders L31-L100: 70 unique loader studies injected into #stories before
   magazine.js transforms the cards (defer order). Each entry has a unique
   name + pattern; art is generated per pattern on a black stage.
   Lifecycle mirrors L1-L30: one cycle -> settled hold -> clean remount
   repeat, only while visible (IntersectionObserver adds .lx-on).
   Briefs are generic Project Config text on card.dataset.brief; the
   prompt-action button carries no data-prompt. Try uses its own overlay. */
(function () {
  'use strict';
  /* [name, pattern, summary, how-to-use, cycleSeconds, determinate?] */
  var ITEMS = [
    ["Concentric Squares","concentric-squares","Three nested squares counter-rotate and settle into alignment.","Brand geometry and drafting tools; alternate rotation direction per ring.",2.2],
    ["Crosshair Lock","crosshair-lock","Four corner brackets converge on a center dot like a camera focus lock.","Search, scanning, and target-acquisition states.",1.8],
    ["Spiral Bloom","spiral-bloom","Dots bloom outward along a spiral arm from a bright core.","Generative tools and creative loading moments.",2.4],
    ["Wave Dot Row","wave-dot-row","Nine dots ride a travelling sine wave across the stage.","Streaming data and audio-adjacent waits.",1.9],
    ["Column Chart Grow","column-chart","Six chart columns grow to their values over a hairline baseline.","Analytics dashboards while a query runs.",2.0],
    ["Clock Hands Sweep","clock-hands","Minute and hour hands sweep a full turn at different speeds.","Scheduling, booking, and time-based processing.",2.4],
    ["Compass Needle Settle","compass-needle","A compass needle oscillates, then settles pointing north.","Maps, travel, and location search.",2.6],
    ["Magnet Snap","magnet-snap","Two magnet halves slide together and snap with a spark.","Connect, pair, and sync actions.",1.7],
    ["Battery Segments","battery-segments","Battery segments light one by one inside the cell outline.","Determinate study: light segments from real charge or upload progress only.",2.2,1],
    ["Signal Arcs","signal-arcs","Signal arcs radiate upward from a source dot in sequence.","Connectivity, broadcast, and live-stream states.",1.8],
    ["Stacked Cards Settle","stacked-cards","Three cards fan out, then settle into a neat offset stack.","Decks, queues, and document processing.",2.1],
    ["Aperture Blades","aperture-blades","Six aperture blades rotate open around a bright center.","Photo, camera, and media-import flows.",2.2],
    ["Constellation Link","constellation-link","Stars pop in and hairlines link them into a constellation.","AI graphs, networks, and discovery.",2.5],
    ["Morse Signal","morse-signal","Dots and dashes blink out a short morse rhythm.","Messaging, radio, and retro technical brands.",2.4],
    ["Typewriter Caret","typewriter-caret","Letters type in one by one beside a blinking caret.","Assistant replies and editorial products.",2.3],
    ["Scanline Frame","scanline-frame","A scanline sweeps a framed viewport top to bottom and back.","OCR, document scan, and verification.",2.2],
    ["Radial Cell Grid","radial-cells","A 5x5 cell grid pulses outward from the center cell.","Data grids and matrix-style processing.",2.0],
    ["Orbit Trail","orbit-trail","A bright dot orbits with a fading comet trail behind it.","Sync and background-task indicators.",2.0],
    ["Ellipse Chase","ellipse-chase","Two dots chase each other around a flattened ellipse.","Transfer and exchange between two endpoints.",2.1],
    ["Vortex Spiral Dots","vortex-dots","Dots spiral inward toward a calm center point.","Import, migration, and funnel states.",2.4],
    ["Square Spiral Runner","square-spiral","A runner dot traces a square spiral path corner by corner.","Routing, logistics, and pathfinding.",2.4],
    ["Zigzag Runner","zigzag-runner","A dot runs the peaks of a zigzag trace left to right.","Market data and signal processing.",2.0],
    ["Circle Pack Bloom","circle-pack","Packed circles of different sizes bloom in sequence.","Galleries and media-library loading.",2.1],
    ["Diamond Lattice","diamond-lattice","A 3x3 diamond lattice rotates and pulses in a diagonal wave.","Crypto, engineering, and pattern brands.",2.0],
    ["Chevron March","chevron-march","Four chevrons march rightward, brightening as they pass.","Next-step, deploy, and forward-progress cues.",1.7],
    ["Circular Arrows","circular-arrows","Two arc arrows chase each other around a full circle.","Refresh and retry actions.",1.8],
    ["Swap Arrows","swap-arrows","Two horizontal arrows slide past each other in opposite directions.","Currency, language, and file conversion.",1.8],
    ["Plus Morph","plus-morph","A plus sign rotates into a cross and pulses at center.","Add, expand, and medical or aid contexts.",1.9],
    ["Corner Chase","corner-chase","A dot chases around the four corners of a rectangle.","Framing, cropping, and layout tools.",2.2],
    ["Edge Trace Frame","edge-trace","Four edges draw themselves around a frame in sequence.","Image framing and border or outline tools.",2.2],
    ["Dashed Ring March","dashed-ring","A dashed ring marches around a steady center dot.","Upload and processing with a technical feel.",2.0],
    ["Tick Ring Sequence","tick-ring","Twelve clock ticks light up around the dial in order.","Timers, countdowns, and schedule loading.",2.2],
    ["Segment Ring Fill","segment-ring","Thick ring segments fill clockwise around the center.","Determinate study: fill segments from a real progress value only.",2.4,1],
    ["Quarter Pie Fill","quarter-pie","Pie quarters fill one at a time until the disc is whole.","Determinate study: quarters must reflect real completion stages.",2.2,1],
    ["Sand Fall Pile","sand-fall","Grains fall from a top bar and gather into a small pile.","Long waits where elapsed time should feel honest.",2.4],
    ["Bounce Ball Shadow","bounce-ball","A ball bounces with squash while its shadow breathes below.","Playful consumer apps and games.",2.0],
    ["Rolling Ball Track","rolling-ball","A striped ball rolls across a ground track to the far side.","Delivery, transport, and progress journeys.",2.2],
    ["Newton's Cradle","newtons-cradle","End balls swing out and back in a cradle rhythm.","Physics, education, and premium calm waits.",2.6],
    ["Metronome Tick","metronome","A metronome arm ticks side to side over its scale.","Music practice, tempo, and timed sessions.",2.6],
    ["Speaker Sound Waves","speaker-waves","A speaker emits sound arcs that brighten outward.","Audio playback and voice processing.",1.9],
    ["Heartbeat Core","heartbeat-core","A heart beats twice, rests, and holds its shape.","Health, favorites, and live-presence states.",2.0],
    ["Star Cluster Twinkle","star-cluster","Stars twinkle at different sizes across a small cluster.","Night mode, rewards, and AI sparkle moments.",2.3],
    ["Moon Phase Slide","moon-phase","A shadow slides across the moon through its phases.","Dark-mode transitions and sleep products.",2.6],
    ["Sun Ray Rotate","sun-rays","Sun rays rotate slowly around a warm core.","Weather, energy, and morning routines.",2.6],
    ["Sprout Grow","sprout-grow","A stem grows upward and two leaves unfurl at the top.","Growth, onboarding, and sustainability.",2.4],
    ["Water Drop Fill","water-drop","A droplet outline fills from the bottom like a gauge.","Hydration, refill, and liquid progress.",2.3],
    ["Flame Flicker","flame-flicker","A flame flickers with a smaller inner flame inside.","Streaks, trending, and energy states.",2.0],
    ["Snowflake Drift","snowflake-drift","A snowflake rotates while small flakes drift down around it.","Winter, cooling, and seasonal campaigns.",2.8],
    ["Paper Plane Arc","paper-plane","A paper plane arcs across the stage on a dotted route.","Send, share, and message-delivery states.",2.2],
    ["Rocket Launch Trail","rocket-launch","A rocket lifts off leaving a dotted exhaust trail.","Launch, deploy, and release moments.",2.2],
    ["Conveyor Belt Boxes","conveyor-belt","Boxes ride a conveyor belt over spinning rollers.","Fulfilment, queues, and batch processing.",2.4],
    ["Twin Gear Mesh","twin-gears","Two gears mesh and counter-rotate tooth to tooth.","Settings, builds, and mechanical systems.",2.4],
    ["Pulley Lift","pulley-lift","A pulley wheel turns as a weight rises on its rope.","Uploads and heavy lifting metaphors.",2.4],
    ["Elevator Floor Rise","elevator-rise","An elevator cabin rises past floor lights in its shaft.","Stage study: light floors from real stage completion only.",2.6,1],
    ["Traffic Light Cycle","traffic-light","Traffic lights cycle red, amber, then green.","Approval queues and go or no-go checks.",2.4],
    ["Dice Tumble","dice-tumble","A die tumbles across the stage and settles on its face.","Games, random picks, and shuffle actions.",2.0],
    ["Card Fan Spread","card-fan","Five cards fan open from a single pivot point.","Decks, galleries, and choice moments.",2.1],
    ["Book Page Flip","book-flip","Book pages flip over the spine one after another.","Reading, docs, and publishing tools.",2.3],
    ["Film Reel Spin","film-reel","A film reel spins its sprocket holes around the hub.","Video processing and cinema brands.",2.2],
    ["Vinyl Record Spin","vinyl-spin","A vinyl record spins under a resting tonearm.","Music players and audio libraries.",2.6],
    ["Cassette Reels","cassette-reels","Two cassette reels turn at different speeds over the tape.","Retro audio and mixtape products.",2.6],
    ["Radio Dial Tune","radio-dial","A tuning needle sweeps the dial and locks on a station.","Search, tuning, and discovery.",2.4],
    ["Thermometer Rise","thermometer","Mercury rises up the thermometer tube past its ticks.","Determinate study: height must map to a real measured value.",2.3,1],
    ["Gauge Needle Sweep","gauge-needle","A gauge needle sweeps the dial and settles at its reading.","Performance, speed, and health checks.",2.4],
    ["Funnel Pour","funnel-pour","Dots pour through a funnel into a growing bar below.","Filtering, sorting, and conversion funnels.",2.4],
    ["Sieve Shake","sieve-shake","A sieve shakes while fine dots fall through its mesh.","Filtering and data-cleaning states.",2.2],
    ["Ladder Climb","ladder-climb","A dot climbs ladder rungs step by step to the top.","Levels, ranks, and step-by-step progress.",2.2],
    ["Bridge Planks Build","bridge-planks","Planks lay themselves across a gap, then a dot crosses.","Migration, linking, and connection states.",2.6],
    ["Padlock Unlock","padlock-unlock","A padlock shackle swings open above the lock body.","Auth, unlock, and permission checks.",2.0],
    ["Frame Lock Assemble","frame-lock","Four frame corners glide in and lock around a center dot.","Signature loader for frame and design brands.",2.2]
  ];
  var ACCENTS = ['#7da6ff', '#a3e635', '#fbbf24', '#c084fc', '#22d3ee', '#fb7185'];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var slugOf = function (name) { return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  function briefFor(x, code) {
    return '# ' + x[0] + ' Loader (' + code + ')\n\n' +
      '### Project Config (Customize for Your Site)\n' +
      '- **Site / Brand Name:** [YOUR_SITE_NAME]\n' +
      '- **Logo / Wordmark:** [YOUR_SVG_LOGO_OR_TEXT_MARK]\n' +
      '- **Loader Scope:** [Full-screen intro / Route transition / Inline component]\n' +
      '- **Theme Tokens:** Background [#YOUR_BG], Text [#YOUR_TEXT], Accent [#YOUR_ACCENT]\n\n' +
      '## Mechanic\n' + x[2] + '\n' + x[3] + '\n\n' +
      '## Timing\n- Cycle: ' + x[4].toFixed(1) + 's, then a settled hold, then a clean repeat (remount, never restart mid-cycle).\n' +
      '- Run only while visible (IntersectionObserver); pause off-screen and when the tab is hidden.\n\n' +
      '## Implementation rules\n' +
      '- Pure CSS keyframes, transform and opacity only, centered on a plain background with nothing competing.\n' +
      '- Respect prefers-reduced-motion by rendering the settled state with no animation.\n' +
      (x[5]
        ? '- Determinate study: drive the fill from real progress or stage completion; never fake a percentage.\n'
        : '- Indeterminate: never fake a percentage or stage label.\n') +
      '- Provide click or Escape to skip when used full-screen, then unmount completely.\n' +
      '- Verify at 390px with zero horizontal overflow and zero console errors.';
  }

  /* ---- Art generators: one distinct signature per pattern ---- */
  function E(cls, style, inner) { return '<span class="lx-el ' + cls + '" style="' + style + '">' + (inner || '') + '</span>'; }
  function dot(x, y, cls, motion, dl, size) {
    var s = size || 10;
    return E('lx-dot ' + (cls || '') + ' ' + (motion || ''), 'left:' + (x - s / 2) + 'px;top:' + (y - s / 2) + 'px;width:' + s + 'px;height:' + s + 'px;--dl:' + (dl || 0) + 's');
  }
  function ring(cx, cy, d, cls, motion, dl) {
    return E('lx-ring ' + (cls || '') + ' ' + (motion || ''), 'left:' + (cx - d / 2) + 'px;top:' + (cy - d / 2) + 'px;width:' + d + 'px;height:' + d + 'px;--dl:' + (dl || 0) + 's');
  }
  function bar(x, y, w, h, cls, motion, dl, extra) {
    return E((cls || 'lx-fill') + ' ' + (motion || ''), 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;--dl:' + (dl || 0) + 's;' + (extra || ''));
  }
  function svg(viewBox, w, h, x, y, inner, cls, extra) {
    return '<svg class="lx-svg ' + (cls || '') + '" viewBox="' + viewBox + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + (extra || '') + '" aria-hidden="true">' + inner + '</svg>';
  }
  function ticks(cx, cy, r, n, len, motion, step, cls) {
    var out = '';
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2;
      out += E((cls || 'lx-fill--dim') + ' ' + motion, 'left:' + (cx + Math.cos(a) * r - 1.5) + 'px;top:' + (cy + Math.sin(a) * r - len / 2) + 'px;width:3px;height:' + len + 'px;border-radius:2px;transform:rotate(' + (a * 180 / Math.PI + 90) + 'deg);--dl:' + (i * step) + 's');
    }
    return out;
  }
  function gear(cx, cy, d, motion) {
    var spokes = '';
    for (var i = 0; i < 8; i++) spokes += '<line x1="50" y1="6" x2="50" y2="20" transform="rotate(' + (i * 45) + ' 50 50)"/>';
    return svg('0 0 100 100', d, d, cx - d / 2, cy - d / 2,
      '<circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="11" class="lx-svg-white"/>' + spokes, motion);
  }

  function artFor(x) {
    var p = x[1], i, out = '';
    switch (p) {
      case 'concentric-squares':
        [92, 64, 38].forEach(function (d, k) {
          out += E('lx-sq ' + (k % 2 ? 'm-spin-rev' : 'm-spin'), 'left:' + (98 - d / 2) + 'px;top:' + (66 - d / 2) + 'px;width:' + d + 'px;height:' + d + 'px;border-radius:6px;' + (k === 1 ? 'border-color:rgba(245,245,247,.5);' : ''));
        });
        return out + dot(98, 66, '', 'm-pulse', 0, 12);
      case 'crosshair-lock': {
        var corners = [[42, 22, 'border-right:0;border-bottom:0', -18, -14], [138, 22, 'border-left:0;border-bottom:0', 18, -14], [42, 94, 'border-right:0;border-top:0', -18, 14], [138, 94, 'border-left:0;border-top:0', 18, 14]];
        corners.forEach(function (c, k) { out += E('lx-sq m-from', 'left:' + c[0] + 'px;top:' + c[1] + 'px;width:16px;height:16px;' + c[2] + ';--tx:' + c[3] + 'px;--ty:' + c[4] + 'px;--dl:' + (k * .08) + 's'); });
        return out + ring(98, 66, 34, '', 'm-pop', .25) + dot(98, 66, '', 'm-pop', .35, 10);
      }
      case 'spiral-bloom':
        for (i = 0; i < 16; i++) { var a = i * .62, r = 4 + i * 3.1; out += dot(98 + Math.cos(a) * r, 66 + Math.sin(a) * r * .82, i % 4 === 0 ? 'lx-dot--w' : '', 'm-pop', i * .07, 5 + (i % 3) * 2); }
        return out;
      case 'wave-dot-row':
        for (i = 0; i < 9; i++) out += dot(34 + i * 16, 66, i === 4 ? 'lx-dot--w' : '', 'm-wave', i * .11, 10);
        return out + bar(26, 96, 144, 2, 'lx-line', 'm-growx', .2);
      case 'column-chart': {
        var hs = [34, 56, 42, 74, 60, 88];
        hs.forEach(function (h, k) { out += bar(38 + k * 21, 104 - h, 13, h, k === 5 ? 'lx-fill' : 'lx-fill--dim', 'm-growy', k * .1, 'border-radius:3px 3px 0 0'); });
        return out + bar(30, 104, 136, 2, 'lx-fill--w', '', 0);
      }
      case 'clock-hands':
        return ring(98, 66, 96, '', '', 0) + ticks(98, 66, 40, 12, 7, 'm-fade', .04) +
          E('lx-fill m-spin', 'left:96.5px;top:30px;width:3px;height:36px;border-radius:2px;transform-origin:50% 100%') +
          E('lx-fill--w m-rot', 'left:97px;top:44px;width:2px;height:22px;border-radius:2px;transform-origin:50% 100%;transform:rotate(40deg);--r0:-140deg;--r1:40deg') +
          dot(98, 66, 'lx-dot--w', '', 0, 8);
      case 'compass-needle':
        return ring(98, 66, 100, 'lx-ring--a', '', 0) + ticks(98, 66, 43, 12, 6, 'm-fade', .03) +
          E('lx-word', 'left:92px;top:8px;font-size:11px', 'N') +
          E('', 'left:93px;top:26px;width:10px;height:80px', '') +
          '<span class="lx-el m-swing-sm" style="left:93px;top:26px;width:10px;height:80px;transform-origin:50% 50%">' +
          E('lx-fill', 'left:0;top:0;width:10px;height:40px;clip-path:polygon(50% 0,100% 100%,0 100%)') +
          E('lx-fill--dim', 'left:0;top:40px;width:10px;height:40px;clip-path:polygon(0 0,100% 0,50% 100%)') + '</span>' +
          dot(98, 66, 'lx-dot--w', '', 0, 9);
      case 'magnet-snap':
        return E('lx-fill m-from', 'left:52px;top:40px;width:34px;height:52px;border-radius:6px 0 0 6px;--tx:-34px') +
          E('lx-fill--w m-from', 'left:110px;top:40px;width:34px;height:52px;border-radius:0 6px 6px 0;--tx:34px') +
          bar(86, 40, 24, 14, 'lx-fill--dim', 'm-fade', .55) + bar(86, 78, 24, 14, 'lx-fill--dim', 'm-fade', .55) +
          dot(98, 30, '', 'm-pop', .7, 7) + dot(82, 102, 'lx-dot--w', 'm-pop', .78, 6) + dot(114, 102, '', 'm-pop', .86, 6);
      case 'battery-segments': {
        out = E('lx-sq', 'left:38px;top:42px;width:112px;height:48px;border-radius:10px;border-color:rgba(245,245,247,.55)') +
          bar(154, 56, 8, 20, 'lx-fill--dim', '', 0, 'border-radius:0 4px 4px 0');
        for (i = 0; i < 4; i++) out += bar(46 + i * 26, 50, 20, 32, 'lx-fill', 'm-fade', .25 + i * .32, 'border-radius:5px');
        return out;
      }
      case 'signal-arcs':
        out = dot(98, 98, '', 'm-pulse', 0, 12);
        [34, 58, 82].forEach(function (d, k) {
          out += E('m-fade', 'left:' + (98 - d / 2) + 'px;top:' + (98 - d / 2) + 'px;width:' + d + 'px;height:' + d + 'px;border:4px solid var(--lx-a);border-color:var(--lx-a) transparent transparent transparent;border-radius:50%;--dl:' + (.2 + k * .3) + 's');
        });
        return out;
      case 'stacked-cards':
        [[-16, -8, 'rgba(245,245,247,.16)'], [0, 0, 'rgba(245,245,247,.3)'], [16, 8, 'var(--lx-a)']].forEach(function (c, k) {
          out += E('m-from', 'left:' + (58 + c[0]) + 'px;top:' + (30 + c[1]) + 'px;width:80px;height:58px;border-radius:9px;background:' + c[2] + ';--tx:' + (c[0] * -2.4) + 'px;--ty:' + (-22 + k * 8) + 'px;--tr:' + (c[0] * .7) + 'deg;--dl:' + (k * .14) + 's');
        });
        return out + bar(72, 52, 52, 5, 'lx-fill--w', 'm-growx', .55, 'border-radius:3px') + bar(72, 64, 36, 5, 'lx-fill--w', 'm-growx', .68, 'border-radius:3px;opacity:.75');
      case 'aperture-blades':
        out = ring(98, 66, 104, '', '', 0);
        for (i = 0; i < 6; i++) out += E('lx-fill m-rot', 'left:96px;top:20px;width:4px;height:46px;border-radius:2px;transform-origin:50% 100%;transform:rotate(' + (i * 60) + 'deg);--r0:' + (i * 60 - 70) + 'deg;--r1:' + (i * 60) + 'deg;--dl:' + (i * .05) + 's');
        return out + dot(98, 66, 'lx-dot--w', 'm-pop', .5, 14);
      case 'constellation-link': {
        var pts = [[36, 88], [66, 44], [98, 72], [126, 34], [158, 62], [132, 98]];
        var links = [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [4, 5]];
        links.forEach(function (l, k) {
          var dx = pts[l[1]][0] - pts[l[0]][0], dy = pts[l[1]][1] - pts[l[0]][1];
          var len = Math.sqrt(dx * dx + dy * dy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
          out += E('lx-line m-fade', 'left:' + pts[l[0]][0] + 'px;top:' + pts[l[0]][1] + 'px;width:' + len + 'px;height:1.5px;transform:rotate(' + ang + 'deg);transform-origin:0 50%;--dl:' + (.35 + k * .14) + 's');
        });
        pts.forEach(function (pt, k) { out += dot(pt[0], pt[1], k % 2 ? 'lx-dot--w' : '', 'm-pop', k * .13, k === 2 ? 11 : 8); });
        return out;
      }
      case 'morse-signal': {
        var seq = [10, 26, 10, 10, 26, 10, 26, 26], x0 = 30;
        seq.forEach(function (w, k) { out += bar(x0, 60, w, 11, k % 2 ? 'lx-fill--w' : 'lx-fill', 'm-blink', k * .18, 'border-radius:6px'); x0 += w + 9; });
        return out + E('lx-word', 'left:64px;top:88px;font-size:10px', 'SOS · · ·');
      }
      case 'typewriter-caret': {
        var word = 'LOADING';
        for (i = 0; i < word.length; i++) out += E('lx-word m-rise', 'left:' + (38 + i * 17) + 'px;top:52px;font-size:19px;--dl:' + (i * .16) + 's', word[i]);
        return out + bar(38 + word.length * 17 + 2, 52, 3, 22, 'lx-fill', 'm-caret', 0);
      }
      case 'scanline-frame':
        return E('lx-sq', 'left:44px;top:20px;width:108px;height:92px;border-radius:8px;border-color:rgba(245,245,247,.4)') +
          bar(52, 64, 92, 3, 'lx-fill', 'm-scan', 0, 'border-radius:2px;opacity:0') +
          dot(98, 66, 'lx-dot--w', 'm-pulse', 0, 9) +
          bar(60, 34, 34, 5, 'lx-fill--dim', 'm-fade', .3, 'border-radius:3px') +
          bar(102, 92, 34, 5, 'lx-fill--dim', 'm-fade', .7, 'border-radius:3px');
      case 'radial-cells':
        for (var r2 = 0; r2 < 5; r2++) for (var c2 = 0; c2 < 5; c2++) {
          var dist = Math.abs(r2 - 2) + Math.abs(c2 - 2);
          out += E((dist === 0 ? 'lx-fill' : 'lx-fill--dim') + ' m-pop', 'left:' + (56 + c2 * 18) + 'px;top:' + (24 + r2 * 18) + 'px;width:13px;height:13px;border-radius:3px;--dl:' + (dist * .16) + 's');
        }
        return out;
      case 'orbit-trail': {
        out = ring(98, 66, 92, '', '', 0);
        var trail = '';
        for (i = 0; i < 7; i++) { var ta = -i * .34; trail += dot(98 + Math.cos(ta) * 46, 66 + Math.sin(ta) * 46, i === 0 ? '' : 'lx-dot--dim', '', 0, 13 - i * 1.5); }
        return out + '<span class="lx-el m-spin" style="left:0;top:0;width:196px;height:132px">' + trail + '</span>' + dot(98, 66, 'lx-dot--w', 'm-pulse', 0, 10);
      }
      case 'ellipse-chase':
        return E('lx-ring', 'left:28px;top:30px;width:140px;height:72px') +
          '<span class="lx-el m-spin" style="left:28px;top:30px;width:140px;height:72px">' +
          dot(140, 36, '', '', 0, 13) + dot(0, 36, 'lx-dot--w', '', 0, 13) + '</span>' +
          dot(98, 66, 'lx-dot--dim', 'm-pulse', 0, 8);
      case 'vortex-dots': {
        var vd = '';
        for (i = 0; i < 14; i++) { var va = i * .85, vr = 52 - i * 3.2; vd += dot(98 + Math.cos(va) * vr, 66 + Math.sin(va) * vr * .8, i % 3 === 0 ? 'lx-dot--w' : '', 'm-pop', i * .06, 9 - i * .35); }
        return '<span class="lx-el m-spin" style="left:0;top:0;width:196px;height:132px;--md:calc(var(--d)*.9)">' + vd + '</span>';
      }
      case 'square-spiral':
        return svg('0 0 140 100', 140, 100, 28, 16, '<path class="lx-svg-dim" d="M8 8h124v84H8V24h92v52H40V40h44v24H58"/>') +
          dot(46, 28, '', 'm-square-path', 0, 13);
      case 'zigzag-runner':
        return svg('0 0 160 80', 160, 80, 18, 26, '<path class="lx-svg-dim" d="M6 66 38 14l32 52 32-52 32 52 20-30"/>') +
          dot(172, 62, '', 'm-zigzag', 0, 13);
      case 'circle-pack': {
        var pack = [[62, 48, 44], [108, 40, 30], [138, 66, 38], [84, 86, 34], [122, 96, 24], [48, 92, 22]];
        pack.forEach(function (c, k) { out += E((k % 2 ? 'lx-ring' : 'lx-fill') + ' m-pop', 'left:' + (c[0] - c[2] / 2) + 'px;top:' + (c[1] - c[2] / 2) + 'px;width:' + c[2] + 'px;height:' + c[2] + 'px;border-radius:50%;--dl:' + (k * .15) + 's'); });
        return out;
      }
      case 'diamond-lattice':
        for (var dr = 0; dr < 3; dr++) for (var dc = 0; dc < 3; dc++)
          out += E(((dr + dc) % 2 ? 'lx-fill--dim' : 'lx-fill') + ' m-pop', 'left:' + (62 + dc * 30) + 'px;top:' + (30 + dr * 30) + 'px;width:19px;height:19px;transform:rotate(45deg);--rot:45deg;--dl:' + ((dr + dc) * .14) + 's');
        return out;
      case 'chevron-march':
        for (i = 0; i < 4; i++) out += svg('0 0 24 40', 24, 40, 44 + i * 30, 46, '<path d="M4 4l16 16L4 36"/>', 'm-blink', '--dl:' + (i * .22) + 's');
        return out;
      case 'circular-arrows':
        return svg('0 0 100 100', 104, 104, 46, 14,
          '<path d="M50 8a42 42 0 0 1 38 24"/><path d="M92 18v16H76"/><path class="lx-svg-white" d="M50 92a42 42 0 0 1-38-24"/><path class="lx-svg-white" d="M8 82V66h16"/>', 'm-spin');
      case 'swap-arrows':
        return '<span class="lx-el m-from" style="left:23px;top:31px;width:150px;height:34px;--tx:-36px">' +
          svg('0 0 150 34', 150, 34, 0, 0, '<path d="M8 17h118"/><path d="M112 3l16 14-16 14"/>') + '</span>' +
          '<span class="lx-el m-from" style="left:23px;top:69px;width:150px;height:34px;--tx:36px;--dl:.12s">' +
          svg('0 0 150 34', 150, 34, 0, 0, '<path class="lx-svg-white" d="M142 17H24"/><path class="lx-svg-white" d="M38 3L22 17l16 14"/>') + '</span>';
      case 'plus-morph':
        return '<span class="lx-el m-rot" style="left:68px;top:36px;width:60px;height:60px;transform:rotate(225deg);--r0:0deg;--r1:225deg">' +
          bar(24, 0, 12, 60, 'lx-fill', '', 0, 'border-radius:4px') + bar(0, 24, 60, 12, 'lx-fill', '', 0, 'border-radius:4px') + '</span>' +
          dot(98, 66, 'lx-dot--w', 'm-pop', .6, 10);
      case 'corner-chase':
        return E('lx-sq', 'left:34px;top:24px;width:128px;height:84px;border-radius:8px;border-color:rgba(245,245,247,.35)') +
          dot(34, 24, '', 'm-perimeter', 0, 14) + dot(98, 66, 'lx-dot--dim', 'm-pulse', 0, 8);
      case 'edge-trace':
        return bar(44, 24, 108, 4, 'lx-fill', 'm-growx', 0) +
          E('lx-fill m-growy', 'left:148px;top:24px;width:4px;height:84px;transform-origin:50% 0;--dl:.3s') +
          E('lx-fill m-growx', 'left:44px;top:104px;width:108px;height:4px;transform-origin:100% 50%;--dl:.6s') +
          E('lx-fill m-growy', 'left:44px;top:24px;width:4px;height:84px;--dl:.9s') +
          dot(98, 66, 'lx-dot--w', 'm-pop', 1.05, 10);
      case 'dashed-ring':
        return E('m-spin', 'left:48px;top:16px;width:100px;height:100px;border:5px dashed var(--lx-a);border-radius:50%') +
          ring(98, 66, 62, '', '', 0) + dot(98, 66, '', 'm-pulse', 0, 12);
      case 'tick-ring':
        return ticks(98, 66, 44, 12, 13, 'm-fade', .11, 'lx-fill') + dot(98, 66, 'lx-dot--w', 'm-pulse', 0, 10);
      case 'segment-ring':
        for (i = 0; i < 8; i++) {
          var sa = i * Math.PI / 4;
          out += E('lx-fill m-fade', 'left:' + (98 + Math.cos(sa) * 42 - 5) + 'px;top:' + (66 + Math.sin(sa) * 42 - 9) + 'px;width:10px;height:18px;border-radius:4px;transform:rotate(' + (i * 45 + 90) + 'deg);--dl:' + (i * .2) + 's');
        }
        return out + dot(98, 66, 'lx-dot--w', '', 0, 10);
      case 'quarter-pie': {
        var wedges = ['M50 50 L50 6 A44 44 0 0 1 94 50 Z', 'M50 50 L94 50 A44 44 0 0 1 50 94 Z', 'M50 50 L50 94 A44 44 0 0 1 6 50 Z', 'M50 50 L6 50 A44 44 0 0 1 50 6 Z'];
        wedges.forEach(function (d, k) { out += svg('0 0 100 100', 96, 96, 50, 18, '<path class="' + (k % 2 ? 'lx-svg-white' : 'lx-svg-fill') + '" d="' + d + '"/>', 'm-fade', '--dl:' + (k * .34) + 's'); });
        return out + ring(98, 66, 96, '', '', 0);
      }
      case 'sand-fall':
        out = bar(52, 22, 92, 5, 'lx-fill--w', 'm-growx', 0, 'border-radius:3px');
        for (i = 0; i < 7; i++) out += dot(66 + (i % 3) * 30 + (i > 4 ? 14 : 0), 92 - Math.floor(i / 3) * 4, i % 2 ? 'lx-dot--w' : '', 'm-fall', i * .16, 7);
        return out + E('lx-fill m-scale', 'left:68px;top:94px;width:60px;height:20px;clip-path:polygon(50% 0,100% 100%,0 100%);transform-origin:50% 100%;--s0:.2;--dl:.7s');
      case 'bounce-ball':
        return E('lx-fill--dim m-shadow', 'left:68px;top:104px;width:60px;height:10px;border-radius:50%') +
          dot(98, 100, '', 'm-bounce', 0, 34) + bar(34, 112, 128, 2, 'lx-line', '', 0);
      case 'rolling-ball':
        return bar(24, 100, 148, 3, 'lx-fill--w', '', 0, 'border-radius:2px') +
          '<span class="lx-el m-roll" style="left:152px;top:66px;width:32px;height:32px">' +
          E('lx-fill m-spin2', 'left:0;top:0;width:32px;height:32px;border-radius:50%') +
          E('lx-fill--w m-spin2', 'left:13px;top:2px;width:6px;height:28px;border-radius:3px') + '</span>';
      case 'newtons-cradle': {
        out = bar(38, 18, 120, 4, 'lx-fill--w', 'm-growx', 0, 'border-radius:2px');
        for (i = 0; i < 5; i++) {
          var motion = i === 0 ? 'm-swing' : (i === 4 ? 'm-swing' : '');
          var dl = i === 4 ? .55 : 0;
          out += '<span class="lx-el ' + motion + '" style="left:' + (56 + i * 21) + 'px;top:22px;width:20px;height:76px;transform-origin:50% 0;--dl:' + dl + 's">' +
            bar(9, 0, 2, 58, 'lx-line', '', 0) + dot(10, 68, i === 2 ? 'lx-dot--w' : '', '', 0, 19) + '</span>';
        }
        return out;
      }
      case 'metronome':
        return E('lx-fill--dim', 'left:72px;top:24px;width:52px;height:88px;clip-path:polygon(28% 0,72% 0,100% 100%,0 100%)') +
          '<span class="lx-el m-swing" style="left:96px;top:30px;width:4px;height:76px;transform-origin:50% 100%">' +
          bar(0, 0, 4, 76, 'lx-fill', '', 0, 'border-radius:2px') + E('lx-fill--w', 'left:-7px;top:8px;width:18px;height:12px;border-radius:3px') + '</span>' +
          dot(98, 106, 'lx-dot--w', '', 0, 9);
      case 'speaker-waves':
        out = E('lx-fill', 'left:34px;top:46px;width:38px;height:40px;clip-path:polygon(0 32%,34% 32%,100% 0,100% 100%,34% 68%,0 68%)');
        [46, 72, 98].forEach(function (d, k) {
          out += E('m-fade', 'left:' + (72 - d / 2) + 'px;top:' + (66 - d / 2) + 'px;width:' + d + 'px;height:' + d + 'px;border:4px solid var(--lx-a);border-color:transparent var(--lx-a) transparent transparent;border-radius:50%;--dl:' + (.2 + k * .3) + 's');
        });
        return out;
      case 'heartbeat-core':
        return svg('0 0 100 92', 88, 81, 54, 26, '<path class="lx-svg-fill" d="M50 84C20 60 8 42 8 27 8 13 18 5 30 5c9 0 16 5 20 12 4-7 11-12 20-12 12 0 22 8 22 22 0 15-12 33-42 57z"/>', 'm-beat');
      case 'star-cluster': {
        var stars = [[48, 42, 26], [96, 30, 18], [142, 50, 30], [70, 86, 20], [122, 92, 24], [162, 96, 15]];
        stars.forEach(function (s, k) { out += E('m-twinkle', 'left:' + (s[0] - s[2] / 2) + 'px;top:' + (s[1] - s[2] / 2) + 'px;width:' + s[2] + 'px;height:' + s[2] + 'px;color:var(--lx-a);font-size:' + s[2] + 'px;line-height:1;text-align:center;--dl:' + (k * .22) + 's', '✦'); });
        return out;
      }
      case 'moon-phase':
        return '<span class="lx-el" style="left:58px;top:26px;width:80px;height:80px;border-radius:50%;overflow:hidden;background:#f5f5f7">' +
          E('m-from', 'left:22px;top:0;width:80px;height:80px;border-radius:50%;background:#11141b;--tx:-86px') + '</span>' +
          dot(152, 36, 'lx-dot--w', 'm-twinkle', .3, 6) + dot(40, 96, '', 'm-twinkle', .6, 6);
      case 'sun-rays': {
        var rays = '';
        for (i = 0; i < 8; i++) rays += E('lx-fill', 'left:96px;top:14px;width:4px;height:20px;border-radius:2px;transform-origin:50% 52px;transform:rotate(' + (i * 45) + 'deg)');
        return '<span class="lx-el m-spin" style="left:0;top:0;width:196px;height:132px">' + rays + '</span>' +
          dot(98, 66, '', 'm-pulse', 0, 40) + dot(98, 66, 'lx-dot--w', '', 0, 16);
      }
      case 'sprout-grow':
        return bar(52, 108, 92, 4, 'lx-fill--dim', 'm-growx', .5, 'border-radius:2px') +
          E('lx-fill m-growy', 'left:96px;top:58px;width:4px;height:50px;border-radius:2px;--dl:.1s') +
          E('lx-fill m-pop', 'left:62px;top:38px;width:36px;height:20px;border-radius:100% 4px 100% 4px;transform:rotate(-24deg);--rot:-24deg;--dl:.55s') +
          E('lx-fill--w m-pop', 'left:98px;top:30px;width:36px;height:20px;border-radius:4px 100% 4px 100%;transform:rotate(24deg);--rot:24deg;--dl:.75s');
      case 'water-drop':
        return '<span class="lx-el" style="left:70px;top:20px;width:56px;height:72px;border:3px solid rgba(245,245,247,.55);border-radius:50% 50% 50% 50%/62% 62% 38% 38%;overflow:hidden">' +
          E('lx-fill m-from', 'left:0;top:34px;width:56px;height:44px;--ty:44px;--dl:.2s') + '</span>' +
          dot(98, 108, '', 'm-pop', .8, 8);
      case 'flame-flicker':
        return svg('0 0 80 100', 64, 80, 66, 24, '<path class="lx-svg-fill" d="M40 2c6 22 26 32 26 56a26 26 0 1 1-52 0c0-14 8-22 14-34 2 8 6 12 10 14C36 24 37 12 40 2z"/>', 'm-flicker') +
          svg('0 0 80 100', 30, 38, 83, 62, '<path class="lx-svg-white" d="M40 8c5 18 22 27 22 46a22 22 0 1 1-44 0c0-16 14-26 22-46z" style="fill:#fff;stroke:none"/>', 'm-flicker');
      case 'snowflake-drift':
        out = E('m-spin', 'left:66px;top:24px;width:64px;height:64px;color:var(--lx-a);font-size:58px;line-height:64px;text-align:center', '❄');
        [[42, 34], [152, 30], [56, 100], [144, 98], [98, 112]].forEach(function (pt, k) { out += dot(pt[0], pt[1], 'lx-dot--w', 'm-fall', k * .24, 6); });
        return out;
      case 'paper-plane':
        return svg('0 0 170 90', 170, 90, 13, 21, '<path class="lx-svg-dim" d="M6 78C50 30 110 12 162 20" stroke-dasharray="2 7"/>') +
          '<span class="lx-el m-plane" style="left:154px;top:42px;width:36px;height:32px;transform:rotate(22deg)">' +
          svg('0 0 40 34', 36, 31, 0, 0, '<path class="lx-svg-fill" d="M2 16L38 2 24 32l-7-11z"/><path class="lx-svg-white" d="M17 21L38 2"/>') + '</span>';
      case 'rocket-launch':
        out = '';
        for (i = 0; i < 5; i++) out += dot(98 + (i % 2 ? 9 : -9), 96 + i * 6, i % 2 ? 'lx-dot--dim' : '', 'm-fade', .5 + i * .14, 8 - i);
        return out + '<span class="lx-el m-rocket" style="left:76px;top:-4px;width:44px;height:64px">' +
          svg('0 0 44 64', 44, 64, 0, 0, '<path class="lx-svg-fill" d="M22 2c10 10 13 24 11 40l-11 8-11-8C9 26 12 12 22 2z"/><circle cx="22" cy="26" r="6" class="lx-svg-white"/><path d="M11 42L2 56l10-3M33 42l9 14-10-3"/>') + '</span>';
      case 'conveyor-belt': {
        out = bar(26, 92, 144, 5, 'lx-fill--w', '', 0, 'border-radius:3px');
        for (i = 0; i < 5; i++) out += ring(44 + i * 27, 106, 17, '', 'm-spin', i * .05);
        for (i = 0; i < 3; i++) out += E((i === 1 ? 'lx-fill--w' : 'lx-fill') + ' m-conveyor', 'left:82px;top:62px;width:30px;height:30px;border-radius:5px;opacity:0;--dl:' + (i * .55) + 's');
        return out;
      }
      case 'twin-gears':
        return gear(70, 66, 82, 'm-spin') + gear(132, 66, 62, 'm-spin-rev');
      case 'pulley-lift':
        return ring(98, 34, 40, 'lx-ring--a', 'm-spin', 0) + dot(98, 34, 'lx-dot--w', '', 0, 9) +
          bar(76, 34, 3, 52, 'lx-line', 'm-growy', .1) + bar(117, 34, 3, 30, 'lx-line', 'm-growy', .1) +
          E('lx-fill m-from', 'left:60px;top:86px;width:36px;height:26px;border-radius:5px;--ty:22px;--dl:.3s') +
          E('lx-fill--dim m-from', 'left:108px;top:64px;width:24px;height:20px;border-radius:5px;--ty:-20px;--dl:.3s');
      case 'elevator-rise': {
        out = E('lx-sq', 'left:74px;top:14px;width:48px;height:104px;border-color:rgba(245,245,247,.4);border-radius:6px');
        for (i = 0; i < 4; i++) out += dot(142, 96 - i * 26, '', 'm-fade', .3 + i * .42, 9);
        return out + E('lx-fill m-from', 'left:82px;top:26px;width:32px;height:34px;border-radius:5px;--ty:52px;--dl:.2s') +
          bar(96, 30, 3, 26, 'lx-fill--w', 'm-fade', .9);
      }
      case 'traffic-light': {
        out = E('', 'left:78px;top:12px;width:40px;height:108px;border-radius:12px;background:rgba(245,245,247,.12)');
        [['#f87171', 32, 0], ['#fbbf24', 66, .7], ['#a3e635', 100, 1.4]].forEach(function (l) {
          out += E('m-blink', 'left:87px;top:' + (l[1] - 11) + 'px;width:22px;height:22px;border-radius:50%;background:' + l[0] + ';--dl:' + l[2] + 's;--md:calc(var(--d)*.62)');
        });
        return out;
      }
      case 'dice-tumble': {
        var pips = [[16, 16], [44, 16], [30, 30], [16, 44], [44, 44]];
        var inner = '';
        pips.forEach(function (pt) { inner += dot(pt[0], pt[1], 'lx-dot--w', '', 0, 10); });
        return bar(24, 104, 148, 3, 'lx-line', '', 0, 'border-radius:2px') +
          '<span class="lx-el m-tumble" style="left:120px;top:40px;width:60px;height:60px;border-radius:12px;background:var(--lx-a);transform:rotate(90deg)">' + inner + '</span>';
      }
      case 'card-fan':
        for (i = 0; i < 5; i++) {
          var ang = -36 + i * 18;
          out += E('m-rot', 'left:78px;top:26px;width:40px;height:62px;border-radius:7px;background:' + (i === 2 ? 'var(--lx-a)' : 'rgba(245,245,247,' + (.18 + i * .1) + ')') + ';transform-origin:50% 100%;transform:rotate(' + ang + 'deg);--r0:0deg;--r1:' + ang + 'deg;--dl:' + (i * .1) + 's');
        }
        return out + dot(98, 92, 'lx-dot--w', 'm-pop', .6, 9);
      case 'book-flip':
        out = E('lx-fill--dim', 'left:44px;top:32px;width:54px;height:68px;border-radius:4px 0 0 4px') +
          E('lx-fill--dim', 'left:98px;top:32px;width:54px;height:68px;border-radius:0 4px 4px 0') +
          bar(96, 32, 3, 68, 'lx-fill--w', '', 0);
        for (i = 0; i < 3; i++) out += E('m-flip-page', 'left:98px;top:34px;width:50px;height:64px;border-radius:0 4px 4px 0;background:rgba(245,245,247,' + (.85 - i * .18) + ');--dl:' + (i * .42) + 's');
        return out;
      case 'film-reel': {
        var holes = '';
        for (i = 0; i < 5; i++) { var fa = i * Math.PI * 2 / 5; holes += dot(98 + Math.cos(fa) * 30, 66 + Math.sin(fa) * 30, 'lx-dot--dim', '', 0, 17); }
        return '<span class="lx-el m-spin" style="left:0;top:0;width:196px;height:132px">' + ring(98, 66, 96, 'lx-ring--a', '', 0) + holes + '</span>' + dot(98, 66, '', 'm-pulse', 0, 14);
      }
      case 'vinyl-spin': {
        var grooves = ring(88, 66, 104, '', '', 0) + ring(88, 66, 82, '', '', 0) + ring(88, 66, 60, '', '', 0) +
          dot(88, 24, '', '', 0, 9) + dot(88, 66, 'lx-dot--w', '', 0, 30);
        return '<span class="lx-el m-spin" style="left:0;top:0;width:196px;height:132px">' + grooves + '</span>' +
          E('lx-fill--w m-rot', 'left:150px;top:18px;width:4px;height:58px;border-radius:2px;transform-origin:50% 0;transform:rotate(-14deg);--r0:-32deg;--r1:-14deg;--dl:.3s') +
          dot(152, 18, '', 'm-pop', .3, 11);
      }
      case 'cassette-reels':
        return E('lx-sq', 'left:34px;top:34px;width:128px;height:64px;border-radius:10px;border-color:rgba(245,245,247,.5)') +
          bar(48, 78, 100, 3, 'lx-line', '', 0) +
          '<span class="lx-el m-spin" style="left:52px;top:44px;width:34px;height:34px">' + ring(17, 17, 32, 'lx-ring--a', '', 0) + dot(17, 5, '', '', 0, 7) + '</span>' +
          '<span class="lx-el m-spin-rev" style="left:110px;top:44px;width:34px;height:34px;--md:calc(var(--d)*.6)">' + ring(17, 17, 32, '', '', 0) + dot(17, 5, 'lx-dot--w', '', 0, 7) + '</span>';
      case 'radio-dial': {
        out = bar(34, 78, 128, 3, 'lx-fill--w', 'm-growx', 0, 'border-radius:2px');
        for (i = 0; i < 9; i++) out += bar(38 + i * 15, i % 2 ? 66 : 58, 3, i % 2 ? 12 : 20, 'lx-fill--dim', 'm-fade', i * .07, 'border-radius:2px');
        return out + E('lx-fill m-from', 'left:126px;top:40px;width:4px;height:48px;border-radius:2px;--tx:-84px;--dl:.25s') +
          dot(128, 34, '', 'm-pop', 1.15, 11);
      }
      case 'thermometer':
        return '<span class="lx-el" style="left:88px;top:14px;width:20px;height:86px;border:3px solid rgba(245,245,247,.55);border-radius:10px;overflow:hidden">' +
          E('lx-fill m-from', 'left:0;top:26px;width:20px;height:66px;--ty:58px;--dl:.2s') + '</span>' +
          dot(98, 106, '', 'm-pulse', 0, 30) +
          bar(118, 30, 16, 3, 'lx-line', 'm-fade', .4) + bar(118, 52, 16, 3, 'lx-line', 'm-fade', .7) + bar(118, 74, 16, 3, 'lx-line', 'm-fade', 1);
      case 'gauge-needle':
        out = svg('0 0 140 84', 140, 84, 28, 30, '<path class="lx-svg-dim" d="M8 78a64 64 0 0 1 124 0"/>');
        for (i = 0; i < 7; i++) { var ga = Math.PI - i * Math.PI / 6;
          out += E('lx-fill--dim m-fade', 'left:' + (98 + Math.cos(ga) * 58 - 1.5) + 'px;top:' + (108 - Math.sin(ga) * 58 - 5) + 'px;width:3px;height:10px;border-radius:2px;transform:rotate(' + (90 - i * 30) + 'deg);--dl:' + (i * .08) + 's'); }
        return out +
          '<span class="lx-el m-rot" style="left:96px;top:52px;width:4px;height:56px;transform-origin:50% 100%;transform:rotate(52deg);--r0:-78deg;--r1:52deg">' +
          bar(0, 0, 4, 56, 'lx-fill', '', 0, 'border-radius:2px') + '</span>' +
          dot(98, 108, 'lx-dot--w', '', 0, 12);
      case 'funnel-pour':
        out = svg('0 0 110 62', 110, 62, 43, 12, '<path d="M4 6h102L66 42v16H44V42z"/>');
        for (i = 0; i < 5; i++) out += dot(98, 84, i % 2 ? 'lx-dot--w' : '', 'm-fall', .35 + i * .2, 7);
        return out + bar(58, 100, 80, 10, 'lx-fill', 'm-growx', .8, 'border-radius:5px');
      case 'sieve-shake': {
        var mesh = '';
        for (i = 0; i < 5; i++) mesh += bar(58 + i * 20, 40, 2, 34, 'lx-line', '', 0);
        for (i = 0; i < 3; i++) mesh += bar(52, 44 + i * 13, 92, 2, 'lx-line', '', 0);
        out = '<span class="lx-el m-shake" style="left:0;top:0;width:196px;height:132px">' +
          E('lx-sq', 'left:48px;top:36px;width:100px;height:42px;border-radius:6px;border-color:rgba(245,245,247,.55)') + mesh + '</span>';
        for (i = 0; i < 6; i++) out += dot(66 + i * 13, 104, i % 2 ? 'lx-dot--w' : '', 'm-fall', .4 + i * .15, 6);
        return out;
      }
      case 'ladder-climb': {
        out = bar(76, 16, 4, 100, 'lx-fill--w', 'm-growy', 0, 'border-radius:2px') + bar(116, 16, 4, 100, 'lx-fill--w', 'm-growy', .08, 'border-radius:2px');
        for (i = 0; i < 5; i++) out += bar(76, 30 + i * 20, 44, 4, 'lx-fill--dim', 'm-growx', .15 + i * .09, 'border-radius:2px');
        return out + dot(98, 22, '', 'm-climb', 0, 15);
      }
      case 'bridge-planks': {
        out = E('lx-fill--dim', 'left:8px;top:78px;width:44px;height:36px;border-radius:4px') +
          E('lx-fill--dim', 'left:144px;top:78px;width:44px;height:36px;border-radius:4px');
        for (i = 0; i < 5; i++) out += bar(50 + i * 20, 74, 17, 7, 'lx-fill', 'm-pop', .2 + i * .18, 'border-radius:3px');
        return out + dot(98, 60, 'lx-dot--w', 'm-from', 1.15, 12);
      }
      case 'padlock-unlock':
        return E('m-rot', 'left:70px;top:18px;width:56px;height:52px;border:7px solid var(--lx-a);border-bottom:0;border-radius:30px 30px 0 0;transform-origin:8% 100%;transform:rotate(-38deg);--r0:0deg;--r1:-38deg;--dl:.45s') +
          E('lx-fill', 'left:62px;top:62px;width:72px;height:52px;border-radius:10px') +
          dot(98, 82, 'lx-dot--w', 'm-pop', .9, 13) + bar(95.5, 86, 5, 14, 'lx-fill--w', 'm-fade', 1, 'border-radius:2px');
      case 'frame-lock': {
        var fc = [[52, 24, -26, -18, 'border-right:0;border-bottom:0'], [124, 24, 26, -18, 'border-left:0;border-bottom:0'], [52, 88, -26, 18, 'border-right:0;border-top:0'], [124, 88, 26, 18, 'border-left:0;border-top:0']];
        fc.forEach(function (c, k) { out += E('lx-sq m-from', 'left:' + c[0] + 'px;top:' + c[1] + 'px;width:20px;height:20px;border-width:4px;' + c[4] + ';--tx:' + c[2] + 'px;--ty:' + c[3] + 'px;--dl:' + (k * .1) + 's'); });
        return out + E('lx-sq m-pop', 'left:82px;top:50px;width:32px;height:32px;border-color:rgba(245,245,247,.65);--dl:.55s') +
          dot(98, 66, '', 'm-pop', .75, 11);
      }
      default:
        return dot(98, 66, '', 'm-pulse', 0, 16);
    }
  }
  function stageHTML(x, index) {
    var label = x[5] ? '<span class="lx-label">Determinate · real progress only</span>' : '';
    return '<div class="lx-stage lx-p-' + x[1] + '" style="--d:' + x[4] + 's;--lx-a:' + ACCENTS[index % ACCENTS.length] + '" aria-hidden="true">' +
      '<div class="lx-box">' + artFor(x) + '</div>' + label + '</div>';
  }

  /* ---- Inject cards into #stories (after the static L1-L30 block) ---- */
  var stories = document.querySelector('#stories');
  if (!stories) return;
  var previews = [];
  var frag = document.createDocumentFragment();
  ITEMS.forEach(function (x, index) {
    var code = 'L' + (31 + index);
    var slug = slugOf(x[0]);
    var card = document.createElement('article');
    card.className = 'story story--loader-extra';
    card.id = code.toLowerCase();
    card.dataset.cat = 'loaders';
    card.dataset.tags = 'interactive';
    card.dataset.brief = briefFor(x, code);
    card.dataset.saveSlug = 'loader-' + slug;
    card.dataset.saveHref = './?cat=loaders#' + code.toLowerCase();
    card.innerHTML =
      '<div class="story-top micro"><span>' + code + ' / Loader study</span><span>Loader</span></div>' +
      '<div class="loader-preview lp-extra" data-loader-extra="' + slug + '" role="img" aria-label="Preview of the ' + esc(x[0]) + ' loader">' +
        stageHTML(x, index) +
      '</div>' +
      '<div class="story-body"><p class="story-kicker micro">Loaders / Inline</p><h3>' + esc(x[0]) + '</h3>' +
      '<p class="story-summary">' + esc(x[2]) + '</p>' +
      '<div class="story-insight"><p>' + esc(x[3]) + '</p></div>' +
      '<div class="story-actions"><button class="theme-try" type="button" data-loader-try-extra="' + slug + '">Try on site</button>' +
      '<button class="prompt-action" type="button" data-title="' + esc(x[0]) + '" data-number="' + code + '">View &amp; copy brief ↗</button></div></div>';
    var preview = card.querySelector('.loader-preview');
    preview._lxItem = x;
    preview._lxIndex = index;
    previews.push(preview);
    frag.appendChild(card);
  });
  var staticLoaders = stories.querySelectorAll(':scope > .story[data-cat="loaders"]');
  var anchor = staticLoaders.length ? staticLoaders[staticLoaders.length - 1] : null;
  if (anchor && anchor.nextSibling) stories.insertBefore(frag, anchor.nextSibling);
  else stories.appendChild(frag);
  window.LOADER_EXTRA_CATALOG = ITEMS.map(function (x, index) {
    return { code: 'L' + (31 + index), name: x[0], icon: 'loaders', cat: 'Loaders · Inline', href: '?cat=loaders#l' + (31 + index) };
  });

  /* ---- Lifecycle: cycle -> settled hold -> clean remount repeat ---- */
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  var HOLD_MS = 1500;
  var visible = new Set();
  function remount(preview, settled) {
    preview.innerHTML = stageHTML(preview._lxItem, preview._lxIndex);
    if (settled) preview.querySelector('.lx-stage').classList.add('lx-settled');
  }
  function stopCycle(preview) {
    clearTimeout(preview._lxTimer);
    preview._lxTimer = null;
    preview.classList.remove('lx-on');
  }
  function playCycle(preview) {
    if (reduced.matches || document.hidden || !visible.has(preview)) return;
    remount(preview);
    preview.classList.remove('lx-on');
    void preview.offsetWidth;
    preview.classList.add('lx-on');
    var cycleMs = Math.round(preview._lxItem[4] * 1000);
    preview._lxTimer = setTimeout(function () {
      preview.classList.remove('lx-on'); /* settled hold */
      preview._lxTimer = setTimeout(function () { playCycle(preview); }, HOLD_MS);
    }, cycleMs);
  }
  function schedule(preview, delay) {
    stopCycle(preview);
    if (reduced.matches) { remount(preview); return; }
    preview._lxTimer = setTimeout(function () { playCycle(preview); }, delay || 0);
  }
  /* magazine.js mounts its own loaderArt into every .loader-preview and
     would blank these unknown slugs; restore our art if that happens.
     (No-op once magazine.js learns to skip [data-loader-extra].) */
  if ('MutationObserver' in window) {
    previews.forEach(function (preview) {
      new MutationObserver(function () {
        if (!preview.querySelector('.lx-stage')) remount(preview, true); /* settled: no restart loop */
      }).observe(preview, { childList: true });
    });
  }
  if ('IntersectionObserver' in window && !reduced.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var preview = entry.target;
        if (entry.isIntersecting) {
          visible.add(preview);
          schedule(preview, (preview._lxIndex % 4) * 160);
        } else {
          visible.delete(preview);
          stopCycle(preview);
        }
      });
    }, { threshold: .35 });
    previews.forEach(function (preview) { io.observe(preview); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) visible.forEach(stopCycle);
      else visible.forEach(function (preview, i) { schedule(preview, (i % 4) * 160); });
    });
  } else {
    previews.forEach(remount); /* reduced motion / no IO: settled art */
  }

  /* ---- Try on site: own full-screen overlay, click/Escape to skip ---- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-loader-try-extra]') : null;
    if (!btn) return;
    var index = ITEMS.findIndex(function (x) { return slugOf(x[0]) === btn.dataset.loaderTryExtra; });
    if (index < 0) return;
    var x = ITEMS[index];
    document.querySelectorAll('.loader-try-overlay, .lx-overlay').forEach(function (el) { el.remove(); });
    var overlay = document.createElement('div');
    overlay.className = 'loader-try-overlay lx-overlay is-cycling' + (reduced.matches ? '' : ' lx-on');
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-label', x[0] + ' loader preview running. Click to skip.');
    overlay.innerHTML = stageHTML(x, index) + '<small>Click to skip</small>';
    document.body.appendChild(overlay);
    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      clearTimeout(timer);
      document.removeEventListener('keydown', keys);
      overlay.remove();
    };
    var keys = function (ev) { if (ev.key === 'Escape') finish(); };
    document.addEventListener('keydown', keys);
    overlay.addEventListener('click', finish);
    var timer = setTimeout(finish, reduced.matches ? 1400 : Math.round(x[4] * 1000) + 650);
  });
})();
