/* Interactive exercises. Ex.mount(element, spec) where spec.k picks the kind. */
const Ex = (() => {
  const money = v => (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const num = (v, d = 2) => v.toLocaleString('en-US', { maximumFractionDigits: d });
  const LOTS = ['Lots', .1, .01, 100, .01], LEV = [['Leverage 1:', 'Leverage 1:'], 100, 1, 2000, 1];
  const INS = { 'EUR/USD': { u: 1e5, pip: .0001 }, 'GBP/USD': { u: 1e5, pip: .0001 }, 'XAU/USD': { u: 100, pip: .1 } };

  /* inputs: [label, default, min, max, step] or [label, [options]] ; out(values) -> [[label, text, class]] */
  const CALC = {
    convert: { t: ['കറൻസി കൺവേർഷൻ', 'Currency conversion'], i: [[['Base തുക (EUR)', 'Base amount (EUR)'], 1000, 0, 1e9, 1], [['EUR/USD വില', 'EUR/USD price'], 1.1, .1, 10, .0001]], o: v => [[['കിട്ടുന്ന USD', 'USD you receive'], money(v[0] * v[1])], [['1 USD = EUR', '1 USD = EUR'], num(1 / v[1], 4)]] },
    pip: { t: ['Pip കാൽക്കുലേറ്റർ', 'Pip calculator'], i: [['Instrument', ['EUR/USD', 'GBP/USD', 'USD/JPY', 'XAU/USD']], [['തുടക്ക വില', 'Start price'], 1.1000, 0, 1e6, 'any'], [['അവസാന വില', 'End price'], 1.1025, 0, 1e6, 'any']], o: v => { const p = v[0] === 'USD/JPY' ? .01 : INS[v[0]].pip, d = v[2] - v[1]; return [['Pips', num(d / p, 1), d < 0 ? 'b' : 'g'], [['1 Pip വലിപ്പം', '1 pip size'], String(p)]]; } },
    spread: { t: ['Spread ചെലവ്', 'Spread cost'], i: [['Instrument', Object.keys(INS)], ['Spread (pips)', 2, 0, 500, .1], LOTS, [['ദിവസം എത്ര ട്രേഡ്', 'Trades per day'], 5, 1, 500, 1]], o: v => { const c = v[1] * INS[v[0]].pip * INS[v[0]].u * v[2]; return [[['ഒരു ട്രേഡിന്', 'Per trade'], money(c), 'w'], [['ഒരു ദിവസം', 'Per day'], money(c * v[3]), 'w'], [['മാസം (22 ദിവസം)', 'Per month (22 days)'], money(c * v[3] * 22), 'b']]; } },
    lot: { t: ['Lot Size, ലാഭനഷ്ടം', 'Lot size and profit/loss'], i: [['Instrument', Object.keys(INS)], LOTS, [['വില നീക്കം (pips, നഷ്ടമെങ്കിൽ −)', 'Move in pips (− for loss)'], 50, -1e5, 1e5, 1]], o: v => { const n = INS[v[0]], a = n.pip * n.u * v[1]; return [[['യൂണിറ്റുകൾ', 'Units'], num(n.u * v[1])], [['1 Pip മൂല്യം', 'Value of 1 pip'], money(a)], [['ലാഭം / നഷ്ടം', 'Profit / loss'], money(a * v[2]), v[2] < 0 ? 'b' : 'g']]; } },
    leverage: { t: ['Leverage-ന്റെ ഇരുവശം', 'Both sides of leverage'], i: [['Balance ($)', 1000, 1, 1e8, 1], LEV, [['വില എതിരായി നീങ്ങുന്നത് (%)', 'Price move against you (%)'], .5, 0, 100, .1]], o: v => { const e = v[0] * v[1], l = Math.min(v[0], e * v[2] / 100); return [[['പരമാവധി Position', 'Largest position'], money(e)], [['നഷ്ടം (മുഴുവൻ ഉപയോഗിച്ചാൽ)', 'Loss at full use'], money(-l), 'b'], [['അക്കൗണ്ടിന്റെ', 'Share of account'], num(l / v[0] * 100, 1) + '%', 'b']]; } },
    margin: { t: ['Margin കാൽക്കുലേറ്റർ', 'Margin calculator'], i: [['Instrument', Object.keys(INS)], [['വില', 'Price'], 1.1, 0, 1e6, 'any'], LOTS, LEV], o: v => { const n = INS[v[0]].u * v[2] * v[1]; return [['Position value', money(n)], ['Required margin', money(n / v[3]), 'w']]; } },
    equity: { t: ['അക്കൗണ്ട് മീറ്റർ', 'Account meter'], i: [['Balance ($)', 1000, 0, 1e8, 1], [['തുറന്ന ട്രേഡിന്റെ P/L ($)', 'Open trade P/L ($)'], -200, -1e8, 1e8, 1], ['Used margin ($)', 400, 0, 1e8, 1]], o: v => { const e = v[0] + v[1], l = v[2] ? e / v[2] * 100 : 0; return [['Equity', money(e), e < v[0] ? 'b' : 'g'], ['Free margin', money(e - v[2]), e < v[2] ? 'b' : ''], ['Margin level', v[2] ? num(l, 0) + '%' : '-', v[2] ? l <= 100 ? 'b' : l < 200 ? 'w' : 'g' : ''], [['സ്ഥിതി (100% / 50% ഉദാഹരണം)', 'Status (100% / 50% example)'], !v[2] ? '-' : l <= 50 ? 'Stop Out' : l <= 100 ? 'Margin Call' : 'OK', l <= 100 && v[2] ? 'b' : 'g']]; } },
    rr: { t: ['Risk : Reward', 'Risk : reward'], i: [['Entry', 4000, 0, 1e6, 'any'], ['Stop Loss', 3990, 0, 1e6, 'any'], ['Take Profit', 4020, 0, 1e6, 'any']], o: v => { const r = v[0] - v[1], w = v[2] - v[0], ok = r * w > 0; return ok ? [[['ദിശ', 'Direction'], r > 0 ? 'Buy' : 'Sell', r > 0 ? 'g' : 'b'], ['Risk : Reward', '1 : ' + num(w / r, 2)], [['Break-even-ന് വേണ്ട വിജയശതമാനം', 'Win rate needed to break even'], num(100 / (1 + w / r), 1) + '%']] : [[['ശ്രദ്ധിക്കുക', 'Check'], u(['SL, TP എന്നിവ Entry-യുടെ ഇരുവശത്തും വേണം', 'SL and TP must be on opposite sides of entry']), 'b']]; } },
    dd: { t: ['Drawdown വീണ്ടെടുക്കൽ', 'Recovering from drawdown'], i: [['Balance ($)', 1000, 1, 1e9, 1], [['നഷ്ടം (%)', 'Loss (%)'], 20, 0, 99, 1]], o: v => { const l = v[0] * v[1] / 100; return [[['ബാക്കി', 'Remaining'], money(v[0] - l)], [['പഴയ നിലയിലെത്താൻ വേണ്ട ലാഭം', 'Gain needed to recover'], num(100 / (1 - v[1] / 100) - 100, 1) + '%', v[1] >= 20 ? 'b' : 'w']]; } },
    streak: { t: ['തുടർനഷ്ടത്തിന്റെ സാധ്യത', 'Losing streak odds'], i: [[['വിജയശതമാനം', 'Win rate (%)'], 50, 1, 99, 1], [['ആകെ ട്രേഡുകൾ', 'Number of trades'], 100, 1, 2000, 1], [['തുടർച്ചയായ നഷ്ടങ്ങൾ', 'Losses in a row'], 6, 1, 50, 1], [['ഓരോ ട്രേഡിലും റിസ്ക് (%)', 'Risk per trade (%)'], 1, .1, 100, .1]], o: v => {
      const k = Math.round(v[2]), q = 1 - v[0] / 100; let s = Array(k).fill(0), hit = 0; s[0] = 1; // s[j] = chance of currently being j losses deep
      for (let i = 0; i < v[1]; i++) { const t = Array(k).fill(0), all = s.reduce((a, b) => a + b, 0); t[0] = all * (1 - q); for (let j = 0; j < k - 1; j++) t[j + 1] = s[j] * q; hit += s[k - 1] * q; s = t; }
      return [[['ഒരിക്കലെങ്കിലും വരാനുള്ള സാധ്യത', 'Chance it happens at least once'], num(hit * 100, 1) + '%', 'w'], [['ആ സമയത്തെ നഷ്ടം', 'Account loss from it'], '-' + num(100 - 100 * (1 - v[3] / 100) ** k, 1) + '%', 'b']]; } },
    exp: { t: ['Expectancy കാൽക്കുലേറ്റർ', 'Expectancy calculator'], i: [[['വിജയശതമാനം', 'Win rate (%)'], 40, 0, 100, 1], [['ശരാശരി ലാഭം (R)', 'Average win (R)'], 2, 0, 100, .1], [['ശരാശരി നഷ്ടം (R)', 'Average loss (R)'], 1, 0, 100, .1], [['ട്രേഡിന് ചെലവ് (R)', 'Cost per trade (R)'], .05, 0, 10, .01]], o: v => { const w = v[0] / 100, e = w * v[1] - (1 - w) * v[2] - v[3], c = e < -1e-9 ? 'b' : e > 1e-9 ? 'g' : ''; return [[['ഒരു ട്രേഡിന്റെ Expectancy', 'Expectancy per trade'], num(e, 3) + 'R', c], [['100 ട്രേഡിൽ ശരാശരി', 'Average over 100 trades'], num(e * 100, 1) + 'R', c]]; } },
    size: { t: ['Position Size കാൽക്കുലേറ്റർ', 'Position size calculator'], i: [['Balance ($)', 1000, 1, 1e9, 1], ['Risk (%)', 1, .1, 100, .1], ['Instrument', Object.keys(INS)], ['Stop Loss (pips)', 50, 1, 1e5, 1]], o: v => { const r = v[0] * v[1] / 100, n = INS[v[2]], q = r / (v[3] * n.pip * n.u), f = Math.floor(q * 100 + 1e-9) / 100; return [[['റിസ്ക് തുക', 'Amount at risk'], money(r), 'w'], ['Lot size', f >= .01 ? f.toFixed(2) : u(['0.01-ൽ താഴെ: ഈ ട്രേഡ് ഒഴിവാക്കുക', 'Below 0.01: skip this trade']), f >= .01 ? 'g' : 'b']]; } }
  };
  function calc(el, sp) {
    const c = CALC[sp.id], st = S.calc[sp.id] || (S.calc[sp.id] = c.i.map(f => isP(f[1]) ? f[1][0] : f[1]));
    el.innerHTML = `<div class="fields">${c.i.map((f, i) => `<label>${u(f[0])}${isP(f[1]) ? `<select id="c-${sp.id}-${i}">${f[1].map(o => `<option${o === st[i] ? ' selected' : ''}>${o}</option>`).join('')}</select>` : `<input id="c-${sp.id}-${i}" type="number" inputmode="decimal" value="${st[i]}" min="${f[2]}" max="${f[3]}" step="${f[4]}">`}</label>`).join('')}</div><div class="outs" aria-live="polite"></div>`;
    const go = () => {
      const v = c.i.map((f, i) => { const e = el.querySelector(`#c-${sp.id}-${i}`); if (isP(f[1])) return st[i] = e.value; const n = parseFloat(e.value); if (isFinite(n)) st[i] = Math.min(f[3], Math.max(f[2], n)); return st[i]; });
      el.querySelector('.outs').innerHTML = c.o(v).map(o => `<div><span>${u(o[0])}</span><b class="${o[2] || ''}">${esc(o[1])}</b></div>`).join(''); save();
    };
    el.oninput = e => {
      if ((sp.id === 'pip' || sp.id === 'margin') && e.target.tagName === 'SELECT') { // realistic sample prices for the chosen instrument
        const q = { 'EUR/USD': [1.1, 1.1025], 'GBP/USD': [1.3, 1.3025], 'USD/JPY': [150, 150.4], 'XAU/USD': [4000, 4012] }[e.target.value];
        el.querySelector(`#c-${sp.id}-1`).value = q[0]; if (sp.id === 'pip') el.querySelector('#c-pip-2').value = q[1];
      } go();
    }; go();
  }

  function match(el, sp) {
    const ds = shuffle(sp.p.map((p, i) => i)); let pick = null, left = sp.p.length;
    el.innerHTML = `<p class="ask">${T(['ഒരു പദം തിരഞ്ഞെടുത്ത ശേഷം അതിന്റെ അർത്ഥം അമർത്തുക.', 'Choose a term, then press its meaning.'])}</p><div class="pick">${sp.p.map((p, i) => `<button data-t="${i}" aria-pressed="false">${u(p[0])}</button>`).join('')}</div><div class="opts" style="margin-top:12px">${ds.map(i => `<button data-d="${i}">${T(sp.p[i][1])}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>`;
    const fb = el.querySelector('.fb');
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.t) { el.querySelectorAll('[data-t]:enabled').forEach(x => { x.classList.remove('ok-b'); x.setAttribute('aria-pressed', x === b); }); b.classList.add('ok-b'); pick = b; }
      else if (!pick) say(fb, 0, ['ആദ്യം ഒരു പദം തിരഞ്ഞെടുക്കുക.', 'Choose a term first.']);
      else if (b.dataset.d === pick.dataset.t) { b.classList.add('ok-b'); b.disabled = pick.disabled = true; b.prepend(h(`<b>${pick.textContent}: </b>`).firstChild); pick = null; say(fb, 1, --left ? ['ശരി!', 'Correct!'] : ['എല്ലാം ശരി. നന്നായി!', 'All matched. Well done!']); }
      else say(fb, 0, ['അതല്ല, വീണ്ടും നോക്കൂ.', 'Not that one, try again.']);
    };
  }
  const say = (fb, ok, t) => { fb.className = 'fb ' + (ok ? 'g' : 'b'); fb.innerHTML = T(t); };

  function sort(el, sp) {
    let ok = 0; const it = shuffle(sp.i);
    el.innerHTML = `<p class="ask">${T(sp.a)}</p>${it.map((x, i) => `<div class="sortrow"><span>${T(x[0])}</span><div>${sp.b.map((b, j) => `<button data-i="${i}" data-j="${j}">${u(b)}</button>`).join('')}</div></div>`).join('')}<p class="fb" aria-live="polite"></p>`;
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const good = it[b.dataset.i][1] === +b.dataset.j, fb = el.querySelector('.fb');
      b.classList.add(good ? 'ok-b' : 'no-b');
      if (good) { b.parentNode.querySelectorAll('button').forEach(x => x.disabled = true); say(fb, 1, ++ok === it.length ? ['എല്ലാം ശരി. നന്നായി!', 'All correct. Well done!'] : ['ശരി!', 'Correct!']); } else say(fb, 0, ['അതല്ല, വീണ്ടും നോക്കൂ.', 'Not that one, try again.']);
    };
  }

  /* Chart reading games */
  const rnd = (a, b) => a + Math.random() * (b - a), pickOne = a => a[Math.random() * a.length | 0], seed = () => Math.random() * 1e9 | 0;
  const GAMES = {
    trend() {
      const k = Math.random() * 3 | 0, p = [100]; let v = 100;
      for (let i = 0; i < 6; i++) { v += k === 2 ? (i % 2 ? -10 : 10) + rnd(-1, 1) : (k ? -1 : 1) * (i % 2 ? -rnd(4, 6) : rnd(9, 13)); p.push(v); }
      return { a: ['ഈ ചാർട്ടിലെ ട്രെൻഡ് ഏതാണ്?', 'Which trend is on this chart?'], sp: { p, n: 7, s: seed() }, o: ['Uptrend', 'Downtrend', 'Sideways'], c: k, y: { lb: p.slice(1, 6).map((_, i) => [i + 1, k === 2 ? (i % 2 ? 'Low' : 'High') : i ? (k ? (i % 2 ? 'LH' : 'LL') : (i % 2 ? 'HL' : 'HH')) : (k ? 'Low' : 'High')]) }, w: [['HH, HL എന്നിവ ഉണ്ടാക്കി മുകളിലേക്കു പോകുന്നു: Uptrend.', 'Price makes HH and HL: an uptrend.'], ['LL, LH എന്നിവ ഉണ്ടാക്കി താഴേക്കു പോകുന്നു: Downtrend.', 'Price makes LL and LH: a downtrend.'], ['ഏകദേശം ഒരേ High, ഒരേ Low: Sideways.', 'Highs and lows stay level: sideways.']][k] };
    },
    swing() {
      const p = [100]; let v = 100, d = Math.random() < .5 ? 1 : -1; for (let i = 0; i < 6; i++) { v += d * rnd(6, 14); d = -d; p.push(v); }
      const hi = Math.random() < .5, idx = p.map((_, i) => i).filter(i => i > 0 && i < 6 && (p[i] > p[i - 1]) === hi);
      return { a: hi ? ['ചാർട്ടിലെ ഏതെങ്കിലും ഒരു **Swing High**-ൽ അമർത്തുക.', 'Press on any **swing high**.'] : ['ചാർട്ടിലെ ഏതെങ്കിലും ഒരു **Swing Low**-ൽ അമർത്തുക.', 'Press on any **swing low**.'], sp: { p, n: 7, s: seed() }, hit: a => idx.some(i => Math.abs(a.i - Ch.pi(i, 7)) <= 2), y: { lb: idx.map(i => [i, hi ? 'Swing High' : 'Swing Low']) }, w: hi ? ['ഇരുവശത്തും താഴ്ന്ന High ഉള്ള കൊടുമുടിയാണ് Swing High.', 'A swing high is a peak with lower highs on both sides.'] : ['ഇരുവശത്തും ഉയർന്ന Low ഉള്ള താഴ്‌വരയാണ് Swing Low.', 'A swing low is a valley with higher lows on both sides.'] };
    },
    label() {
      const up = Math.random() < .5, hi = Math.random() < .5, a = up ? 1 : -1, p = [100, 100 + (hi ? 12 : -12)]; const s = hi ? -1 : 1;
      p.push(p[1] + s * 9); p.push(p[1] + a * rnd(4, 7)); p.push(p[3] + s * 8);
      const c = hi ? (up ? 0 : 2) : (up ? 1 : 3);
      return { a: ['"?" എന്ന് അടയാളപ്പെടുത്തിയ Swing ഏതാണ്?', 'What is the swing marked "?"'], sp: { p, n: 8, s: seed(), lb: [[1, hi ? 'High' : 'Low'], [3, '?', 'var(--c2)']] }, o: ['HH', 'HL', 'LH', 'LL'], c, y: { lb: [[1, hi ? 'High' : 'Low'], [3, ['HH', 'HL', 'LH', 'LL'][c], 'var(--c2)']] }, w: ['മുമ്പത്തെ അതേ തരം Swing-മായി താരതമ്യം ചെയ്യുക: High-നെ High-നോട്, Low-നെ Low-നോട്.', 'Compare with the previous swing of the same kind: high with high, low with low.'] };
    },
    sr() {
      const sup = Math.random() < .5, j = () => rnd(-.5, .5), p = [104, 110 + j(), 100 + j(), 110 + j(), 100 + j(), 110 + j(), 100 + j(), 105], v = sup ? 100 : 110;
      return { a: sup ? ['**Support** ലെവൽ എവിടെയാണ്? ആ വിലയിൽ അമർത്തുക.', 'Where is **support**? Press at that price.'] : ['**Resistance** ലെവൽ എവിടെയാണ്? ആ വിലയിൽ അമർത്തുക.', 'Where is **resistance**? Press at that price.'], sp: { p, n: 6, s: seed() }, hit: a => Math.abs(a.p - v) < 1.4, y: { hl: [[v, sup ? 'Support' : 'Resistance', sup ? 'var(--up)' : 'var(--down)']] }, w: sup ? ['വില പലതവണ താഴെ വന്ന് തിരിച്ചുകയറിയ സ്ഥലമാണ് Support.', 'Support is where price fell to and turned up several times.'] : ['വില പലതവണ മുകളിലെത്തി തിരിച്ചിറങ്ങിയ സ്ഥലമാണ് Resistance.', 'Resistance is where price rose to and turned down several times.'] };
    },
    break() {
      const real = Math.random() < .5, up = Math.random() < .5, f = v => up ? v : 210 - v, p = (real ? [102, 110, 103, 110, 105, 114.5, 110.4, 119] : [102, 110, 103, 110, 105, 112.5, 106, 102]).map(f);
      return { a: ['ഇത് യഥാർത്ഥ Breakout ആണോ False Breakout ആണോ?', 'Is this a real breakout or a false breakout?'], sp: { p, n: 5, s: seed(), hl: [[f(110), up ? 'Resistance' : 'Support', 'var(--c1)']] }, o: ['Breakout', 'False Breakout'], c: real ? 0 : 1, y: {}, w: real ? ['ലെവൽ കടന്ന ശേഷം Retest ചെയ്ത് അതേ ദിശയിൽ തുടർന്നു.', 'Price crossed the level, retested it and carried on.'] : ['ലെവൽ കടന്നെങ്കിലും നിലനിൽക്കാതെ പഴയ Range-ലേക്ക് തിരിച്ചുവന്നു.', 'Price crossed the level but failed to hold and fell back into the range.'] };
    },
    candle() {
      const c = Math.random() * 3 | 0, p = [100, 100 + rnd(-6, 6), 100 + rnd(-6, 6)], d = Ch.gen({ p, n: 4, s: seed() }), o = d[7].c, b = c === 2 ? .12 : rnd(2, 5), cl = c === 1 ? o - b : o + b;
      d.push({ o, c: cl, h: Math.max(o, cl) + rnd(1, 4), l: Math.min(o, cl) - rnd(1, 4), v: 1 });
      return { a: ['അടയാളപ്പെടുത്തിയ കാൻഡിൽ ഏതാണ്?', 'What is the marked candle?'], sp: { p, n: 4, data: d, pad: 2, mk: [[8, '?']] }, o: ['Bullish', 'Bearish', 'Doji'], c, y: {}, w: [['Close, Open-നേക്കാൾ മുകളിലാണ്.', 'The close is above the open.'], ['Close, Open-നേക്കാൾ താഴെയാണ്.', 'The close is below the open.'], ['Open-ഉം Close-ഉം ഏകദേശം ഒരേ വിലയാണ്.', 'The open and close are almost the same price.']][c] };
    }
  };
  GAMES.choch = () => {
    const up = Math.random() < .5, bos = Math.random() < .5, f = v => up ? v : 220 - v, p = [100, 110, 105, 117, 110.5, ...(bos ? [125] : [114.5, 104])].map(f);
    return { a: ['നീല വര കടന്ന അവസാന നീക്കം BOS ആണോ CHoCH ആണോ?', 'The last move crosses the blue line. Is it a BOS or a CHoCH?'], sp: { p, n: 7, s: seed(), hl: [[f(bos ? 117.4 : 110.1), '']] }, o: ['BOS', 'CHoCH'], c: bos ? 0 : 1, y: { lb: up ? [[1, 'High'], [2, 'HL'], [3, 'HH'], [4, 'HL']] : [[1, 'Low'], [2, 'LH'], [3, 'LL'], [4, 'LH']] }, w: bos ? ['നിലവിലുള്ള ട്രെൻഡിന്റെ ദിശയിലാണ് ഘടന തകർന്നത്: BOS.', 'Structure broke in the direction of the trend: a BOS.'] : ['ട്രെൻഡിന് എതിർദിശയിലാണ് ഘടന തകർന്നത്: CHoCH.', 'Structure broke against the trend: a CHoCH.'] };
  };
  GAMES.fvg = () => {
    const up = Math.random() < .5, a = Ch.gen({ p: [100, 103, 100.5, 102.5], n: 5, s: seed() }), l = a[a.length - 1], g = rnd(5, 7), i = a.length;
    a.push({ o: l.c, c: l.c + 9 + g, h: l.c + 9.6 + g, l: l.c - .4, v: 2 }); const lo = l.h, o = l.c + 9 + g, nl = lo + g; a.push({ o, c: o + 1.5, h: o + 2.4, l: nl, v: 1 });
    a.push(...Ch.gen({ p: [o + 1.5, o + 5, o + 1, o + 4], n: 5, s: seed() }));
    const d = up ? a : a.map(k => ({ o: 220 - k.o, c: 220 - k.c, h: 220 - k.l, l: 220 - k.h, v: k.v })), z = up ? [lo, nl] : [220 - nl, 220 - lo];
    return { a: ['ചാർട്ടിലെ **Fair Value Gap** എവിടെയാണ്? ആ വിടവിൽ അമർത്തുക.', 'Where is the **fair value gap**? Press inside the gap.'], sp: { p: [], data: d }, hit: q => Math.abs(q.i - i) <= 2 && q.p > z[0] - .3 && q.p < z[1] + .3, y: { zn: [[...z, 'FVG', 'var(--c3)']] }, w: ['വലിയ കാൻഡിലിന്റെ ഇരുവശത്തുമുള്ള കാൻഡിലുകളുടെ Wick തമ്മിൽ തൊടാത്ത ഭാഗമാണ് FVG.', 'The FVG is the part of the big candle that the wicks of its two neighbours do not reach.'] };
  };
  function spot(el, sp) {
    let ok = 0, n = 0;
    const next = () => {
      const g = GAMES[sp.g](); let done = false;
      el.innerHTML = `<div class="row"><p class="ask" style="margin:0">${T(g.a)}</p><span class="score">${ok} / ${n}</span></div><div class="gc" style="margin-top:12px"></div><div class="pick">${(g.o || []).map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><button class="btn nx" hidden>${u(['അടുത്ത ചാർട്ട്', 'Next chart'])}</button>`;
      const fin = good => { if (done) return; done = true; n++; ok += good; el.querySelector('.score').textContent = `${ok} / ${n}`; m.set(g.y); say(el.querySelector('.fb'), good, [(good ? '**ശരി.** ' : '**തെറ്റി.** ') + g.w[0], (good ? '**Correct.** ' : '**Not quite.** ') + g.w[1]]); el.querySelector('.nx').hidden = false; };
      const m = Ch.mount(el.querySelector('.gc'), g.sp, a => { if (g.hit) { a.svg.style.cursor = 'crosshair'; a.svg.onclick = e => fin(+g.hit(a.at(e))); } });
      el.querySelector('.pick').onclick = e => { const b = e.target.closest('button'); if (!b || done) return; const good = +b.dataset.i === g.c; b.classList.add(good ? 'ok-b' : 'no-b'); el.querySelectorAll('.pick button')[g.c].classList.add('ok-b'); fin(+good); };
      el.querySelector('.nx').onclick = next;
    }; next();
  }

  /* A chart with one slider. sp.f(value) returns the chart settings to change. */
  function ind(el, sp) {
    const [lb, a, b, v] = sp.sl;
    el.innerHTML = `<p class="ask">${T(sp.a)}</p><div class="gc"></div><label style="margin-top:12px">${u(lb)}: <b>${v}</b><input type="range" min="${a}" max="${b}" value="${v}" step="${sp.st || 1}"></label>`;
    const m = Ch.mount(el.querySelector('.gc'), { ...sp.c, ...sp.f(v) });
    el.querySelector('input').oninput = e => { el.querySelector('label b').textContent = e.target.value; m.set(sp.f(+e.target.value)); };
  }
  const agg = (d, k) => { const o = []; for (let i = 0; i < d.length; i += k) { const s = d.slice(i, i + k); o.push({ o: s[0].o, c: s[s.length - 1].c, h: Math.max(...s.map(q => q.h)), l: Math.min(...s.map(q => q.l)), v: s.reduce((x, q) => x + q.v, 0) }); } return o; };
  function tf(el) {
    const base = Ch.gen({ p: [100, 112, 107, 121, 114, 118, 109, 116, 128], n: 24, s: 11 });
    el.innerHTML = `<p class="ask">${T(['ഒരേ വിലവിവരം മൂന്ന് Timeframe-ൽ കാണൂ. കാൻഡിലുകളുടെ എണ്ണവും ട്രെൻഡിന്റെ വ്യക്തതയും ശ്രദ്ധിക്കുക.', 'See the same prices on three timeframes. Watch the candle count and how clear the trend is.'])}</p><div class="gc"></div><div class="pick">${[['M15', 1], ['H1', 4], ['H4', 16]].map((t, i) => `<button data-k="${t[1]}" class="${i ? '' : 'ok-b'}">${t[0]} (${base.length / t[1] | 0})</button>`).join('')}</div>`;
    const m = Ch.mount(el.querySelector('.gc'), { data: base, p: [] });
    el.querySelector('.pick').onclick = e => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('.pick button').forEach(x => x.classList.toggle('ok-b', x === b)); m.set({ data: +b.dataset.k > 1 ? agg(base, +b.dataset.k) : base }); };
  }
  function ohlc(el) {
    const v = [104, 112, 98, 109], n = ['Open', 'High', 'Low', 'Close'];
    el.innerHTML = `<p class="ask">${T(['സ്ലൈഡറുകൾ നീക്കി സ്വന്തം കാൻഡിൽ ഉണ്ടാക്കുക.', 'Move the sliders to build your own candle.'])}</p><div class="tools" style="align-items:center"><svg viewBox="0 0 240 260" style="max-height:260px;width:100%" role="img" aria-label="Your candle"></svg><div>${n.map((k, i) => `<label>${k}: <b>${v[i]}</b><input type="range" min="90" max="120" value="${v[i]}" data-i="${i}"></label>`).join('')}<p class="fb g" aria-live="polite"></p></div></div>`;
    const go = () => {
      v[1] = Math.max(...v); v[2] = Math.min(...v); el.querySelectorAll('input').forEach((e, i) => { e.value = v[i]; e.parentNode.querySelector('b').textContent = v[i]; });
      const y = q => 250 - (q - 90) / 30 * 240, c = v[3] >= v[0] ? 'var(--up)' : 'var(--down)', b = Math.abs(v[3] - v[0]);
      el.querySelector('svg').innerHTML = `<line x1="120" x2="120" y1="${y(v[1])}" y2="${y(v[2])}" stroke="${c}" stroke-width="3"/><rect x="92" width="56" y="${y(Math.max(v[0], v[3]))}" height="${Math.max(3, b * 8)}" rx="3" fill="${c}"/>`;
      el.querySelector('.fb').innerHTML = T(b === 0 ? ['**Doji**: Open-ഉം Close-ഉം തുല്യം. തീരുമാനമില്ലായ്മ.', '**Doji**: open equals close. Indecision.'] : v[3] > v[0] ? [`**Bullish**: Body ${b}, Range ${v[1] - v[2]}.`, `**Bullish**: body ${b}, range ${v[1] - v[2]}.`] : [`**Bearish**: Body ${b}, Range ${v[1] - v[2]}.`, `**Bearish**: body ${b}, range ${v[1] - v[2]}.`]);
    };
    el.oninput = e => { const i = +e.target.dataset.i, q = +e.target.value; v[i] = q; if (i === 1) v[1] = Math.max(q, v[0], v[3]); if (i === 2) v[2] = Math.min(q, v[0], v[3]); go(); }; go();
  }
  function fib(el) {
    const next = () => {
      const c = Math.random() * 3 | 0, f = [.382, .5, .618][c], p = [104, 100, 120, 120 - 20 * f, 127], sp = { p, n: 9, s: seed() }; let step = 0;
      const asks = [['ആദ്യം, നീക്കം തുടങ്ങിയ **Swing Low**-ൽ അമർത്തുക.', 'First, press the **swing low** where the move began.'], ['ഇനി **Swing High**-ൽ അമർത്തുക.', 'Now press the **swing high**.'], ['വില ഏത് Fibonacci ലെവലിനടുത്തുനിന്നാണ് തിരിഞ്ഞത്?', 'Near which Fibonacci level did price turn?']];
      el.innerHTML = `<p class="ask"></p><div class="gc"></div><div class="pick" hidden>${['38.2%', '50%', '61.8%'].map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><button class="btn nx" hidden>${u(['അടുത്ത ചാർട്ട്', 'Next chart'])}</button>`;
      const fb = el.querySelector('.fb'), ask = () => el.querySelector('.ask').innerHTML = T(asks[step]); ask();
      const m = Ch.mount(el.querySelector('.gc'), sp, a => {
        a.svg.onclick = e => {
          if (step > 1) return; const i = a.at(e).i;
          if (Math.abs(i - Ch.pi(step + 1, 9)) > 2) return say(fb, 0, ['അവിടെയല്ല. നീക്കത്തിന്റെ അറ്റം നോക്കൂ.', 'Not there. Look for the end of the move.']);
          step++; say(fb, 1, ['ശരി!', 'Correct!']); ask(); m.set(step === 1 ? { lb: [[1, 'Swing Low']] } : { lb: [[1, 'Swing Low'], [2, 'Swing High']], fib: [1, 2] }); el.querySelector('.pick').hidden = step < 2;
        };
      });
      el.querySelector('.pick').onclick = e => { const b = e.target.closest('button'); if (!b) return; const g = +b.dataset.i === c; b.classList.add(g ? 'ok-b' : 'no-b'); say(fb, g, g ? ['ശരി. എന്നാൽ എല്ലാ Pullback-ഉം Fibonacci ലെവലിൽ തിരിയണമെന്നില്ല.', 'Correct. But not every pullback turns at a Fibonacci level.'] : ['വീണ്ടും നോക്കൂ.', 'Look again.']); if (g) el.querySelector('.nx').hidden = false; };
      el.querySelector('.nx').onclick = next;
    }; next();
  }
  /* Monte Carlo: many random runs of the same strategy */
  function mc(el, sp) {
    const F = [[['വിജയശതമാനം', 'Win rate'], 20, 80, 45, '%', 1], ['Reward (R)', .5, 5, 1.5, 'R', .1], [['ട്രേഡിന് റിസ്ക്', 'Risk per trade'], .5, 20, 2, '%', .5]], N = 100, M = 300;
    el.innerHTML = `<p class="ask">${T(sp.a)}</p><div class="chart"><svg role="img" aria-label="Simulated equity curves"></svg></div><p class="mute" style="font-size:14px;margin-top:8px">${T(['ഒരേ രീതിയുടെ 30 സാങ്കൽപ്പിക ഫലങ്ങൾ, ഓരോന്നിലും 100 ട്രേഡ്. ചെലവ് ഉൾപ്പെടുത്തിയിട്ടില്ല.', '30 simulated outcomes of one method, 100 trades each. Costs are not included.'])}</p><div class="fields" style="margin-top:12px">${F.map(f => `<label>${u(f[0])}: <b>${f[3]}${f[4]}</b><input type="range" min="${f[1]}" max="${f[2]}" value="${f[3]}" step="${f[5]}"></label>`).join('')}</div><button class="btn" style="margin-top:10px">${u(['വീണ്ടും ഓടിക്കുക', 'Run again'])}</button><div class="outs" aria-live="polite"></div>`;
    const go = () => {
      const v = [...el.querySelectorAll('input')].map((e, i) => { e.parentNode.querySelector('b').textContent = e.value + F[i][4]; return +e.value; }), runs = [];
      for (let m = 0; m < M; m++) { let b = 100, pk = 100, dd = 0; const c = [100]; for (let i = 0; i < N; i++) { b *= 1 + (Math.random() * 100 < v[0] ? v[1] : -1) * v[2] / 100; pk = Math.max(pk, b); dd = Math.max(dd, 1 - b / pk); c.push(b); } runs.push({ c, dd, b }); }
      const s = el.querySelector('svg'), W = Math.max(280, el.clientWidth - 2), H = W < 520 ? 230 : 290, show = runs.slice(0, 30), all = show.flatMap(r => r.c), lo = Math.log(Math.max(.5, Math.min(...all))), hi = Math.log(Math.max(...all, 101)), y = q => 14 + (hi - Math.log(Math.max(.5, q))) / (hi - lo) * (H - 28), x = i => 8 + i / N * (W - 66);
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.setAttribute('height', H);
      s.innerHTML = show.map(r => `<path d="${r.c.map((q, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(q).toFixed(1)).join('')}" fill="none" stroke="var(--${r.b >= 100 ? 'up' : 'down'})" stroke-width="1.3" opacity=".6"/>`).join('') + `<line x1="8" x2="${W - 58}" y1="${y(100)}" y2="${y(100)}" stroke="var(--ink)" stroke-dasharray="5 4"/><text x="${W - 52}" y="${y(100) + 4}">100%</text>`;
      const srt = k => runs.map(r => r[k]).sort((a, b) => a - b), md = srt('b')[M / 2] - 100;
      el.querySelector('.outs').innerHTML = [[['മധ്യഫലം (Median)', 'Median result'], (md > 0 ? '+' : '') + num(md, 0) + '%', md < 0 ? 'b' : 'g'], [['നഷ്ടത്തിൽ അവസാനിച്ചവ', 'Runs ending in loss'], num(runs.filter(r => r.b < 100).length / M * 100, 0) + '%', 'w'], [['മധ്യ Max Drawdown', 'Median max drawdown'], num(srt('dd')[M / 2] * 100, 0) + '%', 'b'], [['ഏറ്റവും മോശം Drawdown', 'Worst drawdown'], num(srt('dd')[M - 1] * 100, 0) + '%', 'b']].map(o => `<div><span>${u(o[0])}</span><b class="${o[2]}">${o[1]}</b></div>`).join('');
    };
    el.oninput = go; el.querySelector('button').onclick = go; go();
  }
  /* A written trading plan, kept in this browser, with a copy button */
  function plan(el) {
    const F = [['market', ['മാർക്കറ്റും സമയവും', 'Market and hours'], 'XAUUSD, H1'], ['setup', ['എൻട്രി നിയമം', 'Entry rule'], ''], ['exit', ['SL, TP നിയമം', 'SL and TP rule'], ''], ['risk', ['ട്രേഡിന് റിസ്ക്, ദിവസ പരിധി', 'Risk per trade, daily limit'], '1%, 2%'], ['avoid', ['ട്രേഡ് ചെയ്യാത്ത സാഹചര്യങ്ങൾ', 'When I do not trade'], ''], ['review', ['അവലോകനം എപ്പോൾ', 'When I review'], '']];
    S.plan = S.plan || {};
    el.innerHTML = `<p class="ask">${T(['സ്വന്തം ട്രേഡിങ് പ്ലാൻ എഴുതുക. ഇത് ഈ ബ്രൗസറിൽ മാത്രം സൂക്ഷിക്കും, അതിനാൽ കോപ്പി ചെയ്തു വയ്ക്കുക.', 'Write your own trading plan. It is kept only in this browser, so copy it somewhere safe.'])}</p><div style="display:grid;gap:12px">${F.map(f => `<label>${u(f[1])}<textarea id="p-${f[0]}" rows="2" placeholder="${esc(f[2])}">${esc(S.plan[f[0]] || '')}</textarea></label>`).join('')}</div><button class="btn p" style="margin-top:12px">${u(['പ്ലാൻ കോപ്പി ചെയ്യുക', 'Copy the plan'])}</button><p class="fb" aria-live="polite"></p>`;
    el.oninput = e => { S.plan[e.target.id.slice(2)] = e.target.value; save(); };
    el.querySelector('button').onclick = async () => { const fb = el.querySelector('.fb'), miss = F.filter(f => !(S.plan[f[0]] || '').trim()); try { await navigator.clipboard.writeText(F.map(f => u(f[1]) + ': ' + (S.plan[f[0]] || '-')).join('\n')); miss.length ? say(fb, 0, [`കോപ്പി ചെയ്തു. ഇനിയും പൂരിപ്പിക്കാൻ ${miss.length} ഭാഗമുണ്ട്.`, `Copied. ${miss.length} parts are still empty.`]) : say(fb, 1, ['കോപ്പി ചെയ്തു. പ്ലാൻ പൂർണമാണ്.', 'Copied. Your plan is complete.']); } catch { say(fb, 0, ['കോപ്പി ചെയ്യാനായില്ല. എഴുതിയത് തിരഞ്ഞെടുത്ത് കോപ്പി ചെയ്യുക.', 'Copying was blocked. Select the text and copy it yourself.']); } };
  }
  const K = { mc, plan, calc, match, sort, spot, ind, tf, ohlc, fib, sim: (el, sp) => Sim.mount(el, sp) };
  return { mount: (el, sp) => K[sp.k](el, sp), CALC };
})();
