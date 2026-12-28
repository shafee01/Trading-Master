A.add(2, 'sideways', ['സൈഡ്‌വേസ് മാർക്കറ്റ്', 'Sideways Market'], {
  x: ['വില വ്യക്തമായ ദിശയില്ലാതെ ഒരു മുകൾനിലയ്ക്കും താഴ്നിലയ്ക്കും ഇടയിൽ നീങ്ങുന്നതാണ് **Sideways Market** അഥവാ **Range**.\nഏകദേശം ഒരേ High, ഒരേ Low. മുകളിൽ Resistance, താഴെ Support. വാങ്ങുന്നവരും വിൽക്കുന്നവരും തുല്യശക്തരാണ്.\nRange-ന്റെ അരികുകളിൽ മാത്രം ട്രേഡ് പരിഗണിക്കുക, നടുവിൽ ഒഴിവാക്കുക. ട്രെൻഡിൽ നന്നായി പ്രവർത്തിക്കുന്ന Moving Average പോലുള്ളവ Range-ൽ ധാരാളം തെറ്റായ സൂചന തരും.',
    'A **sideways market**, or **range**, has no clear direction. Price moves between an upper and a lower level.\nHighs are roughly equal and so are lows, with resistance above and support below. Buyers and sellers are evenly matched.\nConsider trades only at the edges and avoid the middle. Trend tools such as moving averages give many false signals in a range.'],
  d: { p: [104, 110, 100, 110, 100, 110, 100, 106], n: 6, s: 33, hl: [[110.4, 'Resistance', 'var(--down)'], [99.6, 'Support', 'var(--up)']] },
  e: ['ഗോൾഡ് മൂന്നു ദിവസമായി 3980-നും 4010-നും ഇടയിൽ. 3995 (നടുവ്)-ൽ വാങ്ങിയാൽ ലക്ഷ്യവും റിസ്കും ഒരുപോലെ, അവ്യക്തം. 3982-ന് അടുത്ത് വാങ്ങിയാൽ SL ചെറുത്, ലക്ഷ്യം വലുത്.', 'Gold has spent three days between 3980 and 4010. A buy at 3995, in the middle, has equal risk and target. A buy near 3982 has a small stop and a larger target.'],
  k: [['Range', 'വില രണ്ടു നിലകൾക്കിടയിൽ കുടുങ്ങിയ അവസ്ഥ.', 'Price held between two levels.'], ['Range High / Low', 'Range-ന്റെ മുകളറ്റവും താഴറ്റവും.', 'Upper and lower edge of the range.']],
  m: [['Range-ന്റെ നടുവിൽ ട്രേഡ് ചെയ്യുന്നത്.', 'Trading in the middle of the range.'], ['Range എന്നും നിലനിൽക്കുമെന്ന് കരുതി SL ഇടാത്തത്.', 'Skipping the SL because you think the range will last.']],
  ex: { k: 'spot', g: 'sr' },
  s: ['ദിശയില്ലാത്ത മാർക്കറ്റ്. അരികിൽ ശ്രദ്ധിക്കുക, നടുവിൽ കാത്തിരിക്കുക.', 'A market with no direction. Watch the edges and wait in the middle.'],
  q: [[['Range-ൽ ട്രേഡ് പരിഗണിക്കാൻ നല്ല സ്ഥലം?', 'Where is a trade worth considering in a range?'], [['അരികുകളിൽ', 'At the edges'], ['കൃത്യം നടുവിൽ', 'Exactly in the middle'], ['എവിടെയും', 'Anywhere']], ['അരികിൽ SL ചെറുതും ലക്ഷ്യം വലുതുമാണ്.', 'At the edge the SL is small and the target larger.']],
    [['Sideways-ൽ High-കളും Low-കളും?', 'In a sideways market, highs and lows are'], [['ഏകദേശം തുല്യം', 'Roughly equal'], ['രണ്ടും ഉയരുന്നു', 'Both rising'], ['രണ്ടും താഴുന്നു', 'Both falling']], ['ദിശയില്ല എന്നർത്ഥം.', 'There is no direction.']]]
});

A.add(2, 'swing-points', ['സ്വിങ് ഹൈയും സ്വിങ് ലോയും', 'Swing High and Swing Low'], {
  x: ['വില തിരിഞ്ഞ സ്ഥലങ്ങളാണ് **Swing Points**. ഇരുവശത്തുമുള്ള കാൻഡിലുകളേക്കാൾ ഉയർന്ന High ഉള്ള കാൻഡിലാണ് **Swing High** (കൊടുമുടി). ഇരുവശത്തേക്കാളും താഴ്ന്ന Low ഉള്ളത് **Swing Low** (താഴ്‌വര).\nസാധാരണ ഇരുവശത്തും 2 മുതൽ 5 വരെ കാൻഡിലുകൾ താരതമ്യം ചെയ്യുന്നു. അതുകൊണ്ട് ഒരു Swing **സ്ഥിരീകരിക്കാൻ** പിന്നീടുള്ള കാൻഡിലുകൾ വരണം. ഉടനെ അറിയാൻ കഴിയില്ല.\nട്രെൻഡ്, Support/Resistance, Fibonacci, Stop Loss എന്നിവയ്ക്കെല്ലാം അടിസ്ഥാനം Swing Points ആണ്.\n**BOS (Break of Structure)**: മാർക്കറ്റിലെ പ്രധാനപ്പെട്ട Swing High അല്ലെങ്കിൽ Swing Low തകർക്കപ്പെടുന്നത്. നിലവിലുള്ള ട്രെൻഡ് തുടരാനുള്ള ഒരു സൂചനയായിരിക്കാം ഇത്, ഉറപ്പല്ല.',
    '**Swing points** are where price turned. A **swing high** is a candle whose high is above those on both sides (a peak). A **swing low** has a low below those on both sides (a valley).\nUsually 2 to 5 candles are compared on each side. So a swing is **confirmed** only after later candles form. You cannot know at once.\nSwing points are the basis for trend, support and resistance, Fibonacci and stop placement.\n**BOS (break of structure)**: price breaking an important swing high or swing low. It may suggest the current trend will continue, but it is not certain.'],
  d: { p: [102, 112, 104, 120, 110, 116], n: 7, s: 41, lb: [[1, 'Swing High'], [2, 'Swing Low'], [3, 'Swing High'], [4, 'Swing Low']], hl: [[112.4, 'BOS', 'var(--c1)', 1]] },
  e: ['High-കൾ: 4005, 4009, **4016**, 4011, 4007. നടുവിലെ 4016 ഇരുവശത്തുമുള്ള രണ്ടെണ്ണത്തേക്കാൾ ഉയർന്നത്, അതിനാൽ Swing High.', 'Highs: 4005, 4009, **4016**, 4011, 4007. The middle one is above two on each side, so it is a swing high.'],
  k: [['Swing High', 'ഇരുവശത്തേക്കാളും ഉയർന്ന കൊടുമുടി.', 'A peak higher than both sides.'], ['Swing Low', 'ഇരുവശത്തേക്കാളും താഴ്ന്ന താഴ്‌വര.', 'A valley lower than both sides.'], ['Market Structure', 'Swing High, Low എന്നിവ ചേർന്ന് ഉണ്ടാകുന്ന വിലഘടന.', 'The pattern made by swing highs and lows.'], ['BOS (Break of Structure)', 'പ്രധാന Swing High/Low തകർക്കപ്പെടുന്നത്.', 'A break of an important swing high or low.']],
  m: [['ഓരോ ചെറിയ കാൻഡിലിനെയും Swing ആയി അടയാളപ്പെടുത്തുന്നത്.', 'Marking every small candle as a swing.'], ['സ്ഥിരീകരണത്തിനു മുമ്പേ Swing ആയെന്ന് ഉറപ്പിക്കുന്നത്.', 'Assuming a swing before it is confirmed.']],
  ex: { k: 'spot', g: 'swing' },
  s: ['കൊടുമുടി Swing High, താഴ്‌വര Swing Low. സ്ഥിരീകരിക്കാൻ പിന്നീടുള്ള കാൻഡിലുകൾ വേണം.', 'A peak is a swing high, a valley a swing low. Later candles confirm it.'],
  q: [[['Swing High സ്ഥിരീകരിക്കുന്നത് എപ്പോൾ?', 'When is a swing high confirmed?'], [['വലതുവശത്ത് താഴ്ന്ന High-കൾ വന്ന ശേഷം', 'After lower highs form on its right'], ['High തൊട്ട ഉടനെ', 'As soon as the high is touched'], ['മാസാവസാനം', 'At month end']], ['അതുകൊണ്ട് ഇത് എപ്പോഴും അല്പം വൈകിയേ അറിയൂ.', 'So you always know a little late.']],
    [['BOS എന്നാൽ?', 'What is a BOS?'], [['പ്രധാന Swing High/Low തകർക്കപ്പെടുന്നത്', 'A break of an important swing high or low'], ['ബ്രോക്കറുടെ ഫീസ്', 'A broker fee'], ['ഒരു Indicator', 'An indicator']], ['Break of Structure.', 'Break of structure.']]]
});

