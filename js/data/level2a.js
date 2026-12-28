A.level(2, 'ചാർട്ടുകൾ മനസ്സിലാക്കാം', 'Chart reading', 'കാൻഡിലുകൾ, ട്രെൻഡ്, Swing, Support & Resistance, Breakout.', 'Candles, trends, swings, support and resistance, breakouts.');

A.add(2, 'price-charts', ['പ്രൈസ് ചാർട്ട് മനസ്സിലാക്കാം', 'Understanding Price Charts'], {
  x: ['സമയത്തിനനുസരിച്ച് വില എങ്ങനെ മാറി എന്ന് കാണിക്കുന്ന ചിത്രമാണ് **Price Chart**. താഴത്തെ അക്ഷം (ഇടത്തുനിന്ന് വലത്തോട്ട്) **സമയം**, വശത്തെ അക്ഷം (താഴെനിന്ന് മുകളിലേക്ക്) **വില**.\nഏറ്റവും വലതുവശത്താണ് ഇപ്പോഴത്തെ വില. ഇടത്തേക്ക് പോകുന്തോറും പഴയ വിലകൾ.\nചാർട്ട് ഭാവി പ്രവചിക്കുന്നില്ല. വാങ്ങുന്നവരും വിൽക്കുന്നവരും മുമ്പ് എവിടെ, എങ്ങനെ പെരുമാറി എന്ന് കാണിച്ച് സാധ്യതകൾ വിലയിരുത്താൻ സഹായിക്കുന്നു.',
    'A **price chart** shows how price changed over time. The horizontal axis (left to right) is **time** and the vertical axis (bottom to top) is **price**.\nThe current price is at the far right. Further left is older.\nA chart does not predict the future. It shows where and how buyers and sellers acted before, which helps you weigh the possibilities.'],
  d: { p: [100, 108, 103, 115, 109, 118], n: 7, s: 31, mk: [[34, 'Now', 'down']] },
  e: ['പനിയുള്ളയാളുടെ താപനില ഓരോ മണിക്കൂറും രേഖപ്പെടുത്തിയ ഗ്രാഫ് ഓർക്കുക. ഒറ്റനോട്ടത്തിൽ കൂടുകയാണോ കുറയുകയാണോ എന്ന് അറിയാം. വിലയുടെ കാര്യത്തിൽ ചാർട്ട് ചെയ്യുന്നതും അതാണ്.', 'Think of a patient\'s hourly temperature graph. One look tells you if it is rising or falling. A chart does that for price.'],
  k: [['Price Axis', 'വില കാണിക്കുന്ന ലംബമായ അക്ഷം.', 'Vertical axis showing price.'], ['Time Axis', 'സമയം കാണിക്കുന്ന തിരശ്ചീന അക്ഷം.', 'Horizontal axis showing time.'], ['Technical Analysis', 'ചാർട്ടിലെ വിവരം ഉപയോഗിച്ചുള്ള വിശകലനം.', 'Analysis based on chart data.']],
  m: [['വളരെ Zoom ചെയ്ത് ചെറിയ ഭാഗം മാത്രം നോക്കുന്നത്. പൂർണചിത്രം നഷ്ടപ്പെടും.', 'Zooming in so far that you lose the bigger picture.'], ['ചാർട്ട് ഭാവി ഉറപ്പിച്ചു പറയുമെന്ന് കരുതുന്നത്.', 'Thinking a chart tells the future with certainty.']],
  ex: { k: 'spot', g: 'trend' },
  s: ['തിരശ്ചീനം സമയം, ലംബം വില, വലതറ്റം ഇപ്പോൾ. ചാർട്ട് സാധ്യത കാണിക്കുന്നു, ഉറപ്പല്ല.', 'Across is time, up is price, the right edge is now. A chart shows possibilities, not certainties.'],
  q: [[['ചാർട്ടിൽ ഏറ്റവും പുതിയ വില എവിടെ?', 'Where is the latest price on a chart?'], [['വലതുവശത്ത്', 'On the right'], ['ഇടതുവശത്ത്', 'On the left'], ['നടുവിൽ', 'In the middle']], ['സമയം ഇടത്തുനിന്ന് വലത്തോട്ട് നീങ്ങുന്നു.', 'Time runs from left to right.']],
    [['ലംബ അക്ഷം കാണിക്കുന്നത്?', 'What does the vertical axis show?'], [['വില', 'Price'], ['സമയം', 'Time'], 'Volume'], ['മുകളിലേക്കു പോകുന്തോറും വില കൂടുന്നു.', 'Higher on the chart means a higher price.']]]
});

A.add(2, 'line-charts', ['ലൈൻ ചാർട്ട്', 'Line Charts'], {
  x: ['ഓരോ സമയത്തിന്റെയും **Close** വിലകൾ ഒരു വര കൊണ്ട് ബന്ധിപ്പിക്കുന്നതാണ് **Line Chart**. ഏറ്റവും ലളിതമായ ചാർട്ട് ഇതാണ്.\nഗുണം: ശബ്ദം (Noise) കുറവ്, മൊത്തം ദിശ പെട്ടെന്ന് കാണാം. ദോഷം: Open, High, Low എന്നിവ കാണില്ല. അതിനാൽ ഒരു ദിവസത്തിനുള്ളിൽ വില എത്ര ആടി എന്ന് അറിയാൻ കഴിയില്ല.',
    'A **line chart** joins the **closing** prices of each period. It is the simplest chart.\nAdvantage: less noise, so the overall direction is quick to see. Drawback: it hides the open, high and low, so you cannot see how far price swung within a period.'],
  d: { p: [100, 109, 104, 116, 108, 119], n: 9, s: 12, style: 'line' },
  e: ['ഒരു മാസത്തെ സ്വർണവിലയുടെ പത്രത്തിലെ ഗ്രാഫ് മിക്കപ്പോഴും Line Chart ആണ്. ദിവസത്തെ അവസാന വില മാത്രം കാണിക്കുന്നു.', 'The month\'s gold price graph in a newspaper is usually a line chart. It shows only each day\'s last price.'],
  k: [['Line Chart', 'Close വിലകൾ ബന്ധിപ്പിച്ച വര.', 'A line joining closing prices.'], ['Close', 'ഒരു സമയപരിധിയിലെ അവസാന വില.', 'Last price of a period.'], ['Noise', 'അർത്ഥമില്ലാത്ത ചെറിയ വിലയിളക്കങ്ങൾ.', 'Small price moves with little meaning.']],
  m: [['Stop Loss ഇടാൻ Line Chart മാത്രം നോക്കുന്നത്. യഥാർത്ഥ High, Low അതിൽ കാണില്ല.', 'Using only a line chart to place a stop loss. It hides the real high and low.'], ['Line Chart തുടക്കക്കാർക്കു മാത്രമെന്ന് കരുതുന്നത്. ട്രെൻഡ് നോക്കാൻ എല്ലാവരും ഉപയോഗിക്കുന്നു.', 'Thinking line charts are only for beginners. Many use them to see the trend.']],
  ex: { k: 'sort', a: ['Line Chart-ൽ ഇത് കാണാൻ കഴിയുമോ?', 'Can you see this on a line chart?'], b: [['കാണാം', 'Yes'], ['കാണില്ല', 'No']], i: [[['മൊത്തം ദിശ', 'Overall direction'], 0], [['Close വില', 'Closing price'], 0], [['കാൻഡിലിന്റെ Wick', 'The wick of a candle'], 1], [['ദിവസത്തെ High', 'The day\'s high'], 1]] },
  s: ['Line Chart Close മാത്രം കാണിക്കുന്നു. ദിശ കാണാൻ നല്ലത്, വിശദാംശത്തിന് പോരാ.', 'A line chart shows only closes. Good for direction, not for detail.'],
  q: [[['Line Chart ഏത് വിലയാണ് ബന്ധിപ്പിക്കുന്നത്?', 'Which price does a line chart join?'], ['Close', 'High', 'Low'], ['ഓരോ സമയത്തിന്റെയും Close.', 'The close of each period.']],
    [['Line Chart-ന്റെ പരിമിതി?', 'What is its limitation?'], [['High, Low കാണില്ല', 'It hides high and low'], ['ദിശ കാണില്ല', 'It hides direction'], ['സമയം കാണില്ല', 'It hides time']], ['ഉള്ളിലെ ഇളക്കം അറിയാൻ Candlestick വേണം.', 'You need candlesticks to see movement within a period.']]]
});

