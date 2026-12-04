/* ===========================================================
   CHINA — live conditions

   Built on core/livekit.js, which holds everything that is not
   Chinese about a live panel. What is here is the part a reader
   planning a trip would actually want:

     - the altitude, which is the thing most likely to spoil a
       trip and is not confined to Tibet. Lhasa airport is at
       three thousand six hundred metres, the road passes in
       western Sichuan and Qinghai are over four thousand, and
       Litang at four thousand and fourteen is one of the
       highest towns anybody lives in. Arriving by air and
       starting to sightsee the same afternoon is the standard
       mistake.

     - the heating line, which explains why Shanghai in January
       feels colder indoors than Harbin. North of the Qinling
       mountains and the Huai river, buildings have municipal
       central heating, on from about the middle of November to
       the middle of March. South of it they do not.

     - the two holidays that fill every train and ticketed site
       in the country at once: Golden Week, the first seven days
       of October, and Spring Festival, which moves with the
       lunar calendar and drags a forty-day travel rush behind
       it. Being in China for either without planning for it is
       a different and much worse trip.

     - the air, which is far better than it was a decade ago and
       still worth a look before committing a day to a view in a
       northern winter.

     - one clock across five thousand kilometres, which puts the
       sun nearly three hours behind the clock in Kashgar and is
       why Xinjiang keeps an unofficial second time.

     - typhoons on the southeast coast, from June into October,
       with the peak between late July and mid-September.

   Open-Meteo, USGS and Nager.Date, all keyless. cnClockVsSun,
   cnHeatingNote, cnSmogSeason, cnHolidaySeason, cnPermitNote and
   cnIsSeismic live in data/cn.places.js, because the planner
   needs them when someone puts dates on a trip.
   =========================================================== */

/* One time zone for the whole country, set to Beijing, with no
   daylight saving since 1991. */
const CN_TZ = 'Asia/Shanghai';
const CN_TZ_HK = 'Asia/Hong_Kong';
const CN_TZ_MO = 'Asia/Macau';

function cnTzFor(p){
  if (p && p.abbr === 'HKG') return CN_TZ_HK;
  if (p && p.abbr === 'MAC') return CN_TZ_MO;
  return CN_TZ;
}
function cnLiveReady(){ return typeof lkReady === 'function' && lkReady(); }
function cnLocalTime(p){ return lkLocalTime(cnTzFor(p)); }
function cnLocalHour(p){ return lkLocalHour(cnTzFor(p)); }

/* ---------- altitude ----------

   The thresholds in data/cn.places.js are 2500 and 3500 metres.
   The first is where most people start to notice it; the second
   is where a wasted first day is the difference between a good
   week and a bad one.                                             */

function cnAltitudeNote(p, wx){
  if (!p || typeof cnIsHighland !== 'function' || !cnIsHighland(p)) return null;
  const m = cnElevation(p);
  const very = typeof cnIsVeryHigh === 'function' && cnIsVeryHigh(p);

  const out = { metres: m };
  if (very){
    out.note = 'At ' + m + ' metres this needs planning rather than willpower. The oxygen is '
      + 'around sixty per cent of what it is at sea level, and arriving by air and sightseeing the '
      + 'same afternoon is how most people lose a day to a headache. Give it a day doing nothing, '
      + 'drink far more water than feels reasonable, skip the alcohol for the first two nights, '
      + 'and go up by road rather than by plane if the schedule allows it.';
    out.tier = 'high';
  } else {
    out.note = 'At ' + m + ' metres most people feel this a little: shortness of breath on stairs, '
      + 'a poor first night’s sleep, and a headache if they have been drinking. It passes in a day '
      + 'or two, and it is a useful place to stop on the way to anywhere higher.';
    out.tier = 'moderate';
  }
  out.sun = 'The other thing altitude does is the ultraviolet. At this height the sun burns through '
    + 'cloud and through a cold wind, and the reflection off snow or a bright river doubles it. '
    + 'A hat and high-factor cream matter more here than on a beach.';
  if (wx && typeof wx.tempC === 'number'){
    out.tempC = Math.round(wx.tempC);
    if (wx.tempC <= 2) out.now = 'It is ' + out.tempC + ' degrees right now, and the swing between '
      + 'day and night at this altitude is wide in any month.';
  }
  return out;
}

