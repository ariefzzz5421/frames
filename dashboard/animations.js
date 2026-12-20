/* Frontend Frames Animation — Batch A1-A5 (checklist-correct). */
(function(){
'use strict';
const ITEMS=[
 {id:'a1',code:'A1',title:'Slot Machine Odometer',slug:'slot-machine-odometer',cat:'Typography',tags:['odometer','digits','mechanical'],fpsTarget:60,dur:1.15,ease:'cubic-bezier(.16,1,.3,1)',summary:'Mechanical digit and word reels roll vertically, overshoot a hair, then lock into the next value.',how:'Give every reel a fixed-height window and a translated strip; stagger columns by 70ms and transition transform only. Click the stage to roll the next value.'},
 {id:'a2',code:'A2',title:'Character Scramble Decode',slug:'character-scramble-decode',cat:'Typography',tags:['scramble','decode','text'],fpsTarget:60,dur:1.25,ease:'steps(1,end)',summary:'Symbols churn inside each character slot, then lock left-to-right into the decoded word.',how:'Keep the final string in a data attribute, scramble only unresolved slots on a 42ms tick, and resolve one character every two ticks. Click to decode again.'},
 {id:'a3',code:'A3',title:'Variable Weight Wave',slug:'variable-weight-wave',cat:'Typography',tags:['variable-font','wave','pointer'],fpsTarget:60,dur:2.2,ease:'cubic-bezier(.37,0,.63,1)',summary:'A line of type ripples from light to black as a weight wave travels across its characters.',how:'Split the line into character spans, phase each weight with a negative animation delay, and let pointer proximity locally raise the weight. Move across the stage to conduct it.'},
 {id:'a4',code:'A4',title:'Ink Bleed Reveal',slug:'ink-bleed-reveal',cat:'Typography',tags:['ink','svg-filter','reveal'],fpsTarget:60,dur:1.6,ease:'cubic-bezier(.22,1,.36,1)',summary:'A heading soaks into paper through an SVG blur-and-threshold filter, then sharpens into print.',how:'Run the heading through feGaussianBlur plus a contrast alpha threshold, animate blur down and opacity up, and remove the filter once settled so text stays crisp.'},
 {id:'a5',code:'A5',title:'Marquee Velocity Skew',slug:'marquee-velocity-skew',cat:'Motion',tags:['marquee','velocity','skew','drag'],fpsTarget:60,dur:2.4,ease:'linear',summary:'An endless editorial marquee leans and accelerates with drag velocity, then relaxes back to cruise.',how:'Duplicate the track for a seamless -50% loop, map pointer velocity to skewX and playbackRate, and ease both back to rest on release. Drag the stage to throw it.'}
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
function play(stageEl){
 const x=ITEMS.find(i=>i.id===stageEl?.dataset.animationStage);if(!stageEl||!x)return 0;
 clearTimeout(stageEl._anmTimer);
 stageEl.classList.remove('is-playing','is-settled');void stageEl.offsetWidth;
 if(x.id==='a1')rollSlot(stageEl);
 if(x.id==='a2')scramble(stageEl);
 if(x.id==='a3')bindWeight(stageEl);
 if(x.id==='a5')bindMarquee(stageEl);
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
function openFull(x){
 document.querySelector('.anm-full')?.remove();
 const wrap=document.createElement('div');wrap.className='anm-full';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label',x.title+' full preview');
 wrap.innerHTML=stage(x,'anm-stage--full')+'<button type="button" class="anm-close">Close ×</button>';
 document.body.append(wrap);document.body.style.overflow='hidden';
 const st=wrap.querySelector('[data-animation-stage]'),closeBtn=wrap.querySelector('.anm-close');
 requestAnimationFrame(()=>play(st));closeBtn.focus();
 let closed=false,auto=0;
 const close=()=>{if(closed)return;closed=true;clearTimeout(auto);clearTimeout(st._anmTimer);clearInterval(st._scrTimer);wrap.classList.add('is-leaving');setTimeout(()=>{wrap.remove();document.body.style.overflow='';},200);removeEventListener('keydown',keys);};
 const keys=e=>{if(e.key==='Escape')close();};
 addEventListener('keydown',keys);closeBtn.addEventListener('click',close);
 auto=setTimeout(close,reduced.matches?400:x.dur*1000+2600);
}
document.addEventListener('click',e=>{
 const roll=e.target.closest('[data-anm-roll]');
 if(roll){e.preventDefault();e.stopPropagation();rollSlot(roll.closest('[data-animation-stage]'));return;}
 const dec=e.target.closest('[data-anm-decode]');
 if(dec){e.preventDefault();e.stopPropagation();scramble(dec.closest('[data-animation-stage]'));return;}
 const btn=e.target.closest('[data-animation-try]');if(!btn)return;
 e.preventDefault();e.stopPropagation();
 const x=ITEMS.find(i=>i.id===btn.dataset.animationTry);if(x)openFull(x);
});
})();