A.add(2, 'bar-charts', ['ബാർ ചാർട്ട്', 'Bar Charts'], {
  x: ['ഓരോ സമയത്തിന്റെയും നാലു വിലകളും (Open, High, Low, Close) ഒരു ലംബ വരയിൽ കാണിക്കുന്നതാണ് **Bar Chart**.\nലംബ വരയുടെ മുകളറ്റം High, താഴറ്റം Low. **ഇടതുവശത്തെ** ചെറിയ വര Open, **വലതുവശത്തെ** ചെറിയ വര Close. വലത്തെ വര ഇടത്തേതിനേക്കാൾ മുകളിലെങ്കിൽ വില കയറി.\nCandlestick-ലെ അതേ വിവരം തന്നെയാണ് ഇതിലുള്ളത്. കാണാൻ മാത്രം വ്യത്യാസം.',
    'A **bar chart** shows all four prices of each period (open, high, low, close) on one vertical line.\nThe top is the high and the bottom the low. The small tick on the **left** is the open and the tick on the **right** is the close. If the right tick is higher, price rose.\nIt holds the same data as a candlestick. Only the look differs.'],
  d: { p: [100, 109, 103, 113], n: 7, s: 17, style: 'bar' },
  e: ['ഒരു Bar: ഇടത്തെ വര 4000 (Open), വലത്തെ വര 4012 (Close), മുകളറ്റം 4015 (High), താഴറ്റം 3996 (Low). വില $12 കയറി ക്ലോസ് ചെയ്തു.', 'One bar: left tick 4000 (open), right tick 4012 (close), top 4015 (high), bottom 3996 (low). It closed $12 higher.'],
  k: [['Bar / OHLC Bar', 'നാലു വിലകളും കാണിക്കുന്ന ലംബ വര.', 'Vertical line showing four prices.'], ['Range', 'High − Low. ആ സമയത്തെ മൊത്തം ഇളക്കം.', 'High − low. Total movement in the period.']],
  m: [['ഇടത്തെയും വലത്തെയും വരകൾ തമ്മിൽ മാറിപ്പോകുന്നത്.', 'Mixing up the left and right ticks.'], ['Bar Chart-ൽ Candlestick-നേക്കാൾ കൂടുതൽ വിവരമുണ്ടെന്ന് കരുതുന്നത്.', 'Thinking bars hold more data than candles.']],
  ex: { k: 'match', p: [[['മുകളറ്റം', 'Top'], 'High'], [['താഴറ്റം', 'Bottom'], 'Low'], [['ഇടത്തെ വര', 'Left tick'], 'Open'], [['വലത്തെ വര', 'Right tick'], 'Close']] },
  s: ['ഇടത്ത് Open, വലത്ത് Close, അറ്റങ്ങൾ High-ഉം Low-ഉം.', 'Open on the left, close on the right, high and low at the ends.'],
  q: [[['Bar-ന്റെ വലതുവശത്തെ വര?', 'What is the tick on the right of a bar?'], ['Close', 'Open', 'High'], ['ഇടത്ത് തുടക്കം, വലത്ത് അവസാനം.', 'Left is the start, right is the end.']],
    [['Range എന്നാൽ?', 'What is the range?'], ['High − Low', 'Close − Open', 'Ask − Bid'], ['മൊത്തം ഇളക്കത്തിന്റെ വലിപ്പം.', 'It is the size of the full movement.']]]
});

A.add(2, 'candlestick-charts', ['കാൻഡിൽസ്റ്റിക് ചാർട്ട്', 'Candlestick Charts'], {
  x: ['ഇന്ന് ഏറ്റവും കൂടുതൽ ഉപയോഗിക്കുന്ന ചാർട്ടാണ് **Candlestick Chart**. ജപ്പാനിലെ അരിവ്യാപാരത്തിൽ നിന്നാണ് ഇതിന്റെ തുടക്കമെന്ന് പറയപ്പെടുന്നു.\nOpen-നും Close-നും ഇടയിലുള്ള കട്ടിയുള്ള ഭാഗമാണ് **Body**. മുകളിലും താഴെയുമുള്ള നേർത്ത വരകളാണ് **Wick**. പച്ച നിറം വില കയറി, ചുവപ്പ് വില ഇറങ്ങി.\nഒരു കാൻഡിലിൽ ആ സമയത്തെ വാങ്ങുന്നവരും വിൽക്കുന്നവരും തമ്മിലുള്ള മത്സരം മുഴുവൻ കാണാം. നിറങ്ങൾ പ്ലാറ്റ്‌ഫോം അനുസരിച്ച് മാറാം.',
    'The **candlestick chart** is the most widely used today. It is said to have begun in the Japanese rice trade.\nThe thick part between open and close is the **body**. The thin lines above and below are **wicks**. Green means price rose, red means it fell.\nOne candle shows the whole contest between buyers and sellers in that period. Colours can differ by platform.'],
  d: { k: 'anat', v: 'both' },
  e: ['H1 ചാർട്ടിൽ ഒരു കാൻഡിൽ ഒരു മണിക്കൂറിന്റെ കഥയാണ്: 10 മണിക്ക് 4000-ൽ തുടങ്ങി, 3995 വരെ താഴ്ന്ന്, 4010 വരെ കയറി, 11 മണിക്ക് 4008-ൽ അവസാനിച്ചു. പച്ച കാൻഡിൽ.', 'On an H1 chart one candle tells the story of an hour: it opened at 4000 at 10:00, dipped to 3995, climbed to 4010 and closed at 4008 at 11:00. A green candle.'],
  k: [['Candlestick', 'ഒരു സമയത്തെ നാലു വിലകൾ കാണിക്കുന്ന രൂപം.', 'A shape showing four prices of a period.'], ['Body', 'Open-നും Close-നും ഇടയിലെ കട്ടിയുള്ള ഭാഗം.', 'Thick part between open and close.'], ['Wick / Shadow', 'High, Low വരെയുള്ള നേർത്ത വര.', 'Thin line reaching the high or low.']],
  m: [['കാൻഡിൽ ക്ലോസ് ആകുന്നതിനു മുമ്പ് തീരുമാനമെടുക്കുന്നത്. അവസാന നിമിഷം രൂപം മാറാം.', 'Deciding before the candle closes. Its shape can change at the last moment.'], ['ഒരു കാൻഡിൽ മാത്രം നോക്കി ട്രേഡ് ചെയ്യുന്നത്. സ്ഥലവും ട്രെൻഡും നോക്കണം.', 'Trading on one candle alone, without its location and trend.']],
  ex: { k: 'spot', g: 'candle' },
  s: ['Body = Open മുതൽ Close വരെ. Wick = High, Low വരെ. നിറം = ദിശ.', 'Body runs from open to close, wicks reach the high and low, colour gives direction.'],
  q: [[['കാൻഡിലിന്റെ കട്ടിയുള്ള ഭാഗം കാണിക്കുന്നത്?', 'What does the thick part of a candle show?'], [['Open-നും Close-നും ഇടയിലെ ദൂരം', 'The distance from open to close'], ['High-നും Low-നും ഇടയിലെ ദൂരം', 'The distance from high to low'], 'Volume'], ['ഇതാണ് Body.', 'This is the body.']],
    [['സാധാരണ ചുവന്ന കാൻഡിൽ എന്നാൽ?', 'A red candle normally means'], [['Close, Open-നേക്കാൾ താഴെ', 'Close below open'], ['Close, Open-നേക്കാൾ മുകളിൽ', 'Close above open'], ['മാർക്കറ്റ് അടച്ചു', 'The market is closed']], ['ആ സമയത്ത് വില ഇറങ്ങി.', 'Price fell in that period.']]]
});