A.add(2, 'higher-high', ['ഹയർ ഹൈ (HH)', 'Higher High'], {
  x: ['മുമ്പത്തെ Swing High-നേക്കാൾ **ഉയർന്ന** പുതിയ Swing High ആണ് **Higher High (HH)**.\nവാങ്ങുന്നവർക്ക് മുമ്പത്തെ തടസ്സം കടക്കാൻ കഴിഞ്ഞു എന്നാണ് അർത്ഥം. Uptrend-ന്റെ രണ്ടു തൂണുകളിൽ ഒന്നാണിത്, മറ്റേത് Higher Low.\nHH ഉണ്ടായ സ്ഥലം പലപ്പോഴും വാങ്ങാൻ മോശം സ്ഥലമാണ്, കാരണം അതിനു ശേഷം സാധാരണ Pullback വരും. HH ദിശ പറയുന്നു, എൻട്രി സ്ഥലമല്ല.',
    'A **higher high (HH)** is a new swing high **above** the previous one.\nIt means buyers managed to pass the earlier barrier. It is one of the two pillars of an uptrend, along with the higher low.\nAn HH is often a poor place to buy because a pullback usually follows. It tells you direction, not where to enter.'],
  d: { p: [100, 112, 106, 120, 113], n: 8, s: 43, lb: [[1, 'High'], [3, 'HH']], hl: [[112.4, '']] },
  e: ['ആദ്യ Swing High 4030, അടുത്തത് 4048. 4048 > 4030, അതിനാൽ HH.', 'The first swing high is 4030, the next is 4048. 4048 > 4030, so it is an HH.'],
  k: [['Higher High (HH)', 'മുമ്പത്തേക്കാൾ ഉയർന്ന Swing High.', 'A swing high above the previous one.'], ['Previous High', 'താരതമ്യം ചെയ്യുന്ന മുമ്പത്തെ High.', 'The earlier high you compare with.']],
  m: [['HH-യുടെ മുകളിൽ തന്നെ ആവേശത്തിൽ വാങ്ങുന്നത്.', 'Buying in excitement right at the HH.'], ['Wick മാത്രം മുകളിൽ പോയത് ശക്തമായ Breakout ആയി കാണുന്നത്.', 'Treating a wick above the high as a strong breakout.']],
  ex: { k: 'spot', g: 'label' },
  s: ['HH = മുമ്പത്തേക്കാൾ ഉയർന്ന കൊടുമുടി. ദിശയുടെ സൂചന, എൻട്രി സിഗ്നലല്ല.', 'HH is a higher peak. It shows direction and is not an entry signal.'],
  q: [[['Swing High-കൾ: 1.2050, 1.2090. രണ്ടാമത്തേത്?', 'Swing highs: 1.2050, 1.2090. The second is'], ['HH', 'LH', 'HL'], ['1.2090 കൂടുതൽ ഉയർന്നത്.', '1.2090 is higher.']],
    [['HH-നു ശേഷം സാധാരണ പ്രതീക്ഷിക്കാവുന്നത്?', 'What commonly follows an HH?'], [['ഒരു Pullback', 'A pullback'], ['നേരെ ഇരട്ടി വില', 'Price doubling at once'], ['മാർക്കറ്റ് അടയ്ക്കൽ', 'The market closing']], ['വില തരംഗങ്ങളായാണ് നീങ്ങുന്നത്.', 'Price moves in waves.']]]
});

