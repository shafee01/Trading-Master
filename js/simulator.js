/* Practice simulator: simulated gold prices, no real market data, no real orders.
   Candles are bid prices. Buys open at ask (bid + spread) and close at bid. If SL and TP
   both fall inside one candle, SL is assumed to be hit first. */
const Sim = (() => {
  const LEV = 100, OZ = 100, SP = .3, STOP = 50;
  let X = null;
  function fresh() {
    const r = Ch.rng(Math.random() * 1e9 | 0), d = []; let c = 4000, dr = 0;
    for (let i = 0; i < 600; i++) { if (i % 25 === 0) dr = (r() - .5) * 1.6; const o = c; c = o + dr + (r() - .5) * 9; d.push({ o, c, h: Math.max(o, c) + r() * 3, l: Math.min(o, c) - r() * 3, v: 1 }); }
    d.forEach(k => 'ohlc'.split('').forEach(q => k[q] = Math.round(k[q] * 100) / 100));
    return { d, i: 60, bal: 10000, pos: [], log: [], id: 1 };
  }
  const bid = () => X.d[X.i].c, ask = () => bid() + SP;
  const pl = (p, b = bid()) => (p.buy ? b - p.at : p.at - (b + SP)) * OZ * p.lot;
  const open = () => X.pos.filter(p => p.on), acct = () => { const fl = open().reduce((a, p) => a + pl(p), 0), um = open().reduce((a, p) => a + p.at * OZ * p.lot / LEV, 0), eq = X.bal + fl; return { fl, um, eq, free: eq - um, lvl: um ? eq / um * 100 : null }; };
  function close(p, b, why) { const v = pl(p, b); X.bal += v; X.pos = X.pos.filter(q => q !== p); X.log.unshift({ ...p, v, why }); }
  function tick() {
    if (X.i >= X.d.length - 1) return false;
    const k = X.d[++X.i];
    for (const p of [...X.pos]) {
      if (!p.on) { // pending
        const lo = k.l + (p.buy ? SP : 0), hi = k.h + (p.buy ? SP : 0), o = k.o + (p.buy ? SP : 0), down = p.type === 'limit' ? p.buy : !p.buy;
        if (down ? lo <= p.px : hi >= p.px) { p.at = down ? Math.min(o, p.px) : Math.max(o, p.px); if (p.at * OZ * p.lot / LEV > acct().free) { X.pos = X.pos.filter(q => q !== p); X.log.unshift({ ...p, v: 0, why: 'No margin' }); } else p.on = true; }
        continue;
      }
      const f = p.buy ? 0 : SP, wo = k.o + f, lo = k.l + f, hi = k.h + f;
      if (p.sl && (p.buy ? lo <= p.sl : hi >= p.sl)) close(p, (p.buy ? Math.min(wo, p.sl) : Math.max(wo, p.sl)) - f, 'Stop Loss');
      else if (p.tp && (p.buy ? hi >= p.tp : lo <= p.tp)) close(p, (p.buy ? Math.max(wo, p.tp) : Math.min(wo, p.tp)) - f, 'Take Profit');
    }
    while (open().length && acct().lvl <= STOP) close(open().sort((a, b) => pl(a) - pl(b))[0], bid(), 'Stop Out');
    return true;
  }
  const m$ = v => (v < 0 ? '-$' : '$') + Math.abs(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  let timer = null;
  function mount(el, sp) {
    X = X || fresh(); clearInterval(timer); timer = null;
    el.innerHTML = `${sp.t ? `<p class="ask">${T(sp.t)}</p>` : ''}<p class="mute">${T(['ഇത് പരിശീലനത്തിനുള്ള കൃത്രിമ വിലയാണ്, യഥാർത്ഥ മാർക്കറ്റ് അല്ല. Leverage 1:100, Spread 0.30.', 'Prices here are simulated for practice, not the real market. Leverage 1:100, spread 0.30.'])}</p>
      <div class="gc"></div>
      <div class="row" style="margin:12px 0"><button class="btn p" data-a="next">${u(['അടുത്ത കാൻഡിൽ', 'Next candle'])}</button><button class="btn" data-a="play">${u(['ഓടിക്കുക', 'Play'])}</button><button class="btn" data-a="reset">${u(['പുതുതായി തുടങ്ങുക', 'Start over'])}</button><span class="score">Bid <b class="bid"></b> &nbsp; Ask <b class="askp"></b></span></div>
      <div class="fields"><label>Order<select id="s-type"><option value="market">Market</option><option value="limit">Limit</option><option value="stop">Stop</option></select></label><label>Lots<input id="s-lot" type="number" step="0.01" min="0.01" max="50" value="0.10"></label><label class="px" hidden>${u(['ഓർഡർ വില', 'Order price'])}<input id="s-px" type="number" step="0.01"></label><label>Stop Loss<input id="s-sl" type="number" step="0.01"></label><label>Take Profit<input id="s-tp" type="number" step="0.01"></label></div>
      <div class="row" style="margin-top:12px"><button class="btn p" data-a="buy">Buy</button><button class="btn" data-a="sell" style="background:#C62F2F;border-color:#C62F2F;color:#fff">Sell</button></div><p class="fb" aria-live="polite"></p>
      <div class="outs"></div><div id="pos" class="scroll"></div>`;
    const $ = s => el.querySelector(s), view = () => X.d.slice(X.i - 59, X.i + 1);
    const lines = () => X.pos.flatMap(p => [[p.on ? p.at : p.px, `${p.buy ? 'Buy' : 'Sell'} ${p.on ? '' : p.type + ' '}${p.lot}`, 'var(--c1)'], ...(p.sl ? [[p.sl, 'SL', 'var(--down)', 1]] : []), ...(p.tp ? [[p.tp, 'TP', 'var(--up)', 1]] : [])]);
    const ch = Ch.mount($('.gc'), { data: view(), p: [], pad: 3, hl: lines() });
    const paint = () => {
      ch.set({ data: view(), hl: lines() }); $('.bid').textContent = bid().toFixed(2); $('.askp').textContent = ask().toFixed(2);
      const a = acct(); $('.outs').innerHTML = [['Balance', m$(X.bal)], ['Equity', m$(a.eq), a.fl < 0 ? 'b' : a.fl > 0 ? 'g' : ''], ['Used margin', m$(a.um)], ['Free margin', m$(a.free), a.free < 0 ? 'b' : ''], ['Margin level', a.lvl ? a.lvl.toFixed(0) + '%' : '-', a.lvl && a.lvl <= 100 ? 'b' : '']].map(o => `<div><span>${o[0]}</span><b class="${o[2] || ''}">${o[1]}</b></div>`).join('');
      const row = (p, v, end) => `<tr><td>${p.buy ? 'Buy' : 'Sell'} ${p.lot}</td><td>${(p.on ? p.at : p.px).toFixed(2)}</td><td class="${v < 0 ? 'b' : v > 0 ? 'g' : ''}">${p.on ? m$(v) : 'Pending'}</td><td>${end}</td></tr>`;
      $('#pos').innerHTML = X.pos.length + X.log.length ? `<table style="margin-top:14px"><thead><tr><th>Trade</th><th>Price</th><th>P/L</th><th></th></tr></thead><tbody>${X.pos.map(p => row(p, p.on ? pl(p) : 0, `<button class="btn" data-c="${p.id}">${u(p.on ? ['ക്ലോസ്', 'Close'] : ['റദ്ദാക്കുക', 'Cancel'])}</button>`)).join('')}${X.log.slice(0, 8).map(p => row(p, p.v, p.why)).join('')}</tbody></table>` : '';
    };
    const say = (ok, t) => { $('.fb').className = 'fb ' + (ok ? 'g' : 'b'); $('.fb').innerHTML = T(t); };
    const stop = () => { clearInterval(timer); timer = null; const b = $('[data-a=play]'); if (b) b.textContent = u(['ഓടിക്കുക', 'Play']); };
    function order(buy) {
      const type = $('#s-type').value, lot = Math.round(+$('#s-lot').value * 100) / 100, n = id => { const v = parseFloat($(id).value); return v > 0 ? v : null; }, sl = n('#s-sl'), tp = n('#s-tp'), now = buy ? ask() : bid(), px = type === 'market' ? now : n('#s-px');
      if (!(lot >= .01)) return say(0, ['കുറഞ്ഞത് 0.01 Lot വേണം.', 'The minimum is 0.01 lots.']);
      if (!px) return say(0, ['ഓർഡർ വില നൽകുക.', 'Enter an order price.']);
      if (type === 'limit' && (buy ? px >= now : px <= now)) return say(0, buy ? ['Buy Limit ഇപ്പോഴത്തെ വിലയ്ക്ക് **താഴെ** വേണം.', 'A buy limit must be **below** the current price.'] : ['Sell Limit ഇപ്പോഴത്തെ വിലയ്ക്ക് **മുകളിൽ** വേണം.', 'A sell limit must be **above** the current price.']);
      if (type === 'stop' && (buy ? px <= now : px >= now)) return say(0, buy ? ['Buy Stop ഇപ്പോഴത്തെ വിലയ്ക്ക് **മുകളിൽ** വേണം.', 'A buy stop must be **above** the current price.'] : ['Sell Stop ഇപ്പോഴത്തെ വിലയ്ക്ക് **താഴെ** വേണം.', 'A sell stop must be **below** the current price.']);
      if (sl && (buy ? sl >= px : sl <= px)) return say(0, buy ? ['Buy ട്രേഡിന്റെ Stop Loss എൻട്രിക്ക് താഴെ വേണം.', 'The stop loss of a buy goes below entry.'] : ['Sell ട്രേഡിന്റെ Stop Loss എൻട്രിക്ക് മുകളിൽ വേണം.', 'The stop loss of a sell goes above entry.']);
      if (tp && (buy ? tp <= px : tp >= px)) return say(0, buy ? ['Buy ട്രേഡിന്റെ Take Profit എൻട്രിക്ക് മുകളിൽ വേണം.', 'The take profit of a buy goes above entry.'] : ['Sell ട്രേഡിന്റെ Take Profit എൻട്രിക്ക് താഴെ വേണം.', 'The take profit of a sell goes below entry.']);
      if (px * OZ * lot / LEV > acct().free) return say(0, ['ഇത്രയും Lot-ന് മതിയായ Free Margin ഇല്ല.', 'There is not enough free margin for this size.']);
      X.pos.push({ id: X.id++, buy, type, lot, px, at: px, sl, tp, on: type === 'market' }); $('#s-sl').value = $('#s-tp').value = '';
      const risk = sl ? Math.abs(px - sl) * OZ * lot : 0;
      sl ? say(1, [`ഓർഡർ നൽകി. റിസ്ക് ${m$(risk)}, അക്കൗണ്ടിന്റെ ${(risk / X.bal * 100).toFixed(1)}%.`, `Order placed. Risk is ${m$(risk)}, ${(risk / X.bal * 100).toFixed(1)}% of the account.`]) : say(0, ['ഓർഡർ നൽകി, പക്ഷേ **Stop Loss ഇല്ല**. നഷ്ടത്തിന് പരിധിയില്ല.', 'Order placed, but with **no stop loss**. The loss has no set limit.']); paint();
    }
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a;
      if (b.dataset.c) { const p = X.pos.find(q => q.id === +b.dataset.c); if (p) { p.on ? close(p, bid(), 'Closed') : X.pos = X.pos.filter(q => q !== p); paint(); } }
      if (a === 'next') { stop(); if (!tick()) say(0, ['ഡാറ്റ തീർന്നു. പുതുതായി തുടങ്ങുക.', 'End of data. Start over.']); paint(); }
      if (a === 'play') { if (timer) stop(); else { b.textContent = u(['നിർത്തുക', 'Pause']); timer = setInterval(() => { if (!el.isConnected || !tick()) return stop(); paint(); }, 600); } }
      if (a === 'reset') { stop(); X = fresh(); $('.fb').textContent = ''; paint(); }
      if (a === 'buy' || a === 'sell') order(a === 'buy');
    };
    $('#s-type').onchange = e => { $('.px').hidden = e.target.value === 'market'; if (!$('#s-px').value) $('#s-px').value = bid().toFixed(2); };
    paint();
  }
  return { mount };
})();