A.add(2, 'bullish-candles', ['ബുള്ളിഷ് കാൻഡിൽ', 'Bullish Candles'], {
  x: ['Close, Open-നേക്കാൾ **മുകളിലായാൽ** അത് **Bullish Candle**. കാള കൊമ്പുകൊണ്ട് മുകളിലേക്ക് കുത്തുന്നതുപോലെ വില മുകളിലേക്ക് എന്നാണ് Bull എന്ന പേരിന്റെ സൂചന.\nവലിയ Body, ചെറിയ Wick: വാങ്ങുന്നവർക്ക് ശക്തമായ മേൽക്കൈ (**Marubozu**-യോട് സാമ്യം). താഴെ നീണ്ട Wick, ചെറിയ Body: താഴേക്ക് തള്ളിയെങ്കിലും വാങ്ങുന്നവർ തിരിച്ചുകയറ്റി (**Hammer**). മുമ്പത്തെ ചുവന്ന Body-യെ മുഴുവൻ മൂടുന്ന പച്ച Body: **Bullish Engulfing**.\nഒരു താഴ്ചയുടെ അവസാനത്തിലോ Support-ലോ ആണ് ഇവയ്ക്ക് കൂടുതൽ പ്രാധാന്യം.',
    'If the close is **above** the open, it is a **bullish candle**. The name comes from a bull thrusting its horns upward.\nA large body with small wicks shows buyers firmly in control (close to a **marubozu**). A long lower wick with a small body means price was pushed down but buyers brought it back (**hammer**). A green body that fully covers the previous red body is a **bullish engulfing**.\nThese matter most after a fall or at support.'],
  d: { p: [100], n: 1, data: [{ o: 112, h: 113, l: 107, c: 108, v: 1 }, { o: 108, h: 109, l: 104, c: 105, v: 1 }, { o: 104, h: 105.3, l: 97, c: 105, v: 1 }, { o: 105, h: 109, l: 104.5, c: 108, v: 1 }, { o: 108, h: 108.5, l: 105, c: 106, v: 1 }, { o: 105.6, h: 111, l: 105.2, c: 110.5, v: 1 }, { o: 110.5, h: 117.2, l: 110.3, c: 117, v: 1 }], mk: [[2, 'Hammer'], [5, 'Engulfing'], [6, 'Strong Body', 'down']] },
  e: ['Open 4000, High 4012, Low 3999, Close 4011. Body $11, Wick ആകെ $2. വാങ്ങുന്നവർ തുടക്കം മുതൽ അവസാനം വരെ നിയന്ത്രിച്ചു.', 'Open 4000, high 4012, low 3999, close 4011. The body is $11 and the wicks total $2. Buyers were in control from start to finish.'],
  k: [['Bullish', 'വില കയറുമെന്ന സൂചന അല്ലെങ്കിൽ മനോഭാവം.', 'A sign or view that price will rise.'], ['Hammer', 'താഴെ നീണ്ട Wick ഉള്ള ചെറിയ Body, താഴ്ചയ്ക്കൊടുവിൽ.', 'Small body, long lower wick, after a fall.'], ['Bullish Engulfing', 'മുമ്പത്തെ ചുവന്ന Body-യെ മൂടുന്ന പച്ച Body.', 'Green body covering the previous red body.'], ['Marubozu', 'Wick ഇല്ലാത്ത, Body മാത്രമുള്ള കാൻഡിൽ.', 'A candle that is all body with no wicks.']],
  m: [['ഒരു പച്ച കാൻഡിൽ കണ്ടാൽ ഉടനെ Buy ചെയ്യുന്നത്.', 'Buying as soon as you see one green candle.'], ['വലിയ കയറ്റത്തിന്റെ അവസാനത്തിൽ വലിയ പച്ച കാൻഡിലിനു പിന്നാലെ ഓടുന്നത്.', 'Chasing a big green candle at the end of a long rise.']],
  ex: { k: 'ohlc' },
  s: ['Close മുകളിൽ = Bullish. രൂപത്തേക്കാൾ പ്രധാനം അത് എവിടെ ഉണ്ടായി എന്നതാണ്.', 'Close above open is bullish. Where it forms matters more than its shape.'],
  q: [[['Open 100, Close 104. കാൻഡിൽ?', 'Open 100, close 104. The candle is'], ['Bullish', 'Bearish', 'Doji'], ['Close, Open-നേക്കാൾ മുകളിൽ.', 'The close is above the open.']],
    [['Hammer-ന്റെ നീണ്ട താഴത്തെ Wick പറയുന്നത്?', 'What does a hammer\'s long lower wick say?'], [['താഴ്ന്ന വില വാങ്ങുന്നവർ നിരസിച്ചു', 'Buyers rejected the lower price'], ['വിൽക്കുന്നവർ ജയിച്ചു', 'Sellers won'], ['ട്രേഡിങ് നടന്നില്ല', 'There was no trading']], ['താഴെ പോയ വില തിരിച്ചു കയറി ക്ലോസ് ചെയ്തു.', 'Price went down but closed back up.']]]
});

