/* Frontend Frames Animation — Batch A1-A5. */
(function(){
'use strict';
const ITEMS=[
 {id:'a1',code:'A1',title:'Unmask Shutter',slug:'unmask-shutter',cat:'Transition',dur:1.25,ease:'cubic-bezier(.76,0,.24,1)',summary:'Five editorial panels lift in sequence to unmask the page.',how:'Hold the mark, stagger panels by 55ms, disable pointer events during exit, then unmount the overlay.'},
 {id:'a2',code:'A2',title:'Book-Open Transition',slug:'book-open-transition',cat:'Transition',dur:1.45,ease:'cubic-bezier(.65,0,.35,1)',summary:'A cover opens around a center spine and settles into a two-page spread.',how:'Use perspective on the stage, transform-origin at the spine, and counter-shade each page as it turns.'},
 {id:'a3',code:'A3',title:'Splash Intro',slug:'splash-intro',cat:'Splash',dur:1.15,ease:'cubic-bezier(.22,1,.36,1)',summary:'The frame emblem draws itself, the wordmark rises, and the splash dissolves.',how:'Stroke-draw the emblem, mask-rise the wordmark, then fade the whole overlay without moving the page.'},
 {id:'a4',code:'A4',title:'Reveal Stack',slug:'reveal-stack',cat:'Scroll',dur:1.35,ease:'cubic-bezier(.22,1,.36,1)',summary:'Archive cards rise, unrotate, and lock into a measured editorial stack.',how:'Trigger once in view, stagger by index, and animate transform plus opacity only.'},
 {id:'a5',code:'A5',title:'Route Morph',slug:'route-morph',cat:'Navigation',dur:1.3,ease:'cubic-bezier(.76,0,.24,1)',summary:'A cobalt route line draws across the frame before a circular page morph completes.',how:'Draw the route first, expand a clip-path circle from its endpoint, then settle the destination page.'}
];
const esc=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const briefFor=x=>`# ${x.title} — Animation Study

### Project Config
- **Site / Brand Name:** [YOUR_SITE_NAME]
- **Logo / Wordmark:** [YOUR_SVG_LOGO_OR_TEXT_MARK]
- **Theme Tokens:** BG [#YOUR_BG], Surface [#YOUR_SURFACE], Text [#YOUR_TEXT], Accent [#YOUR_ACCENT]
- **Trigger:** [on load / in view / route change]

## Mechanic
${x.summary}
${x.how}

## Timing
- Duration: ${x.dur.toFixed(2)}s
- Easing: ${x.ease}
- Category: Animation · ${x.cat}

## Implementation rules
- Keep the destination content mounted behind the animation; never hide it from assistive technology.
- Animate transform, opacity, stroke-dashoffset, and clip-path only. Do not animate layout properties.
- Let the motion finish and hold the settled state before any preview repeat; never restart mid-exit.
- Respect prefers-reduced-motion by showing the settled state immediately.
- Provide an Escape/skip path for full-screen use and set pointer-events:none during exit.
- Verify 360px, 390px, tablet, desktop, rapid retrigger, and zero horizontal overflow.`;
const mark='<svg class="anm-mark" viewBox="0 0 36 36" aria-hidden="true"><rect x="3" y="3" width="21" height="21"/><rect x="12" y="12" width="21" height="21"/><rect class="anm-dot" x="15.5" y="15.5" width="5" height="5"/></svg>';
const mini=`<div class="anm-mini" aria-hidden="true"><div class="anm-mini-nav"><span>${mark}<b>Frontend Frames</b></span><span>Collection&nbsp;&nbsp;Animation&nbsp;&nbsp;Icons</span></div><p>Motion studies</p><h4>Frames in<br><em>motion.</em></h4><div class="anm-mini-cards"><i></i><i></i></div></div>`;
function art(x){
 switch(x.id){
  case 'a1':return `<div class="anm-overlay anm-shutter"><div class="anm-panels">${'<i></i>'.repeat(5)}</div><div class="anm-center">${mark}<b>Frontend Frames.</b></div></div>`;
  case 'a2':return `<div class="anm-overlay anm-book"><div class="anm-book-spread"><div class="anm-page anm-page--left"><span>Chapter</span><b>Motion</b><i></i><i></i></div><div class="anm-page anm-page--right"><span>Study A2</span><b>Book-open</b><i></i><i></i></div><div class="anm-cover">${mark}<b>Frontend<br>Frames.</b></div></div></div>`;
  case 'a3':return `<div class="anm-overlay anm-splash"><div class="anm-center anm-splash-center">${mark}<span class="anm-word"><b>Frontend Frames.</b></span></div></div>`;
  case 'a4':return `<div class="anm-overlay anm-stack">${['A4','Reveal','Stack','Settle'].map((t,i)=>`<div class="anm-stack-card" style="--i:${i}"><span>0${i+1}</span><b>${t}</b></div>`).join('')}</div>`;
  case 'a5':return `<div class="anm-overlay anm-route"><svg viewBox="0 0 320 190" aria-hidden="true"><path class="anm-route-line" d="M24 154 C92 154 88 48 160 48 S248 118 296 42"/><circle cx="24" cy="154" r="6"/><circle class="anm-route-end" cx="296" cy="42" r="7"/></svg><div class="anm-route-page"><span>Next frame</span><b>Route<br>morph.</b></div></div>`;
 }
 return '';
}
function stage(x,extra=''){
 return `<div class="anm-stage anm-stage--${x.id} ${extra}" data-animation-stage="${x.id}" style="--dur:${x.dur}s;--ease:${x.ease}" role="img" aria-label="Playable preview of ${esc(x.title)}">${mini}${art(x)}</div>`;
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
window.ANIMATION_REGISTRY=ITEMS;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function play(stageEl){
 const x=ITEMS.find(i=>i.id===stageEl?.dataset.animationStage);if(!stageEl||!x)return 0;
 clearTimeout(stageEl._anmTimer);
 stageEl.classList.remove('is-playing','is-settled');void stageEl.offsetWidth;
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
  stageEl._anmTimer=setTimeout(cycle,total+2400);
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
 document.querySelectorAll('[data-animation-stage]').forEach(s=>s.classList.add('is-settled'));
}
function openFull(x){
 document.querySelector('.anm-full')?.remove();
 const wrap=document.createElement('div');wrap.className='anm-full';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label',x.title+' full preview');
 wrap.innerHTML=stage(x,'anm-stage--full')+'<button type="button" class="anm-close">Close ×</button>';
 document.body.append(wrap);document.body.style.overflow='hidden';
 const st=wrap.querySelector('[data-animation-stage]'),closeBtn=wrap.querySelector('.anm-close');
 requestAnimationFrame(()=>play(st));closeBtn.focus();
 let closed=false,auto=0;
 const close=()=>{if(closed)return;closed=true;clearTimeout(auto);clearTimeout(st._anmTimer);wrap.classList.add('is-leaving');setTimeout(()=>{wrap.remove();document.body.style.overflow='';},200);removeEventListener('keydown',keys);};
 const keys=e=>{if(e.key==='Escape')close();};
 addEventListener('keydown',keys);closeBtn.addEventListener('click',close);
 auto=setTimeout(close,reduced.matches?400:x.dur*1000+1500);
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-animation-try]');if(!btn)return;
 e.preventDefault();e.stopPropagation();
 const x=ITEMS.find(i=>i.id===btn.dataset.animationTry);if(x)openFull(x);
});
})();
