/* Frontend Frames · detail header bar for Core Site pages
   Code + title + Bookmark + Recreation Prompt (Copy Prompt).
   Self-contained: no dependency on the design page's own styles. */
(() => {
  'use strict';
  if(new URLSearchParams(location.search).get('embed')==='1')return;
  const SITES = {
    'saltwake': ['01', 'Saltwake'],
    'lumora': ['02', 'Lumora'],
    'phoenix-ignis': ['03', 'Phoenix Ignis'],
    '3d-portfolio': ['04', '3D Portfolio'],
    'orvante': ['05', 'Orvante'],
    'leon-vasari': ['06', 'Leon Vasari'],
    'nature-portfolio': ['07', 'Nature Portfolio'],
    'ai-runtime': ['08', 'AI Runtime'],
  };
  const slug = location.pathname.split('/').filter(Boolean).pop();
  const site = SITES[slug];
  if (!site) return;
  const [code, name] = site;
  const savedKey = 'frontend-frames.saved';
  const readSaved = () => { try { const v = JSON.parse(localStorage.getItem(savedKey)); return Array.isArray(v) ? v : []; } catch { return []; } };

  const style = document.createElement('style');
  style.textContent = `
    .ff-detail-bar{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483000;
      display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;max-width:min(96vw,680px);padding:6px 8px 6px 12px;
      background:rgba(17,20,26,.92);color:#f4f2ec;border:1px solid rgba(255,255,255,.16);border-radius:999px;
      font-family:Inter,system-ui,sans-serif;box-shadow:0 18px 48px rgba(0,0,0,.38);backdrop-filter:blur(10px)}
    .ff-detail-bar .ff-code{font-family:"JetBrains Mono",monospace;font-size:11px;font-weight:700;letter-spacing:.1em;color:#7aa2f7}
    .ff-detail-bar .ff-name{font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ff-detail-bar button{flex:none;min-height:32px;padding:0 11px;border-radius:999px;border:1px solid rgba(255,255,255,.24);
      background:transparent;color:#f4f2ec;font:600 11px/1 "JetBrains Mono",monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
    .ff-detail-bar button:hover{border-color:#7aa2f7;color:#7aa2f7}
    .ff-detail-bar button[aria-pressed="true"]{background:#7aa2f7;border-color:#7aa2f7;color:#0b0d10}
    .ff-prompt{position:fixed;left:50%;bottom:calc(58px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483000;
      width:min(94vw,640px);max-height:52dvh;display:none;flex-direction:column;overflow:hidden;
      background:#11141a;color:#f4f2ec;border:1px solid rgba(255,255,255,.16);border-radius:16px;
      box-shadow:0 24px 64px rgba(0,0,0,.45);font-family:Inter,system-ui,sans-serif}
    .ff-prompt[data-open="true"]{display:flex}
    .ff-prompt-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.12)}
    .ff-prompt-head span{font-family:"JetBrains Mono",monospace;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
    .ff-prompt-head button{min-height:32px;padding:0 11px;border-radius:999px;border:1px solid #7aa2f7;background:transparent;
      color:#7aa2f7;font:600 11px/1 "JetBrains Mono",monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
    .ff-prompt pre{margin:0;padding:14px;overflow:auto;white-space:pre-wrap;word-break:break-word;
      font:12.5px/1.65 "JetBrains Mono",monospace;color:#c9d2e4}
    @media(max-width:560px){.ff-detail-bar .ff-name{display:none}.ff-detail-bar{border-radius:999px;width:max-content;max-width:96vw;flex-wrap:nowrap;gap:5px;padding:5px 6px 5px 10px}.ff-detail-bar button{min-height:30px;padding:0 9px;font-size:10px;letter-spacing:.04em}}
    .ff-detail-bar .ff-icon{display:grid;place-items:center;width:32px;height:32px;min-height:32px;padding:0;border-radius:50%;touch-action:manipulation;text-decoration:none}
    .ff-detail-bar a.ff-icon{flex:none;border:1px solid rgba(255,255,255,.24);color:#f4f2ec}
    .ff-detail-bar a.ff-icon:hover{border-color:#7aa2f7;color:#7aa2f7}
    .ff-detail-bar .ff-prompt-toggle{display:inline-flex;align-items:center;gap:6px;touch-action:manipulation}
    .ff-detail-bar .ff-icon svg,.ff-detail-bar .ff-prompt-toggle svg,.ff-restore svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
    .ff-detail-bar .ff-bookmark[aria-pressed="true"] svg{fill:currentColor}
    @media(max-width:560px){.ff-detail-bar .ff-icon{width:30px;height:30px;min-height:30px}}
    .ff-restore{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:10px;z-index:2147483000;display:none;width:32px;height:32px;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(17,20,26,.85);color:#f4f2ec;cursor:pointer;touch-action:manipulation}
    body.ff-fullview .ff-restore{display:grid;place-items:center}
    body.ff-fullview .ff-detail-bar,body.ff-fullview .ff-prompt{display:none!important}
  `;
  document.head.append(style);

  const bar = document.createElement('div');
  bar.className = 'ff-detail-bar';
  bar.setAttribute('aria-label', code + ' ' + name + ' — frame actions');
  bar.innerHTML =
    '<a class="ff-icon ff-back" href="../../" aria-label="Back to Frontend Frames" title="Back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg></a>' +
    '<span class="ff-code">' + code + '</span>' +
    '<span class="ff-name"></span>' +
    '<button type="button" class="ff-icon ff-bookmark" aria-pressed="false" aria-label="Bookmark" title="Bookmark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12V21l-6-4.2L6 21z"/></svg></button>' +
    '<button type="button" class="ff-prompt-toggle" aria-expanded="false" aria-label="Recreation Prompt" title="Recreation Prompt"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 17 6-5-6-5"/><path d="M12 19h8"/></svg><span>Prompt</span></button>' +
    '<button type="button" class="ff-icon ff-full" aria-label="Full view" title="Full view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m9 21-6-6"/><path d="M3 15v6h6"/></svg></button>';
  bar.querySelector('.ff-name').textContent = name;
  document.body.append(bar);

  const panel = document.createElement('section');
  panel.className = 'ff-prompt';
  panel.dataset.open = 'false';
  panel.setAttribute('aria-label', 'Recreation Prompt for ' + name);
  panel.innerHTML =
    '<div class="ff-prompt-head"><span>Recreation Prompt · ' + code + '</span>' +
    '<button type="button" class="ff-copy" disabled>Copy Prompt</button></div>' +
    '<pre>Loading prompt…</pre>';
  document.body.append(panel);

  const bookmark = bar.querySelector('.ff-bookmark');
  const sync = () => {
    const on = readSaved().some(f => f.slug === slug);
    bookmark.setAttribute('aria-pressed', String(on));
    bookmark.setAttribute('aria-label', on ? 'Saved — remove bookmark' : 'Bookmark');
    bookmark.title = on ? 'Saved' : 'Bookmark';
  };
  bookmark.addEventListener('click', () => {
    let saved = readSaved();
    saved = saved.some(f => f.slug === slug)
      ? saved.filter(f => f.slug !== slug)
      : [...saved, { slug, name, href: './designs/' + slug + '/' }];
    try { localStorage.setItem(savedKey, JSON.stringify(saved)); } catch {}
    sync();
  });
  sync();

  const restore = document.createElement('button');
  restore.type = 'button'; restore.className = 'ff-restore'; restore.setAttribute('aria-label','Exit full view'); restore.title = 'Exit full view'; restore.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/></svg>';
  document.body.append(restore);
  const setFull = on => {
    document.body.classList.toggle('ff-fullview', on);
    if (on) { panel.dataset.open = 'false'; document.documentElement.requestFullscreen?.().catch(() => {}); }
    else if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  };
  bar.querySelector('.ff-full').addEventListener('click', () => setFull(true));
  restore.addEventListener('click', () => setFull(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setFull(false); });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) document.body.classList.remove('ff-fullview'); });
  const toggle = bar.querySelector('.ff-prompt-toggle');
  const copy = panel.querySelector('.ff-copy');
  const pre = panel.querySelector('pre');
  let loaded = false;
  toggle.addEventListener('click', async () => {
    const open = panel.dataset.open !== 'true';
    panel.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open && !loaded) {
      loaded = true;
      try {
        const res = await fetch('../../prompts/' + slug + '.txt');
        if (!res.ok) throw new Error('unavailable');
        const text = await res.text();
        pre.textContent = text;
        copy.disabled = false;
        copy.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(text);
            copy.textContent = 'Copied';
            setTimeout(() => { copy.textContent = 'Copy Prompt'; }, 2000);
          } catch { copy.textContent = 'Copy blocked'; }
        });
      } catch {
        pre.textContent = 'Prompt could not load.';
      }
    }
  });
})();