A.add(2, 'bearish-candles', ['ബെയറിഷ് കാൻഡിൽ', 'Bearish Candles'], {
  x: ['Close, Open-നേക്കാൾ **താഴെയായാൽ** അത് **Bearish Candle**. കരടി കൈകൊണ്ട് താഴേക്ക് അടിക്കുന്നതുപോലെ എന്നാണ് Bear എന്ന പേരിന്റെ സൂചന.\nവലിയ ചുവന്ന Body: വിൽക്കുന്നവർക്ക് മേൽക്കൈ. മുകളിൽ നീണ്ട Wick, ചെറിയ Body: മുകളിലേക്ക് പോയെങ്കിലും വിൽക്കുന്നവർ തിരിച്ചിറക്കി (**Shooting Star**). മുമ്പത്തെ പച്ച Body-യെ മൂടുന്ന ചുവന്ന Body: **Bearish Engulfing**.\nഒരു കയറ്റത്തിന്റെ അവസാനത്തിലോ Resistance-ലോ ആണ് ഇവ കൂടുതൽ പ്രസക്തം.',
    'If the close is **below** the open, it is a **bearish candle**. The name comes from a bear swiping its paw downward.\nA large red body shows sellers in control. A long upper wick with a small body means price went up but sellers brought it back (**shooting star**). A red body covering the previous green body is a **bearish engulfing**.\nThese matter most after a rise or at resistance.'],
  d: { p: [100], n: 1, data: [{ o: 100, h: 105, l: 99, c: 104, v: 1 }, { o: 104, h: 108, l: 103, c: 107, v: 1 }, { o: 108, h: 115, l: 106.8, c: 107, v: 1 }, { o: 107, h: 107.5, l: 103, c: 104, v: 1 }, { o: 104, h: 106.5, l: 103.5, c: 106, v: 1 }, { o: 106.4, h: 106.8, l: 101, c: 101.5, v: 1 }, { o: 101.5, h: 101.7, l: 95, c: 95.2, v: 1 }], mk: [[2, 'Shooting Star', 'down'], [5, 'Engulfing', 'down'], [6, 'Strong Body']] },
  e: ['Open 4020, High 4035, Low 4018, Close 4019. വില $15 കയറിയിട്ടും Open-നു താഴെ ക്ലോസ് ചെയ്തു. മുകളിൽ വിൽക്കുന്നവർ ശക്തരാണെന്ന സൂചന.', 'Open 4020, high 4035, low 4018, close 4019. Price rose $15 yet closed below the open: a hint that sellers are strong above.'],
  k: [['Bearish', 'വില ഇറങ്ങുമെന്ന സൂചന അല്ലെങ്കിൽ മനോഭാവം.', 'A sign or view that price will fall.'], ['Shooting Star', 'മുകളിൽ നീണ്ട Wick ഉള്ള ചെറിയ Body, കയറ്റത്തിനൊടുവിൽ.', 'Small body, long upper wick, after a rise.'], ['Bearish Engulfing', 'മുമ്പത്തെ പച്ച Body-യെ മൂടുന്ന ചുവന്ന Body.', 'Red body covering the previous green body.'], ['Doji', 'Open-ഉം Close-ഉം ഏകദേശം തുല്യം. തീരുമാനമില്ലായ്മ.', 'Open and close nearly equal. Indecision.']],
  m: [['ശക്തമായ Uptrend-ൽ ഒരു ചുവന്ന കാൻഡിൽ കണ്ട് Sell ചെയ്യുന്നത്.', 'Selling on one red candle in a strong uptrend.'], ['Hammer-ഉം Shooting Star-ഉം തമ്മിൽ മാറിപ്പോകുന്നത്.', 'Mixing up the hammer and the shooting star.']],
  ex: { k: 'sort', a: ['OHLC നോക്കി കാൻഡിൽ തിരിച്ചറിയുക.', 'Read the OHLC and name the candle.'], b: ['Bullish', 'Bearish', 'Doji'], i: [['O 100, H 106, L 99, C 105', 0], ['O 105, H 106, L 98, C 99', 1], ['O 100, H 104, L 96, C 100', 2], ['O 4010, H 4012, L 4001, C 4003', 1]] },
  s: ['Close താഴെ = Bearish. മുകളിലെ നീണ്ട Wick വിൽപ്പനസമ്മർദ്ദം കാണിക്കുന്നു.', 'Close below open is bearish. A long upper wick shows selling pressure.'],
  q: [[['Shooting Star-ന് പ്രാധാന്യം കൂടുതൽ എവിടെ?', 'Where does a shooting star matter most?'], [['കയറ്റത്തിനൊടുവിൽ, Resistance-ൽ', 'After a rise, at resistance'], ['താഴ്ചയ്ക്കൊടുവിൽ, Support-ൽ', 'After a fall, at support'], ['എവിടെയും ഒരുപോലെ', 'The same everywhere']], ['സ്ഥലമാണ് സൂചനയ്ക്ക് അർത്ഥം നൽകുന്നത്.', 'Location gives the signal its meaning.']],
    [['Doji സൂചിപ്പിക്കുന്നത്?', 'What does a doji suggest?'], [['തീരുമാനമില്ലായ്മ', 'Indecision'], ['ഉറപ്പായ കയറ്റം', 'A certain rise'], ['ഉറപ്പായ ഇറക്കം', 'A certain fall']], ['വാങ്ങുന്നവരും വിൽക്കുന്നവരും തുല്യം.', 'Buyers and sellers are balanced.']]]
});

