/* Shared state, language helpers and the lesson registry.
   A text is either a plain string (same in every language) or a pair [malayalam, english]. */
const A = {
  levels: [], lessons: [], byId: {},
  level(id, ml, en, dml, den) { this.levels.push({ id, t: [ml, en], d: [dml, den], ls: [] }); },
  /* add(level, id, title, {x explanation, e example, s summary, k terms, m mistakes, d diagram, ex exercise, q questions})
     In every question the FIRST option is the correct one; options are shuffled on screen. */
  add(lv, id, t, o) { const L = this.levels.find(l => l.id === lv), n = { lv, id, t, no: L.ls.length + 1, ...o }; L.ls.push(n); this.lessons.push(n); this.byId[id] = n; }
};
const S = { lang: 'ml', mode: 'dark', done: {}, quiz: {}, test: {}, calc: {}, last: null };
try { Object.assign(S, JSON.parse(localStorage.getItem('tma') || '{}')); } catch { /* storage unavailable: progress lasts for this visit only */ }
const save = () => { try { localStorage.setItem('tma', JSON.stringify(S)); } catch { /* as above */ } };

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const isP = t => Array.isArray(t);
/* one language, for buttons, labels and charts */
const u = t => esc(!isP(t) ? t : t[S.lang === 'en' ? 1 : 0]);
/* inline content; bilingual shows English under the Malayalam */
const T = t => !isP(t) ? md(t) : S.lang === 'bi' ? `<span lang="ml">${md(t[0])}</span><span class="en" lang="en">${md(t[1])}</span>` : md(t[S.lang === 'en' ? 1 : 0]);
/* paragraphs separated by \n */
const P = t => { const a = t[0].split('\n'), b = t[1].split('\n'); return S.lang === 'en' ? b.map(p => `<p>${md(p)}</p>`).join('') : S.lang === 'ml' ? a.map(p => `<p>${md(p)}</p>`).join('') : a.map((p, i) => `<p lang="ml">${md(p)}</p>${b[i] ? `<p class="en" lang="en">${md(b[i])}</p>` : ''}`).join(''); };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const h = html => { const t = document.createElement('div'); t.innerHTML = html; return t; };
