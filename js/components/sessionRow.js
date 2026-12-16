/**
 * One row in the single-column session list.
 * Each row has its own Morandi tint. On hover (mouse or trackpad) the row
 * turns light grey and its content flips from the session title to a
 * closer look at the speaker: photo, short bio and what you'll learn.
 * On touch-only screens the short bio is simply shown under the title.
 */
import { esc, initials } from '../lib/dom.js';
import { sessionProgress } from '../lib/progress.js';

function miniAvatars(sp) {
  const people = sp.members
    ? sp.members.map((m, i) => ({ name: m, photo: sp.memberPhotos?.[i] }))
    : [{ name: sp.name, photo: sp.photo, initials: sp.initials }];
  return `<span class="row-avatars" aria-hidden="true">${people.map((p) => p.photo
    ? `<span class="row-avatar"><img src="${esc(p.photo)}" alt="" loading="lazy" decoding="async"></span>`
    : `<span class="row-avatar">${esc(p.initials || initials(p.name).slice(0, 1))}</span>`).join('')}</span>`;
}

export function sessionRow(session, index) {
  const p = sessionProgress(session);
  const sp = session.speaker;
  const who = sp.members ? `${sp.name} · ${sp.members.join(', ')}` : sp.name;
  const learn = (session.takeaways || []).slice(0, 3).map((t) => `<span class="row-chip">${esc(t.title)}</span>`).join('');
  return `
    <li data-reveal data-slide="${index % 2 ? 'right' : 'left'}" style="--i:${index}">
      <a class="session-row tone-${index % 5}" href="#/session/${esc(session.id)}">
        <span class="row-num">#${index + 1}</span>
        <span class="row-main">
          <span class="row-face row-front">
            <span class="row-meta">${esc(session.date)} · ${esc(session.courseSession)}</span>
            <span class="row-title">${esc(session.title)}</span>
            <span class="row-speaker">${esc(who)}</span>
          </span>
          <span class="row-face row-back" aria-hidden="true">
            <span class="row-back-head">${miniAvatars(sp)}<span class="row-back-who"><strong>${esc(sp.name)}</strong><span>${esc(sp.role)}</span></span></span>
            <span class="row-back-bio">${esc(sp.shortBio)}</span>
            ${learn ? `<span class="row-chips"><span class="row-chips-label">You’ll learn</span>${learn}</span>` : '<span class="row-chips"><span class="row-chips-label">Recap and games coming soon</span></span>'}
          </span>
          <span class="row-bio"><span class="row-bio-inner">${esc(sp.shortBio)}</span></span>
        </span>
        <span class="row-side">
          <span class="row-progress ${p.total && p.done === p.total ? 'is-done' : ''}">${!p.total ? 'Recap soon' : p.done === p.total ? '✓ All games done' : `${p.done}/${p.total} games`}</span>
          <span class="row-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </span>
      </a>
    </li>`;
}

export function upcomingRow(u, index = 0) {
  return `
    <li data-reveal data-slide="${index % 2 ? 'right' : 'left'}" style="--i:${index}">
      <div class="session-row is-upcoming" aria-disabled="true">
        <span class="row-num">··</span>
        <span class="row-main">
          <span class="row-face row-front">
            <span class="row-meta">${esc(u.when)} · Coming soon</span>
            <span class="row-title">${esc(u.name)}</span>
            <span class="row-speaker">${esc(u.topic)}</span>
          </span>
        </span>
        <span class="row-side"><span class="row-progress">Soon</span></span>
      </div>
    </li>`;
}