/* ---------- snow and closed roads ---------- */
function cnSnowNote(p, wx){
  if (!p || typeof cnIsSnowy !== 'function' || !cnIsSnowy(p)) return null;
  const m = new Date().getUTCMonth() + 1;
  const season = (m >= 11 || m <= 3);
  const north = typeof cnIsNorth === 'function' && cnIsNorth(p);
  const high = typeof cnIsHighland === 'function' && cnIsHighland(p);

  const out = {};
  if (high){
    out.note = 'Snow country, and the roads rather than the weather are the limit. Passes in '
      + 'western Sichuan, Tibet and Qinghai close at short notice between November and April, and '
      + 'a closure on the way out is worse than one on the way in.';
  } else if (north){
    out.note = 'Snow country. The northeast is genuinely cold, with Harbin below minus twenty in '
      + 'January, which is also what the ice festival is built on. Dry cold rather than damp, and '
      + 'more bearable than the number suggests if you are dressed for it.';
  } else {
    out.note = 'Snow falls here, usually as a few days of wet snow between December and February '
      + 'rather than a season of it, and the mountain sites look their best in it.';
  }
  if (!season){
    out.note += ' Out of season now, though there is often still snow on the high ground into June.';
  }
  if (wx && typeof wx.snowCm === 'number' && wx.snowCm > 0){
    out.snowCm = Math.round(wx.snowCm);
    out.now = 'There is snow falling here now.';
  }
  return out;
}

/* ---------- typhoons ---------- */
function cnTyphoonNote(p, date){
  if (!p || typeof cnTyphoonRisk !== 'function') return null;
  const risk = cnTyphoonRisk(p);
  if (!risk) return null;
  const m = (date || new Date()).getUTCMonth() + 1;
  if (m < 6 || m > 10) return null;
  const out = { risk: risk, note: 'Typhoon season. A storm can arrive any time from June, the peak '
    + 'runs from late July to the middle of September, and the tail goes into October.' };
  if (risk >= 3){
    out.note += ' This is one of the stretches of coast that gets the most of them. A signal eight '
      + 'in Hong Kong or a red alert on the mainland closes everything for a day, including the '
      + 'ferries and most of the flights, so a coastal itinerary in August wants a spare day in it.';
  } else {
    out.note += ' Direct hits are less common here than further south, but the rain band reaches '
      + 'a long way inland.';
  }
  return out;
}

/* ---------- the sea ---------- */
function cnSeaNote(p, sea){
  if (!p || typeof cnIsCoastal !== 'function' || !cnIsCoastal(p)) return null;
  const where = typeof cnSeaOf === 'function' ? cnSeaOf(p) : null;
  const out = { note: 'On ' + (where || 'the sea') + '.' };

  if (['HAI', 'GDG', 'HKG', 'MAC'].indexOf(p.abbr) !== -1){
    out.note += ' Subtropical water, twenty-two degrees in February and twenty-nine in August, '
      + 'so the swimming season runs most of the year and really stops only in January.';
  } else if (['FUJ', 'ZHJ'].indexOf(p.abbr) !== -1){
    out.note += ' Cooler than it looks on a map. Comfortable from June to October and cold either '
      + 'side of that, with the Taiwan Strait rough through the winter monsoon.';
  } else if (['SDG', 'LNG', 'TJN', 'HEB'].indexOf(p.abbr) !== -1){
    out.note += ' The Bohai and the northern Yellow Sea are shallow, muddy and genuinely cold. '
      + 'Swimming is a July and August affair and parts of the gulf ice over in a hard winter.';
  } else {
    out.note += ' Brown with Yangtze silt rather than blue, and this coast is about ports, '
      + 'mudflats and birds rather than about beaches.';
  }
  if (sea && typeof sea.tempC === 'number') out.tempC = Math.round(sea.tempC);
  return out;
}

/* ---------- air quality, as a live reading ----------

   The shared panel asks every country for a dust note under the
   same name. China's version is two different things: spring
   sand from the Gobi, which reaches Beijing most years in March
   and April, and winter particulates from heating and traffic.    */

function cnCalima(air, p){
  if (!air || typeof air.pm10 !== 'number') return null;
  if (air.pm10 < 50) return null;
  const m = new Date().getUTCMonth() + 1;
  const north = typeof cnIsNorth === 'function' && cnIsNorth(p);
  const spring = (m === 3 || m === 4 || m === 5);

  if (north && spring){
    return { pm10: Math.round(air.pm10), note: 'Sand from the Gobi and the Mongolian steppe, which '
      + 'reaches the north China plain most springs and in a bad year turns the sky orange for a '
      + 'day or two. It is coarse dust rather than smog, it settles on everything, and it clears '
      + 'as soon as the wind changes.' };
  }
  return { pm10: Math.round(air.pm10), note: 'The particulate reading is up. In a northern winter '
    + 'that is usually heating and traffic under still air, and it normally clears the day after a '
    + 'cold front comes through. A reading like this is a reason to move an outdoor day rather '
    + 'than to stay in.' };
}