A.add(2, 'higher-low', ['ഹയർ ലോ (HL)', 'Higher Low'], {
  x: ['മുമ്പത്തെ Swing Low-നേക്കാൾ **ഉയർന്ന** പുതിയ Swing Low ആണ് **Higher Low (HL)**.\nവാങ്ങുന്നവർ പഴയ താഴ്ന്ന വിലവരെ കാത്തുനിൽക്കാതെ നേരത്തേ വാങ്ങുന്നു. ഇത് ആവശ്യക്കാരുടെ ശക്തി കാണിക്കുന്നു.\nUptrend ട്രേഡർമാർ പലപ്പോഴും HL രൂപപ്പെടുന്നിടത്താണ് വാങ്ങാൻ നോക്കുന്നത്, Stop Loss ആ HL-ന് താഴെ. HL തകർന്നാൽ ആശയം തെറ്റി.',
    'A **higher low (HL)** is a new swing low **above** the previous one.\nBuyers step in early without waiting for the old low price, which shows strong demand.\nUptrend traders often look to buy where an HL forms, with the stop loss below it. If the HL breaks, the idea was wrong.'],
  d: { p: [100, 113, 106, 121, 112, 124], n: 7, s: 47, lb: [[2, 'HL'], [4, 'HL']], tl: [[2, 4, '']] },
  e: ['Low 4000, അടുത്ത Low 4015. HL. 4018-ൽ Buy, 4012-ൽ SL, ലക്ഷ്യം മുമ്പത്തെ High 4030: റിസ്ക് $6, ലക്ഷ്യം $12.', 'Low 4000, next low 4015, so an HL. Buy 4018, SL 4012, target the earlier high at 4030: $6 risk for $12.'],
  k: [['Higher Low (HL)', 'മുമ്പത്തേക്കാൾ ഉയർന്ന Swing Low.', 'A swing low above the previous one.'], ['Invalidation', 'ട്രേഡ് ആശയം തെറ്റെന്ന് തെളിയുന്ന വില.', 'The price that proves the idea wrong.']],
  m: [['HL ഉറപ്പാകും മുമ്പ്, വില വീണുകൊണ്ടിരിക്കുമ്പോൾ വാങ്ങുന്നത്.', 'Buying while price is still falling, before the HL is confirmed.'], ['SL കൃത്യം HL വിലയിൽ ഇടുന്നത്.', 'Putting the SL exactly on the HL price.']],
  ex: { k: 'spot', g: 'label' },
  s: ['HL = ഉയർന്ന താഴ്‌വര. ആവശ്യക്കാരുടെ ശക്തിയും SL-നുള്ള യുക്തിസഹമായ സ്ഥലവും.', 'HL is a higher valley. It shows demand and gives a logical place for the SL.'],
  q: [[['HL-ൽ വാങ്ങുമ്പോൾ SL സാധാരണ എവിടെ?', 'When buying at an HL, where does the SL usually go?'], [['HL-ന് അല്പം താഴെ', 'A little below the HL'], ['HH-ന് മുകളിൽ', 'Above the HH'], ['SL വേണ്ട', 'No SL needed']], ['HL തകർന്നാൽ ആശയം തെറ്റി.', 'If the HL breaks, the idea has failed.']],
    [['Swing Low-കൾ: 98, 103. രണ്ടാമത്തേത്?', 'Swing lows: 98, 103. The second is'], ['HL', 'LL', 'HH'], ['Low-നെ Low-നോട് താരതമ്യം ചെയ്യുക: 103 > 98.', 'Compare low with low: 103 > 98.']]]
});

A.add(2, 'lower-high', ['ലോവർ ഹൈ (LH)', 'Lower High'], {
  x: ['മുമ്പത്തെ Swing High-നേക്കാൾ **താഴ്ന്ന** പുതിയ Swing High ആണ് **Lower High (LH)**.\nവില പഴയ ഉയരത്തിൽ എത്തും മുമ്പേ വിൽക്കുന്നവർ ഇടപെട്ടു. Downtrend-ൽ ഇത് തുടർച്ചയായി കാണാം.\nUptrend-നു ശേഷം ആദ്യമായി LH വന്നാൽ വാങ്ങുന്നവർ തളരുന്നു എന്ന മുന്നറിയിപ്പാകാം. പിന്നാലെ മുമ്പത്തെ HL കൂടി തകർന്നാൽ ട്രെൻഡ് മാറാനുള്ള സാധ്യത കൂടും.',
    'A **lower high (LH)** is a new swing high **below** the previous one.\nSellers stepped in before price reached the old height. You see this repeatedly in a downtrend.\nThe first LH after an uptrend can warn that buyers are tiring. If the last HL then breaks, a change of trend becomes more likely.'],
  d: { p: [104, 122, 110, 117, 103], n: 8, s: 51, lb: [[1, 'High'], [3, 'LH']], tl: [[1, 3, '']] },
  e: ['High 4050, പിന്നീട് 4038 വരെ മാത്രം. LH. പന്ത് ഓരോ തവണ കുത്തുമ്പോഴും ഉയരം കുറയുന്നതുപോലെ.', 'High 4050, then only up to 4038: an LH. Like a ball that bounces a little lower each time.'],
  k: [['Lower High (LH)', 'മുമ്പത്തേക്കാൾ താഴ്ന്ന Swing High.', 'A swing high below the previous one.'], ['Trend Exhaustion', 'ട്രെൻഡിന്റെ ശക്തി തീരുന്ന അവസ്ഥ.', 'The trend running out of strength.']],
  m: [['ഒരു LH കണ്ട ഉടൻ വലിയ Uptrend അവസാനിച്ചെന്ന് ഉറപ്പിക്കുന്നത്.', 'Declaring a big uptrend over at the first LH.'], ['Sell ട്രേഡിന്റെ SL LH-ന് താഴെ ഇടുന്നത്.', 'Placing the SL of a sell below the LH.']],
  ex: { k: 'spot', g: 'label' },
  s: ['LH = താഴ്ന്ന കൊടുമുടി. വിൽക്കുന്നവരുടെ ശക്തിയുടെ സൂചന.', 'LH is a lower peak, a sign of selling strength.'],
  q: [[['Uptrend-നു ശേഷം ആദ്യ LH?', 'The first LH after an uptrend is'], [['ഒരു മുന്നറിയിപ്പ്, സ്ഥിരീകരണമല്ല', 'A warning, not confirmation'], ['ഉറപ്പായ Downtrend', 'A certain downtrend'], ['പുതിയ HH', 'A new HH']], ['HL തകരുന്നത് കൂടി നോക്കുക.', 'Also watch for the HL to break.']],
    [['LH-ൽ Sell എടുത്താൽ SL?', 'If you sell at an LH, the SL goes'], [['LH-ന് മുകളിൽ', 'Above the LH'], ['LL-ന് താഴെ', 'Below the LL'], ['എൻട്രിയിൽ', 'At entry']], ['LH കടന്നാൽ ആശയം തെറ്റി.', 'If price passes the LH, the idea is wrong.']]]
});