A.add(2, 'body-wick', ['കാൻഡിൽ ബോഡിയും വിക്കും', 'Candle Body and Wick'], {
  x: ['**Body** ആ സമയത്തെ യഥാർത്ഥ പുരോഗതി കാണിക്കുന്നു. **Wick** വില പോയിട്ടും പിടിച്ചുനിൽക്കാൻ കഴിയാത്ത സ്ഥലം കാണിക്കുന്നു, അതായത് **Rejection**.\nവലിയ Body: ഒരു വശത്തിന് വ്യക്തമായ മേൽക്കൈ. ചെറിയ Body: ബലാബലം. മുകളിൽ നീണ്ട Wick: മുകളിൽ വിൽപ്പന. താഴെ നീണ്ട Wick: താഴെ വാങ്ങൽ.\nചെറിയ Wick-കളെ അമിതമായി വ്യാഖ്യാനിക്കരുത്. ചുറ്റുമുള്ള കാൻഡിലുകളുമായി വലിപ്പം താരതമ്യം ചെയ്യുക.',
    'The **body** shows real progress in the period. A **wick** shows where price went but could not stay, which is **rejection**.\nLarge body: one side is clearly winning. Small body: balance. Long upper wick: selling above. Long lower wick: buying below.\nDo not read too much into small wicks. Compare the size with nearby candles.'],
  d: { p: [100], n: 1, data: [{ o: 100, h: 110.3, l: 99.7, c: 110, v: 1 }, { o: 105, h: 112, l: 98, c: 106, v: 1 }, { o: 104, h: 113, l: 102, c: 103, v: 1 }, { o: 106, h: 108, l: 97, c: 107, v: 1 }], pad: 0, mk: [[0, 'Big Body'], [1, 'Small Body'], [2, 'Upper Rejection', 'down'], [3, 'Lower Rejection']] },
  e: ['ഒരു പന്ത് മച്ചിൽ തട്ടി തിരികെ വീഴുന്നതുപോലെയാണ് മുകളിലെ Wick. അവിടെവരെ എത്തി, പക്ഷേ നിൽക്കാൻ കഴിഞ്ഞില്ല.', 'An upper wick is like a ball hitting the ceiling and dropping. It got there but could not stay.'],
  k: [['Upper Wick', 'Body-യുടെ മുകളിൽ High വരെയുള്ള വര.', 'Line from the body up to the high.'], ['Lower Wick', 'Body-യുടെ താഴെ Low വരെയുള്ള വര.', 'Line from the body down to the low.'], ['Rejection', 'ഒരു വിലനിലയിൽ നിന്ന് മാർക്കറ്റ് പെട്ടെന്ന് പിന്തിരിയുന്നത്.', 'The market turning sharply away from a price.']],
  m: [['ഓരോ Wick-ഉം Rejection എന്ന് വ്യാഖ്യാനിക്കുന്നത്.', 'Calling every wick a rejection.'], ['Stop Loss കൃത്യം Wick-ന്റെ അറ്റത്ത് ഇടുന്നത്. അല്പം ഇടം വിടുക.', 'Placing the stop exactly at the wick tip. Leave some room.']],
  ex: { k: 'match', p: [[['വലിയ Body', 'Large body'], ['ഒരു വശത്തിന് മേൽക്കൈ', 'One side in control']], [['ചെറിയ Body', 'Small body'], ['ബലാബലം, തീരുമാനമില്ല', 'Balance, no decision']], [['നീണ്ട Upper Wick', 'Long upper wick'], ['മുകളിൽ വിൽപ്പനസമ്മർദ്ദം', 'Selling pressure above']], [['നീണ്ട Lower Wick', 'Long lower wick'], ['താഴെ വാങ്ങൽതാൽപര്യം', 'Buying interest below']]] },
  s: ['Body പുരോഗതി, Wick നിരസിക്കപ്പെട്ട വില.', 'The body is progress, the wick is rejected price.'],
  q: [[['താഴെ നീണ്ട Wick സൂചിപ്പിക്കുന്നത്?', 'A long lower wick suggests'], [['താഴ്ന്ന വിലയിൽ വാങ്ങലുണ്ടായി', 'Buying came in at lower prices'], ['മുകളിൽ വിൽപ്പനയുണ്ടായി', 'Selling came in above'], ['വില മാറിയില്ല', 'Price did not change']], ['താഴെ നിന്ന് വില തിരിച്ചു കയറി.', 'Price recovered from below.']],
    [['Wick ഇല്ലാത്ത വലിയ പച്ച കാൻഡിൽ?', 'A big green candle with no wicks shows'], [['വാങ്ങുന്നവരുടെ ശക്തമായ നിയന്ത്രണം', 'Strong control by buyers'], ['തീരുമാനമില്ലായ്മ', 'Indecision'], ['വിൽക്കുന്നവരുടെ വിജയം', 'A win for sellers']], ['തുടക്കം Low-യിൽ, അവസാനം High-ൽ.', 'It opened at the low and closed at the high.']]]
});

A.add(2, 'ohlc', ['OHLC', 'OHLC'], {
  x: ['ഓരോ കാൻഡിലിനും നാലു വിലകളുണ്ട്. **Open**: സമയം തുടങ്ങിയപ്പോഴത്തെ വില. **High**: എത്തിയ ഏറ്റവും ഉയർന്ന വില. **Low**: എത്തിയ ഏറ്റവും താഴ്ന്ന വില. **Close**: സമയം തീർന്നപ്പോഴത്തെ വില.\nനാലിൽ മിക്ക ട്രേഡർമാരും കൂടുതൽ പ്രാധാന്യം നൽകുന്നത് **Close**-നാണ്, കാരണം ആ സമയത്തെ അന്തിമ ഫലം അതാണ്. Indicator-കൾ മിക്കതും Close ഉപയോഗിച്ചാണ് കണക്കാക്കുന്നത്.',
    'Every candle has four prices. **Open**: price when the period began. **High**: highest price reached. **Low**: lowest price reached. **Close**: price when the period ended.\nMost traders give the most weight to the **close** because it is the final result. Most indicators are also calculated from it.'],
  d: { k: 'anat', v: 'bull' },
  e: ['ഒരു ക്രിക്കറ്റ് മത്സരം പോലെ: Open ടോസ്, High ഏറ്റവും മുന്നിട്ടുനിന്ന നിമിഷം, Low ഏറ്റവും പിന്നിലായ നിമിഷം, Close അന്തിമ ഫലം.', 'Like a cricket match: open is the toss, high is when you were furthest ahead, low is when you were furthest behind, close is the final result.'],
  k: [['Open', 'തുടക്ക വില.', 'First price.'], ['High', 'ഏറ്റവും ഉയർന്ന വില.', 'Highest price.'], ['Low', 'ഏറ്റവും താഴ്ന്ന വില.', 'Lowest price.'], ['OHLC', 'Open, High, Low, Close എന്നിവയുടെ ചുരുക്കം.', 'Short for open, high, low, close.']],
  m: [['High തൊട്ടാൽ Breakout ആയെന്ന് കരുതുന്നത്. Close നോക്കുക.', 'Calling it a breakout because the high touched. Check the close.'], ['പൂർത്തിയാകാത്ത കാൻഡിലിന്റെ ഇപ്പോഴത്തെ വിലയെ Close ആയി കാണുന്നത്.', 'Treating the live price of an unfinished candle as its close.']],
  ex: { k: 'ohlc' },
  s: ['Open തുടക്കം, High ഉയരം, Low താഴ്ച, Close അവസാനം. Close ആണ് പ്രധാനം.', 'Open is the start, high the top, low the bottom, close the end. The close counts most.'],
  q: [[['O 50, H 58, L 47, C 55. Range എത്ര?', 'O 50, H 58, L 47, C 55. What is the range?'], ['11', '5', '8'], ['High 58 − Low 47 = 11.', 'High 58 − low 47 = 11.']],
    [['അതേ കാൻഡിലിന്റെ Body?', 'And the body of that candle?'], ['5', '11', '3'], ['Close 55 − Open 50 = 5.', 'Close 55 − open 50 = 5.']]]
});