/* ---------- seasons ---------- */
function cnSeasonNote(p, date){
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const high = typeof cnIsHighland === 'function' && cnIsHighland(p);
  const north = typeof cnIsNorth === 'function' && cnIsNorth(p);
  const sub = typeof cnIsSubtropical === 'function' && cnIsSubtropical(p);
  const desert = typeof cnIsDesert === 'function' && cnIsDesert(p);
  const coast = typeof cnIsCoastal === 'function' && cnIsCoastal(p);

  /* The holidays override everything else, because they change
     the experience more than the weather does. */
  if (m === 10 && d.getUTCDate() <= 7)
    return { tier: 'peak', note: 'Golden Week. The first seven days of October are the single worst '
      + 'time to be at any famous site in China: the trains are full, the prices roughly double and '
      + 'the queue at the Forbidden City is measured in hours. The weather, annoyingly, is the best '
      + 'of the year.' };

  if (m === 4 || m === 5)
    return { tier: 'peak', note: (high
      ? 'Late spring on the plateau, and the good season starts here: the passes are opening, the '
        + 'grass is coming back and the light is extraordinary.'
      : 'The best weeks in most of the country. Blossom through April, warm without being humid, '
        + 'and the northern air at its clearest. The May holiday in the first five days is the one '
        + 'thing to plan around.') };

  if (m === 9 || (m === 10 && d.getUTCDate() > 7))
    return { tier: 'peak', note: 'Autumn, and the best season here by most reckonings. Dry, clear, '
      + 'comfortable, with the colour coming through October from the north and the mountains '
      + 'downwards. Book ahead and stay clear of the first week of the month.' };

  if (m >= 6 && m <= 8){
    if (high) return { tier: 'peak', note: 'The only easy window on the plateau. Warm days, cold '
      + 'nights, every road open, grassland at its greenest and the Tibetan festival season. Also '
      + 'the one time it is busy and the one time rain closes the dirt roads.' };
    if (desert) return { tier: 'low', note: 'High summer in the desert, which means forty degrees '
      + 'and more in Turpan and no usable afternoon. Dunhuang and the Silk Road sites work better '
      + 'in May or in September.' };
    if (sub || coast) return { tier: 'low', note: 'Hot, humid and in typhoon season. The Yangtze '
      + 'cities in July are the hardest work in the country, at thirty-six degrees with the '
      + 'humidity to match.' };
    return { tier: 'shoulder', note: 'Hot and wet. The summer monsoon reaches most of eastern China '
      + 'from June, and the rain comes in short heavy bursts rather than all day. Mountain sites '
      + 'spend a lot of July in cloud.' };
  }

  if (m === 2 || (m === 1 && d.getUTCDate() >= 21))
    return { tier: 'low', note: 'Spring Festival season. The holiday itself moves each year and the '
      + 'travel rush around it runs about forty days, with hundreds of millions of journeys in it. '
      + 'Museums and restaurants shut for several days, the cities empty and the countryside fills. '
      + 'Worth seeing once, and not worth stumbling into.' };

  if (high) return { tier: 'low', note: 'Deep winter at altitude. Short days, hard frost, passes '
    + 'closed without notice, and some of the best light of the year on the days that are clear. '
    + 'Lhasa in winter is sunny, cold and almost empty.' };
  if (north) return { tier: 'low', note: 'Hard northern winter. Below freezing all day, dry, and '
    + 'with the ice festivals and snow country that go with it. Sites are open and almost empty.' };
  if (sub) return { tier: 'shoulder', note: 'The best season in the far south. Dry, in the low '
    + 'twenties, and the only time of year the humidity lets up.' };
  return { tier: 'shoulder', note: 'Damp, grey and cold without central heating, which is the thing '
    + 'about a Yangtze winter nobody warns you about. Quiet at the sites, and the gardens look well '
    + 'in mist.' };
}

