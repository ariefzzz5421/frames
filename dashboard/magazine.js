(() => {
  'use strict';
  const themeKey = 'frontend-frames.theme';
  const themeButtons = [...document.querySelectorAll('[data-theme-choice]')];
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  let themeOverride = false;
  try { themeOverride = ['light', 'dark'].includes(localStorage.getItem(themeKey)); } catch {}

  function applyTheme(theme, persist = false) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#1d1d21' : '#eeece7';
    themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
    if (persist) {
      themeOverride = true;
      try { localStorage.setItem(themeKey, theme); } catch {}
    }
  }

  applyTheme(document.documentElement.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));
  themeButtons.forEach(button => button.addEventListener('click', () => applyTheme(button.dataset.themeChoice, true)));
  systemTheme.addEventListener?.('change', event => { if (!themeOverride) applyTheme(event.matches ? 'dark' : 'light'); });

  document.querySelectorAll('.nav-frames').forEach(group => {
    const toggle = group.querySelector('.frames-toggle');
    const label = group.querySelector('.frames-toggle-label');
    const count = group.querySelector('[data-badge="frames"]');
    toggle?.addEventListener('click', () => {
      const expanded = group.dataset.expanded !== 'true';
      group.dataset.expanded = String(expanded);
      toggle.setAttribute('aria-expanded', String(expanded));
      if (label) label.textContent = expanded ? 'Show fewer frames' : 'Show all 8 frames';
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
  function renderCustom() {
    setBadge('extend', String(custom.length));
    if (!customList) return;
    customList.textContent = '';
    custom.forEach((frame, index) => {
      const row = document.createElement('div');
      row.className = 'nav-row';
      const a = document.createElement('a');
      a.className = 'nav-item';
      a.href = frame.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      const badge = document.createElement('span');
      badge.className = 'nav-badge nav-badge--letter';
      badge.style.marginLeft = '0';
      badge.textContent = frame.category;
      const name = document.createElement('span');
      name.className = 'nav-name';
      name.textContent = frame.name;
      a.append(badge, name);
      const del = document.createElement('button');
      del.className = 'custom-del';
      del.type = 'button';
      del.textContent = '×';
      del.setAttribute('aria-label', 'Remove ' + frame.name);
      del.addEventListener('click', () => {
        if (del.dataset.confirm !== 'true') {
          del.dataset.confirm = 'true';
          del.textContent = 'Sure?';
          setTimeout(() => { del.dataset.confirm = 'false'; del.textContent = '×'; }, 2600);
          return;
        }
        custom = custom.filter((_, i) => i !== index);
        writeList(customKey, custom);
        renderCustom();
      });
      row.append(a, del);
      customList.append(row);
    });
  }
  document.querySelector('#add-frame')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.querySelector('#add-frame-name').value.trim();
    let url = form.querySelector('#add-frame-url').value.trim();
    if (!name || !url) return;
    if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
    custom = [...custom, { name, url, category: form.querySelector('#add-frame-cat').value }];
    writeList(customKey, custom);
    form.reset();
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

  const stories = [...document.querySelectorAll('.story')];
  const filters = [...document.querySelectorAll('.filter')];
  const shown = document.querySelector('#shown-count');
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
