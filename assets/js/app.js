'use strict';

const menu = document.getElementById('menu');
const side = document.getElementById('side');
if (menu && side) {
  menu.addEventListener('click', () => {
    const open = side.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close chapters' : 'Open chapters');
    menu.title = open ? 'Close chapters' : 'Open chapters';
  });
}

const themeSelect = document.getElementById('theme-select');
if (themeSelect) {
  const themeModes = ['system', 'light', 'dark'];

  function setTheme(preference, persist = true) {
    if (!themeModes.includes(preference)) preference = 'system';
    document.documentElement.dataset.themePreference = preference;
    if (preference === 'system') {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = preference;
    }
    if (persist) {
      try {
        localStorage.setItem('jekyll-document-theme', preference);
      } catch {}
    }
    themeSelect.value = preference;
  }

  setTheme(document.documentElement.dataset.themePreference, false);
  themeSelect.addEventListener('change', () => setTheme(themeSelect.value));
}

document.querySelectorAll('article pre').forEach(pre => {
  if (pre.closest('.codebox')) return;
  const source = pre.querySelector('[class*="language-"]') || pre.closest('[class*="language-"]');
  const lang = ((source && source.className.match(/language-(\S+)/)) || [])[1] || '';
  const box = document.createElement('div');
  const head = document.createElement('div');
  const label = document.createElement('span');
  const button = document.createElement('button');
  box.className = 'codebox';
  head.className = 'codehead';
  label.textContent = lang;
  button.type = 'button';
  button.className = 'copy';
  button.textContent = 'Copy';
  head.append(label, button);
  pre.before(box);
  box.append(head, pre);
});

document.querySelectorAll('article table').forEach(table => {
  if (table.parentElement.classList.contains('table-scroll')) return;
  const wrap = document.createElement('div');
  wrap.className = 'table-scroll';
  table.before(wrap);
  wrap.append(table);
});

for (const button of document.querySelectorAll('.copy')) {
  button.addEventListener('click', async () => {
    const code = button.closest('.codebox').querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Selected';
    }
    setTimeout(() => (button.textContent = 'Copy'), 1500);
  });
}

const toc = document.getElementById('toc');
const headings = document.querySelectorAll('article h2[id]');
if (toc && headings.length) {
  for (const heading of headings) {
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.textContent;
    toc.append(link);
  }
} else if (toc) {
  toc.remove();
}

const dialog = document.getElementById('search-dialog');
const query = document.getElementById('query');
const results = document.getElementById('results');
let chapters = null;

function loadChapters() {
  if (!chapters) {
    chapters = Promise.all([...document.querySelectorAll('#side nav a')].map(async link => {
      const item = { file: link.href, label: link.lastChild.textContent.trim(), title: '', text: '' };
      item.title = item.label;
      try {
        const doc = new DOMParser().parseFromString(await (await fetch(link.href)).text(), 'text/html');
        doc.querySelectorAll('.copy').forEach(button => button.remove());
        item.title = doc.querySelector('h1')?.textContent.trim() || item.label;
        item.text = (doc.querySelector('article')?.textContent || '').replace(/\s+/g, ' ').trim();
      } catch {}
      return item;
    }));
  }
  return chapters;
}

async function search() {
  const q = query.value.trim().toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  const items = await loadChapters();
  const matches = items.filter(item =>
    terms.every(term => (item.title + ' ' + item.label + ' ' + item.text).toLowerCase().includes(term))
  );
  results.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No matching chapters.';
    results.append(empty);
    return;
  }
  for (const item of matches) {
    const link = document.createElement('a');
    const strong = document.createElement('strong');
    const small = document.createElement('small');
    const index = q ? item.text.toLowerCase().indexOf(terms[0]) : -1;
    link.className = 'result';
    link.href = item.file;
    strong.textContent = item.label + ' — ' + item.title;
    small.textContent = index >= 0
      ? (index > 50 ? '…' : '') + item.text.slice(Math.max(0, index - 50), index + 120) + '…'
      : 'Open chapter';
    link.append(strong, small);
    results.append(link);
  }
}

function openSearch() {
  if (dialog.open) return;
  dialog.showModal();
  query.focus();
  search();
}

document.getElementById('search-open').addEventListener('click', openSearch);
document.getElementById('search-close').addEventListener('click', () => dialog.close());
query.addEventListener('input', search);
document.addEventListener('keydown', event => {
  if (event.key === '/' && !dialog.open && !['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)) {
    event.preventDefault();
    openSearch();
  }
});