A.add(2, 'timeframes', ['ടൈംഫ്രെയിമുകൾ', 'Timeframes'], {
  x: ['ഒരു കാൻഡിൽ എത്ര സമയത്തെ വിവരമാണ് കാണിക്കുന്നത് എന്നതാണ് **Timeframe**. M1 = 1 മിനിറ്റ്, M15 = 15 മിനിറ്റ്, H1 = 1 മണിക്കൂർ, H4 = 4 മണിക്കൂർ, D1 = 1 ദിവസം, W1 = 1 ആഴ്ച.\nചെറിയ Timeframe-ൽ കൂടുതൽ ട്രേഡ് അവസരം തോന്നും, പക്ഷേ Noise-ഉം Spread ചെലവും കൂടും. വലിയ Timeframe-ൽ അവസരം കുറവ്, ചിത്രം കൂടുതൽ വ്യക്തം.\nതുടക്കക്കാർക്ക് **H1, H4, D1** ആണ് പൊതുവേ നല്ലത്. ആലോചിക്കാൻ സമയം കിട്ടും.',
    'A **timeframe** is how much time one candle covers. M1 = 1 minute, M15 = 15 minutes, H1 = 1 hour, H4 = 4 hours, D1 = 1 day, W1 = 1 week.\nSmall timeframes seem to offer more trades but bring more noise and spread cost. Large ones offer fewer trades and a clearer picture.\n**H1, H4 and D1** generally suit beginners, because they give you time to think.'],
  d: { k: 'cmp', h: [['ശൈലി', 'Style'], ['Timeframe', 'Timeframe'], ['കൈവശം വയ്ക്കുന്നത്', 'Holding time']], r: [['Scalping', 'M1, M5', ['മിനിറ്റുകൾ', 'Minutes']], ['Day Trading', 'M15, H1', ['ഒരു ദിവസത്തിനുള്ളിൽ', 'Within a day']], ['Swing Trading', 'H4, D1', ['ദിവസങ്ങൾ, ആഴ്ചകൾ', 'Days to weeks']], ['Position Trading', 'D1, W1', ['മാസങ്ങൾ', 'Months']]] },
  e: ['Google Maps-ൽ സംസ്ഥാനം മുഴുവൻ കാണുന്നത് D1 പോലെ, നഗരം H1 പോലെ, തെരുവ് M5 പോലെ. സ്ഥലം ഒന്നുതന്നെ, വിശദാംശം വ്യത്യസ്തം.', 'On a map, the state view is like D1, the city view like H1 and the street view like M5. Same place, different detail.'],
  k: [['Timeframe', 'ഒരു കാൻഡിലിന്റെ സമയദൈർഘ്യം.', 'Length of time in one candle.'], ['Scalping', 'മിനിറ്റുകൾ മാത്രം നീളുന്ന ട്രേഡിങ്.', 'Trading that lasts only minutes.'], ['Day Trading', 'ഒരു ദിവസത്തിനുള്ളിൽ ട്രേഡ് അവസാനിപ്പിക്കുന്ന രീതി.', 'Closing all trades within the day.'], ['Swing Trading', 'ദിവസങ്ങളോ ആഴ്ചകളോ നീളുന്ന ട്രേഡിങ്.', 'Holding for days or weeks.']],
  m: [['M1-ൽ തുടങ്ങുന്നത്. ചെലവും സമ്മർദ്ദവും ഏറ്റവും കൂടുതൽ അവിടെയാണ്.', 'Starting on M1, where cost and stress are highest.'], ['നഷ്ടം വന്നാൽ വലിയ Timeframe-ലേക്ക് മാറി "ഇത് Swing ട്രേഡ്" എന്ന് സ്വയം ആശ്വസിപ്പിക്കുന്നത്.', 'Switching to a bigger timeframe when losing and calling it a swing trade.']],
  ex: { k: 'tf' },
  s: ['ചെറിയ Timeframe കൂടുതൽ വിശദം, കൂടുതൽ Noise. വലുത് കൂടുതൽ വ്യക്തം.', 'Small timeframes give detail and noise. Large ones give clarity.'],
  q: [[['ഒരു H4 കാൻഡിലിൽ എത്ര H1 കാൻഡിലുണ്ട്?', 'How many H1 candles are in one H4 candle?'], ['4', '1', '16'], ['4 മണിക്കൂർ = 4 × 1 മണിക്കൂർ.', '4 hours = 4 × 1 hour.']],
    [['ചെറിയ Timeframe-ന്റെ ദോഷം?', 'What is a drawback of small timeframes?'], [['Noise-ഉം ചെലവും കൂടുതൽ', 'More noise and cost'], ['ട്രേഡ് അവസരമില്ല', 'No trades at all'], ['വില കാണില്ല', 'Price is hidden']], ['ലക്ഷ്യം ചെറുതായതിനാൽ Spread വലിയ പങ്കെടുക്കും.', 'Targets are small, so the spread takes a large share.']]]
});

A.add(2, 'multi-timeframe', ['മൾട്ടി ടൈംഫ്രെയിം അനാലിസിസ്', 'Multi-Timeframe Analysis'], {
  x: ['ഒരേ മാർക്കറ്റിനെ വലുതിൽ നിന്ന് ചെറുതിലേക്ക് പല Timeframe-ൽ നോക്കുന്നതാണ് **Multi-Timeframe Analysis (MTF)**.\nമൂന്നു പടി: **വലുത്** (D1/H4) ദിശ നിശ്ചയിക്കാൻ, **ഇടത്തരം** (H1) പ്രധാന ലെവൽ കണ്ടെത്താൻ, **ചെറുത്** (M15) എൻട്രി സമയം നോക്കാൻ.\nവലുതും ചെറുതും ഒരേ ദിശയിലാണെങ്കിൽ സാഹചര്യം കൂടുതൽ അനുകൂലം. വിരുദ്ധമെങ്കിൽ കാത്തിരിക്കുന്നതും ഒരു തീരുമാനമാണ്. ഓരോന്നിനും ഇടയിൽ ഏകദേശം 4 മുതൽ 6 മടങ്ങ് വ്യത്യാസം മതി.',
    '**Multi-timeframe analysis (MTF)** means viewing one market on several timeframes, from large to small.\nThree steps: the **large** one (D1/H4) for direction, the **middle** one (H1) for key levels, and the **small** one (M15) for entry timing.\nWhen large and small agree, conditions are more favourable. When they conflict, waiting is also a decision. A gap of about 4 to 6 times between timeframes is enough.'],
  d: { k: 'flow', n: [['D1 / H4: ദിശ', 'D1 / H4: direction'], ['H1: പ്രധാന ലെവൽ', 'H1: key level'], ['M15: എൻട്രി', 'M15: entry'], ['SL, TP, Lot', 'SL, TP, lots']] },
  e: ['H4-ൽ ഗോൾഡ് Uptrend. H1-ൽ വില Support-ലേക്ക് ഇറങ്ങുന്നു. M15-ൽ Support-ൽ നിന്ന് Bullish Engulfing. മൂന്നും ഒരേ കഥ പറയുന്നു: Buy സാധ്യത പരിഗണിക്കാം.', 'Gold is in an uptrend on H4. On H1 it is dropping into support. On M15 a bullish engulfing forms at support. All three tell the same story, so a buy can be considered.'],
  k: [['HTF (Higher Timeframe)', 'ദിശ നോക്കാനുള്ള വലിയ Timeframe.', 'Larger timeframe, used for direction.'], ['LTF (Lower Timeframe)', 'എൻട്രി നോക്കാനുള്ള ചെറിയ Timeframe.', 'Smaller timeframe, used for entry.'], ['Confluence', 'ഒന്നിലധികം കാരണങ്ങൾ ഒരേ ദിശ സൂചിപ്പിക്കുന്നത്.', 'Several reasons pointing the same way.']],
  m: [['ആറും ഏഴും Timeframe നോക്കി ആശയക്കുഴപ്പത്തിലാകുന്നത്. മൂന്നു മതി.', 'Checking six or seven timeframes and getting confused. Three is enough.'], ['ഇഷ്ടമുള്ള ദിശ കിട്ടുന്നതുവരെ Timeframe മാറ്റുന്നത്.', 'Switching timeframes until one shows what you want.']],
  ex: { k: 'tf' },
  s: ['വലുതിൽ ദിശ, ഇടത്തരത്തിൽ ലെവൽ, ചെറുതിൽ എൻട്രി.', 'Direction on the large, level on the middle, entry on the small.'],
  q: [[['ആദ്യം നോക്കേണ്ട Timeframe?', 'Which timeframe should you check first?'], [['വലുത് (D1/H4)', 'The larger (D1/H4)'], ['ചെറുത് (M5)', 'The smaller (M5)'], ['ഏതായാലും ഒരുപോലെ', 'It makes no difference']], ['മുകളിൽ നിന്ന് താഴേക്ക്: Top-Down.', 'Work from the top down.']],
    [['H4 Uptrend, M15 Downtrend. ക്ഷമയുള്ള ട്രേഡർ?', 'H4 is up, M15 is down. A patient trader'], [['M15 വീണ്ടും മുകളിലേക്ക് തിരിയാൻ കാത്തിരിക്കും', 'Waits for M15 to turn up again'], ['ഉടനെ വലിയ Sell എടുക്കും', 'Takes a big sell at once'], ['H4 അവഗണിക്കും', 'Ignores H4']], ['വലിയ ട്രെൻഡിലെ ചെറിയ Pullback ആകാം അത്.', 'It may be a small pullback in the larger trend.']]]
});