A.add(2, 'lower-low', ['ലോവർ ലോ (LL)', 'Lower Low'], {
  x: ['മുമ്പത്തെ Swing Low-നേക്കാൾ **താഴ്ന്ന** പുതിയ Swing Low ആണ് **Lower Low (LL)**.\nവിൽക്കുന്നവർ മുമ്പത്തെ താങ്ങ് തകർത്തു. LH-ഉം LL-ഉം ചേർന്നാൽ Downtrend.\nചിലപ്പോൾ വില പഴയ Low-നു താഴെ അല്പം പോയി Stop Loss-കൾ എടുത്ത ശേഷം പെട്ടെന്ന് തിരിച്ചു കയറും. ഇതിനെ **Liquidity Sweep** എന്ന് വിളിക്കുന്നു. അതിനാൽ Wick-നേക്കാൾ Close-ന് പ്രാധാന്യം നൽകുക.',
    'A **lower low (LL)** is a new swing low **below** the previous one.\nSellers broke the earlier support. LH plus LL makes a downtrend.\nSometimes price dips slightly below the old low, triggers stop losses and quickly recovers. This is called a **liquidity sweep**. So give more weight to the close than to the wick.'],
  d: { p: [122, 110, 116, 103, 109], n: 8, s: 53, lb: [[1, 'Low'], [3, 'LL']], hl: [[109.6, '']] },
  e: ['Low 4010, അടുത്ത Low 3996. LL. എന്നാൽ 4008 വരെ Wick പോയി 4013-ൽ ക്ലോസ് ചെയ്താൽ അത് Sweep ആകാം, വ്യക്തമായ LL അല്ല.', 'Low 4010, next low 3996: an LL. But if a wick reached 4008 and closed at 4013, it may be a sweep and not a clear LL.'],
  k: [['Lower Low (LL)', 'മുമ്പത്തേക്കാൾ താഴ്ന്ന Swing Low.', 'A swing low below the previous one.'], ['Liquidity Sweep', 'പഴയ High/Low അല്പം കടന്ന് Stop-കൾ എടുത്ത് തിരിയുന്ന നീക്കം.', 'A brief move past an old high or low that takes stops and turns.']],
  m: [['LL-ന്റെ അടിയിൽ തന്നെ Sell ചെയ്യുന്നത്. Pullback-നു കാത്തിരിക്കുക.', 'Selling right at the bottom of the LL. Wait for a pullback.'], ['ഓരോ Wick-നെയും LL എന്ന് അടയാളപ്പെടുത്തുന്നത്.', 'Marking every wick as an LL.']],
  ex: { k: 'spot', g: 'label' },
  s: ['LL = താഴ്ന്ന താഴ്‌വര. Close നോക്കി ഉറപ്പിക്കുക, Wick മാത്രം പോരാ.', 'LL is a lower valley. Confirm with a close, not just a wick.'],
  q: [[['LH + LL എന്നാൽ?', 'LH plus LL makes'], ['Downtrend', 'Uptrend', 'Range'], ['High-ഉം Low-ഉം താഴുന്നു.', 'Both highs and lows are falling.']],
    [['പഴയ Low അല്പം കടന്ന് ഉടൻ തിരിച്ചു കയറുന്നത്?', 'Price dips just past an old low and recovers at once. This is a'], ['Liquidity Sweep', 'Higher High', 'Margin Call'], ['അവിടെ കൂടിക്കിടന്ന Stop-കൾ എടുക്കപ്പെടുന്നു.', 'Stops gathered there get triggered.']]]
});

A.add(2, 'support', ['സപ്പോർട്ട്', 'Support'], {
  x: ['വില താഴേക്കു വരുമ്പോൾ വാങ്ങുന്നവർ ഇടപെട്ട് ഇറക്കം നിർത്താൻ സാധ്യതയുള്ള വിലമേഖലയാണ് **Support**. ഒരു **തറ** പോലെ.\nമുമ്പ് പലതവണ വില തിരിച്ചുകയറിയ സ്ഥലങ്ങൾ, പഴയ Swing Low-കൾ, 4000 പോലുള്ള വട്ടസംഖ്യകൾ എന്നിവ Support ആകാം.\nSupport ഒരു കൃത്യ വരയല്ല, ഒരു **മേഖല (Zone)** ആണ്. തകർന്നാൽ അത് പലപ്പോഴും Resistance ആയി മാറും (**Role Reversal**). ഒരുപാടു തവണ പരീക്ഷിക്കപ്പെടുമ്പോൾ അത് ദുർബലമാകാനും സാധ്യതയുണ്ട്.',
    '**Support** is a price area where buyers may step in and halt a fall. It acts like a **floor**.\nPlaces where price turned up several times, old swing lows and round numbers such as 4000 can be support.\nSupport is a **zone**, not an exact line. When broken it often becomes resistance (**role reversal**). Being tested many times can also weaken it.'],
  d: { p: [110, 100, 109, 100.6, 108, 100.2, 112], n: 6, s: 57, zn: [[99.4, 101.4, 'Support Zone', 'var(--up)']] },
  e: ['ഗോൾഡ് 3980-3984 മേഖലയിൽ മൂന്നു തവണ വന്ന് മൂന്നു തവണയും $20-ലധികം കയറി. അടുത്ത തവണ ആ മേഖല ശ്രദ്ധിക്കാം. എന്നാൽ 3975-ൽ ക്ലോസ് ചെയ്താൽ Support തകർന്നു.', 'Gold came to 3980-3984 three times and rose over $20 each time, so the zone is worth watching. A close at 3975 would mean support has broken.'],
  k: [['Support', 'ഇറക്കം നിൽക്കാൻ സാധ്യതയുള്ള മേഖല.', 'Area where a fall may stop.'], ['Zone', 'ഒരു വരയ്ക്കു പകരം വിലകളുടെ ഒരു പരിധി.', 'A band of prices, not a single line.'], ['Role Reversal', 'തകർന്ന Support, Resistance ആകുന്നതും തിരിച്ചും.', 'Broken support turning into resistance, and vice versa.']],
  m: [['Support തൊട്ട ഉടനെ, സ്ഥിരീകരണമില്ലാതെ വാങ്ങുന്നത്.', 'Buying the moment support is touched, without confirmation.'], ['ചാർട്ട് നിറയെ വരകൾ വരയ്ക്കുന്നത്. പ്രധാനപ്പെട്ട 3-4 എണ്ണം മതി.', 'Filling the chart with lines. Three or four key ones are enough.']],
  ex: { k: 'spot', g: 'sr' },
  s: ['Support ഒരു തറയാണ്, പക്ഷേ തകരാത്ത തറയല്ല. മേഖലയായി കാണുക.', 'Support is a floor, but not an unbreakable one. Treat it as a zone.'],
  q: [[['Support തകർന്നാൽ അത് പലപ്പോഴും?', 'Broken support often becomes'], ['Resistance', ['കൂടുതൽ ശക്തമായ Support', 'Stronger support'], ['ഇല്ലാതാകും', 'Nothing at all']], ['ഇതാണ് Role Reversal.', 'This is role reversal.']],
    [['Support ഏറ്റവും നന്നായി കാണേണ്ടത്?', 'Support is best seen as'], [['ഒരു മേഖലയായി', 'A zone'], ['കൃത്യമായ ഒരു വിലയായി', 'One exact price'], ['ഒരു ഉറപ്പായി', 'A guarantee']], ['വില അല്പം മുകളിലോ താഴെയോ തിരിയാം.', 'Price may turn slightly above or below.']]]
});

