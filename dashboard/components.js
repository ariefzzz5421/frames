/* Frontend Frames Components — Batch 1 (C1-C5).
   Self-contained interactive studies injected before magazine.js so the
   existing filters, bookmarks, brief dialog, and unified card actions apply. */
(function(){
'use strict';
const ITEMS=[
 {id:'c1',code:'C1',title:'Paper Tear Receipt',slug:'paper-tear-receipt',category:'Components',tags:['receipt','commerce','print','copy'],fpsTarget:60,description:'Interactive digital receipt with torn edges, quantity controls, a rolling total, and print/copy actions.',how:'Change quantities and watch the total roll. Print stamps the receipt; Copy writes a plain-text receipt to the clipboard.'},
 {id:'c2',code:'C2',title:'Magazine Index Card',slug:'magazine-index-card',category:'Components',tags:['editorial','index','navigation','print'],fpsTarget:60,description:'Print-style table of contents with dotted leaders and page-number reveal on hover, focus, and selection.',how:'Hover or tab through entries to reveal page numbers; select one to pin the active chapter.'},
 {id:'c3',code:'C3',title:'Ticket Stub Pass',slug:'ticket-stub-pass',category:'Components',tags:['ticket','barcode','perforation','event'],fpsTarget:60,description:'Event pass with perforated holes, a generated barcode, and a clickable tear-off stub.',how:'Tear the stub to admit the pass, then reset it. The barcode is generated from the pass code.'},
 {id:'c4',code:'C4',title:'Bento Live Clock',slug:'bento-live-clock',category:'Components',tags:['clock','timezone','bento','live-data'],fpsTarget:60,description:'Hybrid analog-digital bento clock tracking Jakarta, London, and New York with smooth second motion.',how:'The analog hand and all three digital zones read the real clock through Intl time-zone formatting.'},
 {id:'c5',code:'C5',title:'Folded Corner Note',slug:'folded-corner-note',category:'Components',tags:['note','peel','editorial','drag'],fpsTarget:60,description:'Editorial sticky note whose corner fold peels open to reveal a hidden message.',how:'Drag the peel control, use arrow keys, or tap the corner to open and close the fold.'}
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
const ART={c1:receiptHTML,c2:indexHTML,c3:ticketHTML,c4:clockHTML,c5:noteHTML};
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
  a.innerHTML=`<div class="story-top micro"><span>${x.code} / Components</span><span>Batch 1 · Interactive</span></div>${stage(x)}<div class="story-body"><p class="story-kicker micro">Components · ${x.tags.slice(0,2).join(' · ')}</p><h3>${esc(x.title)}</h3><p class="story-summary">${esc(x.description)}</p><div class="story-insight"><p>${esc(x.how)}</p></div><div class="story-actions"><button type="button" data-component-try="${x.id}">Try on site</button><button class="prompt-action" type="button" data-title="${esc(x.title)}" data-number="${x.code}">View &amp; copy brief ↗</button></div></div>`;
  frag.append(a);
 });
 stories.append(frag);
}
window.COMPONENT_CATALOG=ITEMS.map(x=>({code:x.code,name:x.title,icon:'components',cat:'Components · Batch 1',href:'?cat=components#'+x.slug}));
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
function initStage(root){
 if(!root)return;
 initReceipt(root);initIndex(root);initTicket(root);initClock(root);initNote(root);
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