A.add(2, 'market-trends', ['മാർക്കറ്റ് ട്രെൻഡ്', 'Market Trends'], {
  x: ['വിലയുടെ പൊതുവായ ദിശയാണ് **Trend**. മൂന്നു തരം: മുകളിലേക്ക് (**Uptrend**), താഴേക്ക് (**Downtrend**), വശങ്ങളിലേക്ക് (**Sideways / Range**).\nവില നേർവരയിൽ നീങ്ങില്ല. മുന്നോട്ടുള്ള ശക്തമായ നീക്കത്തെ **Impulse** എന്നും ഇടയ്ക്കുള്ള പിന്നോട്ടിറക്കത്തെ **Pullback** എന്നും വിളിക്കുന്നു.\n"The trend is your friend" എന്ന ചൊല്ലുണ്ട്. ട്രെൻഡിനൊപ്പം പോകുന്നത് പൊതുവേ എളുപ്പമാണ്, പക്ഷേ എല്ലാ ട്രെൻഡും ഒരിക്കൽ അവസാനിക്കും.',
    'A **trend** is the general direction of price. There are three: up (**uptrend**), down (**downtrend**) and flat (**sideways or range**).\nPrice does not move in a straight line. A strong move forward is an **impulse** and a step back is a **pullback**.\n"The trend is your friend" is a common saying. Going with the trend is generally easier, but every trend ends sometime.'],
  d: { p: [100, 112, 107, 121, 114, 119, 114, 119, 110, 113, 102], n: 6, s: 19, lb: [[3, 'Uptrend'], [6, 'Sideways'], [10, 'Downtrend']] },
  e: ['പുഴയുടെ ഒഴുക്കിനൊപ്പം നീന്താൻ എളുപ്പം, എതിരെ നീന്താൻ പ്രയാസം. ഒഴുക്ക് തിരിയുന്നത് ശ്രദ്ധിക്കാതിരുന്നാൽ അപകടം.', 'Swimming with the river is easy and against it is hard. The danger is not noticing when the current turns.'],
  k: [['Trend', 'വിലയുടെ പൊതുവായ ദിശ.', 'General direction of price.'], ['Impulse', 'ട്രെൻഡിന്റെ ദിശയിലുള്ള ശക്തമായ നീക്കം.', 'Strong move in the trend\'s direction.'], ['Pullback', 'ട്രെൻഡിനിടയിലെ താൽക്കാലിക പിന്നോട്ടിറക്കം.', 'Temporary move against the trend.'], ['Reversal', 'ട്രെൻഡ് പൂർണമായി തിരിയുന്നത്.', 'The trend turning around fully.']],
  m: [['ചെറിയ Pullback-നെ Reversal എന്ന് തെറ്റിദ്ധരിക്കുന്നത്.', 'Mistaking a pullback for a reversal.'], ['ട്രെൻഡ് തീരുന്നിടത്ത് വൈകി കയറുന്നത്.', 'Entering late, when the trend is ending.']],
  ex: { k: 'spot', g: 'trend' },
  s: ['മൂന്നു ദിശ: മുകളിൽ, താഴെ, വശങ്ങളിലേക്ക്. ആദ്യം ട്രെൻഡ് തിരിച്ചറിയുക, പിന്നെ ട്രേഡ് ആലോചിക്കുക.', 'Three directions: up, down, sideways. Identify the trend first, then think about a trade.'],
  q: [[['Uptrend-ലെ താൽക്കാലിക ഇറക്കം?', 'A temporary drop in an uptrend is a'], ['Pullback', 'Reversal', 'Breakout'], ['ശേഷം ട്രെൻഡ് തുടരാം.', 'The trend may continue afterwards.']],
    [['Impulse എന്നാൽ?', 'What is an impulse?'], [['ട്രെൻഡിന്റെ ദിശയിലെ ശക്തമായ നീക്കം', 'A strong move with the trend'], ['ട്രെൻഡിനെതിരായ ചെറിയ നീക്കം', 'A small move against the trend'], ['മാർക്കറ്റ് അവധി', 'A market holiday']], ['Impulse, Pullback മാറിമാറി വരുന്നു.', 'Impulses and pullbacks alternate.']]]
});

