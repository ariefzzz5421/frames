/* Frontend Frames · Bouncing Dots route transition.
   Same-origin page navigations bounce out under a Bouncing Dots loader
   and settle on arrival. Hash-only jumps, downloads, new tabs, modified
   clicks, external links, and reduced-motion stay native.
   Indeterminate by design: no percentage is ever shown. */
(() => {
  'use strict';
  if(new URLSearchParams(location.search).get('embed')==='1'){var es=document.createElement('style');es.textContent='.ff-backbar{display:none!important}';document.head.append(es);return;}
  if (window.__ffRouteTransition) return;
  window.__ffRouteTransition = true;

  const KEY = 'frontend-frames.route-dots';
  const OLD_KEY = 'frontend-frames.route-cube';
  const LOOP_MS = 900;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const style = document.createElement('style');
  style.textContent = `
    html[data-ff-route-enter]::before{content:"";position:fixed;inset:0;z-index:2147483001;background:#0b0d12;pointer-events:none}
    .ff-route-dots{position:fixed;inset:0;z-index:2147483002;display:grid;place-items:center;background:radial-gradient(420px 300px at 50% 50%,#12151c 0%,#0b0d12 70%);color:#f4f3ee;opacity:0;transition:opacity .24s cubic-bezier(.4,0,.2,1)}
    .ff-route-dots.is-visible{opacity:1}
    .ff-route-dots.is-instant{transition:none}
    .ff-route-dots.is-leaving{opacity:0;pointer-events:none;transition:opacity .36s cubic-bezier(.4,0,.2,1)}
    .ff-route-dots.is-leaving .ff-route-dots__dots{transform:translateY(8px) scale(.96);opacity:0}
    .ff-route-dots__dots{display:flex;align-items:flex-end;gap:14px;height:56px;padding-bottom:14px;box-sizing:border-box;opacity:0;transform:translateY(10px) scale(.94);transition:transform .38s cubic-bezier(.22,1,.36,1),opacity .3s ease}
    .ff-route-dots.is-visible .ff-route-dots__dots{opacity:1;transform:translateY(0) scale(1)}
    .ff-route-dots.is-instant .ff-route-dots__dots{transition:none}
    .ff-route-dots__dots i{position:relative;width:15px;height:15px;border-radius:50%;background:#7da6ff;transform-origin:50% 100%;animation:ff-route-dot-bounce .9s cubic-bezier(.45,0,.35,1) infinite;animation-delay:var(--ff-dot-phase,0ms);will-change:transform}
    .ff-route-dots__dots i:nth-child(2){background:#a3e635;animation-delay:calc(var(--ff-dot-phase,0ms) - 760ms)}
    .ff-route-dots__dots i:nth-child(3){background:#f472b6;animation-delay:calc(var(--ff-dot-phase,0ms) - 620ms)}
    .ff-route-dots__dots i::after{content:"";position:absolute;left:50%;bottom:-13px;width:18px;height:4px;border-radius:50%;background:rgba(244,243,238,.28);transform:translateX(-50%) scaleX(.55);opacity:.35;animation:ff-route-dot-shadow .9s cubic-bezier(.45,0,.35,1) infinite;animation-delay:var(--ff-dot-phase,0ms);will-change:transform,opacity}
    .ff-route-dots__dots i:nth-child(2)::after{animation-delay:calc(var(--ff-dot-phase,0ms) - 760ms)}
    .ff-route-dots__dots i:nth-child(3)::after{animation-delay:calc(var(--ff-dot-phase,0ms) - 620ms)}
    @keyframes ff-route-dot-bounce{0%,100%{transform:translateY(0) scale(1.18,.72)}18%{transform:translateY(-6px) scale(.94,1.08)}45%{transform:translateY(-34px) scale(1,1)}72%{transform:translateY(-4px) scale(.96,1.05)}86%{transform:translateY(0) scale(1.22,.68)}}
    @keyframes ff-route-dot-shadow{0%,86%,100%{transform:translateX(-50%) scaleX(1);opacity:.5}45%{transform:translateX(-50%) scaleX(.45);opacity:.16}}
    @media(prefers-reduced-motion:reduce){.ff-route-dots{display:none!important}html[data-ff-route-enter]::before{display:none}}
  `;
  document.head.append(style);

  let overlay = null;
  let navigating = false;
  let navTimer = 0;
  let failsafeTimer = 0;

  function show(instant, phaseMs) {
    if (reduced.matches) return null;
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'ff-route-dots' + (instant ? ' is-visible is-instant' : '');
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-label', 'Loading page');
    if (phaseMs) overlay.style.setProperty('--ff-dot-phase', phaseMs + 'ms');
    overlay.innerHTML = '<span class="ff-route-dots__dots" aria-hidden="true">' +
      '<i></i><i></i><i></i></span>';
    (document.body || document.documentElement).append(overlay);
    if (!instant) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (overlay) overlay.classList.add('is-visible');
      }));
    }
    return overlay;
  }

  function hide() {
    document.documentElement.removeAttribute('data-ff-route-enter');
    if (!overlay) return;
    const el = overlay;
    overlay = null;
    el.classList.remove('is-instant');
    /* Force the opaque state to commit before fading, so arrival never
       flashes the page underneath at full strength. */
    void el.offsetWidth;
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 420);
  }

  function reset() {
    navigating = false;
    clearTimeout(navTimer);
    clearTimeout(failsafeTimer);
    overlay?.remove();
    overlay = null;
    document.documentElement.removeAttribute('data-ff-route-enter');
  }

  /* Arrival: cover first paint (html::before), resume the dots at the
     same bounce phase they left the previous page, then settle.
     The flag is one-shot and expires quickly. */
  let enteredAt = 0;
  try {
    enteredAt = Number(sessionStorage.getItem(KEY)) || 0;
    sessionStorage.removeItem(KEY);
    sessionStorage.removeItem(OLD_KEY);
  } catch {}
  if (enteredAt && Date.now() - enteredAt < 8000 && !reduced.matches) {
    document.documentElement.dataset.ffRouteEnter = '1';
    const arrive = () => {
      const phase = -((Date.now() - enteredAt) % LOOP_MS);
      show(true, phase);
      setTimeout(hide, 520);
    };
    if (document.body) arrive();
    else document.addEventListener('DOMContentLoaded', arrive, { once: true });
    /* Never trap the page under the cover if anything above stalls. */
    setTimeout(() => {
      if (document.documentElement.hasAttribute('data-ff-route-enter')) hide();
    }, 3000);
  }

  document.addEventListener('click', event => {
    if (navigating || reduced.matches || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.hasAttribute('download')) return;
    if (link.target && link.target !== '_self') return;
    if (link.hasAttribute('data-no-route-transition')) return;
    let url;
    try { url = new URL(link.href, location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    if (!/^https?:$/.test(url.protocol)) return;
    /* Hash-only or identical URL: native in-page behavior. */
    if (url.pathname === location.pathname && url.search === location.search) return;

    event.preventDefault();
    navigating = true;
    try { sessionStorage.setItem(KEY, String(Date.now())); } catch {}
    show(false, 0);
    navTimer = setTimeout(() => { location.assign(url.href); }, 520);
    /* If the browser cancels or stalls the navigation, release the
       overlay instead of leaving the page stuck under the dots. */
    failsafeTimer = setTimeout(() => {
      try { sessionStorage.removeItem(KEY); } catch {}
      reset();
    }, 5000);
  }, true);

  /* Back/forward cache restore must never keep a stale overlay. */
  addEventListener('pageshow', event => {
    if (event.persisted) reset();
  });
  addEventListener('pagehide', () => {
    clearTimeout(failsafeTimer);
  });
})();
