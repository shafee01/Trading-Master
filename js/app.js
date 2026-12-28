/* Pages, navigation, search, quizzes and progress. */
{
  const $ = s => document.querySelector(s), main = $('#main'), side = $('#side');
  const W = {
    home: ['ഡാഷ്ബോർഡ്', 'Dashboard'], lab: ['പരിശീലന ലാബ്', 'Practice lab'], glossary: ['പദാവലി', 'Glossary'], search: ['പാഠം അല്ലെങ്കിൽ പദം തിരയുക', 'Search lessons and terms'],
    lesson: ['പാഠം', 'Lesson'], level: ['ലെവൽ', 'Level'], risk: ['ട്രേഡിങ്ങിൽ മൂലധനം നഷ്ടപ്പെടാനുള്ള സാധ്യത കൂടുതലാണ്. ഇത് വിദ്യാഭ്യാസത്തിനു മാത്രമാണ്, നിക്ഷേപ ഉപദേശമല്ല. ചാർട്ടുകളും വിലകളും ഉദാഹരണങ്ങളാണ്.', 'Trading carries a high risk of losing capital. This is education only, not investment advice. Charts and prices are examples.']
  };
  const nDone = L => L.ls.filter(l => S.done[l.id]).length, pct = L => Math.round(nDone(L) / L.ls.length * 100), bar = p => `<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress"><i style="width:${p}%"></i></div>`;
  const dot = l => `<span class="dot${S.done[l.id] ? ' ok' : ''}">${S.done[l.id] ? '✓' : l.no}</span>`;
  const nextUp = () => { const i = Math.max(0, A.lessons.findIndex(l => l.id === S.last)); return S.last && !S.done[S.last] ? A.byId[S.last] || A.lessons[0] : [...A.lessons.slice(i), ...A.lessons].find(l => !S.done[l.id]) || A.lessons[0]; };

  /* ---------- diagrams ---------- */
  const SESS = [['Sydney', 'Australia/Sydney', 8, 17], ['Tokyo', 'Asia/Tokyo', 9, 18], ['London', 'Europe/London', 8, 17], ['New York', 'America/New_York', 8, 17]];
  const offs = tz => { const d = new Date(), f = z => new Date(d.toLocaleString('en-US', { timeZone: z })); return Math.round((f(tz) - f('UTC')) / 6e4); };
  const DG = {
    c: (el, d) => Ch.mount(el, { ...d }),
    flow: (el, d) => el.innerHTML = `<div class="card flow" style="padding:20px">${d.n.map(n => `<div>${T(n)}</div>`).join('')}</div>`,
    cmp: (el, d) => el.innerHTML = `<div class="card scroll" style="padding:6px"><table><thead><tr>${d.h.map(c => `<th>${T(c)}</th>`).join('')}</tr></thead><tbody>${d.r.map(r => `<tr>${r.map((c, i) => i ? `<td>${T(c)}</td>` : `<th scope="row">${T(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`,
    bars: (el, d) => { const m = Math.max(...d.r.map(r => r[1])); el.innerHTML = `<div class="card bars">${d.r.map(r => `<div><p><span>${T(r[0])}</span><b>${esc(r[2])}</b></p><div style="width:${Math.max(.6, r[1] / m * 100)}%;background:var(--${r[3] || 'c1'})"></div></div>`).join('')}</div>`; },
    anat: (el, d) => el.innerHTML = `<div class="chart" style="text-align:center;padding:14px">${Ch.anatomy(d.v)}</div>`,
    quote: (el, d) => el.innerHTML = `<div class="card quote"><div><span class="b">Sell · Bid</span><b>${d.b}</b></div><span>Spread<br>${d.s}</span><div><span class="g">Buy · Ask</span><b>${d.a}</b></div></div>`,
    digits: (el, d) => el.innerHTML = `<div class="card digits">${d.v}<p>${T(d.t)}</p></div>`,
    sess: el => {
      const go = () => {
        const n = new Date(), ist = (n.getUTCHours() * 60 + n.getUTCMinutes() + 330) % 1440, wk = new Date(+n + 330 * 6e4).getUTCDay();
        el.innerHTML = `<div class="card sess"><div class="r"><span></span><div class="ax"><span>00</span><span>06</span><span>12</span><span>18</span><span>24 IST</span></div></div>${SESS.map(s => { const o = offs(s[1]), a = ((s[2] * 60 - o + 330) % 1440 + 1440) % 1440, len = (s[3] - s[2]) * 60, b = a + len, loc = new Date(+n + o * 6e4), day = loc.getUTCDay(), hr = loc.getUTCHours(), on = day > 0 && day < 6 && hr >= s[2] && hr < s[3], hh = m => String((m / 60 | 0) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); return `<div class="r${on ? ' on' : ''}"><span><b>${s[0]}</b><br><span class="mute">${hh(a)}-${hh(b % 1440)}</span></span><div class="tr"><i style="left:${a / 14.4}%;width:${Math.min(len, 1440 - a) / 14.4}%"></i>${b > 1440 ? `<i style="left:0;width:${(b - 1440) / 14.4}%"></i>` : ''}<span class="now" style="left:${ist / 14.4}%"></span></div></div>`; }).join('')}<p class="mute" style="font-size:14px">${T(['സമയം ഇന്ത്യൻ സമയത്തിൽ (IST), ഇന്നത്തെ Daylight Saving അനുസരിച്ച്. ലംബമായ വര ഇപ്പോഴത്തെ സമയം. പച്ച: തുറന്നിരിക്കുന്ന സെഷൻ.', 'Times are in IST, adjusted for today\'s daylight saving. The vertical line is now. Green means open.'])}</p></div>`;
      }; go();
    }
  };
  const diagram = (el, d) => DG[d.k || 'c'](el, d);

  /* ---------- quiz ---------- */
  function quiz(el, qs, onEnd) {
    let left = qs.length, ok = 0;
    el.innerHTML = qs.map((q, i) => `<div class="ques" data-q="${i}"><p class="ask">${T(q[0])}</p><div class="opts">${shuffle(q[1].map((_, j) => j)).map(j => `<button data-j="${j}">${T(q[1][j])}</button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`).join('');
    el.onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || b.disabled) return; const box = b.closest('.ques'), q = qs[box.dataset.q], good = b.dataset.j === '0';
      box.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.j === '0') x.classList.add('ok-b'); }); if (!good) b.classList.add('no-b');
      const f = box.querySelector('.fb'); f.className = 'fb ' + (good ? 'g' : 'b'); f.innerHTML = T([(good ? 'ശരി. ' : 'തെറ്റി. ') + q[2][0], (good ? 'Correct. ' : 'Not quite. ') + q[2][1]]);
      ok += good; if (!--left) onEnd(ok, qs.length);
    };
  }

  /* ---------- pages ---------- */
  const head = (t, p) => `<h1>${T(t)}</h1>${p ? `<div class="mute" style="font-size:17px;margin-top:8px;max-width:44em">${T(p)}</div>` : ''}`;
  const risk = () => `<p class="risk">${T(W.risk)}</p>`;
  function home() {
    const n = A.lessons.length, d = A.lessons.filter(l => S.done[l.id]).length, nx = nextUp(), qz = Object.values(S.quiz), av = qz.length ? Math.round(qz.reduce((a, b) => a + b, 0) / qz.length * 100) + '%' : '-';
    main.innerHTML = `<div class="wrap"><div class="hero"><div><h1>${T(['ട്രേഡിങ് മലയാളത്തിൽ പഠിക്കാം', 'Learn trading, step by step'])}</h1><p>${T(['അടിസ്ഥാനം മുതൽ പ്രൊഫഷണൽ തലം വരെ, ചാർട്ടിൽ കണ്ടും ചെയ്തും പഠിക്കുക.', 'From the basics to professional level, by seeing and doing on charts.'])}</p><div class="row"><a class="btn p" href="#lesson-${nx.id}">${u(S.last ? ['തുടർന്ന് പഠിക്കുക', 'Continue learning'] : ['ആദ്യ പാഠം തുടങ്ങുക', 'Start the first lesson'])}</a><a class="btn" href="#lab">${u(W.lab)}</a></div><p class="mute" style="font-size:15px;margin:12px 0 0">${u(['അടുത്തത്', 'Next'])}: ${u(nx.t)}</p></div><div id="hc"></div></div>
      <section class="stats"><div><b>${d} / ${n}</b><span>${T(['പാഠങ്ങൾ പൂർത്തിയായി', 'Lessons completed'])}</span></div><div><b>${av}</b><span>${T(['ക്വിസ് ശരാശരി', 'Quiz average'])}</span></div><div><b>${Object.values(S.test).filter(v => v >= .7).length} / ${A.levels.length}</b><span>${T(['ലെവൽ ടെസ്റ്റ് വിജയം', 'Level tests passed'])}</span></div></section>
      <section><h2>${T(['പഠന ലെവലുകൾ', 'Learning levels'])}</h2><div class="levels">${A.levels.map(L => `<a class="card" href="#level-${L.id}"><span class="n">${L.id}</span><h3>${T(L.t)}</h3><div class="mute">${T(L.d)}</div><div class="mute" style="font-size:14px;margin-top:auto">${nDone(L)} / ${L.ls.length}</div>${bar(pct(L))}</a>`).join('')}</div></section>${risk()}</div>`;
    Ch.mount($('#hc'), { p: [100, 111, 105, 119, 111, 128], n: 7, s: 5, lb: [[1, 'High'], [2, 'HL'], [3, 'HH'], [4, 'HL'], [5, 'HH']], hl: [[111.3, 'BOS']], alt: 'Uptrend breaking structure' });
  }
  function level(L) {
    const best = S.test[L.id];
    main.innerHTML = `<div class="wrap">${head([`ലെവൽ ${L.id}: ${L.t[0]}`, `Level ${L.id}: ${L.t[1]}`], L.d)}<div style="margin:18px 0 24px">${bar(pct(L))}</div><ul class="list">${L.ls.map(l => `<li><a href="#lesson-${l.id}">${dot(l)}<span>${T(l.t)}</span></a></li>`).join('')}</ul>
      <section class="card"><h2>${T(['ലെവൽ ടെസ്റ്റ്', 'Level test'])}</h2><div class="mute" style="margin-bottom:14px">${T(['ഈ ലെവലിലെ 10 ചോദ്യങ്ങൾ. ജയിക്കാൻ 70% വേണം.', 'Ten questions from this level. You need 70% to pass.'])}${best != null ? ` <b>${u(['മികച്ച സ്കോർ', 'Best score'])}: ${Math.round(best * 100)}%</b>` : ''}</div><button class="btn p" id="go">${u(['ടെസ്റ്റ് തുടങ്ങുക', 'Start the test'])}</button><div id="tq"></div><p class="fb" id="tr" aria-live="polite"></p></section>${risk()}</div>`;
    $('#go').onclick = () => {
      $('#tr').textContent = ''; $('#go').textContent = u(['പുതിയ ചോദ്യങ്ങൾ', 'New questions']); $('#tq').style.marginTop = '18px';
      quiz($('#tq'), shuffle(L.ls.flatMap(l => l.q)).slice(0, 10), (ok, n) => { const r = ok / n; S.test[L.id] = Math.max(S.test[L.id] || 0, r); save(); $('#tr').className = 'fb ' + (r >= .7 ? 'g' : 'b'); $('#tr').innerHTML = T(r >= .7 ? [`**${ok} / ${n}.** വിജയിച്ചു!`, `**${ok} / ${n}.** You passed!`] : [`**${ok} / ${n}.** തെറ്റിയ പാഠങ്ങൾ ഒന്നുകൂടി നോക്കി വീണ്ടും ശ്രമിക്കൂ.`, `**${ok} / ${n}.** Review the lessons you missed and try again.`]); });
    };
  }
  function lesson(l) {
    S.last = l.id; save(); const L = A.levels.find(x => x.id === l.lv), i = A.lessons.indexOf(l), pv = A.lessons[i - 1], nx = A.lessons[i + 1], sec = (t, b, c = '') => `<section class="${c}"><h2>${T(t)}</h2>${b}</section>`;
    main.innerHTML = `<article class="lesson"><p class="crumb"><a href="#level-${L.id}">${u(W.level)} ${L.id}</a> · ${u(W.lesson)} ${l.no} / ${L.ls.length}</p><h1>${T(l.t)}</h1>
      <section class="txt" style="margin-top:20px">${P(l.x)}</section><section id="dg" style="margin-top:22px"></section>
      ${sec(['ഉദാഹരണം', 'Example'], P(l.e), 'eg txt')}
      ${sec(['പ്രധാന പദങ്ങൾ', 'Key terms'], `<dl class="terms">${l.k.map(k => `<div><dt>${esc(k[0])}</dt><dd>${T([k[1], k[2]])}</dd></div>`).join('')}</dl>`)}
      ${sec(['തുടക്കക്കാരുടെ സാധാരണ തെറ്റുകൾ', 'Common beginner mistakes'], `<ul class="mist">${l.m.map(m => `<li>${T(m)}</li>`).join('')}</ul>`)}
      ${sec(['ചെയ്തു പഠിക്കാം', 'Try it'], '<div id="ex"></div>', 'card ex')}
      ${sec(['ചുരുക്കത്തിൽ', 'In short'], `<div>${T(l.s)}</div>`, 'sum')}
      ${sec(['അറിവ് പരിശോധിക്കാം', 'Check your knowledge'], '<div id="qz"></div><p class="fb" id="qr" aria-live="polite"></p>', 'card')}
      <div class="row" style="margin-top:22px"><button class="btn" id="dn"></button></div>
      <div class="nav2">${pv ? `<a class="btn" href="#lesson-${pv.id}">← ${u(pv.t)}</a>` : ''}${nx ? `<a class="btn p" href="#lesson-${nx.id}">${u(nx.t)} →</a>` : ''}</div>${risk()}</article>`;
    diagram($('#dg'), l.d); Ex.mount($('#ex'), l.ex);
    const dn = () => $('#dn').textContent = u(S.done[l.id] ? ['✓ പൂർത്തിയായി (മാറ്റാൻ അമർത്തുക)', '✓ Completed (press to undo)'] : ['പാഠം പൂർത്തിയായി എന്ന് അടയാളപ്പെടുത്തുക', 'Mark lesson as completed']); dn();
    $('#dn').onclick = () => { S.done[l.id] ? delete S.done[l.id] : S.done[l.id] = 1; save(); dn(); nav(); };
    quiz($('#qz'), l.q, (ok, n) => { S.quiz[l.id] = Math.max(S.quiz[l.id] || 0, ok / n); if (ok === n) S.done[l.id] = 1; save(); dn(); nav(); $('#qr').innerHTML = ok === n ? T(['**എല്ലാം ശരി.** പാഠം പൂർത്തിയായി.', '**All correct.** Lesson completed.']) : `<button class="btn" id="ag">${u(['വീണ്ടും ശ്രമിക്കുക', 'Try again'])}</button>`; if ($('#ag')) $('#ag').onclick = () => render(true, '#qz'); });
  }
  const GM = [['trend', ['ട്രെൻഡ് തിരിച്ചറിയുക', 'Spot the trend']], ['swing', ['Swing Point കണ്ടെത്തുക', 'Find the swing point']], ['label', ['HH, HL, LH, LL', 'HH, HL, LH, LL']], ['sr', ['Support & Resistance', 'Support and resistance']], ['break', ['Breakout സത്യമോ?', 'Real or false breakout']], ['candle', ['കാൻഡിൽ വായിക്കുക', 'Read the candle']], ['choch', ['BOS / CHoCH', 'BOS or CHoCH']], ['fvg', ['FVG കണ്ടെത്തുക', 'Find the FVG']]];
  function lab() {
    main.innerHTML = `<div class="wrap">${head(W.lab, ['പണം നഷ്ടപ്പെടുത്താതെ പരിശീലിക്കാനുള്ള ഇടം.', 'A place to practise without losing money.'])}
      <section class="card"><h2>${T(['ട്രേഡിങ് സിമുലേറ്റർ', 'Trading simulator'])}</h2><div id="sim"></div></section>
      <section class="card"><h2>${T(['ചാർട്ട് വായന', 'Chart reading'])}</h2><div class="pick" id="gm" style="margin:0 0 18px">${GM.map((g, i) => `<button data-g="${g[0]}" class="${i ? '' : 'ok-b'}">${u(g[1])}</button>`).join('')}</div><div id="gb"></div></section>
      <section><h2>${T(['കാൽക്കുലേറ്ററുകൾ', 'Calculators'])}</h2><div class="tools">${['size', 'rr', 'lot', 'margin', 'pip', 'spread', 'equity', 'leverage', 'exp', 'dd', 'streak'].map(k => `<div class="card"><h3>${T(Ex.CALC[k].t)}</h3><div data-calc="${k}"></div></div>`).join('')}</div></section>${risk()}</div>`;
    Sim.mount($('#sim'), {}); const g = k => { const e = document.createElement('div'); $('#gb').replaceChildren(e); Ex.mount(e, { k: 'spot', g: k }); }; g('trend');
    $('#gm').onclick = e => { const b = e.target.closest('button'); if (!b) return; document.querySelectorAll('#gm button').forEach(x => x.classList.toggle('ok-b', x === b)); g(b.dataset.g); };
    document.querySelectorAll('[data-calc]').forEach(e => Ex.mount(e, { k: 'calc', id: e.dataset.calc }));
  }
  const terms = () => { const m = new Map(); A.lessons.forEach(l => l.k.forEach(k => { const q = k[0].toLowerCase(); if (!m.has(q)) m.set(q, { k, l }); })); return [...m.values()].sort((a, b) => a.k[0].localeCompare(b.k[0])); };
  function glossary() {
    const all = terms();
    main.innerHTML = `<div class="wrap">${head(W.glossary, [`${all.length} ട്രേഡിങ് പദങ്ങൾ, ലളിതമായ വിശദീകരണത്തോടെ.`, `${all.length} trading terms with simple explanations.`])}<label style="max-width:360px;margin:20px 0">${u(['പദം തിരയുക', 'Filter terms'])}<input id="gf" type="search"></label><dl class="terms"></dl></div>`;
    const go = () => { const q = $('#gf').value.trim().toLowerCase(), r = all.filter(t => t.k.join(' ').toLowerCase().includes(q)); $('.terms').innerHTML = r.map(({ k, l }) => `<div><dt>${esc(k[0])}</dt><dd>${T([k[1], k[2]])} <a href="#lesson-${l.id}" style="font-size:14px">${u(l.t)}</a></dd></div>`).join('') || `<p class="mute">${u(['ഒന്നും കണ്ടെത്തിയില്ല.', 'No matching terms.'])}</p>`; }; $('#gf').oninput = go; go();
  }

  /* ---------- shell ---------- */
  function nav() {
    const cur = location.hash.slice(1) || 'home', c = k => cur === k ? ' aria-current="page"' : '', lv = (A.byId[cur.replace('lesson-', '')] || {}).lv || +cur.replace('level-', '') || nextUp().lv, y = side.scrollTop;
    const open = [...side.querySelectorAll('details')].filter(d => d.open).map(d => +d.dataset.v);
    side.innerHTML = ['home', 'lab', 'glossary'].map(k => `<a href="#${k}"${c(k)}>${u(W[k])}</a>`).join('') + A.levels.map(L => `<details data-v="${L.id}"${L.id === lv || open.includes(L.id) ? ' open' : ''}><summary>${L.id}. ${u(L.t)}${bar(pct(L))}</summary><ol><li><a href="#level-${L.id}"${c('level-' + L.id)}><span class="dot">≡</span>${u(['ലെവൽ വിവരം, ടെസ്റ്റ്', 'Overview and test'])}</a></li>${L.ls.map(l => `<li><a href="#lesson-${l.id}"${c('lesson-' + l.id)}>${dot(l)}<span>${u(l.t)}</span></a></li>`).join('')}</ol></details>`).join('');
    side.scrollTop = y;
  }
  function render(keep, to) {
    const y = scrollY, r = location.hash.slice(1) || 'home', l = r.startsWith('lesson-') && A.byId[r.slice(7)], L = r.startsWith('level-') && A.levels.find(x => x.id === +r.slice(6));
    main.onclick = null; l ? lesson(l) : L ? level(L) : r === 'lab' ? lab() : r === 'glossary' ? glossary() : home(); nav();
    document.documentElement.lang = S.lang === 'en' ? 'en' : 'ml'; $('#q').placeholder = u(W.search);
    document.querySelectorAll('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === S.lang));
    if (to) $(to).scrollIntoView({ block: 'center' }); else scrollTo(0, keep ? y : 0);
    if (!keep) { const a = side.querySelector('li [aria-current]'); if (a) side.scrollTop = Math.max(0, a.offsetTop - 200); }
  }
  const menu = o => { side.classList.toggle('open', o); $('#veil').hidden = !o; $('#menu').setAttribute('aria-expanded', o); };
  $('#menu').onclick = () => menu(!side.classList.contains('open')); $('#veil').onclick = () => menu(false);
  $('#skip').onclick = e => { e.preventDefault(); main.focus(); };
  $('#lang').onclick = e => { const b = e.target.closest('button'); if (b) { S.lang = b.dataset.l; save(); render(true); } };
  const mode = () => document.documentElement.dataset.mode = S.mode; mode();
  $('#mode').onclick = () => { S.mode = S.mode === 'dark' ? 'light' : 'dark'; save(); mode(); };

  let idx = null; const hits = $('#hits'), q = $('#q');
  const find = () => {
    const s = q.value.trim().toLowerCase(); if (!s) return void (hits.hidden = true);
    idx = idx || A.lessons.map(l => ({ l, t: l.t.join(' ').toLowerCase(), k: l.k.map(k => k[0]).join(' ').toLowerCase(), x: [...l.x, ...l.s, ...l.k.flat()].join(' ').toLowerCase() }));
    const r = idx.map(o => ({ l: o.l, n: (o.t.includes(s) ? 4 : 0) + (o.k.includes(s) ? 2 : 0) + (o.x.includes(s) ? 1 : 0) })).filter(o => o.n).sort((a, b) => b.n - a.n).slice(0, 12);
    hits.innerHTML = r.map(({ l }) => `<a href="#lesson-${l.id}">${u(l.t)}<small>${u(W.level)} ${l.lv} · ${u(W.lesson)} ${l.no}</small></a>`).join('') || `<p>${u(['ഒന്നും കണ്ടെത്തിയില്ല. മറ്റൊരു പദം ശ്രമിക്കൂ.', 'Nothing found. Try another word.'])}</p>`; hits.hidden = false;
  };
  q.oninput = find; q.onfocus = find;
  q.onkeydown = e => { if (e.key === 'Enter') { const a = hits.querySelector('a'); if (a && !hits.hidden) { location.hash = a.hash; hits.hidden = true; q.blur(); } } };
  addEventListener('keydown', e => { if (e.key === 'Escape') { hits.hidden = true; menu(false); } if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); q.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.search') || e.target.closest('#hits a')) hits.hidden = true; if (e.target.closest('#side a')) menu(false); });
  addEventListener('hashchange', () => render());
  render();
}
