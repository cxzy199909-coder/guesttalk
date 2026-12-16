/**
 * Site search: builds a small index from the data file and ranks matches.
 * Everything runs in the browser; new sessions are searchable automatically.
 */
import { sessions, people, upcoming } from '../data/sessions.js';

const norm = (s = '') => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'");

let INDEX;

function buildIndex() {
  const docs = [];
  const add = (d) => docs.push({ ...d, _title: norm(d.title), _keys: norm(d.keys || ''), _body: norm(d.body || '') });

  sessions.forEach((s, i) => {
    const sp = s.speaker;
    const base = `#/session/${s.id}`;
    const who = [sp.name, ...(sp.members || [])].join(' ');
    add({
      type: 'Session', tone: i, href: base,
      title: `#${i + 1} ${s.title}`, sub: `${who} · ${s.date}`,
      keys: [who, sp.role, s.tabLabel, s.subtitle, ...(sp.tags || [])].join(' '),
      body: [sp.bio, ...(s.recap || []), s.quote?.text].join(' '),
    });
    (s.takeaways || []).forEach((t) => add({
      type: 'Takeaway', tone: i, href: `${base}/takeaways`,
      title: t.title, sub: `#${i + 1} ${s.tabLabel}`, keys: s.tabLabel, body: t.text,
    }));
    (s.highlights || []).forEach((h) => add({
      type: 'Highlight', tone: i, href: `${base}/highlights`,
      title: `${h.value} ${h.label}`, sub: `#${i + 1} ${s.tabLabel}`, keys: s.tabLabel, body: '',
    }));
    (s.games || []).forEach((g) => add({
      type: 'Game', tone: i, href: `${base}/play`,
      title: g.title, sub: `#${i + 1} ${s.tabLabel} · ${g.blurb}`,
      keys: `game play ${g.type} ${s.tabLabel}`,
      body: [
        ...(g.questions || []).map((q) => `${q.q} ${q.options[q.answer]} ${q.explain || ''}`),
        ...(g.pairs || []).map((p) => `${p.term} ${p.def}`),
        ...(g.items || []).map((it) => (typeof it === 'string' ? it : `${it.text} ${it.explain || ''}`)),
      ].join(' '),
    }));
  });

  add({ type: 'Page', href: '#/sessions', title: 'All sessions', sub: 'Every guest speaker, plus who’s coming next',
    keys: 'all sessions speakers line-up upcoming schedule overview', body: upcoming.map((u) => `${u.name} ${u.topic}`).join(' ') });
  add({ type: 'About', href: '#/about/programme', title: 'The programme', sub: 'Why the course brings in guest speakers',
    keys: 'about programme course digital platforms test drive essec mmd syllabus', body: 'Platform representatives, media agencies and partners join the class to demo features and share campaign case studies.' });
  if (people.lecturer) add({ type: 'About', href: '#/about/lecturer', title: people.lecturer.name, sub: 'Course lecturer',
    keys: `lecturer teacher professor ${people.lecturer.role} ${(people.lecturer.tags || []).join(' ')}`, body: people.lecturer.bio });
  if (people.creator) add({ type: 'About', href: '#/about/creator', title: people.creator.name, sub: 'Built GuestTalk',
    keys: `creator student author built by ${people.creator.role} ${(people.creator.tags || []).join(' ')}`, body: people.creator.bio });
  add({ type: 'About', href: '#/about/site', title: 'About this site', sub: 'How and why GuestTalk was made',
    keys: 'about website site launchlab challenge github vercel', body: 'Create a website that will contain a tab from each guest speaker session this semester.' });
  return docs;
}

const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Short terms (≤3 letters, like "ai") must start a word, so "ai" won't match "domain". */
function matcher(t) {
  if (t.length > 3) return (txt) => txt.includes(t);
  const re = new RegExp(`(^|[^a-z0-9])${reEsc(t)}`);
  return (txt) => re.test(txt);
}

const TYPE_BONUS = { Session: 6, About: 4, Page: 3, Game: 2, Takeaway: 1, Highlight: 0 };

/** Returns up to `limit` results: [{ doc, snippet }] */
export function search(query, limit = 8) {
  INDEX = INDEX || buildIndex();
  const terms = norm(query).split(/[^a-z0-9#%+.']+/).filter((t) => t.length > 1 || /\d/.test(t));
  if (!terms.length) return [];
  const scored = [];
  for (const d of INDEX) {
    let score = 0;
    let ok = true;
    for (const t of terms) {
      const has = matcher(t);
      const inTitle = has(d._title);
      const inKeys = has(d._keys);
      const inBody = has(d._body);
      if (!inTitle && !inKeys && !inBody) { ok = false; break; }
      score += (inTitle ? 12 : 0) + (inKeys ? 6 : 0) + (inBody ? 2 : 0);
      if (d._title.startsWith(t) || new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(d._title)) score += 4;
    }
    if (ok) scored.push({ doc: d, score: score + (TYPE_BONUS[d.type] || 0), snippet: snippet(d, terms) });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}

/** A short piece of body text around the first matching term. */
function snippet(d, terms) {
  const raw = d.body || '';
  if (!raw) return '';
  const low = norm(raw);
  let at = -1;
  for (const t of terms) { const m = t.length > 3 ? low.indexOf(t) : low.search(new RegExp(`(^|[^a-z0-9])${reEsc(t)}`)); at = m >= 0 && t.length <= 3 && m > 0 ? m + 1 : m; if (at >= 0) break; }
  if (at < 0) return d._title.includes(terms[0]) ? '' : raw.slice(0, 110) + (raw.length > 110 ? '…' : '');
  const start = Math.max(0, at - 45);
  const end = Math.min(raw.length, at + 85);
  return (start > 0 ? '…' : '') + raw.slice(start, end).trim() + (end < raw.length ? '…' : '');
}

export function highlight(text, query, escFn) {
  let html = escFn(text);
  const terms = norm(query).split(/[^a-z0-9#%+.']+/).filter((t) => t.length > 1).sort((a, b) => b.length - a.length);
  for (const t of terms) {
    const re = t.length > 3 ? new RegExp(`(${reEsc(t)})`, 'ig') : new RegExp(`\\b(${reEsc(t)})`, 'ig');
    html = html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, txt) => (tag ? tag : txt.replace(re, '<mark>$1</mark>')));
  }
  return html;
}
