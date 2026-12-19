/* Frontend Frames · Cube Fold route transition.
   Same-origin page navigations fold out under a Cube Fold loader and
   unfold on arrival. Hash-only jumps, downloads, new tabs, modified
   clicks, external links, and reduced-motion stay native. */
(() => {
  'use strict';
  if (window.__ffRouteTransition) return;
  window.__ffRouteTransition = true;

  const KEY = 'frontend-frames.route-cube';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const style = document.createElement('style');
  style.textContent = `
    html[data-ff-route-enter]::before{content:"";position:fixed;inset:0;z-index:2147483001;background:#0b0d12}
    .ff-route-cube{position:fixed;inset:0;z-index:2147483002;display:grid;place-items:center;background:#0b0d12;color:#f4f3ee;opacity:1;transition:opacity .28s ease;perspective:520px}
    .ff-route-cube.is-leaving{opacity:0;pointer-events:none}
    .ff-route-cube__cube{position:relative;width:56px;height:56px;transform-style:preserve-3d;animation:ff-route-cube-fold 1.15s cubic-bezier(.65,0,.25,1) infinite}
    .ff-route-cube__cube i{position:absolute;inset:0;border:2px solid #7da6ff;background:rgba(125,166,255,.13);box-sizing:border-box}
    .ff-route-cube__cube i:nth-child(1){transform:translateZ(28px)}
    .ff-route-cube__cube i:nth-child(2){transform:rotateY(90deg) translateZ(28px);border-color:#a3e635;background:rgba(163,230,53,.10)}
    .ff-route-cube__cube i:nth-child(3){transform:rotateY(180deg) translateZ(28px);border-color:#f472b6;background:rgba(244,114,182,.10)}
    .ff-route-cube__cube i:nth-child(4){transform:rotateY(-90deg) translateZ(28px)}
    .ff-route-cube__cube i:nth-child(5){transform:rotateX(90deg) translateZ(28px);border-color:#fbbf24;background:rgba(251,191,36,.10)}
    .ff-route-cube__cube i:nth-child(6){transform:rotateX(-90deg) translateZ(28px)}
    @keyframes ff-route-cube-fold{0%{transform:rotateX(-18deg) rotateY(0)}55%{transform:rotateX(-28deg) rotateY(190deg)}100%{transform:rotateX(-18deg) rotateY(360deg)}}
    @media(prefers-reduced-motion:reduce){.ff-route-cube{display:none!important}html[data-ff-route-enter]::before{display:none}}
  `;
  document.head.append(style);

  let overlay = null;
  let navigating = false;

  function show() {
    if (overlay || reduced.matches) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'ff-route-cube';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-label', 'Loading page');
    overlay.innerHTML = '<span class="ff-route-cube__cube" aria-hidden="true">' +
      '<i></i><i></i><i></i><i></i><i></i><i></i></span>';
    (document.body || document.documentElement).append(overlay);
    return overlay;
  }

  function hide() {
    document.documentElement.removeAttribute('data-ff-route-enter');
    if (!overlay) return;
    const el = overlay;
    overlay = null;
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 320);
  }

  /* Arrival: cover first paint (html::before), show the cube briefly,
     then unfold. The flag is one-shot and expires quickly. */
  let enteredAt = 0;
  try {
    enteredAt = Number(sessionStorage.getItem(KEY)) || 0;
    sessionStorage.removeItem(KEY);
  } catch {}
  if (enteredAt && Date.now() - enteredAt < 8000 && !reduced.matches) {
    document.documentElement.dataset.ffRouteEnter = '1';
    const arrive = () => {
      show();
      setTimeout(hide, 300);
    };
    if (document.body) arrive();
    else document.addEventListener('DOMContentLoaded', arrive, { once: true });
  }

  document.addEventListener('click', event => {
    if (navigating || reduced.matches || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.hasAttribute('download')) return;
    if (link.target && link.target !== '_self') return;
    let url;
    try { url = new URL(link.href, location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    if (!/^https?:$/.test(url.protocol)) return;
    /* Hash-only or identical URL: native in-page behavior. */
    if (url.pathname === location.pathname && url.search === location.search) return;

    event.preventDefault();
    navigating = true;
    try { sessionStorage.setItem(KEY, String(Date.now())); } catch {}
    show();
    setTimeout(() => { location.assign(url.href); }, 430);
  }, true);

  /* Back/forward cache restore must never keep a stale overlay. */
  addEventListener('pageshow', event => {
    if (!event.persisted) return;
    navigating = false;
    overlay?.remove();
    overlay = null;
    document.documentElement.removeAttribute('data-ff-route-enter');
  });
})();
