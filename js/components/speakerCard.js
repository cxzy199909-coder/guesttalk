/**
 * Speaker "business card" on each session page.
 * Uses the same soft pale blue as the home hero.
 */
import { esc, initials } from '../lib/dom.js';

function avatar(sp) {
  if (sp.members) {
    return `<div class="avatar-stack" aria-hidden="true">
      ${sp.members.map((m, i) => sp.memberPhotos?.[i]
        ? `<span class="avatar avatar-sm avatar-photo"><img src="${esc(sp.memberPhotos[i])}" alt="${esc(m)}" loading="lazy" decoding="async"></span>`
        : `<span class="avatar avatar-sm">${esc(m[0])}</span>`).join('')}
    </div>`;
  }
  if (sp.photo) {
    return `<span class="avatar avatar-photo"><img src="${esc(sp.photo)}" alt="${esc(sp.name)}" loading="lazy" decoding="async"
      onerror="this.parentNode.textContent='${esc(sp.initials || initials(sp.name))}';this.parentNode.classList.remove('avatar-photo')"></span>`;
  }
  return `<span class="avatar" aria-hidden="true">${esc(sp.initials || initials(sp.name))}</span>`;
}

export function speakerCard(session, index) {
  const sp = session.speaker;
  return `
    <section class="speaker-card" aria-label="About the speaker" data-reveal style="--i:1">
      ${avatar(sp)}
      <div class="speaker-body">
        <p class="eyebrow">Guest #${index + 1} · ${esc(session.date)} · ${esc(session.courseSession)}</p>
        <h2 class="speaker-name">${esc(sp.name)}</h2>
        ${sp.members ? `<p class="speaker-members">${sp.members.map((m, i) => sp.memberLinks?.[i]
          ? `<a href="${esc(sp.memberLinks[i])}" target="_blank" rel="noopener">${esc(m)} ↗</a>`
          : esc(m)).join(' · ')}</p>` : ''}
        <p class="speaker-role">${esc(sp.role)}</p>
        <p class="speaker-bio">${esc(sp.bio)}</p>
        <ul class="tag-list">${sp.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        ${sp.link ? `<a class="speaker-link" href="${esc(sp.link)}" target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">→</span></a>` : ''}
      </div>
    </section>`;
}
