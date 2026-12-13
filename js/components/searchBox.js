/**
 * Home-page search box with live results.
 * Type to search every session, takeaway, highlight, game and About section.
 * Keyboard: ↑ ↓ to move, Enter to open, Esc to close, "/" to focus from anywhere.
 */
import { esc } from '../lib/dom.js';
import { search, highlight } from '../lib/search.js';

const TONES = ['#3f5a75', '#4d6b5b', '#7a6046', '#5d5479', '#7d4f48'];
const SUGGESTIONS = ['AI search', 'GitHub', 'Thought Leader Ads', 'buying group', 'career', 'Claude'];

export function searchBoxHTML() {
  return `
    <div class="site-search" role="search">
      <label class="search-field">
        <svg class="search-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <input type="search" class="search-input" placeholder="Search speakers, topics, games…" autocomplete="off" spellcheck="false"
          aria-label="Search the site" aria-controls="search-results" aria-expanded="false" aria-autocomplete="list" role="combobox">
        <kbd class="search-kbd" aria-hidden="true">/</kbd>
      </label>
    </div>`;
}

export function mountSearch(root) {
  const box = root.querySelector('.site-search');
  if (!box) return;
  const input = box.querySelector('.search-input');
  const field = box.querySelector('.search-field');
  // The results panel floats on <body> so the hero's rounded, clipped card can't cut it off.
  document.querySelectorAll('body > .search-panel').forEach((el) => el.remove());
  const panel = document.createElement('div');
  panel.className = 'search-panel';
  panel.id = 'search-results';
  panel.setAttribute('role', 'listbox');
  panel.setAttribute('aria-label', 'Search results');
  document.body.appendChild(panel);

  function place() {
    if (!box.isConnected) { panel.remove(); window.removeEventListener('scroll', place); window.removeEventListener('resize', place); return; }
    const r = field.getBoundingClientRect();
    panel.style.left = `${Math.max(8, r.left)}px`;
    panel.style.top = `${r.bottom + 8}px`;
    panel.style.width = `${Math.min(r.width, window.innerWidth - 16)}px`;
    panel.style.maxHeight = `${Math.max(200, window.innerHeight - r.bottom - 24)}px`;
  }
  window.addEventListener('scroll', place, { passive: true });
  window.addEventListener('resize', place);
  let results = [];
  let active = -1;

  const open = (on) => { if (on) place(); box.classList.toggle('is-open', on); panel.classList.toggle('is-open', on); input.setAttribute('aria-expanded', String(on)); };

  function render() {
    const q = input.value.trim();
    if (!q) {
      panel.innerHTML = `
        <p class="search-hint">Try one of these</p>
        <div class="search-suggest">${SUGGESTIONS.map((s) => `<button type="button" class="search-chip">${esc(s)}</button>`).join('')}</div>`;
      panel.querySelectorAll('.search-chip').forEach((b) => b.addEventListener('mousedown', (e) => {
        e.preventDefault(); input.value = b.textContent; update();
      }));
      results = [];
      return;
    }
    results = search(q);
    active = results.length ? 0 : -1;
    panel.innerHTML = results.length
      ? results.map((r, i) => `
          <a class="search-result ${i === active ? 'is-active' : ''}" href="${esc(r.doc.href)}" role="option" aria-selected="${i === active}" data-i="${i}">
            <span class="search-type" ${r.doc.tone !== undefined ? `style="--t:${TONES[r.doc.tone % TONES.length]}"` : ''}>${esc(r.doc.type)}</span>
            <span class="search-body">
              <strong>${highlight(r.doc.title, q, esc)}</strong>
              <span class="search-sub">${esc(r.doc.sub || '')}</span>
              ${r.snippet ? `<span class="search-snippet">${highlight(r.snippet, q, esc)}</span>` : ''}
            </span>
            <span class="search-go" aria-hidden="true">→</span>
          </a>`).join('')
      : `<p class="search-empty">No matches for “${esc(q)}”. Try a speaker’s name, a platform or a topic.</p>`;
    panel.querySelectorAll('.search-result').forEach((a) => {
      a.addEventListener('mousemove', () => setActive(Number(a.dataset.i)));
      a.addEventListener('mousedown', (e) => e.preventDefault()); // keep focus so the click lands
    });
  }

  function setActive(i) {
    active = i;
    panel.querySelectorAll('.search-result').forEach((a, k) => {
      a.classList.toggle('is-active', k === i);
      a.setAttribute('aria-selected', String(k === i));
      if (k === i) a.scrollIntoView({ block: 'nearest' });
    });
  }

  const update = () => { render(); open(true); };

  input.addEventListener('input', update);
  input.addEventListener('focus', update);
  input.addEventListener('blur', () => setTimeout(() => open(false), 120));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' && results.length) { e.preventDefault(); setActive((active + 1) % results.length); }
    else if (e.key === 'ArrowUp' && results.length) { e.preventDefault(); setActive((active - 1 + results.length) % results.length); }
    else if (e.key === 'Enter' && results[active]) { e.preventDefault(); location.hash = results[active].doc.href.slice(1); }
    else if (e.key === 'Escape') { input.value ? (input.value = '', update()) : input.blur(); }
  });
}

// "/" focuses the search box from anywhere on the home page.
document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.target.closest('input, textarea, [contenteditable]')) return;
  const input = document.querySelector('.search-input');
  if (input) { e.preventDefault(); input.focus(); input.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
});
