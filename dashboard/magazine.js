(() => {
  'use strict';
  const themeKey = 'frontend-frames.theme';
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let themeOverride = false;
  try { themeOverride = ['light', 'dark'].includes(localStorage.getItem(themeKey)); } catch {}

  function applyTheme(theme, persist = false) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#1d1d21' : '#eeece7';
    themeToggle?.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    themeToggle?.setAttribute('aria-pressed', String(theme === 'dark'));
    if (persist) {
      themeOverride = true;
      try { localStorage.setItem(themeKey, theme); } catch {}
    }
  }
  applyTheme(document.documentElement.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));

  /* Global theme transition: navbar toggle runs the stored fx;
     Try on site on a Themes card previews that fx without saving. */
  const fxKey = 'frontend-frames.theme-transition';
  const FX_LIST = ['sweep','circle','fade','slide','shutter','diagonal','zoom','split','ripple','curtain','pixel','flash'];
  const getFx = () => { try { const v = localStorage.getItem(fxKey); return FX_LIST.includes(v) ? v : 'sweep'; } catch { return 'sweep'; } };
  let themeBusy = false;
  function runThemeFx(fx, originEl) {
    if (themeBusy) return;
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    if (reducedMotion.matches || !document.startViewTransition) { applyTheme(next, true); return; }
    themeBusy = true;
    const root = document.documentElement;
    if (originEl) {
      const r = originEl.getBoundingClientRect();
      root.style.setProperty('--tt-x', (r.left + r.width / 2) + 'px');
      root.style.setProperty('--tt-y', (r.top + r.height / 2) + 'px');
    }
    root.dataset.themeFx = FX_LIST.includes(fx) ? fx : 'sweep';
    const vt = document.startViewTransition(() => applyTheme(next, true));
    vt.finished.finally(() => { delete root.dataset.themeFx; themeBusy = false; });
  }
  function syncDefaultButtons() { if (themeToggle) themeToggle.title = 'Switch theme (' + getFx() + ' transition)'; }
  themeToggle?.addEventListener('click', () => {
    runThemeFx(getFx(), themeToggle);
  });
  systemTheme.addEventListener?.('change', event => { if (!themeOverride) applyTheme(event.matches ? 'dark' : 'light'); });

  document.querySelectorAll('.nav-frames').forEach(group => {
    const toggle = group.querySelector('.frames-toggle');
    const label = group.querySelector('.frames-toggle-label');
    const count = group.querySelector('[data-badge="frames"]');
    toggle?.addEventListener('click', () => {
      const expanded = group.dataset.expanded !== 'true';
      group.dataset.expanded = String(expanded);
      toggle.setAttribute('aria-expanded', String(expanded));
      if (label) label.textContent = expanded ? 'Show fewer sites' : 'Show all 8 sites';
      if (count) count.textContent = expanded ? '08 / 08' : '03 / 08';
    });
  });


  /* Sidebar sections */
  document.querySelectorAll('.nav-section').forEach(section => {
    const head = section.querySelector('.nav-section-head');
    head?.addEventListener('click', () => {
      const open = section.dataset.open !== 'true';
      section.dataset.open = String(open);
      head.setAttribute('aria-expanded', String(open));
    });
  });

  /* Saved frames (localStorage) */
  const savedKey = 'frontend-frames.saved';
  const customKey = 'frontend-frames.custom-frames';
  const readList = key => { try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : []; } catch { return []; } };
  const writeList = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} };
  let saved = readList(savedKey);
  let custom = readList(customKey);
  const savedList = document.querySelector('.saved-list');
  const customList = document.querySelector('.custom-list');
  const setBadge = (name, text) => document.querySelectorAll(`[data-badge="${name}"]`).forEach(b => { b.textContent = text; });

  function renderSaved() {
    setBadge('saved', String(saved.length));
    document.querySelectorAll('.save-btn').forEach(btn =>
      btn.setAttribute('aria-pressed', String(saved.some(f => f.slug === btn.dataset.save))));
    if (!savedList) return;
    savedList.textContent = '';
    if (!saved.length) {
      const empty = document.createElement('p');
      empty.className = 'nav-empty';
      empty.textContent = 'Nothing saved yet — tap the star on a frame.';
      savedList.append(empty);
      return;
    }
    saved.forEach(frame => {
      const a = document.createElement('a');
      a.className = 'nav-item';
      a.href = frame.href;
      const name = document.createElement('span');
      name.className = 'nav-name';
      name.textContent = frame.name;
      a.append(name);
      savedList.append(a);
    });
  }
  document.querySelectorAll('.save-btn').forEach(btn => btn.addEventListener('click', () => {
    const slug = btn.dataset.save;
    saved = saved.some(f => f.slug === slug)
      ? saved.filter(f => f.slug !== slug)
      : [...saved, { slug, name: btn.dataset.name, href: btn.dataset.href }];
    writeList(savedKey, saved);
    renderSaved();
  }));
  const savedToggle = document.querySelector('.saved-toggle');
  const savedMore = document.querySelector('.saved-more');
  savedToggle?.addEventListener('click', () => {
    const open = savedMore.dataset.open !== 'true';
    savedMore.dataset.open = String(open);
    savedToggle.setAttribute('aria-expanded', String(open));
  });

  /* Extend: add your own frame (localStorage) */
  const CAT_NAME = { A: 'animation', C: 'components', L: 'loaders', S: 'core', T: 'themes', I: 'intros' };
  function renderCustom() {
    setBadge('extend', String(custom.length));
    if (customList) {
      customList.textContent = '';
      custom.forEach((frame, index) => {
        const row = document.createElement('div');
        row.className = 'nav-row';
        const a = document.createElement('a');
        a.className = 'nav-item';
        a.href = frame.url || '#collection';
        if (frame.url) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        const badge = document.createElement('span');
        badge.className = 'nav-badge nav-badge--letter';
        badge.style.marginLeft = '0';
        badge.textContent = frame.category;
        const name = document.createElement('span');
        name.className = 'nav-name';
        name.textContent = frame.name;
        const tag = document.createElement('span');
        tag.className = 'origin-badge origin-badge--custom';
        tag.textContent = 'CUSTOM';
        a.append(badge, name, tag);
        const edit = document.createElement('button');
        edit.className = 'custom-del'; edit.type = 'button'; edit.textContent = 'Edit';
        edit.setAttribute('aria-label', 'Edit ' + frame.name);
        edit.addEventListener('click', () => openFrameDialog(index));
        const del = document.createElement('button');
        del.className = 'custom-del'; del.type = 'button'; del.textContent = '×';
        del.setAttribute('aria-label', 'Remove ' + frame.name);
        del.addEventListener('click', () => {
          if (del.dataset.confirm !== 'true') {
            del.dataset.confirm = 'true'; del.textContent = 'Sure?';
            setTimeout(() => { del.dataset.confirm = 'false'; del.textContent = '×'; }, 2600);
            return;
          }
          custom = custom.filter((_, i) => i !== index);
          writeList(customKey, custom); renderCustom();
        });
        row.append(a, edit, del);
        customList.append(row);
      });
    }
    renderCustomCards();
  }
  function renderCustomCards() {
    return; /* Custom frames return with user accounts. */
    const grid = document.querySelector('#stories');
    if (!grid) return;
    grid.querySelectorAll('.story--custom').forEach(el => el.remove());
    custom.forEach((frame, index) => {
      const card = document.createElement('article');
      card.className = 'story story--custom';
      card.dataset.cat = 'custom ' + (CAT_NAME[frame.category] || '');
      card.dataset.tags = 'interactive';
      const top = document.createElement('div'); top.className = 'story-top micro';
      const code = document.createElement('span');
      code.textContent = frame.category + (index + 1) + ' / Your frame';
      const tag = document.createElement('span');
      tag.className = 'origin-badge origin-badge--custom'; tag.textContent = 'CUSTOM';
      top.append(code, tag);
      card.dataset.brief = frame.prompt || frame.description || frame.name;
      const body = document.createElement('div'); body.className = 'story-body';
      const kicker = document.createElement('p'); kicker.className = 'story-kicker micro';
      kicker.textContent = (CAT_NAME[frame.category] || 'Custom') + ' · Your frame';
      const h = document.createElement('h3'); h.textContent = frame.name;
      const sum = document.createElement('p'); sum.className = 'story-summary';
      sum.textContent = frame.description || 'A frame you added on this device.';
      body.append(kicker, h, sum);
      if (frame.prompt) {
        const insight = document.createElement('div'); insight.className = 'story-insight';
        const pp = document.createElement('p');
        const lab = document.createElement('span'); lab.className = 'insight-label micro';
        lab.textContent = 'Recreation Prompt';
        pp.append(lab, document.createTextNode(frame.prompt));
        insight.append(pp); body.append(insight);
      }
      const actions = document.createElement('div'); actions.className = 'story-actions';
      if (frame.url) {
        const open = document.createElement('a');
        open.href = frame.url; open.target = '_blank'; open.rel = 'noopener noreferrer';
        open.textContent = 'Open link ↗'; actions.append(open);
      }
      const edit = document.createElement('button');
      edit.type = 'button'; edit.className = 'custom-edit'; edit.textContent = 'Edit frame';
      edit.addEventListener('click', () => openFrameDialog(index));
      actions.append(edit); body.append(actions);
      card.append(top, body);
      grid.append(card);
      try { boxifySummary(card); } catch {}
    });
    try { applyCollectionFilter(); } catch {}
  }
  const frameDialog = document.querySelector('#frame-dialog');
  const frameForm = document.querySelector('#frame-form');
  let editingIndex = -1;
  function openFrameDialog(index = -1) {
    editingIndex = index;
    const f = index >= 0 ? custom[index] : null;
    document.querySelector('#frame-dialog-title').textContent = f ? 'Edit Frame' : 'Add Frame';
    document.querySelector('#frame-save').textContent = f ? 'Save changes' : 'Save frame';
    document.querySelector('#frame-title').value = f?.name || '';
    document.querySelector('#frame-cat').value = f?.category || 'A';
    document.querySelector('#frame-desc').value = f?.description || '';
    document.querySelector('#frame-prompt').value = f?.prompt || '';
    document.querySelector('#frame-url').value = f?.url || '';
    frameDialog.showModal();
    document.querySelector('#frame-title').focus();
  }
  document.querySelector('#add-frame-open')?.addEventListener('click', () => openFrameDialog());
  document.querySelector('#custom-open-top')?.addEventListener('click', () => openFrameDialog());
  document.querySelector('#frame-close')?.addEventListener('click', () => frameDialog.close());
  frameDialog?.addEventListener('click', e => { if (e.target === frameDialog) frameDialog.close(); });
  frameForm?.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.querySelector('#frame-title').value.trim();
    if (!name) return;
    let url = document.querySelector('#frame-url').value.trim();
    if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
    const entry = { name, url, category: document.querySelector('#frame-cat').value,
      description: document.querySelector('#frame-desc').value.trim(),
      prompt: document.querySelector('#frame-prompt').value.trim() };
    custom = editingIndex >= 0
      ? custom.map((f, i) => i === editingIndex ? entry : f)
      : [...custom, entry];
    writeList(customKey, custom);
    frameDialog.close();
    renderCustom();
  });
  renderSaved();
  renderCustom();

  /* Frontend cards: summary preview, expand full breakdown */
  document.querySelectorAll('.anim-card').forEach(card => {
    const toggle = card.querySelector('.anim-expand');
    const label = card.querySelector('.anim-expand-label');
    toggle?.addEventListener('click', () => {
      const expanded = card.dataset.expanded !== 'true';
      card.dataset.expanded = String(expanded);
      toggle.setAttribute('aria-expanded', String(expanded));
      if (label) label.textContent = expanded ? 'Show less' : 'Read full breakdown';
    });
  });

  const chips = [...document.querySelectorAll('[data-catfilter]')];
  const searchInput = document.querySelector('#collection-search');
  const shown = document.querySelector('#shown-count');
  /* Custom icon dropdowns (native <select> cannot render option icons) */
  function setupDropdown(id, onPick) {
    const root = document.querySelector('#' + id);
    if (!root) return { set() {} };
    const btn = root.querySelector('.dd-btn');
    const menu = root.querySelector('.dd-menu');
    const current = root.querySelector('.dd-current');
    const options = [...menu.querySelectorAll('[role="option"]')];
    function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    function set(value) {
      const opt = options.find(o => o.dataset.value === value) || options[0];
      root.dataset.value = opt.dataset.value;
      options.forEach(o => o.setAttribute('aria-selected', String(o === opt)));
      current.innerHTML = opt.innerHTML;
    }
    btn.addEventListener('click', () => {
      const open = menu.hidden;
      document.querySelectorAll('.dd-menu').forEach(m => { m.hidden = true; });
      document.querySelectorAll('.dd-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (open) options.find(o => o.dataset.value === root.dataset.value)?.focus();
    });
    options.forEach(opt => {
      opt.addEventListener('click', () => { close(); btn.focus(); onPick(opt.dataset.value); });
      opt.addEventListener('keydown', e => {
        const i = options.indexOf(opt);
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); close(); btn.focus(); onPick(opt.dataset.value); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); options[Math.min(i + 1, options.length - 1)].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); options[Math.max(i - 1, 0)].focus(); }
        else if (e.key === 'Escape') { close(); btn.focus(); }
      });
    });
    document.addEventListener('click', e => { if (!root.contains(e.target)) close(); });
    return { set };
  }
  const catDropdown = setupDropdown('cat-select', v => setCat(v));
  const tagDropdown = setupDropdown('tag-select', v => setTag(v));
  let activeTag = 'all', activeCat = 'all';
  function applyCollectionFilter() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let count = 0;
    document.querySelectorAll('#stories .story').forEach(story => {
      const cats = (story.dataset.cat || '').split(' ');
      const tags = (story.dataset.tags || '').split(' ');
      const tickerOk = !cats.includes('tickers') || !window.__tickerGroup || window.__tickerGroup==='all' || story.dataset.tickerGroup===window.__tickerGroup;
      const introOk = tickerOk && (!cats.includes('intros') || ((!window.__introFilter || window.__introFilter === 'all' || story.dataset.introCat === window.__introFilter) && (!window.__introTrigger || window.__introTrigger === 'all' || story.dataset.introTrigger === window.__introTrigger)));
      const visible = introOk && (activeCat === 'all' || cats.includes(activeCat))
        && (activeTag === 'all' || tags.includes(activeTag))
        && (!q || story.textContent.toLowerCase().includes(q));
      story.hidden = !visible;
      if (visible) count++;
    });
    if (shown) shown.textContent = String(count).padStart(2, '0');
    const empty = document.querySelector('#collection-empty');
    if (empty) { empty.hidden = count !== 0; empty.textContent = 'No frames match — clear the search or pick another category.'; }
  }
  function setCat(value) {
    activeCat = value;
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.catfilter === value)));
    catDropdown.set(value);
    const introTools = document.querySelector('#intro-tools');
    if (introTools) introTools.hidden = value !== 'intros';
    const tickerTools=document.querySelector('#ticker-tools'); if(tickerTools) tickerTools.hidden=value!=='tickers';
    applyCollectionFilter();
  }
  chips.forEach(chip => chip.addEventListener('click', () => setCat(chip.dataset.catfilter)));
  function setTag(value) {
    activeTag = value;
    tagDropdown.set(value);
    applyCollectionFilter();
  }
  searchInput?.addEventListener('input', applyCollectionFilter);
  const catParam = new URLSearchParams(location.search).get('cat');
  if (catParam && chips.some(c => c.dataset.catfilter === catParam)) setCat(catParam);
  else applyCollectionFilter();

  /* Icons badge count adapts to the library size (single source: icons.js) */
  (() => {
    const badges = document.querySelectorAll('[data-icon-count]');
    if (!badges.length) return;
    const link = document.querySelector('a[href$="icons/"]');
    const src = (link ? link.getAttribute('href') : './icons/') + 'icons.js';
    fetch(src).then(r => r.ok ? r.text() : Promise.reject()).then(text => {
      const n = (text.match(/"name":"/g) || []).length;
      if (n) badges.forEach(b => { b.textContent = n; });
    }).catch(() => badges.forEach(b => { b.hidden = true; }));
  })();

  /* Lower card anatomy: summary is editorial prose with a cobalt left rule.
     The only toggle is Details, and only when hidden insight exists. */
  function boxifySummary(story) {
    const summary = story.querySelector('.story-summary');
    if (!summary || story.querySelector('.story-details-toggle')) return;
    const kicker = story.querySelector('.story-kicker');
    if (kicker && !kicker.dataset.anatomy) {
      kicker.dataset.anatomy = '1';
      kicker.textContent = kicker.textContent.replace(/\s*\/\s*/g, ' · ');
    }
    const insight = story.querySelector('.story-insight');
    if (!insight || !insight.textContent.trim()) return;
    insight.hidden = true;
    insight.classList.add('story-details');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'story-details-toggle micro';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span>How to use</span><b aria-hidden="true">+</b>';
    toggle.addEventListener('click', () => {
      const open = insight.hidden;
      insight.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('b').textContent = open ? '−' : '+';
    });
    summary.after(toggle);
    toggle.after(insight);
  }
  document.querySelectorAll('#stories .story').forEach(boxifySummary);
  const promptDialog = document.querySelector('#prompt-dialog');
  const promptText = document.querySelector('#prompt-text');
  const promptTitle = document.querySelector('#prompt-title');
  const promptNumber = document.querySelector('#prompt-number');
  const promptStatus = document.querySelector('#prompt-status');
  const copyButton = document.querySelector('#copy-prompt');
  const closeButton = document.querySelector('#close-prompt');
  const requests = new Map();
  let currentPrompt = '', promptVersion = 0, returnFocus = null;

  async function fetchPrompt(path) {
    if (!requests.has(path)) {
      requests.set(path, fetch(path).then(response => {
        if (!response.ok) throw new Error('Prompt unavailable');
        return response.text();
      }).catch(error => { requests.delete(path); throw error; }));
    }
    return requests.get(path);
  }

  async function openPromptBrief(button) {
    const version = ++promptVersion;
    returnFocus = document.activeElement;
    currentPrompt = '';
    promptTitle.textContent = button.dataset.title;
    promptNumber.textContent = 'RECREATION BRIEF / ' + button.dataset.number;
    promptText.textContent = 'Loading brief…';
    promptStatus.textContent = 'Loading brief…';
    copyButton.disabled = true;
    copyButton.textContent = 'Copy brief';
    promptDialog.showModal();
    closeButton.focus();
    try {
      const value = await fetchPrompt(button.dataset.prompt);
      if (version !== promptVersion) return;
      currentPrompt = value;
      promptText.textContent = value;
      promptStatus.textContent = 'The recreation brief is ready to copy.';
      copyButton.disabled = false;
    } catch {
      if (version !== promptVersion) return;
      promptText.textContent = 'This brief could not load. Close and try again.';
      promptStatus.textContent = 'Could not load brief.';
    }
  }
  document.querySelectorAll('.prompt-action[data-prompt]').forEach(button =>
    button.addEventListener('click', () => openPromptBrief(button)));

  closeButton.addEventListener('click', () => promptDialog.close());
  promptDialog.addEventListener('click', event => { if (event.target === promptDialog) promptDialog.close(); });
  promptDialog.addEventListener('close', () => { promptVersion++; returnFocus?.focus(); });
  copyButton.addEventListener('click', async () => {
    if (!currentPrompt) return;
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(currentPrompt);
      else {
        const helper = document.createElement('textarea');
        helper.value = currentPrompt;
        helper.style.position = 'fixed';
        helper.style.left = '-9999px';
        document.body.append(helper);
        helper.select();
        if (!document.execCommand('copy')) throw new Error('Copy failed');
        helper.remove();
      }
      promptStatus.textContent = 'Recreation brief copied to clipboard.';
      copyButton.textContent = 'Copied';
    } catch {
      promptStatus.textContent = 'Copy was blocked. Select the text above and copy it manually.';
    }
  });

  /* ————— Fix round: Search ⌘K, card bookmarks, inline recreation prompt ————— */
  const rootPrefix = location.pathname.includes('/animation/') ? '../' : './';

  const CMD_ICONS = {
    animation: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>',
    components: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
    loaders: '<path d="M12 3a9 9 0 1 0 9 9"/><path d="M12 7v5l3 2"/>',
    intros: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9.5 5 2.5-5 2.5z"/>',
    themes: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>',
    core: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>',
    saltwake: '<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M5 13a7 7 0 0 0 14 0M3 13h4M17 13h4"/>',
    lumora: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    phoenix: '<path d="M12 3c1 3.5-3.5 5-3.5 9a3.5 3.5 0 0 0 7 0c0-1.5-.8-2.6-1.7-3.8-.3 1.2-1 2-2 2.4.7-2.6.5-5.2-.8-7.6z"/><path d="M6.5 15.5A6 6 0 0 0 12 21a6 6 0 0 0 5.5-5.5"/>',
    portfolio3d: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    orvante: '<path d="M7 3h10l4 6-9 12L3 9z"/><path d="M3 9h18M12 21L8.5 9 12 3l3.5 6z"/>',
    leon: '<path d="M4 18h16M5 18l-1.5-9L9 13l3-7 3 7 5.5-4L19 18z"/>',
    nature: '<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z"/><path d="M5 19c3-6 7-10 12-12"/>',
    ai: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/>',
    shutter: '<path d="M4 4v16M9.3 4v16M14.7 4v16M20 4v16"/>',
    book: '<path d="M12 6c-2-1.5-4.5-2-8-2v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4c-3.5 0-6 .5-8 2z"/><path d="M12 6v14"/>',
    splash: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9.5 5 2.5-5 2.5z"/>',
  };
  const CATALOG = [
    { code: '01', name: 'Saltwake', icon: 'saltwake', cat: 'Core Sites', href: 'designs/saltwake/' },
    { code: '02', name: 'Lumora', icon: 'lumora', cat: 'Core Sites', href: 'designs/lumora/' },
    { code: '03', name: 'Phoenix Ignis', icon: 'phoenix', cat: 'Core Sites', href: 'designs/phoenix-ignis/' },
    { code: '04', name: '3D Portfolio', icon: 'portfolio3d', cat: 'Core Sites', href: 'designs/3d-portfolio/' },
    { code: '05', name: 'Orvante', icon: 'orvante', cat: 'Core Sites', href: 'designs/orvante/' },
    { code: '06', name: 'Leon Vasari', icon: 'leon', cat: 'Core Sites', href: 'designs/leon-vasari/' },
    { code: '07', name: 'Nature Portfolio', icon: 'nature', cat: 'Core Sites', href: 'designs/nature-portfolio/' },
    { code: '08', name: 'AI Runtime', icon: 'ai', cat: 'Core Sites', href: 'designs/ai-runtime/' },
    ...(window.ANIMATION_CATALOG || []),
    ...(window.COMPONENT_CATALOG || []),
    ...(window.INTRO_CATALOG || []),
  ];
  const CATEGORIES = [
    { code: 'A', name: 'Animation', icon: 'animation', cat: 'Motion studies', href: 'animation/' },
    { code: 'C', name: 'Components', icon: 'components', cat: 'UI patterns', href: '?cat=components#collection' },
    { code: 'L', name: 'Loaders', icon: 'loaders', cat: 'Loading states', href: '?cat=loaders#collection' },
    { code: 'S', name: 'Core Sites', icon: 'core', cat: 'Full site studies', href: '?cat=core#collection' },
    { code: 'I', name: 'Intro', icon: 'intros', cat: '50 intro studies', href: '?cat=intros#collection' },
    { code: 'T', name: 'Themes', icon: 'themes', cat: 'Theme transitions', href: '?cat=themes#collection' },
  ];

  const cmdDialog = document.querySelector('#cmd-dialog');
  const cmdInput = document.querySelector('#cmd-input');
  const cmdResults = document.querySelector('#cmd-results');
  let cmdItems = [], cmdIndex = 0;

  function cmdRow(item) {
    const a = document.createElement('a');
    a.className = 'cmd-item';
    a.href = rootPrefix + item.href;
    a.setAttribute('role', 'option');
    const code = document.createElement('span');
    code.className = 'cmd-icon';
    code.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (CMD_ICONS[item.icon] || CMD_ICONS.core) + '</svg>';
    const name = document.createElement('span');
    name.className = 'cmd-name';
    name.textContent = item.name;
    const cat = document.createElement('span');
    cat.className = 'cmd-cat micro';
    cat.textContent = item.cat;
    a.append(code, name, cat);
    return a;
  }
  function cmdRender(query) {
    if (!cmdResults) return;
    const q = query.trim().toLowerCase();
    cmdResults.textContent = '';
    const section = label => {
      const p = document.createElement('p');
      p.className = 'cmd-section micro';
      p.textContent = label;
      cmdResults.append(p);
    };
    if (!q) {
      section('Categories');
      CATEGORIES.forEach(c => cmdResults.append(cmdRow(c)));
      section('Popular');
      CATALOG.slice(0, 5).forEach(c => cmdResults.append(cmdRow(c)));
    } else {
      const hits = CATALOG.filter(c => (c.code + ' ' + c.name + ' ' + c.cat).toLowerCase().includes(q));
      if (!hits.length) {
        const p = document.createElement('p');
        p.className = 'cmd-empty';
        p.textContent = 'No frames match “' + query.trim() + '”.';
        cmdResults.append(p);
      }
      hits.forEach(c => cmdResults.append(cmdRow(c)));
    }
    cmdItems = [...cmdResults.querySelectorAll('.cmd-item')];
    cmdIndex = 0;
    cmdHighlight();
  }
  function cmdHighlight() {
    cmdItems.forEach((el, i) => {
      el.classList.toggle('is-active', i === cmdIndex);
      el.setAttribute('aria-selected', String(i === cmdIndex));
    });
    cmdItems[cmdIndex]?.scrollIntoView({ block: 'nearest' });
  }
  function cmdOpen() {
    if (!cmdDialog || cmdDialog.open) return;
    cmdRender('');
    if (cmdInput) cmdInput.value = '';
    cmdDialog.showModal();
    cmdInput?.focus();
  }
  document.querySelectorAll('[data-cmd-open]').forEach(b => b.addEventListener('click', cmdOpen));
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      cmdOpen();
    }
  });
  cmdInput?.addEventListener('input', () => cmdRender(cmdInput.value));
  cmdInput?.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      cmdIndex = Math.min(cmdItems.length - 1, Math.max(0, cmdIndex + (event.key === 'ArrowDown' ? 1 : -1)));
      cmdHighlight();
    } else if (event.key === 'Enter' && cmdItems[cmdIndex]) {
      event.preventDefault();
      cmdItems[cmdIndex].click();
    }
  });
  cmdDialog?.addEventListener('click', event => { if (event.target === cmdDialog) cmdDialog.close(); });

  /* Bookmark button on every card (syncs with sidebar Saved) */
  function syncBookmarks() {
    document.querySelectorAll('.bookmark-btn').forEach(btn => {
      const on = saved.some(f => f.slug === btn.dataset.save);
      btn.setAttribute('aria-pressed', String(on));
      btn.title = on ? 'Saved' : 'Bookmark';
    });
  }
  /* Saved/bookmarks return with user accounts — no bookmark buttons for now. */
  [].forEach(action => {
    const card0 = action.closest('.story, .anim-card');
    const slug = card0?.dataset.saveSlug || (action.dataset.prompt || '').split('/').pop().replace(/\.txt$/, '');
    if (!slug) return;
    const card = card0;
    const explore = card.querySelector('.story-actions a');
    const href = card.dataset.saveHref || (explore ? explore.getAttribute('href') : './#' + card.id);
    const btn = document.createElement('button');
    btn.className = 'bookmark-btn';
    btn.type = 'button';
    btn.dataset.save = slug;
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Bookmark ' + (action.dataset.title || slug));
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12V21l-6-4.2L6 21z"/></svg>'; btn.title = 'Bookmark';
    btn.addEventListener('click', () => {
      saved = saved.some(f => f.slug === slug)
        ? saved.filter(f => f.slug !== slug)
        : [...saved, { slug, name: action.dataset.title || slug, href }];
      writeList(savedKey, saved);
      renderSaved();
      syncBookmarks();
    });
    const body = card.querySelector('.story-body, .anim-body');
    (body || action.parentElement).append(btn);
  });
  syncBookmarks();

  /* Inline Recreation Prompt block inside each animation breakdown */
  document.querySelectorAll('.anim-card .prompt-action').forEach(action => {
    const wrap = action.closest('.anim-full-inner');
    if (!wrap || wrap.querySelector('.recreation')) return;
    const block = document.createElement('div');
    block.className = 'recreation';
    const head = document.createElement('div');
    head.className = 'recreation-head';
    const label = document.createElement('span');
    label.className = 'insight-label micro';
    label.textContent = 'Recreation Prompt';
    const copy = document.createElement('button');
    copy.className = 'recreation-copy micro';
    copy.type = 'button';
    copy.textContent = 'Copy Prompt';
    copy.disabled = true;
    const pre = document.createElement('pre');
    pre.className = 'recreation-text';
    pre.textContent = 'Loading prompt…';
    head.append(label, copy);
    block.append(head, pre);
    wrap.insertBefore(block, action.parentElement);
    fetchPrompt(action.dataset.prompt).then(text => {
      pre.textContent = text;
      copy.disabled = false;
      copy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(text);
          copy.textContent = 'Copied';
          setTimeout(() => { copy.textContent = 'Copy Prompt'; }, 2000);
        } catch { copy.textContent = 'Copy blocked'; }
      });
    }).catch(() => { pre.textContent = 'Prompt could not load.'; });
  });



  /* Themes: realistic miniature site + distinct toggle per study */
  const themeToggles = {
    sweep:['pill','PILL SWITCH','<span class="tt-thumb">☀</span>'],
    circle:['circle','CIRCULAR ICON','☀'],
    fade:['text','TEXT LINK','☀'],
    slide:['rocker','VERTICAL ROCKER','☀<i></i>☾'],
    shutter:['segmented','SEGMENTED','<b>☀</b><b>☾</b>'],
    diagonal:['tactical','DAY / NIGHT','◐'],
    zoom:['glass','GLASS 3-STATE','◐'],
    split:['chevron','DUAL CHEVRON','⇄'],
    ripple:['orbital','ORBITAL RING','☀'],
    curtain:['corner','FLOATING CORNER','☀'],
    pixel:['keycap','KEYCAP ⌘J','⌘J'],
    flash:['aperture','HALF-CIRCLE','◐']
  };
  const miniSite = mode => `<div class="tp-site tp-site--${mode}" aria-hidden="true">
    <div class="tp-nav"><span class="tp-brand"><svg viewBox="0 0 36 36"><rect x="3" y="3" width="21" height="21"/><rect x="12" y="12" width="21" height="21"/><rect class="tp-logo-dot" x="15.5" y="15.5" width="5" height="5"/></svg><b>Frames</b></span></div>
  </div>`;
  document.querySelectorAll('.theme-preview').forEach(preview => {
    const fx = [...preview.classList].find(c => c.startsWith('tp-'))?.slice(3);
    const [variant,label,content] = themeToggles[fx] || themeToggles.sweep;
    preview.removeAttribute('role'); preview.removeAttribute('aria-label');
    preview.innerHTML = miniSite('light') + miniSite('dark') +
      `<button class="tp-toggle tp-toggle--${variant}" type="button" aria-pressed="true" aria-label="Toggle miniature preview theme">${content}</button>`;
    const kicker=preview.closest('.story')?.querySelector('.story-kicker');
    if(kicker) kicker.textContent='Themes · '+label.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
    const btn=preview.querySelector('.tp-toggle');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const light=preview.classList.toggle('is-light');
      btn.setAttribute('aria-pressed',String(!light));
      if(variant==='text') btn.textContent=light?'☾':'☀';
      if(variant==='tactical') btn.textContent=light?'◑':'◐';
      if(['circle','orbital','corner'].includes(variant)) btn.textContent=light?'☾':'☀';
      if(variant==='pill') btn.querySelector('.tt-thumb').textContent=light?'☾':'☀';
      if(variant==='keycap') btn.textContent='⌘J';
      if(variant==='chevron') btn.textContent='⇄';
    });
  });


  document.querySelectorAll('[data-theme-try]').forEach(btn =>
    btn.addEventListener('click', () => runThemeFx(btn.dataset.themeTry, btn)));

  /* Loaders: clean black inline previews, Try on site */
  const loaderArt = slug => ({
    segmented:'<div class="lp-loader lp-segmented-art" data-seg><div class="lp-seg-head"><span class="lp-seg-chip"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="13" rx="2"/><rect x="8" y="3" width="13" height="13" rx="2"/><circle cx="17.5" cy="6.5" r="1.6" class="lp-seg-dot"/></svg></span><b>Uploading…</b><strong data-seg-pct>0%</strong></div><div class="lp-seg-track"><i data-seg-fill></i><em data-seg-head></em></div><small data-seg-stage>Reading files</small></div>',
    matrix:'<div class="lp-loader lp-matrix-art">'+'<i></i>'.repeat(9)+'</div>',
    skeleton:'<div class="lp-loader lp-skeleton-art"><i></i><i></i><i></i></div>',
    orbital:'<div class="lp-loader lp-orbital-art"><span class="lp-orbit"></span><span class="lp-logo">◐</span></div>',
    shutter:'<div class="lp-loader lp-shutter-art"><i></i><i></i><i></i><i></i><i></i><span class="lp-logo">◐</span></div>',
    counter:'<div class="lp-loader lp-counter-art" data-count><strong data-count-pct>0%</strong><div class="lp-track lp-count-track"><i data-count-fill></i></div><small>Loading</small></div>',
    ring:'<div class="lp-loader lp-ring-art"><i></i></div>',
    dots:'<div class="lp-loader lp-dots-art"><i></i><i></i><i></i></div>',
    bars:'<div class="lp-loader lp-bars-art"><i></i><i></i><i></i><i></i><i></i></div>',
    pulse:'<div class="lp-loader lp-pulse-art"><i></i><em></em><em></em></div>',
    ripple:'<div class="lp-loader lp-ripple-art"><i></i><em></em><em></em><em></em></div>',
    helix:'<div class="lp-loader lp-helix-art"><span><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></div>',
    cube:'<div class="lp-loader lp-cube-art"><span><i></i><i></i><i></i><i></i><i></i><i></i></span></div>',
    flip:'<div class="lp-loader lp-flip-art"><i></i></div>',
    blob:'<div class="lp-loader lp-blob-art"><i></i></div>',
    typing:'<div class="lp-loader lp-typing-art"><span><i></i><i></i><i></i></span></div>',
    radar:'<div class="lp-loader lp-radar-art"><i></i><em></em></div>',
    hourglass:'<div class="lp-loader lp-hourglass-art"><span></span></div>',
    pendulum:'<div class="lp-loader lp-pendulum-art"><span><i></i></span></div>',
    gear:'<div class="lp-loader lp-gear-art"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg></div>',
    ecg:'<div class="lp-loader lp-ecg-art"><svg viewBox="0 0 120 40"><path d="M2 20h28l6-14 10 26 7-12h20l5-8 6 8h34"/></svg></div>',
    infinity:'<div class="lp-loader lp-infinity-art"><svg viewBox="0 0 100 50"><path d="M25 25c0-10 12-14 25 0s25 10 25 0-12-14-25 0-25 10-25 0z"/></svg></div>',
    triangle:'<div class="lp-loader lp-triangle-art"><svg viewBox="0 0 60 54"><path d="M30 4 56 50H4z"/></svg></div>',
    hexagon:'<div class="lp-loader lp-hexagon-art"><span></span></div>',
    sine:'<div class="lp-loader lp-sine-art"><svg viewBox="0 0 120 40"><path d="M0 20Q15 2 30 20T60 20T90 20T120 20"/></svg></div>',
    domino:'<div class="lp-loader lp-domino-art"><i></i><i></i><i></i><i></i><i></i></div>',
    stairs:'<div class="lp-loader lp-stairs-art"><i></i><i></i><i></i><i></i></div>',
    atom:'<div class="lp-loader lp-atom-art"><i></i><em></em><em></em><em></em></div>',
    tornado:'<div class="lp-loader lp-tornado-art"><i></i><i></i><i></i><i></i><i></i></div>',
    check:'<div class="lp-loader lp-check-art"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l8 8 15-16"/></svg></div>'
  })[slug] || '';
  /* Loader lifecycle: one complete cycle -> settled hold -> clean repeat.
     Animations are paused by CSS until .is-cycling is present, and each repeat
     remounts fresh art so no loader restarts mid-cycle or jumps from a
     half-finished state. Only visible previews run. */
  const LOADER_CYCLE_MS={
    matrix:1700,skeleton:1500,orbital:1700,shutter:5100,counter:2800,ring:1000,
    dots:1300,bars:1500,pulse:2100,ripple:2300,helix:2100,cube:3400,flip:1600,
    blob:3600,typing:1600,radar:2000,hourglass:2400,pendulum:3200,gear:2800,
    ecg:2000,infinity:1800,triangle:2000,hexagon:1700,sine:1200,domino:2400,
    stairs:2200,atom:2600,tornado:2600,check:2300,segmented:2800
  };
  const LOADER_SETTLED_HOLD=1500;
  const loaderReduced=matchMedia('(prefers-reduced-motion: reduce)');
  /* Segmented + Counter: percent, fill and head share one eased value, run once
     to 100 and hold; the lifecycle above owns any repeat. */
  const segStages=[[25,'Reading files'],[55,'Compressing media'],[85,'Uploading to library'],[100,'Refreshing library'],[101,'Complete']];
  function runProgress(root){
    if(root._raf) return;
    const pct=root.querySelector('[data-seg-pct],[data-count-pct]');
    const fill=root.querySelector('[data-seg-fill],[data-count-fill]');
    const head=root.querySelector('[data-seg-head]');
    const stage=root.querySelector('[data-seg-stage]');
    if(!pct||!fill) return;
    const set=v=>{ pct.textContent=Math.round(v)+'%'; fill.style.width=v+'%'; if(head) head.style.left=v+'%';
      if(stage) stage.textContent=segStages.find(([lim])=>v<lim)[1]; };
    set(0);
    if(loaderReduced.matches){ set(root.hasAttribute('data-seg')?89:72); return; }
    const DUR=2800; let t0=null;
    const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    const tick=ts=>{ if(!root.isConnected){root._raf=null;return;}
      if(t0===null)t0=ts;
      const raw=Math.min(1,(ts-t0)/DUR);
      set(raw>=1?100:ease(raw)*100);
      root._raf=raw<1?requestAnimationFrame(tick):null; };
    root._raf=requestAnimationFrame(tick);
  }
  function stopProgress(scope){
    scope.querySelectorAll('[data-seg],[data-count]').forEach(el=>{
      if(el._raf){cancelAnimationFrame(el._raf);el._raf=null;}
    });
  }
  function mountLoaderArt(preview){
    stopProgress(preview);
    preview.innerHTML=loaderArt(preview.dataset.loader);
    preview.querySelectorAll('[data-seg],[data-count]').forEach(runProgress);
  }
  const visibleLoaders=new Set();
  function stopLoaderCycle(preview){
    clearTimeout(preview._loaderTimer);preview._loaderTimer=null;
    preview.classList.remove('is-cycling');
  }
  function scheduleLoaderCycle(preview,initialDelay=0){
    stopLoaderCycle(preview);
    if(loaderReduced.matches||document.hidden||!visibleLoaders.has(preview))return;
    const cycle=LOADER_CYCLE_MS[preview.dataset.loader]||1800;
    preview._loaderTimer=setTimeout(function runCycle(){
      if(!visibleLoaders.has(preview)||document.hidden)return;
      mountLoaderArt(preview);
      preview.classList.add('is-cycling');
      preview._loaderTimer=setTimeout(()=>{
        preview.classList.remove('is-cycling');
        preview._loaderTimer=setTimeout(runCycle,LOADER_SETTLED_HOLD);
      },cycle);
    },initialDelay);
  }
  const loaderPreviews=[...document.querySelectorAll('.loader-preview:not([data-loader-extra])')];
  loaderPreviews.forEach(preview=>mountLoaderArt(preview));
  if('IntersectionObserver' in window&&!loaderReduced.matches){
    const loaderIO=new IntersectionObserver(es=>es.forEach(en=>{
      if(en.isIntersecting){
        visibleLoaders.add(en.target);
        scheduleLoaderCycle(en.target,(loaderPreviews.indexOf(en.target)%4)*160);
      }else{
        visibleLoaders.delete(en.target);
        stopLoaderCycle(en.target);
      }
    }),{threshold:.35});
    loaderPreviews.forEach(preview=>loaderIO.observe(preview));
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden)visibleLoaders.forEach(stopLoaderCycle);
      else visibleLoaders.forEach((preview,i)=>scheduleLoaderCycle(preview,(i%4)*160));
    });
  }
  document.querySelectorAll('[data-loader-try]').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelector('.loader-try-overlay')?.remove();
    const slug=btn.dataset.loaderTry;
    const overlay=document.createElement('div');overlay.className='loader-try-overlay is-cycling';overlay.setAttribute('role','status');overlay.setAttribute('aria-label','Loader preview running. Click to skip.');
    overlay.innerHTML=loaderArt(slug)+'<small>Click to skip</small>';
    overlay.querySelectorAll('[data-seg],[data-count]').forEach(runProgress);
    document.body.append(overlay);
    let done=false;
    const finish=()=>{if(done)return;done=true;stopProgress(overlay);overlay.remove();};
    overlay.addEventListener('click',finish);
    /* Try on site also finishes cleanly before closing. */
    setTimeout(finish, loaderReduced.matches ? 250 : (LOADER_CYCLE_MS[slug]||1800)+650);
  }));

  /* Unified lower action bar: Copy Brief (primary) · Try/Explore · View ↗.
     Existing Try/Explore nodes and the brief-dialog node keep their handlers. */
  const ACTION_ICONS = {
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5.5 11 6.5-11 6.5z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M9 6h9v9"/></svg>'
  };
  async function copyBriefText(text) {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return; }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.style.position = 'fixed'; helper.style.left = '-9999px';
    document.body.append(helper); helper.select();
    const ok = document.execCommand('copy');
    helper.remove();
    if (!ok) throw new Error('Copy failed');
  }
  document.querySelectorAll('#stories .story').forEach(card => {
    const actions = card.querySelector('.story-actions');
    if (!actions || actions.dataset.anatomy) return;
    actions.dataset.anatomy = '1';
    actions.classList.remove('story-actions--themes');
    const view = actions.querySelector('.prompt-action');
    const secondary = [...actions.children].find(el => el !== view);
    const title = card.querySelector('h3')?.textContent || 'study';

    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'card-action card-action--copy';
    copy.innerHTML = ACTION_ICONS.copy + '<span>Copy brief</span>';
    copy.setAttribute('aria-label', 'Copy recreation brief for ' + title);
    let copyTimer = 0;
    copy.addEventListener('click', async () => {
      const label = copy.querySelector('span');
      try {
        const text = card.dataset.brief
          ? card.dataset.brief
          : view?.dataset.prompt
            ? await fetchPrompt(view.dataset.prompt)
            : '';
        if (!text) throw new Error('Brief unavailable');
        await copyBriefText(text);
        copy.classList.add('is-copied');
        copy.firstElementChild.outerHTML = ACTION_ICONS.check;
        label.textContent = 'Copied ✓';
      } catch {
        label.textContent = 'Copy blocked';
      }
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copy.classList.remove('is-copied');
        copy.firstElementChild.outerHTML = ACTION_ICONS.copy;
        label.textContent = 'Copy brief';
      }, 2000);
    });

    let tertiary = view;
    if (secondary) {
      secondary.classList.add('card-action', 'card-action--secondary');
      const isTry = secondary.hasAttribute('data-theme-try') || secondary.hasAttribute('data-loader-try') || secondary.hasAttribute('data-loader-try-extra') || secondary.hasAttribute('data-theme-try-extra') || secondary.hasAttribute('data-intro-try') || secondary.hasAttribute('data-component-try') || secondary.hasAttribute('data-animation-try');
      const raw = secondary.textContent.replace(/\s*↗\s*$/, '').trim();
      const label = isTry ? 'Try on site'
        : /^explore/i.test(raw) || /^open study/i.test(raw) ? 'Explore'
        : raw;
      secondary.innerHTML = (isTry ? ACTION_ICONS.play : ACTION_ICONS.globe) +
        '<span></span>';
      secondary.querySelector('span').textContent = label;
      if (label === 'Explore') secondary.setAttribute('aria-label', 'Explore ' + title);
    }
    if (tertiary) {
      tertiary.classList.add('card-action', 'card-action--view');
      tertiary.innerHTML = ACTION_ICONS.arrow;
      tertiary.setAttribute('aria-label', 'Open study and view full brief for ' + title);
      tertiary.title = 'View full brief';
      if (!tertiary.dataset.prompt) tertiary.addEventListener('click', () => {
        returnFocus = document.activeElement;
        currentPrompt = card.dataset.brief || '';
        promptTitle.textContent = title;
        promptNumber.textContent = 'RECREATION BRIEF / ' + (view?.dataset.number || 'INTRO');
        promptText.textContent = currentPrompt;
        promptStatus.textContent = 'The recreation brief is ready to copy.';
        copyButton.disabled = !currentPrompt;
        copyButton.textContent = 'Copy brief';
        promptDialog.showModal();
        closeButton.focus();
      });
    } else {
      /* Custom frame: tertiary opens the same brief viewer with stored text. */
      tertiary = document.createElement('button');
      tertiary.type = 'button';
      tertiary.className = 'card-action card-action--view';
      tertiary.innerHTML = ACTION_ICONS.arrow;
      tertiary.setAttribute('aria-label', 'View full brief for ' + title);
      tertiary.title = 'View full brief';
      tertiary.addEventListener('click', () => {
        returnFocus = document.activeElement;
        currentPrompt = card.dataset.brief || '';
        promptTitle.textContent = title;
        promptNumber.textContent = 'RECREATION BRIEF / CUSTOM';
        promptText.textContent = currentPrompt;
        promptStatus.textContent = 'The recreation brief is ready to copy.';
        copyButton.disabled = !currentPrompt;
        copyButton.textContent = 'Copy brief';
        promptDialog.showModal();
        closeButton.focus();
      });
    }
    actions.replaceChildren(copy, ...(secondary ? [secondary] : []), tertiary);
  });

  syncDefaultButtons();
})();

