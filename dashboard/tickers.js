(()=>{const logos={
BTC:'https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?1696501400',
NVDA:'https://companiesmarketcap.com/img/company-logos/64/NVDA.png',AAPL:'https://companiesmarketcap.com/img/company-logos/64/AAPL.png',MSFT:'https://companiesmarketcap.com/img/company-logos/64/MSFT.png',TSLA:'https://companiesmarketcap.com/img/company-logos/64/TSLA.png',META:'https://companiesmarketcap.com/img/company-logos/64/META.png',
BBCA:'https://companiesmarketcap.com/img/company-logos/64/BBCA.JK.png',BBRI:'https://companiesmarketcap.com/img/company-logos/64/BBRI.JK.png',BMRI:'https://companiesmarketcap.com/img/company-logos/64/BMRI.JK.png',TLKM:'https://www.telkom.co.id/images/logo_horizontal.svg',GOTO:'https://companiesmarketcap.com/img/company-logos/64/GOTO.JK.png'};
const commodity={
GOLD:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 15h10l2 5H5z" fill="#f59e0b"/><path d="M9 8h6l2 5H7z" fill="#fbbf24"/></svg>',
SILVER:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 15h10l2 5H5z" fill="#94a3b8"/><path d="M9 8h6l2 5H7z" fill="#cbd5e1"/></svg>',
WTI:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3 4 6 7.2 6 11a6 6 0 1 1-12 0c0-3.8 3-7 6-11z" fill="#334155"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2 3" stroke="#e2e8f0" fill="none" stroke-linecap="round"/></svg>',
BRENT:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="12" height="17" rx="2" fill="#0f766e"/><path d="M6 9h12M6 16h12" stroke="#99f6e4" stroke-width="2"/></svg>',
COPPER:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="#c2410c" stroke-width="3"/><circle cx="12" cy="12" r="3" fill="#fb923c"/></svg>',
NATGAS:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 5-5 7-5 12a5 5 0 0 0 10 0c0-2-1-3.5-2-5-.3 1.4-1 2.3-2 3 .6-3.4.2-6.8-1-10z" fill="#0284c7"/></svg>'};
const logo=s=>logos[s]?`<img class="ticker-logo" src="${logos[s]}" alt="${s} logo" loading="lazy" decoding="async">`:`<span class="ticker-logo ticker-commodity" role="img" aria-label="${s} icon">${commodity[s]||''}</span>`;
const item=(s,p,c)=>`<span class="ticker-item">${logo(s)}<b>${s}</b> ${p} <span class="${c.startsWith('-')?'down':'up'}">${c}</span></span>`;
const ranked=(r,s,p,c)=>`<span class="ticker-item">${logo(s)}<b>#${r} ${s}</b> ${p} <span class="${c.startsWith('-')?'down':'up'}">${c}</span></span>`;
const sets={
combined:[['BTC','$97,240','+2.4%'],['NVDA','$182.40','+1.8%'],['BBCA','Rp10,250','+0.7%'],['GOLD','$2,914','+0.4%'],['WTI','$71.20','-0.8%']],
us:[['NVDA','$182.40','+1.8%'],['AAPL','$244.10','-0.6%'],['MSFT','$512.30','+0.9%'],['TSLA','$338.20','-1.4%'],['META','$612.75','+2.1%']],
idx:[['BBCA','Rp10,250','+0.7%'],['BBRI','Rp4,180','-0.5%'],['BMRI','Rp5,625','+1.1%'],['TLKM','Rp2,890','+0.3%'],['GOTO','Rp72','-1.4%']],
commodities:[['GOLD','$2,914','+0.4%'],['SILVER','$34.20','+1.1%'],['WTI','$71.20','-0.8%'],['BRENT','$75.40','-0.5%'],['COPPER','$4.32','+0.9%'],['NATGAS','$3.18','+2.6%']]};
document.querySelectorAll('[data-ticker-set]').forEach(el=>{const render=k=>{const row=sets[k].map((x,i)=>k==='idx'?ranked(i+1,...x):item(...x)).join('<span class="ticker-sep">•</span>');el.innerHTML=row+'<span class="ticker-sep">•</span>'+row};render(el.dataset.tickerSet);const card=el.closest('.story');card?.querySelectorAll('[data-ticker-preset]').forEach(b=>b.onclick=()=>{card.querySelectorAll('[data-ticker-preset]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(b.dataset.tickerPreset)})});
let price=97240;const live=document.querySelector('[data-live-price]');if(live)setInterval(()=>{const old=price;price+=Math.round((Math.random()-.46)*180);live.textContent='$'+price.toLocaleString('en-US')+'.00';live.classList.remove('flash-up','flash-down');void live.offsetWidth;live.classList.add(price>=old?'flash-up':'flash-down')},900);
const counter=document.querySelector('[data-speed-counter]');let alt=false;document.querySelector('[data-speed-trigger]')?.addEventListener('click',()=>{alt=!alt;const from=alt?2.06:2.14,to=alt?2.14:2.06,start=performance.now();const step=t=>{const p=Math.min(1,(t-start)/450),e=1-Math.pow(1-p,3);counter.textContent='$'+(from+(to-from)*e).toFixed(2)+'T';if(p<1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(step);else counter.textContent='$'+to.toFixed(2)+'T'};requestAnimationFrame(step)});})();