A.add(2, 'resistance', ['റെസിസ്റ്റൻസ്', 'Resistance'], {
  x: ['വില മുകളിലേക്കു പോകുമ്പോൾ വിൽക്കുന്നവർ ഇടപെട്ട് കയറ്റം നിർത്താൻ സാധ്യതയുള്ള മേഖലയാണ് **Resistance**. ഒരു **മച്ച്** പോലെ.\nഎന്തുകൊണ്ട്? മുമ്പ് അവിടെ വാങ്ങി കുടുങ്ങിയവർ നഷ്ടമില്ലാതെ വിൽക്കാൻ കാത്തിരിക്കുന്നു, ലാഭമുള്ളവർ ലാഭമെടുക്കുന്നു, പുതിയ Sell ട്രേഡർമാർ കയറുന്നു.\nവലിയ Timeframe-ലെ (D1, W1) ലെവലുകൾക്ക് സാധാരണ കൂടുതൽ പ്രാധാന്യമുണ്ട്. Buy ട്രേഡിന്റെ TP തീരുമാനിക്കാൻ അടുത്ത Resistance ഉപകാരപ്പെടും.',
    '**Resistance** is an area where sellers may step in and halt a rise. It acts like a **ceiling**.\nWhy? People who bought there and got stuck wait to sell without a loss, those in profit cash in, and new sellers enter.\nLevels on larger timeframes (D1, W1) usually matter more. The next resistance is useful for choosing the TP of a buy.'],
  d: { p: [100, 110, 101, 109.5, 102, 110.2, 99], n: 6, s: 61, zn: [[108.8, 110.8, 'Resistance Zone', 'var(--down)']] },
  e: ['ഗോൾഡ് 4050-ൽ മൂന്നു തവണ തട്ടി തിരിച്ചിറങ്ങി. 4020-ൽ Buy ഉള്ളയാൾ TP 4048-ൽ വയ്ക്കാം, മച്ചിൽ തട്ടും മുമ്പ്.', 'Gold hit 4050 three times and fell back. A buyer from 4020 might set a TP at 4048, just before the ceiling.'],
  k: [['Resistance', 'കയറ്റം നിൽക്കാൻ സാധ്യതയുള്ള മേഖല.', 'Area where a rise may stop.'], ['Psychological Level', '4000, 1.1000 പോലെ ആളുകൾ ശ്രദ്ധിക്കുന്ന വട്ടസംഖ്യ.', 'A round number people watch, such as 4000 or 1.1000.']],
  m: [['Resistance-ന് തൊട്ടുതാഴെ Buy ചെയ്യുന്നത്. ലക്ഷ്യത്തിന് ഇടമില്ല.', 'Buying just under resistance, with no room to the target.'], ['ശക്തമായ Uptrend-ൽ എല്ലാ Resistance-ലും Sell ചെയ്യുന്നത്.', 'Selling every resistance in a strong uptrend.']],
  ex: { k: 'spot', g: 'sr' },
  s: ['Resistance ഒരു മച്ചാണ്. Buy ചെയ്യും മുമ്പ് മുകളിൽ എത്ര ഇടമുണ്ടെന്ന് നോക്കുക.', 'Resistance is a ceiling. Before you buy, check how much room is above.'],
  q: [[['Resistance-ൽ സാധാരണ കൂടുന്നത്?', 'What usually increases at resistance?'], [['വിൽപ്പന', 'Selling'], ['Leverage', 'Leverage'], ['Spread മാത്രം', 'Only the spread']], ['വിൽക്കുന്നവർ കയറ്റം തടയുന്നു.', 'Sellers block the rise.']],
    [['ഏത് Timeframe-ലെ ലെവലിനാണ് പൊതുവേ കൂടുതൽ പ്രാധാന്യം?', 'Levels on which timeframe usually matter more?'], ['D1', 'M1', 'M5'], ['കൂടുതൽ ആളുകളും പണവും ശ്രദ്ധിക്കുന്ന ലെവൽ.', 'More people and money watch them.']]]
});

A.add(2, 'trendlines', ['ട്രെൻഡ്‌ലൈൻ', 'Trendlines'], {
  x: ['Swing Points ബന്ധിപ്പിച്ച് ട്രെൻഡിന്റെ ചരിവ് കാണിക്കുന്ന വരയാണ് **Trendline**.\nUptrend-ൽ **Low-കൾ** (HL) ബന്ധിപ്പിച്ച് വിലയ്ക്ക് താഴെ വരയ്ക്കുക. Downtrend-ൽ **High-കൾ** (LH) ബന്ധിപ്പിച്ച് മുകളിൽ വരയ്ക്കുക. വരയ്ക്കാൻ രണ്ടു സ്പർശം മതി, **സ്ഥിരീകരിക്കാൻ മൂന്നാമത്തേത്** വേണം.\nവളരെ കുത്തനെയുള്ള വര വേഗം തകരും. ഒരു Trendline തകർന്നാൽ ട്രെൻഡ് തീർന്നു എന്നല്ല, വേഗം കുറഞ്ഞു എന്നാകാം. വ്യത്യസ്ത ആളുകൾ വ്യത്യസ്തമായി വരയ്ക്കും എന്ന പരിമിതിയുമുണ്ട്.',
    'A **trendline** joins swing points to show the slope of a trend.\nIn an uptrend, join the **lows** (HL) below price. In a downtrend, join the **highs** (LH) above it. Two touches draw it, but a **third confirms** it.\nVery steep lines break quickly. A broken trendline does not always end the trend; it may just be slowing. Another limit is that people draw them differently.'],
  d: { p: [100, 111, 105.5, 118, 111, 124, 116.5, 128], n: 6, s: 63, tl: [[2, 4, 'Trendline']] },
  e: ['HL-കൾ 4000 (തിങ്കൾ), 4010 (ചൊവ്വ). വര നീട്ടിയാൽ ബുധനാഴ്ച ഏകദേശം 4020. അവിടെ വില വന്ന് തിരിഞ്ഞാൽ മൂന്നാം സ്പർശം, വര കൂടുതൽ വിശ്വസനീയം.', 'Higher lows at 4000 (Monday) and 4010 (Tuesday). Extended, the line is near 4020 on Wednesday. If price turns there, that third touch makes the line more reliable.'],
  k: [['Trendline', 'Swing Points ബന്ധിപ്പിക്കുന്ന ചരിഞ്ഞ വര.', 'Sloping line joining swing points.'], ['Channel', 'സമാന്തരമായ രണ്ട് Trendline-കൾക്കിടയിലെ വിലനീക്കം.', 'Price moving between two parallel trendlines.'], ['Third Touch', 'വരയെ സ്ഥിരീകരിക്കുന്ന മൂന്നാമത്തെ സ്പർശം.', 'The third touch that confirms the line.']],
  m: [['ഇഷ്ടമുള്ള രീതിയിൽ വര ചേരാൻ കാൻഡിലുകളെ വെട്ടി വരയ്ക്കുന്നത്.', 'Forcing the line through candles so that it fits.'], ['Uptrend-ൽ High-കൾ ബന്ധിപ്പിച്ച് അതിനെ താങ്ങായി കരുതുന്നത്.', 'Joining the highs in an uptrend and treating it as support.']],
  ex: { k: 'sort', a: ['ഈ സാഹചര്യത്തിൽ വര എങ്ങനെ?', 'How would you draw or read the line?'], b: [['Low-കൾ ചേർത്ത്', 'Join lows'], ['High-കൾ ചേർത്ത്', 'Join highs']], i: [['Uptrend', 0], ['Downtrend', 1], [['HL, HL, HL', 'HL, HL, HL'], 0], [['LH, LH, LH', 'LH, LH, LH'], 1]] },
  s: ['Uptrend-ൽ താഴെ, Downtrend-ൽ മുകളിൽ. മൂന്നാം സ്പർശം സ്ഥിരീകരണം.', 'Below price in an uptrend, above it in a downtrend. The third touch confirms.'],
  q: [[['Trendline സ്ഥിരീകരിക്കാൻ കുറഞ്ഞത് എത്ര സ്പർശം?', 'How many touches confirm a trendline?'], ['3', '1', '2'], ['രണ്ടെണ്ണം വരയ്ക്കാൻ, മൂന്നാമത്തേത് സ്ഥിരീകരിക്കാൻ.', 'Two draw it, the third confirms it.']],
    [['Downtrend-ൽ ബന്ധിപ്പിക്കേണ്ടത്?', 'In a downtrend, join the'], ['Lower Highs', 'Higher Lows', ['Close വിലകൾ', 'Closing prices']], ['വര വിലയ്ക്ക് മുകളിൽ വരും.', 'The line sits above price.']]]
});