/* Broken-media safety net: never show a broken-image icon / alt-text box.
   A failed card image becomes a quiet editorial placeholder. */
(function(){
  function guard(img){
    if(img.dataset.mediaGuard)return; img.dataset.mediaGuard='1';
    img.addEventListener('error',function(){
      var box=document.createElement('div');
      box.className='media-fallback';
      box.setAttribute('role','img');
      box.setAttribute('aria-label',img.alt||'Preview unavailable');
      box.textContent=(img.alt||'Preview').replace(/ study$/,'');
      img.replaceWith(box);
    });
    if(img.complete&&img.naturalWidth===0&&img.src)img.dispatchEvent(new Event('error'));
  }
  function scan(){document.querySelectorAll('.story-media img,.anim-media img').forEach(guard);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
})();

/* Intro splash dismissal: finish is synced to the last panel animation.
   The once-per-session + reduced-motion gate is in the inline head script. */
(function(){
  var splash=document.getElementById('splash');
  if(!splash)return;
  var splashTemplate=splash.cloneNode(true);
  var done=true;
  var fallbackTimer=0;
  function setVariant(v){v='shutter';document.documentElement.dataset.introVariant=v;
    document.querySelectorAll('[data-intro-variant]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.introVariant===v)));}
  function finish(skip){
    if(done)return; done=true;
    clearTimeout(fallbackTimer);
    var current=splash;
    if(skip)current.classList.add('is-done');
    setTimeout(function(){
      current.remove();
      if(!document.getElementById('splash'))document.documentElement.classList.remove('splash-on');
    },skip?700:40);
  }
  function bindSplash(){
    /* Intro plays to completion before the site opens; click does not cut it.
       Escape remains an explicit skip. Syncing to the last panel prevents a
       late deferred script from shortening or holding the transition. */
    clearTimeout(fallbackTimer);
    var last=splash.querySelector('.splash-panels span:last-child');
    var animation=last&&last.getAnimations().find(function(a){return String(a.animationName||'').indexOf('splash-')===0;});
    if(animation&&animation.finished){
      animation.finished.then(function(){finish(false);}).catch(function(){});
    }
    fallbackTimer=setTimeout(function(){finish(false);},2100);
  }
  setVariant(document.documentElement.dataset.introVariant||'shutter');
  document.querySelectorAll('[data-intro-variant]').forEach(b=>b.addEventListener('click',()=>setVariant(b.dataset.introVariant)));
  window.replayIntro=function(variant){
    if(variant)setVariant(variant);
    document.getElementById('splash')?.remove();
    splash=splashTemplate.cloneNode(true);splash.dataset.variant=document.documentElement.dataset.introVariant;
    if(document.documentElement.classList.contains('intro-featured')){var sub=splash.querySelector('.splash-sub');if(sub)sub.textContent='Featured intro';}
    document.body.prepend(splash);document.documentElement.classList.add('splash-on');done=false;bindSplash();
  };
  document.getElementById('intro-replay')?.addEventListener('click',()=>window.replayIntro());
  document.addEventListener('keydown',function(e){if(e.key==='Escape')finish(true);});
  if(!document.documentElement.classList.contains('splash-on'))return;
  splash.dataset.variant=document.documentElement.dataset.introVariant;
  done=false;
  bindSplash();
})();

/* Language: one sidebar button -> popup list (names only) ->
   confirmation popup before switching. Choice persists per device. */
(function(){
  'use strict';
  var openBtn=document.querySelector('.lang-open');
  if(!openBtn)return;
  var LANGS=[
    {code:'en',name:'English',flag:'us'},
    {code:'id',name:'Bahasa Indonesia',flag:'id'},
    {code:'ja',name:'日本語',flag:'jp'},
    {code:'ko',name:'한국어',flag:'kr'},
    {code:'zh',name:'中文',flag:'cn'},
    {code:'es',name:'Español',flag:'es'}
  ];
  var key='frontend-frames.lang';
  var current='en';
  try{var saved=localStorage.getItem(key);if(LANGS.some(function(l){return l.code===saved;}))current=saved;}catch(e){}
  var pending=null;
  var dialog=document.createElement('dialog');
  dialog.className='lang-dialog';
  dialog.setAttribute('aria-label','Choose language');
  document.body.append(dialog);

  function flagImg(lang,cls){
    return '<img class="'+cls+'" src="https://flagcdn.com/w80/'+lang.flag+'.png" alt="" width="28" height="21" loading="lazy" onerror="this.style.display=\'none\'">';
  }
  function syncButton(){
    var lang=LANGS.find(function(l){return l.code===current;})||LANGS[0];
    var img=openBtn.querySelector('.lang-current-flag');
    var name=openBtn.querySelector('.lang-current-name');
    if(img){img.src='https://flagcdn.com/w80/'+lang.flag+'.png';img.style.visibility='';}
    if(name)name.textContent=lang.name;
    openBtn.setAttribute('aria-label','Language: '+lang.name+'. Change language');
    document.documentElement.lang=current;
  }
  function showList(){
    pending=null;
    dialog.innerHTML=
      '<div class="lang-dialog-head"><h2>Language</h2>'+
      '<button class="lang-dialog-close" type="button" aria-label="Close">&times;</button></div>'+
      '<div class="lang-list" role="listbox" aria-label="Languages">'+
      LANGS.map(function(lang){
        var active=lang.code===current;
        return '<button type="button" class="lang-item'+(active?' is-active':'')+'" data-lang="'+lang.code+'" role="option" aria-selected="'+active+'">'+
          flagImg(lang,'lang-flag')+'<span class="lang-name">'+lang.name+'</span>'+
          '<svg class="lang-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button>';
      }).join('')+'</div>';
    dialog.querySelector('.lang-dialog-close').addEventListener('click',function(){dialog.close();});
    dialog.querySelectorAll('.lang-item').forEach(function(item){
      item.addEventListener('click',function(){
        if(item.dataset.lang===current){dialog.close();return;}
        showConfirm(LANGS.find(function(l){return l.code===item.dataset.lang;}));
      });
    });
  }
  function showConfirm(lang){
    if(!lang)return;
    pending=lang;
    dialog.innerHTML=
      '<div class="lang-confirm">'+flagImg(lang,'lang-flag')+
      '<h2>Switch to '+lang.name+'?</h2>'+
      '<p>The interface language will change to '+lang.name+'.</p>'+
      '<div class="lang-confirm-actions">'+
      '<button class="lang-cancel" type="button">Cancel</button>'+
      '<button class="lang-switch" type="button">Switch</button></div></div>';
    dialog.querySelector('.lang-cancel').addEventListener('click',showList);
    dialog.querySelector('.lang-switch').addEventListener('click',function(){
      current=pending.code;
      try{localStorage.setItem(key,current);}catch(e){}
      syncButton();
      dialog.close();
    });
    dialog.querySelector('.lang-switch').focus();
  }
  openBtn.addEventListener('click',function(){
    showList();
    if(typeof dialog.showModal==='function')dialog.showModal();
    else dialog.setAttribute('open','');
  });
  dialog.addEventListener('click',function(event){
    var r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  });
  syncButton();
})();

/* Viewport Frame Shell: one terminal/architectural frame for every card preview */
(function(){
  var MODES={
    desktop:{ruler:'0 · 320 · 640 · 960 · 1280 px',dims:'1280×800',scale:'100%',cmd:'desktop'},
    tablet:{ruler:'0 · 256 · 512 · 768 px',dims:'768×1024',scale:'68%',cmd:'tablet'},
    phone:{ruler:'0 · 130 · 260 · 390 px',dims:'390×844',scale:'42%',cmd:'mobile'}
  };
  var ICONS={
    desktop:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/></svg>',
    tablet:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/></svg>',
    phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></svg>'
  };
  document.querySelectorAll('#stories .story').forEach(function(card){
    var preview=card.querySelector(':scope > .story-media, :scope > .theme-preview, :scope > .theme-preview-extra, :scope > .loader-preview, :scope > .intro-preview');
    if(!preview||preview.closest('.vf-shell'))return;
    var title=(card.querySelector('h3')||{}).textContent||'frame';
    var slug=title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    var code=((card.querySelector('.story-top span')||{}).textContent||'').split('/')[0].trim();
    var shell=document.createElement('div');
    shell.className='vf-shell';shell.dataset.vp='desktop';shell.dataset.viewportFrame=slug;
    shell.innerHTML=
      '<span class="vf-mark vf-mark--tl"></span><span class="vf-mark vf-mark--tr"></span>'+
      '<span class="vf-mark vf-mark--bl"></span><span class="vf-mark vf-mark--br"></span>'+
      '<span class="vf-side vf-side--l" aria-hidden="true">||</span><span class="vf-side vf-side--r" aria-hidden="true">||</span>'+
      '<div class="vf-ruler" aria-hidden="true"><span data-vf-ruler>'+MODES.desktop.ruler+'</span><span>px</span></div>'+
      '<div class="vf-chrome"><span class="vf-dots" aria-hidden="true"><i></i><i></i><i></i></span>'+
      '<span class="vf-path">~/frames/'+slug+'</span>'+
      '<span class="vf-addr">stage://'+code.toLowerCase()+'</span>'+
      '<span class="vf-dims"><b>●</b> LIVE · <span data-vf-dims>'+MODES.desktop.dims+'</span></span>'+
      '<div class="vf-switch" role="group" aria-label="Preview viewport for '+title+'">'+
      ['desktop','tablet','phone'].map(function(m){
        return '<button type="button" data-vf-mode="'+m+'" aria-pressed="'+(m==='desktop')+'" aria-label="'+m+' viewport">'+ICONS[m]+'<span>'+m[0].toUpperCase()+m.slice(1)+'</span></button>';
      }).join('')+'</div></div>'+
      '<div class="vf-bay"><div class="vf-stage">'+
      '<div class="vf-statusbar" aria-hidden="true"><span class="vf-status">09:41</span><span class="vf-island"></span><span class="vf-signals">●●●</span></div>'+
      '<div class="vf-slot"></div>'+
      '<span class="vf-cam" aria-hidden="true"></span><span class="vf-homebar" aria-hidden="true"></span>'+
      '</div></div>'+
      '<div class="vf-foot"><span class="vf-cmd"><span class="vf-cmd-full">$ ff view '+slug+' </span><span data-vf-cmd>--mode=desktop</span> · 60 FPS</span><span data-vf-scale>100%</span></div>';
    preview.replaceWith(shell);
    var bay=shell.querySelector('.vf-bay'),stage=shell.querySelector('.vf-stage'),slot=shell.querySelector('.vf-slot');
    var scaler=document.createElement('div');scaler.className='vf-scale';
    var embed=null;
    if(preview.classList.contains('story-media')&&preview.getAttribute('href')){
      embed=document.createElement('iframe');
      embed.className='vf-embed';embed.title=title+' live preview';embed.loading='lazy';embed.scrolling='no';
      embed.tabIndex=-1;embed.setAttribute('aria-hidden','true');
      embed.src=preview.getAttribute('href')+'?embed=1';shell.classList.add('vf-shell--embed');
      scaler.append(embed);
    }else scaler.append(preview);
    slot.append(scaler);
    /* True logical scaling: inner canvas is laid out at the real device
       size (1280x800 / 768x1024 / 390x844) and transform-scaled to fit
       the chassis, so each mode shows its genuine responsive layout. */
    var LOGICAL={desktop:[1280,800],tablet:[768,1024],phone:[390,844]};
    function fit(){
      var bw=bay.clientWidth;if(bw<10)return;var bh=shell.dataset.vp==='phone'?Math.min(510,Math.round(bw*1.35)):shell.dataset.vp==='tablet'?Math.min(480,Math.round(bw*1.1)):Math.round(bw*.625);bay.style.height=bh+'px';
      var m=shell.dataset.vp,tw,th;
      if(m==='tablet'){var pad=bw<420?18:24;th=Math.min(bh-pad*2,(bw-pad*2)/.75);tw=th*.75;}
      else if(m==='phone'){var pp=16;th=Math.min(bh-pp*2,(bw-pp*2)/.4615);tw=th*.4615;}
      else{tw=bw;th=bh;}
      tw=Math.round(tw);th=Math.round(th);
      stage.style.width=tw+'px';stage.style.height=th+'px';
      var statusH=m==='phone'?24:0;
      var bezel=m==='desktop'?2:10;var screenW=tw-bezel,screenH=th-bezel-statusH;
      slot.style.width=screenW+'px';slot.style.height=screenH+'px';slot.style.left='0px';slot.style.top='0px';slot.style.marginTop=(m==='phone'?0:bezel/2)+'px';
      var lw=LOGICAL[m][0],lh=LOGICAL[m][1];
      var s=Math.min(screenW/lw,screenH/lh);
      var rw=Math.floor(lw*s),rh=Math.floor(lh*s);
      scaler.style.width=lw+'px';scaler.style.height=lh+'px';
      scaler.style.left=Math.round((screenW-rw)/2)+'px';
      scaler.style.top=Math.round((screenH-rh)/2)+'px';
      scaler.style.transform='scale('+s+')';
      if(embed){embed.style.width=lw+'px';embed.style.height=lh+'px';}
      scale.textContent=Math.round(s*100)+'%';
    }
    var ruler=shell.querySelector('[data-vf-ruler]'),dims=shell.querySelector('[data-vf-dims]'),
        cmd=shell.querySelector('[data-vf-cmd]'),scale=shell.querySelector('[data-vf-scale]');
    shell.querySelectorAll('[data-vf-mode]').forEach(function(btn){
      btn.addEventListener('click',function(e){
        e.preventDefault();e.stopPropagation();
        var m=btn.dataset.vfMode;
        if(m===shell.dataset.vp)return;
        slot.style.opacity='0';void slot.offsetHeight;
        shell.dataset.vp=m;
        shell.querySelectorAll('[data-vf-mode]').forEach(function(b){b.setAttribute('aria-pressed',String(b===btn));});
        ruler.textContent=MODES[m].ruler;dims.textContent=MODES[m].dims;
        cmd.textContent='--mode='+MODES[m].cmd;fit();requestAnimationFrame(function(){slot.style.opacity='1';});
      });
    });
    requestAnimationFrame(fit);
    if(window.ResizeObserver)new ResizeObserver(fit).observe(bay);
    else addEventListener('resize',fit);
  });
})();
