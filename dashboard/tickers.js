(()=>{const cmc=s=>`https://companiesmarketcap.com/img/company-logos/64/${s}.png`;
const logos={
BTC:'https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?1696501400',
ETH:'https://toscalepublic.s3.eu-west-2.amazonaws.com/images/coins-lib/full-library/color/4371.png',
BNB:'https://toscalepublic.s3.eu-west-2.amazonaws.com/images/coins-lib/full-library/color/1207.png',
XRP:'https://toscalepublic.s3.eu-west-2.amazonaws.com/images/coins-lib/full-library/color/2285.png',
SOL:'https://toscalepublic.s3.eu-west-2.amazonaws.com/images/coins-lib/full-library/color/2379783.png',
TRX:'https://toscalepublic.s3.eu-west-2.amazonaws.com/images/coins-lib/full-library/color/2213.png',
HYPE:'https://toscalepublic.s3.eu-west-2.amazonaws.com/images/coins-lib/full-library/color/2885166.png',
ZEC:'https://toscalepublic.s3.eu-west-2.amazonaws.com/images/coins-lib/full-library/color/1812.png',
DOGE:'https://toscalepublic.s3.eu-west-2.amazonaws.com/images/coins-lib/full-library/color/3074.png',
XMR:'https://toscalepublic.s3.eu-west-2.amazonaws.com/images/coins-lib/full-library/color/4062.png',
AAPL:cmc('AAPL'),GOOG:cmc('GOOG'),MSFT:cmc('MSFT'),NVDA:cmc('NVDA'),AMZN:cmc('AMZN'),SPCX:cmc('SPCX'),AVGO:cmc('AVGO'),META:cmc('META'),ANT:cmc('ANT'),TSLA:cmc('TSLA'),
BBCA:cmc('BBCA.JK'),BBRI:cmc('BBRI.JK'),BMRI:cmc('BMRI.JK'),
BREN:'https://www.google.com/s2/favicons?domain=baritorenewables.co.id&sz=64',
BYAN:cmc('BYAN.JK'),DCII:cmc('DCII.JK'),AMMN:cmc('AMMN.JK'),ASII:cmc('ASII.JK'),
TLKM:'https://www.telkom.co.id/images/logo_horizontal.svg',DNET:cmc('DNET.JK')};
const commodity={
GOLD:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 15h10l2 5H5z" fill="#f59e0b"/><path d="M9 8h6l2 5H7z" fill="#fbbf24"/></svg>',
SILVER:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 15h10l2 5H5z" fill="#94a3b8"/><path d="M9 8h6l2 5H7z" fill="#cbd5e1"/></svg>',
WTI:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3 4 6 7.2 6 11a6 6 0 1 1-12 0c0-3.8 3-7 6-11z" fill="#334155"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2 3" stroke="#e2e8f0" fill="none" stroke-linecap="round"/></svg>',
STEEL:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16v3H4zM6 12h12v3H6zM4 15h16v3H4z" fill="#64748b"/></svg>',
CATTLE:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5c-1.5 2-1 4 .5 5M19 5c1.5 2 1 4-.5 5" stroke="#92400e" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="6" y="7" width="12" height="11" rx="5" fill="#b45309"/><circle cx="10" cy="12" r="1.2" fill="#fff7ed"/><circle cx="14" cy="12" r="1.2" fill="#fff7ed"/><ellipse cx="12" cy="16" rx="3" ry="2" fill="#fda4af"/></svg>',
GRAPHITE:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 5v8l-8 5-8-5V8z" fill="#334155"/><path d="M12 3v18M4 8l8 5 8-5" stroke="#94a3b8" fill="none"/></svg>',
URANIUM:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.4" fill="#65a30d"/><path d="M12 3a9 9 0 0 1 8 5l-5 2a4.5 4.5 0 0 0-3-2zM21 16a9 9 0 0 1-9 5v-5a4.5 4.5 0 0 0 4-3zM3 16a9 9 0 0 1 1-8l4 3a4.5 4.5 0 0 0-1 5z" fill="#84cc16"/></svg>',
PLATINUM:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 15h10l2 5H5z" fill="#7dd3fc"/><path d="M9 8h6l2 5H7z" fill="#e0f2fe"/></svg>',
NIOBIUM:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 9-7 9-7-9z" fill="#0e7490"/><path d="M5 12h14M12 3v18" stroke="#a5f3fc" fill="none"/></svg>',
BRENT:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="12" height="17" rx="2" fill="#0f766e"/><path d="M6 9h12M6 16h12" stroke="#99f6e4" stroke-width="2"/></svg>',
COPPER:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="#c2410c" stroke-width="3"/><circle cx="12" cy="12" r="3" fill="#fb923c"/></svg>',
NATGAS:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 5-5 7-5 12a5 5 0 0 0 10 0c0-2-1-3.5-2-5-.3 1.4-1 2.3-2 3 .6-3.4.2-6.8-1-10z" fill="#0284c7"/></svg>'};
const logo=s=>logos[s]?`<img class="ticker-logo" src="${logos[s]}" alt="${s} logo" width="20" height="20" loading="eager" decoding="async" fetchpriority="low">`:`<span class="ticker-logo ticker-commodity" role="img" aria-label="${s} icon">${commodity[s]||''}</span>`;
const item=(s,p,c)=>`<span class="ticker-item">${logo(s)}<b>${s}</b> ${p} <span class="${c.startsWith('-')?'down':'up'}">${c}</span></span>`;
const ranked=(r,s,p,c)=>`<span class="ticker-item">${logo(s)}<b>#${r} ${s}</b> ${p} <span class="${c.startsWith('-')?'down':'up'}">${c}</span></span>`;
/* Top-10 by market cap snapshot 24 Dec 2026 (sample prices): US/IDX/crypto
   ranked by mcap, crypto excludes stablecoins; commodities by estimated mcap. */
const sets={
combined:[['BTC','$47,060','+0.1%'],['AAPL','$342.43','+0.3%'],['BBCA','Rp5,950','-0.4%'],['GOLD','$4,049','-0.5%']],
crypto:[['BTC','$47,060','+0.1%'],['ETH','$1,530','+0.4%'],['BNB','$453.11','-0.1%'],['XRP','$0.776','+0.2%'],['SOL','$59.01','-0.3%'],['TRX','$0.285','+0.3%'],['HYPE','$68.31','+0.1%'],['ZEC','$705.78','-1.0%'],['DOGE','$0.0499','+0.3%'],['XMR','$375.11','-0.9%']],
us:[['AAPL','$342.43','+0.3%'],['GOOG','$285.50','-0.2%'],['MSFT','$460.21','+0.3%'],['NVDA','$140.81','+4.4%'],['AMZN','$273.24','+0.2%'],['SPCX','$157.38','+4.7%'],['AVGO','$399.65','+2.8%'],['META','$730.22','-0.3%'],['ANT','$137.85','-7.2%'],['TSLA','$394.02','+0.5%']],
idx:[['BBCA','Rp5,950','-0.4%'],['BBRI','Rp2,990','+0.7%'],['BMRI','Rp3,950','-0.3%'],['BREN','Rp2,740','-6.2%'],['BYAN','Rp8,400','-0.3%'],['DCII','Rp115,300','0.0%'],['AMMN','Rp3,560','-0.6%'],['ASII','Rp5,650','+0.9%'],['TLKM','Rp2,180','+0.9%'],['DNET','Rp9,975','+0.3%']],
commodities:[['GOLD','$4,049','-0.5%'],['STEEL','$925.92','+0.2%'],['COPPER','$6.44','+5.1%'],['SILVER','$57.59','-4.2%'],['CATTLE','$231.75','-4.2%'],['GRAPHITE','$2,083','0.0%'],['URANIUM','$55.88','+8.0%'],['WTI','$84.67','+23.5%'],['PLATINUM','$1,650','+3.9%'],['NIOBIUM','$18,700','+0.2%']]};
const tune=el=>{const seq=el.querySelector('.ticker-sequence');if(!seq)return;const w=seq.getBoundingClientRect().width;if(w>0)el.style.setProperty('--ticker-duration',Math.min(48,Math.max(10,w/60))+'s')};
document.querySelectorAll('[data-ticker-set]').forEach(el=>{
const render=k=>{const row=sets[k].map((x,i)=>k==='combined'?item(...x):ranked(i+1,...x)).join('<span class="ticker-sep">•</span>')+'<span class="ticker-sep">•</span>';el.innerHTML=`<span class="ticker-sequence">${row}</span><span class="ticker-sequence" aria-hidden="true">${row}</span>`;requestAnimationFrame(()=>tune(el))};
render(el.dataset.tickerSet);
const card=el.closest('.story');
card?.querySelectorAll('[data-ticker-preset]').forEach(b=>b.onclick=()=>{card.querySelectorAll('[data-ticker-preset]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(b.dataset.tickerPreset)});
const tape=el.closest('.ticker-tape');
if(tape&&'IntersectionObserver'in window)new IntersectionObserver(([e])=>tape.classList.toggle('is-offscreen',!e.isIntersecting),{rootMargin:'80px'}).observe(tape);
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>tune(el),160)},{passive:true});
});
/* TK1 style lab: typography + frame references, persisted per device */
(()=>{const studio=document.querySelector('[data-ticker-studio]');if(!studio)return;const tape=studio.querySelector('.ticker-tape'),track=studio.querySelector('.ticker-track');
const apply=(kind,val,save=true)=>{const anim=track.getAnimations?.()[0];const ratio=anim&&anim.effect?.getTiming().duration?anim.currentTime/anim.effect.getTiming().duration:0;
if(kind==='type')studio.dataset.type=val;else tape.dataset.frame=val;
studio.querySelectorAll(`[data-ticker-${kind}]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset['ticker'+kind[0].toUpperCase()+kind.slice(1)]===val)));
requestAnimationFrame(()=>{tune(track);const a=track.getAnimations?.()[0];if(a&&ratio)a.currentTime=ratio*(a.effect.getTiming().duration||0)});
if(save)try{localStorage.setItem('frontend-frames.ticker-'+kind,val)}catch{}};
studio.querySelectorAll('[data-ticker-type]').forEach(b=>b.onclick=()=>apply('type',b.dataset.tickerType));
studio.querySelectorAll('[data-ticker-frame]').forEach(b=>b.onclick=()=>apply('frame',b.dataset.tickerFrame));
try{const t=localStorage.getItem('frontend-frames.ticker-type'),f=localStorage.getItem('frontend-frames.ticker-frame');if(t)apply('type',t,false);if(f)apply('frame',f,false)}catch{}})();
let price=97240;const live=document.querySelector('[data-live-price]');if(live)setInterval(()=>{const old=price;price+=Math.round((Math.random()-.46)*180);live.textContent='$'+price.toLocaleString('en-US')+'.00';live.classList.remove('flash-up','flash-down');void live.offsetWidth;live.classList.add(price>=old?'flash-up':'flash-down')},900);
const counter=document.querySelector('[data-speed-counter]');let alt=false;document.querySelector('[data-speed-trigger]')?.addEventListener('click',()=>{alt=!alt;const from=alt?2.06:2.14,to=alt?2.14:2.06,start=performance.now();const step=t=>{const p=Math.min(1,(t-start)/450),e=1-Math.pow(1-p,3);counter.textContent='$'+(from+(to-from)*e).toFixed(2)+'T';if(p<1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(step);else counter.textContent='$'+to.toFixed(2)+'T'};requestAnimationFrame(step)});})();