A.add(2, 'uptrend', ['അപ്‌ട്രെൻഡ്', 'Uptrend'], {
  x: ['വില ഉയർന്ന കൊടുമുടികളും (**Higher High, HH**) ഉയർന്ന താഴ്‌വരകളും (**Higher Low, HL**) ഉണ്ടാക്കി മുന്നേറുന്നതാണ് **Uptrend**.\nഓരോ Pullback-ലും വാങ്ങുന്നവർ മുമ്പത്തേക്കാൾ ഉയർന്ന വിലയിൽ തന്നെ എത്തുന്നു. ഇതാണ് ശക്തിയുടെ സൂചന.\nവില അവസാനത്തെ പ്രധാന **HL-ന് താഴെ** ക്ലോസ് ചെയ്താൽ ട്രെൻഡ് ദുർബലമാകുന്നു എന്ന ആദ്യ മുന്നറിയിപ്പാണ്.',
    'An **uptrend** moves forward by making higher peaks (**higher highs, HH**) and higher valleys (**higher lows, HL**).\nOn each pullback, buyers step in at a higher price than before. That is the sign of strength.\nA close **below the last major HL** is the first warning that the trend is weakening.'],
  d: { p: [100, 110, 105, 117, 111, 125, 118, 131], n: 6, s: 23, lb: [[1, 'High'], [2, 'HL'], [3, 'HH'], [4, 'HL'], [5, 'HH'], [6, 'HL'], [7, 'HH']] },
  e: ['ഗോൾഡ്: 4000 → 4030 → 4015 → 4050 → 4032. High 4030-ൽ നിന്ന് 4050 ആയി (HH), Low 4000, 4015, 4032 (HL). Uptrend.', 'Gold: 4000 → 4030 → 4015 → 4050 → 4032. Highs go from 4030 to 4050 (HH) and lows from 4000 to 4015 to 4032 (HL). An uptrend.'],
  k: [['Uptrend', 'HH, HL എന്നിവ തുടർച്ചയായി ഉണ്ടാകുന്ന ദിശ.', 'A run of higher highs and higher lows.'], ['Buy the Dip', 'Uptrend-ലെ Pullback-ൽ വാങ്ങുന്ന രീതി.', 'Buying a pullback in an uptrend.']],
  m: [['"വില വളരെ കൂടി" എന്ന കാരണം മാത്രം പറഞ്ഞ് Sell ചെയ്യുന്നത്.', 'Selling only because "price is too high".'], ['Pullback-നു കാത്തിരിക്കാതെ മുകളിൽ വാങ്ങുന്നത്.', 'Buying at the top instead of waiting for a pullback.']],
  ex: { k: 'spot', g: 'trend' },
  s: ['HH + HL = Uptrend. അവസാന HL തകരുന്നത് മുന്നറിയിപ്പ്.', 'HH plus HL is an uptrend. A break of the last HL is a warning.'],
  q: [[['Uptrend-ന്റെ ഘടന?', 'What is the structure of an uptrend?'], ['HH, HL', 'LH, LL', ['തുല്യമായ High, Low', 'Equal highs and lows']], ['High-ഉം Low-ഉം രണ്ടും ഉയരണം.', 'Both highs and lows must rise.']],
    [['Uptrend ദുർബലമാകുന്നതിന്റെ ആദ്യ സൂചന?', 'What is the first sign of a weakening uptrend?'], [['അവസാന HL-ന് താഴെ ക്ലോസ്', 'A close below the last HL'], ['ഒരു ചുവന്ന കാൻഡിൽ', 'One red candle'], ['പുതിയ HH', 'A new HH']], ['ഘടന തകരുന്നതാണ് പ്രധാനം.', 'What matters is a break in structure.']]]
});

A.add(2, 'downtrend', ['ഡൗൺട്രെൻഡ്', 'Downtrend'], {
  x: ['വില താഴ്ന്ന താഴ്‌വരകളും (**Lower Low, LL**) താഴ്ന്ന കൊടുമുടികളും (**Lower High, LH**) ഉണ്ടാക്കി ഇറങ്ങുന്നതാണ് **Downtrend**.\nഓരോ തവണ വില കയറുമ്പോഴും വിൽക്കുന്നവർ മുമ്പത്തേക്കാൾ താഴ്ന്ന വിലയിൽ തന്നെ വിൽക്കാൻ തയ്യാറാകുന്നു.\nവില അവസാനത്തെ പ്രധാന **LH-ന് മുകളിൽ** ക്ലോസ് ചെയ്താൽ ഇറക്കം ദുർബലമാകുന്നു എന്ന സൂചനയാണ്. ഭയം കാരണം ഇറക്കം പലപ്പോഴും കയറ്റത്തേക്കാൾ വേഗത്തിലായിരിക്കും.',
    'A **downtrend** moves down by making lower valleys (**lower lows, LL**) and lower peaks (**lower highs, LH**).\nEach time price rises, sellers are willing to sell at a lower price than before.\nA close **above the last major LH** suggests the fall is weakening. Falls are often faster than rises because of fear.'],
  d: { p: [131, 120, 126, 113, 119, 106, 112, 99], n: 6, s: 27, lb: [[1, 'Low'], [2, 'LH'], [3, 'LL'], [4, 'LH'], [5, 'LL'], [6, 'LH'], [7, 'LL']] },
  e: ['EUR/USD: 1.1200 → 1.1100 → 1.1160 → 1.1050 → 1.1110. Low 1.1100-ൽ നിന്ന് 1.1050 (LL), High 1.1160-ൽ നിന്ന് 1.1110 (LH). Downtrend.', 'EUR/USD: 1.1200 → 1.1100 → 1.1160 → 1.1050 → 1.1110. Lows go from 1.1100 to 1.1050 (LL) and highs from 1.1160 to 1.1110 (LH). A downtrend.'],
  k: [['Downtrend', 'LL, LH എന്നിവ തുടർച്ചയായി ഉണ്ടാകുന്ന ദിശ.', 'A run of lower lows and lower highs.'], ['Sell the Rally', 'Downtrend-ലെ ചെറിയ കയറ്റത്തിൽ വിൽക്കുന്ന രീതി.', 'Selling a bounce in a downtrend.']],
  m: [['"ഇനി താഴില്ല" എന്നു കരുതി തുടർച്ചയായി വാങ്ങുന്നത് (വീഴുന്ന കത്തി പിടിക്കൽ).', 'Buying again and again because "it cannot fall more" (catching a falling knife).'], ['ഒരു പച്ച കാൻഡിൽ കണ്ട് Reversal എന്ന് ഉറപ്പിക്കുന്നത്.', 'Calling a reversal on one green candle.']],
  ex: { k: 'spot', g: 'label' },
  s: ['LL + LH = Downtrend. അവസാന LH തകരുന്നത് മാറ്റത്തിന്റെ സൂചന.', 'LL plus LH is a downtrend. A break of the last LH hints at change.'],
  q: [[['Downtrend-ൽ ഓരോ കയറ്റവും?', 'In a downtrend each bounce'], [['മുമ്പത്തേക്കാൾ താഴ്ന്ന High ഉണ്ടാക്കുന്നു', 'Makes a lower high'], ['പുതിയ HH ഉണ്ടാക്കുന്നു', 'Makes a new HH'], ['ഉടനെ Uptrend ആകുന്നു', 'Becomes an uptrend at once']], ['ഇതാണ് LH.', 'This is an LH.']],
    [['"വീഴുന്ന കത്തി പിടിക്കൽ" എന്നാൽ?', 'What does "catching a falling knife" mean?'], [['ശക്തമായ ഇറക്കത്തിൽ കാരണമില്ലാതെ വാങ്ങുന്നത്', 'Buying into a strong fall without reason'], ['ലാഭമെടുക്കുന്നത്', 'Taking profit'], ['SL ഇടുന്നത്', 'Setting an SL']], ['എവിടെ നിൽക്കുമെന്ന് അറിയില്ല.', 'Nobody knows where it will stop.']]]
});