/* ---------- festivals ---------- */
function cnFiesta(p, date){
  if (!p) return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const out = [];

  if (p.abbr === 'HLJ' && (m === 12 || m <= 2))
    out.push({ name: 'The Harbin ice festival', note: 'Full-size buildings carved from blocks cut '
      + 'out of the Songhua, lit from inside, open from the start of January to the end of '
      + 'February. Minus twenty-five is an ordinary evening for it.' });
  if (p.abbr === 'YUN' && (m === 4))
    out.push({ name: 'The Dai water-splashing new year', note: 'Three days in the middle of April '
      + 'in Xishuangbanna, and the splashing is not symbolic.' });
  if (p.abbr === 'GZH' && (m >= 9 && m <= 11))
    out.push({ name: 'The Miao new year', note: 'Held through the eleventh lunar month across the '
      + 'Qiandongnan villages, with silver, lusheng pipes and bullfighting between bulls.' });
  if (p.abbr === 'XZG' && (m >= 6 && m <= 8))
    out.push({ name: 'Shoton', note: 'The yoghurt festival at Drepung in late summer, which opens '
      + 'with an enormous thangka unrolled down the hillside before dawn.' });
  if (p.abbr === 'SCH' && (m === 7 || m === 8))
    out.push({ name: 'The Litang horse festival', note: 'Racing, wrestling and a great deal of '
      + 'Khampa finery at four thousand metres at the start of August, when the town trebles.' });
  if (p.abbr === 'GSU' && (m >= 1 && m <= 3))
    out.push({ name: 'Monlam at Labrang', note: 'The great prayer festival after the lunar new '
      + 'year, with a thangka unveiling, masked dances and thousands of pilgrims in deep cold.' });
  if (p.abbr === 'SDG' && (m === 8 || m === 9))
    out.push({ name: 'The Qingdao beer festival', note: 'Two weeks from the middle of August, and '
      + 'the brewery has been going since 1903.' });
  if (p.abbr === 'HKG' && (m === 5))
    out.push({ name: 'The Cheung Chau bun festival', note: 'Towers of buns, a floating-children '
      + 'parade and a midnight climb, on the Buddha’s birthday in May.' });
  if (p.abbr === 'HUN' && (m === 5 || m === 6))
    out.push({ name: 'Dragon boats', note: 'Raced on the Miluo, where the poet Qu Yuan is said to '
      + 'have drowned, which is where the whole festival comes from.' });
  if (p.abbr === 'SCH' && (m === 1 || m === 2))
    out.push({ name: 'The Zigong lantern festival', note: 'Silk and bamboo lanterns at enormous '
      + 'scale, lit for about a month around the lunar new year.' });
  if ((p.flags || []).indexOf('flowers') !== -1 && (m === 3 || m === 4))
    out.push({ name: 'Blossom', note: 'A fortnight at most. The plum comes first, then the peach '
      + 'and the cherry, moving north through March and April.' });
  if ((p.flags || []).indexOf('autumn') !== -1 && (m === 10 || m === 11))
    out.push({ name: 'Autumn colour', note: 'Through October from the north and the high ground '
      + 'down, and into the first half of November in the Yangtze valley.' });

  return out.length ? out : null;
}

/* ---------- earthquakes ----------

   cnIsSeismic is in data/cn.places.js: the western provinces,
   the Sichuan and Yunnan fault systems and the Tangshan belt.     */

async function cnLiveSeismic(p){
  return lkQuakes(p, { radiusKm: 300, days: 30, minMag: 4.0, limit: 15 });
}

/* ---------- the standard feeds ---------- */
async function cnLiveWeather(p){
  const wx = await lkWeather(p, cnTzFor(p));
  if (wx && typeof cnElevation === 'function') wx.metres = cnElevation(p);
  return wx;
}
async function cnLiveSea(p){ return lkSea(p, cnTzFor(p)); }
async function cnLiveAir(p){ return lkAir(p, cnTzFor(p), 'dust'); }
async function cnLiveHolidays(p){
  if (p && p.abbr === 'HKG') return lkHolidays('HK');
  if (p && p.abbr === 'MAC') return lkHolidays('MO');
  return lkHolidays('CN');
}
function cnHolidayNow(list, p){ return lkHolidayNow(list, cnTzFor(p)); }
function cnSunEvent(p){ return lkSunEvent(p); }
function cnMoon(){ return lkMoon(); }
async function cnLiveSky(p){ return lkSky(p, cnTzFor(p)); }

function cnSkyNote(p){
  if (!p) return null;
  const high = typeof cnIsHighland === 'function' && cnIsHighland(p);
  const desert = typeof cnIsDesert === 'function' && cnIsDesert(p);
  const grass = typeof cnIsGrassland === 'function' && cnIsGrassland(p);
  if (!high && !desert && !grass) return null;
  return { note: 'Dark, dry air and nothing on the horizon, which is the best combination there is. '
    + 'The plateau and the northwestern deserts have some of the clearest night skies in Asia, and '
    + 'the cold months are the clearest of all if you can stand being out in them.' };
}

function cnMealClock(){
  return { breakfast: '06:30 to 09:00, and it is a proper meal eaten out: baozi, youtiao and soy '
             + 'milk in the north, congee and rice rolls in the south, and the good places sell out',
           lunch:     '11:30 to 13:30, and that is early rather than flexible. A restaurant kitchen '
             + 'often shuts at two and reopens at five',
           dinner:    '17:30 to 20:30, earlier than anywhere in Europe. Arriving at nine means '
             + 'street food or a late-night place rather than a restaurant',
           note:      'Tea or hot water arrives first and keeps arriving. Dishes come as they are '
             + 'ready and are shared from the middle, and a table of four ordering four dishes plus '
             + 'rice is about right rather than a course each.' };
}
