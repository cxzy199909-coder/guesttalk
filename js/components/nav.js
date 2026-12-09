/**
 * Top-right navigation: Home · All sessions ▾ · About ▾
 * "All sessions" opens a menu with every guest session (built from the data,
 * so new sessions appear automatically). "About" opens a menu with its sections.
 * Mouse/trackpad: menus open on hover, and clicking the pill opens the page.
 * Touch: the first tap opens the menu; the menu has its own "overview" link.
 */
import { esc } from '../lib/dom.js';
import { sessions, people } from '../data/sessions.js';

const TONES = ['#3f5a75', '#4d6b5b', '#7a6046', '#5d5479', '#7d4f48'];
const canHover = () => window.matchMedia('(any-hover: hover)').matches;

export function renderNav(container, { active, sessionId, aboutSection }) {
  const sessionItems = sessions.map((s, i) => `
    <a class="menu-item ${s.id === sessionId ? 'is-current' : ''}" href="#/session/${esc(s.id)}" role="menuitem">
      <span class="menu-dot" style="background:${TONES[i % TONES.length]}">#${i + 1}</span>
      <span class="menu-text"><strong>${esc(s.tabLabel)}</strong><span>${esc(s.title)}</span></span>
    </a>`).join('');

  const aboutItems = [
    { id: 'programme', label: 'The programme', sub: 'Why the course brings in guest speakers' },
    people.lecturer && { id: 'lecturer', label: people.lecturer.name, sub: 'Course lecturer' },
    people.creator && { id: 'creator', label: people.creator.name, sub: 'Built GuestTalk' },
    { id: 'site', label: 'About this site', sub: 'How and why it was made' },
  ].filter(Boolean).map((a) => `
    <a class="menu-item ${active === 'about' && a.id === aboutSection ? 'is-current' : ''}" href="#/about/${a.id}" role="menuitem">
      <span class="menu-text"><strong>${esc(a.label)}</strong><span>${esc(a.sub)}</span></span>
    </a>`).join('');

  container.innerHTML = `
    <a class="nav-pill ${active === 'home' ? 'is-active' : ''}" href="#/" ${active === 'home' ? 'aria-current="page"' : ''}>Home</a>
    <div class="nav-drop" data-drop="sessions">
      <a class="nav-pill ${active === 'sessions' ? 'is-active' : ''}" href="#/sessions" aria-haspopup="true" aria-expanded="false">All sessions <span class="caret" aria-hidden="true"></span></a>
      <div class="nav-menu" role="menu" aria-label="Guest sessions">
        <a class="menu-item menu-overview" href="#/sessions" role="menuitem"><span class="menu-text"><strong>All sessions overview</strong><span>Every guest, plus who’s coming next</span></span></a>
        ${sessionItems}
      </div>
    </div>
    <div class="nav-drop" data-drop="about">
      <a class="nav-pill ${active === 'about' ? 'is-active' : ''}" href="#/about" aria-haspopup="true" aria-expanded="false">About <span class="caret" aria-hidden="true"></span></a>
      <div class="nav-menu nav-menu-right" role="menu" aria-label="About">${aboutItems}</div>
    </div>`;

  container.querySelectorAll('.nav-drop').forEach((drop) => {
    const pill = drop.querySelector('.nav-pill');
    const open = (on) => { drop.classList.toggle('is-open', on); pill.setAttribute('aria-expanded', String(on)); };
    drop.addEventListener('mouseenter', () => canHover() && open(true));
    drop.addEventListener('mouseleave', () => canHover() && open(false));
    drop.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) open(true); }); // keyboard only
    drop.addEventListener('focusout', (e) => { if (!drop.contains(e.relatedTarget)) open(false); });
    pill.addEventListener('click', (e) => {
      if (canHover()) return; // mouse: the pill is a normal link
      e.preventDefault();     // touch: first tap opens the menu
      const willOpen = !drop.classList.contains('is-open');
      container.querySelectorAll('.nav-drop').forEach((d) => d.classList.remove('is-open'));
      open(willOpen);
    });
    drop.querySelectorAll('.menu-item').forEach((a) => a.addEventListener('click', () => open(false)));
  });
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-drop')) document.querySelectorAll('.nav-drop.is-open').forEach((d) => d.classList.remove('is-open'));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('.nav-drop.is-open').forEach((d) => d.classList.remove('is-open'));
});
