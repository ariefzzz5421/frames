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

  /* One button, sweep transition: the new theme wipes across the page
     from the button side (View Transitions clip-path, overlay fallback). */
  let themeBusy = false;
  themeToggle?.addEventListener('click', () => {
    if (themeBusy) return;
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    themeToggle.classList.remove('is-spinning'); void themeToggle.offsetWidth;
    themeToggle.classList.add('is-spinning');
    if (reducedMotion.matches) { applyTheme(next, true); return; }
    themeBusy = true;
    const done = () => { themeBusy = false; };
    if (document.startViewTransition) {
      document.documentElement.dataset.themeSweep = next === 'dark' ? 'to-dark' : 'to-light';
      const vt = document.startViewTransition(() => applyTheme(next, true));
      vt.finished.finally(() => { delete document.documentElement.dataset.themeSweep; done(); });
    } else {
      const veil = document.createElement('div');
      veil.className = 'theme-veil theme-veil--' + next;
      document.body.append(veil);
      requestAnimationFrame(() => veil.classList.add('is-sweeping'));
      setTimeout(() => applyTheme(next, true), 300);
      setTimeout(() => { veil.remove(); done(); }, 640);
    }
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
  const CAT_NAME = { A: 'animation', C: 'components', L: 'loaders', S: 'core' };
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
      const body = document.createElement('div'); body.className = 'story-body';
      const h = document.createElement('h3'); h.textContent = frame.name;
      const sum = document.createElement('p'); sum.className = 'story-summary';
      sum.textContent = frame.description || 'A frame you added on this device.';
      body.append(h, sum);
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
      edit.type = 'button'; edit.className = 'prompt-action'; edit.textContent = 'Edit frame';
      edit.addEventListener('click', () => openFrameDialog(index));
      actions.append(edit); body.append(actions);
      card.append(top, body);
      grid.append(card);
    });
    try { applyCollectionFilter(); } catch {}
    document.querySelectorAll('#stories .story--custom .story-insight').forEach(i => { i.hidden = true; });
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

  const filters = [...document.querySelectorAll('.filter')];
  const chips = [...document.querySelectorAll('[data-catfilter]')];
  const searchInput = document.querySelector('#collection-search');
  const shown = document.querySelector('#shown-count');
  let activeTag = 'all', activeCat = 'all';
  function applyCollectionFilter() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let count = 0;
    document.querySelectorAll('#stories .story').forEach(story => {
      const cats = (story.dataset.cat || '').split(' ');
      const tags = (story.dataset.tags || '').split(' ');
      const visible = (activeCat === 'all' || cats.includes(activeCat))
        && (activeTag === 'all' || tags.includes(activeTag))
        && (!q || story.textContent.toLowerCase().includes(q));
      story.hidden = !visible;
      if (visible) count++;
    });
    if (shown) shown.textContent = String(count).padStart(2, '0');
    const empty = document.querySelector('#collection-empty');
    if (empty) empty.hidden = count !== 0;
  }
  function setCat(value) {
    activeCat = value;
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.catfilter === value)));
    applyCollectionFilter();
  }
  chips.forEach(chip => chip.addEventListener('click', () => setCat(chip.dataset.catfilter)));
  searchInput?.addEventListener('input', applyCollectionFilter);
  const catParam = new URLSearchParams(location.search).get('cat');
  if (catParam && chips.some(c => c.dataset.catfilter === catParam)) setCat(catParam);
  else applyCollectionFilter();

  /* Progressive detail: summary first, insight on demand */
  document.querySelectorAll('#stories .story').forEach(story => {
    const insight = story.querySelector('.story-insight');
    const actions = story.querySelector('.story-actions');
    if (!insight || !actions || story.querySelector('.insight-toggle')) return;
    insight.hidden = true;
    const toggle = document.createElement('button');
    toggle.type = 'button'; toggle.className = 'insight-toggle micro';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Read more';
    toggle.addEventListener('click', () => {
      const open = insight.hidden;
      insight.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Show less' : 'Read more';
    });
    actions.before(toggle);
  });
  const promptDialog = document.querySelector('#prompt-dialog');
  const promptText = document.querySelector('#prompt-text');
  const promptTitle = document.querySelector('#prompt-title');
  const promptNumber = document.querySelector('#prompt-number');
  const promptStatus = document.querySelector('#prompt-status');
  const copyButton = document.querySelector('#copy-prompt');
  const closeButton = document.querySelector('#close-prompt');
  const requests = new Map();
  let currentPrompt = '', promptVersion = 0, returnFocus = null;

  filters.forEach(button => button.addEventListener('click', () => {
    const value = button.dataset.filter;
    let count = 0;
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    stories.forEach(story => {
      const visible = value === 'all' || story.dataset.tags.split(' ').includes(value);
      story.hidden = !visible;
      if (visible) count++;
    });
    shown.textContent = String(count).padStart(2, '0');
  }));

  async function fetchPrompt(path) {
    if (!requests.has(path)) {
      requests.set(path, fetch(path).then(response => {
        if (!response.ok) throw new Error('Prompt unavailable');
        return response.text();
      }).catch(error => { requests.delete(path); throw error; }));
    }
    return requests.get(path);
  }

  document.querySelectorAll('.prompt-action').forEach(button => button.addEventListener('click', async () => {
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
  }));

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
})();