A.add(2, 'breakouts', ['ബ്രേക്ക്ഔട്ട്', 'Breakouts'], {
  x: ['Support, Resistance, Trendline അല്ലെങ്കിൽ Range-ന്റെ അതിർത്തി വില **ശക്തമായി കടക്കുന്നതാണ്** **Breakout**.\nവിശ്വാസ്യത കൂട്ടുന്ന കാര്യങ്ങൾ: ലെവലിനപ്പുറം **കാൻഡിൽ ക്ലോസ്**, വലിയ Body, കൂടിയ Volume, വലിയ Timeframe-ന്റെ ദിശയുമായി യോജിപ്പ്.\nഎൻട്രി രണ്ടു വിധം: ക്ലോസ് കഴിഞ്ഞ ഉടനെ (വേഗം, പക്ഷേ വില മോശമാകാം), അല്ലെങ്കിൽ **Retest**-നു കാത്തിരുന്ന് (നല്ല വില, പക്ഷേ അവസരം നഷ്ടപ്പെടാം). പല Breakout-കളും പരാജയപ്പെടും, അതിനാൽ SL നിർബന്ധം.',
    'A **breakout** is price **decisively crossing** support, resistance, a trendline or the edge of a range.\nThings that add confidence: a **candle close** beyond the level, a large body, higher volume and agreement with the larger timeframe.\nThere are two ways to enter: right after the close (quick, but the price may be poor) or on a **retest** (better price, but you may miss it). Many breakouts fail, so an SL is essential.'],
  d: { p: [102, 110, 103, 110, 104, 119], n: 6, s: 67, hl: [[110.4, 'Resistance']], mk: [[27, 'Breakout']], sub: 'vol', vb: { 26: 2, 27: 2.4, 28: 2 } },
  e: ['ഗോൾഡ് നാലു മണിക്കൂർ 4000-4010 Range-ൽ. H1 കാൻഡിൽ 4016-ൽ ക്ലോസ് ചെയ്തു, Volume ഇരട്ടി. Buy 4016, SL 4006 (Range-നുള്ളിൽ), TP 4036.', 'Gold ranges between 4000 and 4010 for four hours. An H1 candle closes at 4016 on double volume. Buy 4016, SL 4006 (back inside the range), TP 4036.'],
  k: [['Breakout', 'പ്രധാന ലെവൽ വില കടക്കുന്നത്.', 'Price crossing an important level.'], ['Candle Close Confirmation', 'ലെവലിനപ്പുറം കാൻഡിൽ ക്ലോസ് ചെയ്യുന്നത്.', 'A candle closing beyond the level.']],
  m: [['കാൻഡിൽ ക്ലോസ് ആകുംമുമ്പ് ചാടിക്കയറുന്നത്.', 'Jumping in before the candle closes.'], ['വില ഒരുപാട് ഓടിയ ശേഷം പിന്നാലെ കയറുന്നത്.', 'Entering after price has already run far.']],
  ex: { k: 'spot', g: 'break' },
  s: ['ലെവലിനപ്പുറം ക്ലോസ് + ശക്തി = മെച്ചപ്പെട്ട Breakout. SL ഇല്ലാതെ അരുത്.', 'A close beyond the level plus strength is a better breakout. Never without an SL.'],
  q: [[['Breakout-ന് ഏറ്റവും നല്ല സ്ഥിരീകരണം?', 'What best confirms a breakout?'], [['ലെവലിനപ്പുറം കാൻഡിൽ ക്ലോസ്', 'A candle close beyond the level'], ['Wick മാത്രം കടക്കൽ', 'Only a wick beyond it'], ['സുഹൃത്തിന്റെ സന്ദേശം', 'A friend\'s message']], ['Close അന്തിമ ഫലം കാണിക്കുന്നു.', 'The close shows the final result.']],
    [['Breakout സമയത്ത് Volume കൂടുന്നത്?', 'Rising volume on a breakout'], [['നീക്കത്തിന് പിന്തുണയുണ്ടെന്ന സൂചന', 'Suggests support for the move'], ['തീർച്ചയായും പരാജയം', 'Means certain failure'], ['അർത്ഥമില്ല', 'Means nothing']], ['കൂടുതൽ ആളുകൾ പങ്കെടുക്കുന്നു.', 'More people are taking part.']]]
});

