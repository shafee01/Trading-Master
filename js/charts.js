/* Chart engine: builds sample candles from pivot prices and draws them as SVG.
   All price data in the academy is simulated for teaching. */
const Ch = (() => {
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  /* sp.p = pivot prices, sp.n = candles per leg, sp.s = seed, sp.vb = {candleIndex: volume multiplier} */
  function gen(sp) {
    const p = sp.p, n = sp.n || 6, r = rng(sp.s || 7), R = Math.max(...p) - Math.min(...p) || 1, out = [];
    let prev = p[0];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1], lo = Math.min(a, b), hi = Math.max(a, b), st = Math.max(Math.abs(b - a), R * .12) / n;
      for (let j = 1; j <= n; j++) {
        let c = j === n ? b : a + (b - a) * j / n + (r() - .5) * st * 2.2;
        c = Math.min(hi, Math.max(lo, c));
        const o = prev, w = () => r() * st * .55 + R * .004;
        let h = Math.max(o, c) + w(), l = Math.min(o, c) - w();
        if (j < n) { h = Math.min(h, hi + R * .004); l = Math.max(l, lo - R * .004); }
        h = Math.max(h, o, c); l = Math.min(l, o, c);
        const v = (.35 + r() * .4 + Math.abs(c - o) / st * .25) * ((sp.vb || {})[out.length] || 1);
        out.push({ o, h, l, c, v }); prev = c;
      }
    }
    return out;
  }
  const pi = (i, n = 6) => i ? i * n - 1 : 0; // candle index of pivot i

  const sma = (a, n) => a.map((_, i) => i < n - 1 ? null : a.slice(i - n + 1, i + 1).reduce((x, y) => x + y, 0) / n);
  const ema = (a, n) => { const k = 2 / (n + 1), o = []; let e = null, s = 0, c = 0; a.forEach((v, i) => { if (v == null) return void (o[i] = null); c++; if (e == null) { s += v; if (c === n) e = s / n; o[i] = e; } else o[i] = e = v * k + e * (1 - k); }); return o; };
  function rsi(a, n = 14) {
    const o = [null]; let g = 0, l = 0;
    for (let i = 1; i < a.length; i++) {
      const d = a[i] - a[i - 1], u = Math.max(d, 0), w = Math.max(-d, 0);
      if (i <= n) { g += u / n; l += w / n; o[i] = i < n ? null : 100 - 100 / (1 + g / (l || 1e-9)); }
      else { g = (g * (n - 1) + u) / n; l = (l * (n - 1) + w) / n; o[i] = 100 - 100 / (1 + g / (l || 1e-9)); }
    } return o;
  }
  const macd = (a, f = 12, s = 26, g = 9) => { const x = ema(a, f), y = ema(a, s), m = x.map((v, i) => v == null || y[i] == null ? null : v - y[i]), sg = ema(m, g); return { m, sg, h: m.map((v, i) => v == null || sg[i] == null ? null : v - sg[i]) }; };
  function atr(d, n = 14) { const o = []; let a = null, s = 0; d.forEach((k, i) => { const t = i ? Math.max(k.h - k.l, Math.abs(k.h - d[i - 1].c), Math.abs(k.l - d[i - 1].c)) : k.h - k.l; if (i < n) { s += t; if (i === n - 1) a = s / n; } else a = (a * (n - 1) + t) / n; o[i] = a; }); return o; }
  const bb = (a, n = 20, k = 2) => { const m = sma(a, n); const sd = a.map((_, i) => m[i] == null ? null : Math.sqrt(a.slice(i - n + 1, i + 1).reduce((x, y) => x + (y - m[i]) ** 2, 0) / n)); return { m, u: m.map((v, i) => v == null ? null : v + k * sd[i]), l: m.map((v, i) => v == null ? null : v - k * sd[i]) }; };
  const vwap = d => { let a = 0, b = 0; return d.map(k => { a += (k.h + k.l + k.c) / 3 * k.v; b += k.v; return a / b; }); };
  const mom = (a, n = 10) => a.map((v, i) => i < n ? null : (v / a[i - n] - 1) * 100);
  const COL = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)'];

  function overlays(sp, d) {
    const c = d.map(k => k.c), out = [];
    (sp.ov || []).forEach(s => {
      const m = /^([a-z]+)(\d*)$/.exec(s), n = +m[2], col = COL[out.length % 4];
      if (m[1] === 'sma') out.push({ n: 'SMA ' + n, v: sma(c, n), col });
      if (m[1] === 'ema') out.push({ n: 'EMA ' + n, v: ema(c, n), col });
      if (m[1] === 'vwap') out.push({ n: 'VWAP', v: vwap(d), col });
      if (m[1] === 'bb') { const b = bb(c, n || 20, sp.sd || 2); out.push({ n: 'Upper / Lower Band', v: b.u, col: COL[0], v2: b.l }, { n: 'Middle Band (SMA ' + (n || 20) + ')', v: b.m, col: COL[1] }); }
    });
    return out;
  }
  function fmt(v, R) { return v.toLocaleString('en-US', { minimumFractionDigits: R < .5 ? 4 : R < 60 ? 1 : 0, maximumFractionDigits: R < .5 ? 4 : R < 60 ? 1 : 0 }); }

  /* Draws into el; returns scales so that games can read clicks. */
  function draw(el, sp, first) {
    const d = sp.data || gen(sp), n = sp.n || 6, W = Math.max(280, el.clientWidth), sub = sp.sub, H = sp.h || (W < 520 ? 270 : 350), sH = sub ? H * .3 : 0;
    const L = 8, Rm = 58, T = 26, B = 14, pH = H - sH - T - B, N = d.length + (sp.pad || 0);
    const ov = overlays(sp, d);
    let lo = Math.min(...d.map(k => k.l)), hi = Math.max(...d.map(k => k.h));
    [...(sp.hl || []).map(x => x[0]), ...(sp.zn || []).flatMap(x => [x[0], x[1]])].forEach(v => { lo = Math.min(lo, v); hi = Math.max(hi, v); });
    ov.forEach(o => [...o.v, ...(o.v2 || [])].forEach(v => { if (v != null) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }));
    let fibs = [];
    const pv = i => { const k = d[pi(i, n)], q = sp.p, up = q[i] >= (q[i - 1] ?? q[i + 1]) && q[i] >= (q[i + 1] ?? q[i - 1]); return { i: pi(i, n), up, y: up ? k.h : k.l }; };
    if (sp.fib) { const a = pv(sp.fib[0]), b = pv(sp.fib[1]); fibs = [0, .236, .382, .5, .618, .786, 1].map(f => [b.y + (a.y - b.y) * f, f, a.i]); }
    if (sp.ext) { const [a, b, c] = sp.ext.map(pv); fibs = [0, .618, 1, 1.272, 1.618].map(f => [c.y + (b.y - a.y) * f, f, c.i]); }
    fibs.forEach(f => { lo = Math.min(lo, f[0]); hi = Math.max(hi, f[0]); });
    const R = hi - lo || 1; const up = (sp.mk || []).some(q => q[2] !== 'down'), dn = (sp.mk || []).some(q => q[2] === 'down'); lo -= R * (up ? .17 : .03); hi += R * (dn ? .13 : .03);
    const cw = (W - L - Rm) / N, x = i => L + (i + .5) * cw, y = v => T + (hi - v) / (hi - lo) * pH;
    let s = '';
    for (let i = 0; i < 5; i++) { const v = lo + (hi - lo) * (i + .5) / 5, Y = y(v); s += `<line x1="${L}" x2="${W - Rm}" y1="${Y}" y2="${Y}" stroke="var(--grid)"/><text x="${W - Rm + 8}" y="${Y + 4}">${fmt(v, R)}</text>`; }
    let top = '';
    const label = (X, Y, t, anchor = 'start', col) => top += `<text class="t" x="${X}" y="${Y}" text-anchor="${anchor}"${col ? ` style="fill:${col}"` : ''}>${t}</text>`;
    (sp.zn || []).forEach(z => { const c = z[3] || 'var(--c1)'; s += `<rect x="${L}" width="${W - L - Rm}" y="${y(Math.max(z[0], z[1]))}" height="${Math.abs(y(z[0]) - y(z[1]))}" fill="${c}" opacity=".2"/>`; if (z[2]) label(L + 6, y(Math.max(z[0], z[1])) - 5, z[2]); });
    if (sp.vp) {
      const bins = 18, a = Array(bins).fill(0); d.forEach(k => { const lo2 = Math.floor((k.l - lo) / (hi - lo) * bins), h2 = Math.floor((k.h - lo) / (hi - lo) * bins); for (let b = lo2; b <= h2; b++) a[Math.min(bins - 1, Math.max(0, b))] += k.v / (h2 - lo2 + 1); });
      const mx = Math.max(...a), poc = a.indexOf(mx), tot = a.reduce((q, w) => q + w, 0); let u = poc, w = poc, acc = mx;
      while (acc < tot * .7 && (u < bins - 1 || w > 0)) { const U = a[u + 1] ?? -1, D = a[w - 1] ?? -1; if (U >= D) acc += a[++u]; else acc += a[--w]; }
      const bh = pH / bins, mw = (W - L - Rm) * .3;
      a.forEach((v, b) => { const Y = T + pH - (b + 1) * bh; s += `<rect x="${W - Rm - v / mx * mw}" y="${Y + 1}" width="${v / mx * mw}" height="${bh - 2}" fill="${b === poc ? 'var(--c2)' : 'var(--c1)'}" opacity="${b === poc ? .85 : b >= w && b <= u ? .5 : .22}"/>`; });
      const py = T + pH - (poc + .5) * bh; label(L + 6, py - 6, 'POC'); s += `<line x1="${L}" x2="${W - Rm}" y1="${py}" y2="${py}" stroke="var(--c2)" stroke-dasharray="5 4"/>`;
      label(L + 6, T + pH - (u + 1) * bh - 4, 'VAH'); label(L + 6, T + pH - w * bh + 14, 'VAL');
      [T + pH - (u + 1) * bh, T + pH - w * bh].forEach(Y => s += `<line x1="${L}" x2="${W - Rm}" y1="${Y}" y2="${Y}" stroke="var(--c1)" stroke-dasharray="2 4"/>`);
    }
    // candles
    const bw = Math.max(1.2, Math.min(16, cw * .66)), st = sp.style || 'candle', dl = Math.min(40, 1100 / d.length);
    if (st === 'line') s += `<path d="${d.map((k, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(k.c).toFixed(1)).join('')}" fill="none" stroke="var(--c1)" stroke-width="2"/>`;
    else d.forEach((k, i) => {
      const u = k.c >= k.o, c = u ? 'var(--up)' : 'var(--down)', X = x(i); let g = `<line x1="${X}" x2="${X}" y1="${y(k.h)}" y2="${y(k.l)}" stroke="${c}" stroke-width="${st === 'bar' ? 2 : 1.3}"/>`;
      if (st === 'bar') g += `<path d="M${X - bw / 2} ${y(k.o)}H${X}M${X} ${y(k.c)}H${X + bw / 2}" stroke="${c}" stroke-width="2"/>`;
      else g += `<rect x="${X - bw / 2}" width="${bw}" y="${y(Math.max(k.o, k.c))}" height="${Math.max(1.2, Math.abs(y(k.o) - y(k.c)))}" fill="${c}" rx="${Math.min(1.5, bw / 5)}"/>`;
      s += `<g class="cd" style="animation-delay:${(i * dl) | 0}ms">${g}</g>`;
    });
    const path = (v, Y) => { let o = '', pen = 0; v.forEach((q, i) => { if (q == null) return void (pen = 0); o += (pen ? 'L' : 'M') + x(i).toFixed(1) + ' ' + Y(q).toFixed(1); pen = 1; }); return o; };
    ov.forEach(o => [o.v, o.v2].forEach(v => { if (v) s += `<path d="${path(v, y)}" fill="none" stroke="${o.col}" stroke-width="2"/>`; }));
    (sp.hl || []).forEach(h => { const c = h[2] || 'var(--c1)'; s += `<line x1="${L}" x2="${W - Rm}" y1="${y(h[0])}" y2="${y(h[0])}" stroke="${c}" stroke-width="1.8" stroke-dasharray="7 4"/>`; if (h[1]) label(h[3] ? W - Rm - 6 : L + 6, y(h[0]) - 6, h[1], h[3] ? 'end' : 'start'); });
    fibs.forEach(f => { s += `<line x1="${x(f[2])}" x2="${W - Rm}" y1="${y(f[0])}" y2="${y(f[0])}" stroke="var(--c2)" stroke-width="1.3" opacity="${f[1] === .618 || f[1] === 1.618 ? 1 : .6}"/>`; label(W - Rm - 4, y(f[0]) - 3, (f[1] * 100).toFixed(1).replace('.0', '') + '%', 'end'); });
    (sp.tl || []).forEach(t => { const a = pv(t[0]), b = pv(t[1]), m = (b.y - a.y) / (b.i - a.i), e = Math.min(N - 1, t[3] != null ? pi(t[3], n) : N - 1), yE = a.y + m * (e - a.i); s += `<line x1="${x(a.i)}" y1="${y(a.y)}" x2="${x(e)}" y2="${y(yE)}" stroke="var(--c1)" stroke-width="2"/>`; if (t[2]) label(x((a.i + b.i) / 2), y(a.y + m * ((b.i - a.i) / 2)) + (a.up ? -14 : 32), t[2], 'middle'); });
    (sp.lb || []).forEach(q => { const p = pv(q[0]); label(Math.min(W - Rm - 14, Math.max(L + 16, x(p.i))), Math.min(T + pH + 12, Math.max(14, y(p.y) + (p.up ? -8 : 18))), q[1], 'middle', q[2]); });
    (sp.mk || []).forEach(q => { const k = d[q[0]], up = q[2] !== 'down', Y = up ? y(k.l) + 8 : y(k.h) - 8, X = x(q[0]), z = up ? 1 : -1; top += `<path d="M${X} ${Y}l5 ${8 * z}h-10z" fill="var(--c2)"/>`; label(Math.min(W - Rm - 40, Math.max(L + 40, X)), Y + (up ? 24 : -14), q[1], 'middle'); });
    // sub panel
    let leg = ov.map(o => [o.n, o.col]);
    if (sub) {
      const c = d.map(k => k.c), y0 = H - sH + 6, h0 = sH - 14, P = sp.per;
      const scale = (a, b) => v => y0 + (b - v) / ((b - a) || 1) * h0;
      s += `<line x1="0" x2="${W}" y1="${y0 - 8}" y2="${y0 - 8}" stroke="var(--line)"/>`;
      const line = (v, Y, col) => s += `<path d="${path(v, Y)}" fill="none" stroke="${col}" stroke-width="2"/>`;
      if (sub === 'rsi') { const Y = scale(0, 100), q = P || 14; [70, 50, 30].forEach(v => { s += `<line x1="${L}" x2="${W - Rm}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--mute)" stroke-dasharray="3 4" opacity="${v === 50 ? .3 : .7}"/>`; if (v !== 50) s += `<text x="${W - Rm + 8}" y="${Y(v) + 4}">${v}</text>`; }); line(rsi(c, q), Y, COL[2]); leg.push(['RSI ' + q, COL[2]]); }
      if (sub === 'macd') { const m = macd(c), a = Math.max(...[...m.m, ...m.sg].filter(v => v != null).map(Math.abs)), Y = scale(-a, a); m.h.forEach((v, i) => { if (v != null) s += `<rect x="${x(i) - bw / 2}" width="${bw}" y="${Math.min(Y(0), Y(v))}" height="${Math.abs(Y(0) - Y(v))}" fill="${v >= 0 ? 'var(--up)' : 'var(--down)'}" opacity=".5"/>`; }); line(m.m, Y, COL[0]); line(m.sg, Y, COL[1]); s += `<text x="${W - Rm + 8}" y="${Y(0) + 4}">0</text>`; leg.push(['MACD', COL[0]], ['Signal', COL[1]]); }
      if (sub === 'atr') { const a = atr(d, P || 14), f = a.filter(v => v != null), m = Math.max(...f), Y = scale(0, m); line(a, Y, COL[3]); s += `<text x="${W - Rm + 8}" y="${Y(m) + 10}">${m.toFixed(1)}</text>`; leg.push(['ATR ' + (P || 14), COL[3]]); }
      if (sub === 'mom') { const a = mom(c, P || 10), m = Math.max(...a.filter(v => v != null).map(Math.abs)), Y = scale(-m, m); s += `<line x1="${L}" x2="${W - Rm}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--mute)" stroke-dasharray="3 4"/><text x="${W - Rm + 8}" y="${Y(0) + 4}">0</text>`; line(a, Y, COL[2]); leg.push(['Momentum / ROC ' + (P || 10), COL[2]]); }
      if (sub === 'vol') { const m = Math.max(...d.map(k => k.v)), Y = scale(0, m); d.forEach((k, i) => s += `<rect x="${x(i) - bw / 2}" width="${bw}" y="${Y(k.v)}" height="${Y(0) - Y(k.v)}" fill="${k.c >= k.o ? 'var(--up)' : 'var(--down)'}" opacity=".7"/>`); leg.push(['Volume', 'var(--mute)']); }
    }
    el.classList.toggle('anim', !!first);
    el.innerHTML = `<div class="leg">${leg.map(l => `<span><i style="background:${l[1]}"></i>${l[0]}</span>`).join('')}<span class="ro"></span></div><svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${sp.alt || 'Sample price chart'}">${s}<line class="cx" y1="${T}" y2="${H}" stroke="var(--mute)" stroke-dasharray="3 3" hidden style="display:none"/>${top}</svg>`;
    const svg = el.querySelector('svg'), ro = el.querySelector('.ro'), cx = el.querySelector('.cx');
    const at = e => { const b = svg.getBoundingClientRect(); return { i: Math.max(0, Math.min(d.length - 1, Math.floor(((e.clientX - b.left) * W / b.width - L) / cw))), p: hi - ((e.clientY - b.top) * H / b.height - T) / pH * (hi - lo) }; };
    svg.onpointermove = e => { const { i } = at(e), k = d[i]; cx.style.display = ''; cx.removeAttribute('hidden'); cx.setAttribute('x1', x(i)); cx.setAttribute('x2', x(i)); ro.textContent = st === 'line' ? 'C ' + fmt(k.c, R) : `O ${fmt(k.o, R)}  H ${fmt(k.h, R)}  L ${fmt(k.l, R)}  C ${fmt(k.c, R)}`; };
    svg.onpointerleave = () => { cx.style.display = 'none'; ro.textContent = ''; };
    return { d, svg, at, x, y, lo, hi, W, H };
  }

  /* Mounts a chart that redraws when its width changes. onDraw receives the scales. */
  const seen = new Map();
  const ro = new ResizeObserver(es => es.forEach(e => { const m = seen.get(e.target); if (!m) return; if (!e.target.isConnected) { ro.unobserve(e.target); seen.delete(e.target); return; } const w = e.target.clientWidth; if (w && w !== m.w) { m.w = w; m.go(); } }));
  function mount(el, sp, onDraw) {
    el.classList.add('chart');
    const m = { w: el.clientWidth, go: f => { const a = draw(el, sp, f); onDraw && onDraw(a); } };
    seen.set(el, m); m.go(true); ro.observe(el);
    return { set(o) { Object.assign(sp, o); m.go(); }, sp };
  }

  function anatomy(kind) {
    const one = (X, up) => { const c = up ? 'var(--up)' : 'var(--down)', t = (y, s) => `<text class="t" x="${X + 44}" y="${y}">${s}</text><line x1="${X + 6}" x2="${X + 38}" y1="${y - 4}" y2="${y - 4}" stroke="var(--mute)" stroke-dasharray="2 3"/>`; return `<line x1="${X}" x2="${X}" y1="30" y2="250" stroke="${c}" stroke-width="3"/><rect x="${X - 24}" y="85" width="48" height="110" rx="3" fill="${c}"/>` + t(35, 'High') + t(62, 'Upper Wick').replace(/<line.*/, '') + `<line x1="${X + 26}" x2="${X + 38}" y1="85" y2="85" stroke="var(--mute)"/><line x1="${X + 26}" x2="${X + 38}" y1="195" y2="195" stroke="var(--mute)"/><text class="t" x="${X + 44}" y="90">${up ? 'Close' : 'Open'}</text><text class="t" x="${X + 44}" y="144">Body</text><text class="t" x="${X + 44}" y="200">${up ? 'Open' : 'Close'}</text><text class="t" x="${X + 44}" y="228">Lower Wick</text>` + t(254, 'Low') + `<text class="t" x="${X}" y="284" text-anchor="middle">${up ? 'Bullish' : 'Bearish'}</text>`; };
    const both = !kind || kind === 'both';
    return `<svg viewBox="0 0 ${both ? 360 : 220} 296" style="max-height:330px" role="img" aria-label="Candle anatomy">${both ? one(60, true) + one(240, false) : one(80, kind === 'bull')}</svg>`;
  }
  return { rng, gen, pi, draw, mount, anatomy, sma, ema, rsi, atr, bb, fmt };
})();