A.add(2, 'false-breakouts', ['ഫോൾസ് ബ്രേക്ക്ഔട്ട്', 'False Breakouts'], {
  x: ['വില ഒരു ലെവൽ കടന്നെന്നു തോന്നിച്ച് ഉടൻ തിരിച്ചു വരുന്നതാണ് **False Breakout** അഥവാ **Fakeout**.\nഎന്തുകൊണ്ട്? ലെവലിന് തൊട്ടപ്പുറം ധാരാളം Stop Loss-കളും Buy Stop / Sell Stop ഓർഡറുകളും ഉണ്ടാകും. അവ നടന്നു കഴിഞ്ഞ് പുതിയ വാങ്ങലോ വിൽപ്പനയോ വന്നില്ലെങ്കിൽ നീക്കം നിലയ്ക്കും.\nസൂചനകൾ: ലെവലിനപ്പുറം നീണ്ട **Wick**, ക്ലോസ് അകത്ത്, കുറഞ്ഞ Volume, വലിയ ട്രെൻഡിനെതിരായ ദിശ. പൂർണമായി ഒഴിവാക്കാനാവില്ല, നഷ്ടം ചെറുതാക്കാനേ കഴിയൂ.',
    'A **false breakout**, or **fakeout**, seems to cross a level and then quickly returns.\nWhy? Many stop losses and buy or sell stop orders sit just beyond the level. Once they are filled, the move dies if no new buying or selling follows.\nSigns: a long **wick** beyond the level, a close back inside, low volume, a direction against the larger trend. You cannot avoid them all, only keep the losses small.'],
  d: { p: [102, 110, 103, 110, 105, 112.8, 101], n: 6, s: 71, hl: [[110.4, 'Resistance']], mk: [[29, 'False Breakout', 'down']] },
  e: ['വാതിൽ തള്ളിത്തുറന്ന് ഒരാൾ അകത്തേക്ക് തലയിട്ട് ഉടൻ പിന്മാറുന്നതുപോലെ. 4010 കടന്ന് 4014 വരെ പോയി, അതേ കാൻഡിൽ 4007-ൽ ക്ലോസ് ചെയ്തു: Fakeout.', 'Like someone who pushes the door, looks in and leaves. Price passes 4010, reaches 4014 and the same candle closes at 4007: a fakeout.'],
  k: [['False Breakout / Fakeout', 'ലെവൽ കടന്ന് നിലനിൽക്കാതെ തിരിച്ചുവരുന്നത്.', 'A break that fails and returns.'], ['Stop Hunt', 'Stop Loss-കൾ കൂടിയ ഇടത്തേക്ക് വില പോയി തിരിയുന്നതിനുള്ള പ്രയോഗം.', 'Term for price running to clustered stops and turning.'], ['Bull Trap / Bear Trap', 'വാങ്ങിയവരെയോ വിറ്റവരെയോ കുടുക്കുന്ന തെറ്റായ നീക്കം.', 'A false move that traps buyers or sellers.']],
  m: [['Fakeout-ൽ കുടുങ്ങിയ ശേഷം SL നീക്കി പ്രതീക്ഷയോടെ കാത്തിരിക്കുന്നത്.', 'Moving the SL and hoping after being caught in a fakeout.'], ['നഷ്ടം വന്ന ദേഷ്യത്തിൽ ഉടനെ എതിർദിശയിൽ ഇരട്ടി Lot എടുക്കുന്നത്.', 'Angrily taking double size the other way after a loss.']],
  ex: { k: 'spot', g: 'break' },
  s: ['കടന്നത് മാത്രം പോരാ, നിലനിൽക്കണം. Wick അല്ല, Close നോക്കുക.', 'Crossing is not enough. Price must hold. Watch the close, not the wick.'],
  q: [[['Fakeout-ന്റെ സാധാരണ സൂചന?', 'What is a common sign of a fakeout?'], [['നീണ്ട Wick, ക്ലോസ് ലെവലിനുള്ളിൽ', 'A long wick and a close back inside'], ['വലിയ Body, ക്ലോസ് പുറത്ത്', 'A large body closing outside'], ['വിജയകരമായ Retest', 'A successful retest']], ['വില പുറത്ത് നിലനിന്നില്ല.', 'Price failed to hold outside.']],
    [['Fakeout-ൽ നിന്ന് സംരക്ഷണം?', 'What protects you from fakeouts?'], [['ക്ലോസിനു കാത്തിരിക്കുക, എപ്പോഴും SL', 'Wait for the close and always use an SL'], ['വലിയ Lot', 'A bigger lot'], ['SL നീക്കം ചെയ്യുക', 'Remove the SL']], ['പൂർണമായി ഒഴിവാക്കാനാവില്ല, നഷ്ടം ചെറുതാക്കാം.', 'You cannot avoid them all, but you can limit the damage.']]]
});

A.add(2, 'retests', ['റീടെസ്റ്റ്', 'Retests'], {
  x: ['Breakout-നു ശേഷം വില തകർന്ന ലെവലിലേക്ക് **തിരിച്ചുവന്ന് അത് പരീക്ഷിക്കുന്നതാണ്** **Retest**.\nമുമ്പ് Resistance ആയിരുന്നത് ഇപ്പോൾ Support ആയി പ്രവർത്തിച്ചാൽ Breakout-ന് കൂടുതൽ വിശ്വാസ്യതയായി. ഇതാണ് **Role Reversal** പ്രവർത്തിക്കുന്നത്.\nഗുണം: എൻട്രി ലെവലിനടുത്ത്, SL ചെറുത്, RR മെച്ചം. ദോഷം: ശക്തമായ Breakout-കൾ പലപ്പോഴും Retest തരാതെ പോകും. Retest-ൽ ലെവൽ തകർന്ന് വില അകത്തേക്ക് ക്ലോസ് ചെയ്താൽ അത് False Breakout ആയി.',
    'A **retest** is price **coming back to check** the broken level after a breakout.\nIf old resistance now acts as support, the breakout gains credibility. This is **role reversal** at work.\nAdvantage: entry near the level, a small SL and better RR. Drawback: strong breakouts often leave without a retest. If price closes back inside during the retest, it was a false breakout.'],
  d: { p: [102, 110, 103, 110, 105, 117, 110.8, 122], n: 6, s: 73, hl: [[110.4, 'Resistance → Support']], mk: [[35, 'Retest']] },
  e: ['4010 Resistance തകർത്ത് 4022 വരെ പോയി, 4011-ലേക്ക് തിരിച്ചുവന്നു, അവിടെ Bullish കാൻഡിൽ. Buy 4013, SL 4005, TP 4029: റിസ്ക് $8, ലക്ഷ്യം $16.', 'Price breaks 4010, reaches 4022 and returns to 4011, where a bullish candle forms. Buy 4013, SL 4005, TP 4029: $8 risk for $16.'],
  k: [['Retest', 'തകർന്ന ലെവലിലേക്കുള്ള തിരിച്ചുവരവ്.', 'A return to the broken level.'], ['Continuation', 'Retest-നു ശേഷം അതേ ദിശയിൽ തുടരുന്നത്.', 'Price carrying on in the same direction.']],
  m: [['Retest-ൽ സ്ഥിരീകരണ കാൻഡിൽ നോക്കാതെ കയറുന്നത്.', 'Entering the retest without a confirming candle.'], ['Retest കിട്ടാത്ത നിരാശയിൽ വളരെ മുകളിൽ കയറുന്നത്.', 'Entering far too high out of frustration at missing the retest.']],
  ex: { k: 'sort', a: ['Breakout-നു ശേഷമുള്ള ഈ സാഹചര്യം എന്ത് സൂചിപ്പിക്കുന്നു?', 'What does each situation after a breakout suggest?'], b: [['വിജയകരമായ Retest', 'Good retest'], ['False Breakout', 'False breakout'], ['Retest ഇല്ല', 'No retest']], i: [[['വില ലെവലിൽ വന്ന് തിരിഞ്ഞു കയറി', 'Price returns to the level and turns up'], 0], [['വില ലെവലിനുള്ളിൽ ക്ലോസ് ചെയ്ത് താഴ്ന്നു', 'Price closes back inside and falls'], 1], [['വില തിരിഞ്ഞുനോക്കാതെ മുകളിലേക്ക് പോയി', 'Price goes straight up without returning'], 2]] },
  s: ['തകർന്ന ലെവൽ താങ്ങായി മാറുന്നുണ്ടോ എന്ന പരിശോധനയാണ് Retest.', 'A retest checks whether the broken level now holds.'],
  q: [[['മുകളിലേക്കുള്ള Breakout-ന്റെ Retest-ൽ പഴയ Resistance?', 'On the retest of an upward breakout, old resistance should act as'], ['Support', 'Resistance', ['ഒന്നുമല്ല', 'Nothing']], ['Role Reversal.', 'Role reversal.']],
    [['Retest എൻട്രിയുടെ പ്രധാന ഗുണം?', 'What is the main benefit of a retest entry?'], [['ചെറിയ SL, മെച്ചപ്പെട്ട RR', 'A smaller SL and better RR'], ['എപ്പോഴും കിട്ടും', 'It always happens'], ['നഷ്ടമുണ്ടാകില്ല', 'It never loses']], ['എൻട്രി ലെവലിനടുത്താണ്.', 'Entry is close to the level.']]]
});

A.add(2, 'consolidation', ['കൺസോളിഡേഷൻ', 'Consolidation'], {
  x: ['ശക്തമായ നീക്കത്തിനു ശേഷം വില ചെറിയ പരിധിയിൽ **വിശ്രമിക്കുന്നതാണ്** **Consolidation**. കാൻഡിലുകൾ ചെറുതാകും, Volatility കുറയും.\nSideways മാർക്കറ്റ് പോലെ തന്നെ, പക്ഷേ സാധാരണ കൂടുതൽ **ഇടുങ്ങിയതും ഹ്രസ്വവും**. Flag, Pennant, Triangle എന്നീ രൂപങ്ങളിൽ കാണാം.\nകുറഞ്ഞ Volatility-ക്കു ശേഷം പലപ്പോഴും വലിയ നീക്കം വരും, ഏതു ദിശയിലെന്ന് മുൻകൂട്ടി അറിയില്ല. മുൻ ട്രെൻഡിന്റെ ദിശയിൽ തുടരാനുള്ള സാധ്യത പലരും നോക്കുന്നു, പക്ഷേ സ്ഥിരീകരണത്തിനു കാത്തിരിക്കുക.',
    '**Consolidation** is price **resting** in a small range after a strong move. Candles shrink and volatility drops.\nIt resembles a sideways market but is usually **tighter and shorter**. It can appear as a flag, pennant or triangle.\nA large move often follows low volatility, but you do not know the direction beforehand. Many look for the earlier trend to continue, but wait for confirmation.'],
  d: { p: [100, 116, 113, 115.5, 113.3, 115.2, 113.6, 128], n: 5, s: 79, zn: [[112.6, 116.4, 'Consolidation', 'var(--c2)']] },
  e: ['ഓട്ടക്കാരൻ വേഗത്തിൽ ഓടിയ ശേഷം നിന്ന് ശ്വാസമെടുക്കുന്നതുപോലെ. ഗോൾഡ് $40 കയറി, പിന്നെ അഞ്ച് മണിക്കൂർ $8 പരിധിയിൽ. ആ പരിധി കടക്കുമ്പോൾ അടുത്ത ഓട്ടം തുടങ്ങാം.', 'Like a runner pausing for breath after a sprint. Gold rises $40, then spends five hours in an $8 band. The next run may begin when it leaves that band.'],
  k: [['Consolidation', 'നീക്കത്തിനു ശേഷം ഇടുങ്ങിയ പരിധിയിലുള്ള വിശ്രമം.', 'A rest in a tight range after a move.'], ['Flag / Pennant', 'ശക്തമായ നീക്കത്തിനു ശേഷമുള്ള ചെറിയ പതാക/ത്രികോണ രൂപം.', 'Small flag or triangle shape after a strong move.'], ['Squeeze', 'Volatility വളരെ കുറഞ്ഞ അവസ്ഥ.', 'A state of very low volatility.']],
  m: [['ഇടുങ്ങിയ പരിധിക്കുള്ളിൽ വീണ്ടും വീണ്ടും ട്രേഡ് ചെയ്ത് Spread കൊടുത്ത് തീർക്കുന്നത്.', 'Trading again and again inside the tight range and losing it all to spread.'], ['ദിശ ഊഹിച്ച് Breakout-നു മുമ്പേ വലിയ Lot എടുക്കുന്നത്.', 'Guessing the direction with a big lot before the breakout.']],
  ex: { k: 'spot', g: 'break' },
  s: ['Consolidation വിശ്രമമാണ്. പരിധി കടക്കുന്നതുവരെ ക്ഷമിക്കുക.', 'Consolidation is a rest. Be patient until price leaves the range.'],
  q: [[['Consolidation-ൽ Volatility സാധാരണ?', 'In consolidation, volatility usually'], [['കുറയുന്നു', 'Falls'], ['കൂടുന്നു', 'Rises'], ['പരമാവധിയാകുന്നു', 'Peaks']], ['കാൻഡിലുകൾ ചെറുതാകുന്നു.', 'Candles get smaller.']],
    [['Consolidation-നു ശേഷമുള്ള ദിശ?', 'The direction after consolidation is'], [['സ്ഥിരീകരണം വരെ അനിശ്ചിതം', 'Uncertain until confirmed'], ['എപ്പോഴും മുകളിലേക്ക്', 'Always up'], ['എപ്പോഴും താഴേക്ക്', 'Always down']], ['അതുകൊണ്ട് പരിധി കടക്കാൻ കാത്തിരിക്കുന്നു.', 'So traders wait for price to leave the range.']]]
});
