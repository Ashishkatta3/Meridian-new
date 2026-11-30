/* ===========================================================
   MEXICO — live conditions

   Built on core/livekit.js, which holds everything that is not
   Mexican about a live panel. What is here is the part a reader
   planning a trip to Mexico would actually want:

     - the heat at an open archaeological site. Chichén Itzá has
       no shade anywhere on it and the stone radiates. The hour
       you arrive is the whole difference between the visit and an
       ordeal, so the panel works out what the next few hours look
       like rather than reporting a number.

     - altitude. The capital is at two thousand two hundred and
       forty metres and a good part of the country is higher. It
       is not dangerous at these heights but it is the reason the
       first evening feels strange and the beer works faster.

     - the hurricane season, which runs on two coasts at once with
       different start dates, and which is the single thing most
       worth knowing before booking the Caribbean in September.

     - the monarchs and the grey whales, both of which are hard
       seasons rather than vague ones, and both of which people
       book the wrong month for.

     - Day of the Dead, which is a date rather than a mood, and
       which in Michoacán and Oaxaca fills every bed for a week.

   Mexico has four time zones. The one that catches people is
   Quintana Roo, which left daylight saving in 2015 and sits an
   hour ahead of the rest of the peninsula all year.

   Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

const MX_TZ_CENTRAL  = 'America/Mexico_City';
const MX_TZ_PACIFIC  = 'America/Mazatlan';
const MX_TZ_NORTHWEST= 'America/Tijuana';
const MX_TZ_QROO     = 'America/Cancun';

/* Which zone a place is in. Quintana Roo is its own, Baja
   California follows the US Pacific, and Baja Sur, Sonora,
   Sinaloa and Nayarit sit on mountain time. */
function mxTzFor(p){
  if (!p) return MX_TZ_CENTRAL;
  if (p.abbr === 'RIV') return MX_TZ_QROO;
  if (p.abbr === 'BCN') return MX_TZ_NORTHWEST;
  if (['BCS','SON','NAY','CHI'].indexOf(p.abbr) !== -1) return MX_TZ_PACIFIC;
  return MX_TZ_CENTRAL;
}

function mxLiveReady(){ return typeof lkReady === 'function' && lkReady(); }

function mxLocalTime(p){ return lkLocalTime(mxTzFor(p)); }
function mxLocalHour(p){ return lkLocalHour(mxTzFor(p)); }

/* Sonora and Quintana Roo do not change their clocks, and since
   2022 neither does most of the country. Worth saying once,
   because every guidebook older than that says otherwise. */
function mxClockNote(p){
  if (!p) return null;
  if (p.abbr === 'RIV')
    return 'Quintana Roo is an hour ahead of the rest of the peninsula all year, '
         + 'and does not change its clocks. Check which one your flight is quoted in.';
  if (p.abbr === 'SON')
    return 'Sonora has never kept daylight saving, so it tracks Arizona rather than '
         + 'the rest of Mexico.';
  if (p.abbr === 'BCN')
    return 'Baja California still changes its clocks with California, which is the '
         + 'only part of Mexico that does.';
  return null;
}

/* ---------- the heat at an open site ---------- */

/* What the next few hours look like somewhere with no shade. The
   figure that matters is the apparent temperature rather than the
   air temperature, because at eighty per cent humidity in the
   Yucatán thirty-four degrees feels like forty-four. */
function mxSiteHour(p, wx){
  if (!p || !wx || !wx.hourly || !wx.hourly.time) return null;
  if (typeof mxIsOpenSite === 'function' && !mxIsOpenSite(p)
      && typeof mxIsHot === 'function' && !mxIsHot(p)) return null;

  const h = wx.hourly;
  const feels = h.apparent_temperature || h.temperature_2m;
  if (!feels) return null;

  const tz = mxTzFor(p);
  const nowH = lkLocalHour(tz);

  /* Look at the opening hours, which for almost every site in the
     country are eight to five. */
  let bestI = -1, bestV = Infinity, peakV = -Infinity, peakI = -1;
  for (let i = 0; i < Math.min(h.time.length, 30); i++){
    const t = h.time[i];
    const hh = Number(String(t).slice(11, 13));
    if (hh < 8 || hh > 16) continue;
    const v = feels[i];
    if (v == null) continue;
    if (v < bestV){ bestV = v; bestI = i; }
    if (v > peakV){ peakV = v; peakI = i; }
  }
  if (bestI < 0) return null;

  const bestH = Number(String(h.time[bestI]).slice(11, 13));
  const peakH = peakI >= 0 ? Number(String(h.time[peakI]).slice(11, 13)) : null;

  let note;
  if (peakV >= 40){
    note = 'It peaks around ' + Math.round(peakV) + ' degrees at '
         + (peakH != null ? peakH + ':00' : 'midday')
         + '. At an open site that is genuinely dangerous: go at opening, '
         + 'carry more water than you think, and be off the stone by eleven.';
  } else if (peakV >= 35){
    note = 'It peaks around ' + Math.round(peakV) + ' degrees. There is no shade on '
         + 'most of these sites, so the first two hours after opening are worth '
         + 'getting up for.';
  } else if (peakV >= 30){
    note = 'Comfortable enough by local standards, but the stone holds the heat. '
         + 'Mid-afternoon is still the worst of it.';
  } else {
    note = 'A kind day for walking a site. Take the hat anyway; the sun here is '
         + 'stronger than the temperature suggests.';
  }

  return {
    best: bestH + ':00',
    feels: Math.round(bestV),
    peak: Math.round(peakV),
    nowHour: nowH,
    note: note
  };
}

/* ---------- altitude ---------- */

function mxAltitudeNote(p){
  if (!p || typeof mxIsHighAltitude !== 'function' || !mxIsHighAltitude(p)) return null;
  if (p.abbr === 'CDX')
    return { title: 'Two thousand two hundred metres',
             note: 'Not high enough to be a medical matter, high enough that the first '
                 + 'evening feels odd, the stairs are harder than they look and one '
                 + 'drink does the work of two. Give it a day.' };
  if (p.abbr === 'MOR' || p.abbr === 'PUE')
    return { title: 'Over two thousand metres',
             note: 'Hot in the sun and cold the moment it goes down, which is the thing '
                 + 'nobody packs for. The nights are genuinely cold from November.' };
  return { title: 'High ground',
           note: 'Thin dry air, strong sun and cold nights. The temperature figure below '
               + 'will feel hotter by day and colder after dark than it reads.' };
}

/* ---------- the hurricane season ---------- */

/* Two seasons on two coasts. The eastern Pacific opens on 15 May
   and the Atlantic on 1 June, and both run to the end of November,
   with September the worst month on either side. */
function mxHurricaneNote(p, date){
  if (!p || typeof mxIsHurricaneCoast !== 'function' || !mxIsHurricaneCoast(p)) return null;
  const d = date || new Date();
  const doy = lkDayOfYear(d);
  const atlantic = ['RIV','YUC','CMP','VER'].indexOf(p.abbr) !== -1;
  const opens = atlantic ? 152 : 135;        /* 1 June / 15 May */
  const shuts = 334;                          /* 30 November */

  if (doy < opens || doy > shuts){
    return { state: 'closed',
             note: 'Outside the season, which runs from '
                 + (atlantic ? '1 June' : '15 May') + ' to 30 November. This is the '
                 + 'settled half of the year and the reason the prices are what they are.' };
  }
  const peak = doy >= 244 && doy <= 288;      /* 1 Sept to 15 Oct */
  return {
    state: peak ? 'peak' : 'open',
    note: peak
      ? 'The peak weeks. Storms are still rare on any given day, but this is when '
        + 'they happen, so travel insurance that covers weather is worth having and '
        + 'a flexible booking is worth more than the discount.'
      : 'In season, though well outside the peak. Afternoon rain is likely and '
        + 'usually brief; a named storm is not.'
  };
}

/* ---------- the wildlife calendars ---------- */

/* The monarchs arrive in Michoacán in November and leave in March,
   and the colonies are at their densest and lowest in February. */
function mxMonarchNote(p, date){
  if (!p || typeof mxIsMonarchSite !== 'function' || !mxIsMonarchSite(p)) return null;
  const doy = lkDayOfYear(date || new Date());
  if (doy >= 309 || doy <= 90){
    const dense = doy >= 335 || doy <= 75;
    return { state: 'open',
             note: dense
               ? 'In season and at its best. The clusters are dense enough to bend the '
                 + 'branches, and on a warm still morning from about eleven the whole '
                 + 'colony takes off at once.'
               : 'In season. Early in it they are high and scattered; late in it they '
                 + 'are mating and the numbers are falling.' };
  }
  return { state: 'closed',
           note: 'The sanctuaries are shut. The butterflies are in Canada and the '
               + 'southern United States and come back in November.' };
}

/* Grey whales calve in the Baja lagoons from January to March and
   blue whales pass Loreto in the same months. */
function mxWhaleNote(p, date){
  if (!p || typeof mxIsWhaleWater !== 'function' || !mxIsWhaleWater(p)) return null;
  const doy = lkDayOfYear(date || new Date());
  const pacific = ['BCS','BCN'].indexOf(p.abbr) !== -1;
  if (pacific){
    if (doy >= 1 && doy <= 105)
      return { state: 'open',
               note: 'Grey whale season. The mothers bring the calves alongside the '
                   + 'boats in the lagoons, which happens almost nowhere else, and '
                   + 'February is the middle of it.' };
    if (doy >= 349)
      return { state: 'starting',
               note: 'The first greys are arriving from the Arctic. Numbers build '
                   + 'through January.' };
    return { state: 'closed',
             note: 'No grey whales now; they are in the Bering Sea. Blue and humpback '
                 + 'whales are in the Gulf from December.' };
  }
  if (doy >= 349 || doy <= 90)
    return { state: 'open', note: 'Humpbacks are in these waters from December to March.' };
  return { state: 'closed', note: 'Out of season for whales on this coast.' };
}

/* ---------- the calendar ---------- */

/* The dates that fill every hotel. Day of the Dead is fixed;
   Semana Santa moves with Easter and empties the cities onto the
   beaches for a fortnight. */
function mxFiesta(p, date){
  const d = date || new Date();
  const y = d.getFullYear();
  const doy = lkDayOfYear(d);
  const out = [];

  const add = (name, md, note, regions) => {
    if (regions && regions.indexOf(p && p.abbr) === -1) return;
    const target = lkDayOfYear(new Date(y, md[0] - 1, md[1]));
    const away = target - doy;
    if (away >= -2 && away <= 30)
      out.push({ name: name, date: md[1] + ' ' +
        ['January','February','March','April','May','June','July','August',
         'September','October','November','December'][md[0] - 1],
        away: away, when: away <= 0 ? 'now' : 'soon', note: note });
  };

  add('Day of the Dead', [11, 1],
      'Observed rather than performed in Michoacán and Oaxaca, where families sit in '
    + 'the cemeteries all night. Beds in Pátzcuaro and Oaxaca go months ahead.');
  add('Independence Day', [9, 16],
      'The grito is shouted from every town hall at eleven on the night of the 15th, '
    + 'and the whole country is in the square for it.');
  add('Guelaguetza', [7, 22],
      'Two Mondays of regional dance in Oaxaca, with the whole state represented. '
    + 'Tickets and beds both sell out.', ['OAX']);
  add('Feast of Guadalupe', [12, 12],
      'Several million people walk to the basilica in Mexico City, many of them on '
    + 'their knees for the last stretch.', ['CDX']);
  add('Carnival', [2, 20],
      'Mazatlán runs the third largest carnival in the world, and Veracruz the oldest '
    + 'in the country.', ['NAY','VER']);

  /* Semana Santa, which moves. */
  if (typeof lkEaster === 'function'){
    const e = lkEaster(y);
    const easterDoy = lkDayOfYear(e);
    const away = (easterDoy - 7) - doy;
    if (away >= -9 && away <= 30)
      out.push({ name: 'Semana Santa', date: 'Easter week', away: away,
        when: away <= 0 ? 'now' : 'soon',
        note: 'The whole country stops for a fortnight and goes to the coast. Beaches '
            + 'are full, roads are slow and the cities are unusually quiet.' });
  }

  if (!out.length) return null;
  out.sort((a, b) => a.away - b.away);
  return out[0];
}

/* ---------- the season ---------- */

function mxSeasonNote(p, date){
  if (!p) return null;
  const doy = lkDayOfYear(date || new Date());
  const dry = doy >= 305 || doy <= 120;      /* November to end April */

  if (typeof mxIsDesert === 'function' && ['BCN','BCS','SON','CHI'].indexOf(p.abbr) !== -1){
    if (doy >= 152 && doy <= 258)
      return { name: 'Desert summer',
               note: 'Forty degrees and more in the north. The sensible months here are '
                   + 'October to April, and the sea is the only relief in between.' };
    return { name: 'The good months',
             note: 'Warm days, cold nights and clear skies, which is what the northern '
                 + 'desert is for.' };
  }

  if (dry)
    return { name: 'Dry season',
             note: 'November to April: blue skies, no afternoon rain and the high season '
                 + 'for a reason. Book ahead between Christmas and Easter.' };

  if (doy >= 182 && doy <= 273)
    return { name: 'Rainy season',
             note: 'Rain comes in the late afternoon, hard, for an hour or two, and then '
                 + 'stops. Mornings are usually clear and the country is green, which it '
                 + 'is not in April.' };

  return { name: 'The turn',
           note: 'Between the seasons. Mornings clear, afternoons uncertain, and far '
               + 'fewer people than either peak.' };
}

/* ---------- data ---------- */

async function mxLiveWeather(p){
  return lkWeather(p, {
    tz: mxTzFor(p),
    hourly: 'temperature_2m,apparent_temperature,precipitation_probability,uv_index',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,'
         + 'precipitation_probability_max,uv_index_max,wind_gusts_10m_max,'
         + 'sunrise,sunset,daylight_duration'
  });
}

async function mxLiveSea(p){ return lkSea(p, mxTzFor(p)); }
async function mxLiveAir(p){ return lkAir(p, mxTzFor(p)); }

/* Mexico sits on four plates and the capital amplifies distant
   shaking because it is built on lake sediment, so a quake three
   hundred kilometres away is still worth reporting here. */
function mxIsSeismic(p){
  if (!p) return false;
  return ['CDX','MOR','PUE','GRO','OAX','CHP','MIC','JAL','VER','COL'].indexOf(p.abbr) !== -1;
}

async function mxLiveSeismic(p){
  if (!mxIsSeismic(p)) return null;
  return lkQuakes(p, { radiusKm: p.abbr === 'CDX' ? 400 : 300, minMag: 3.5, days: 14 });
}

async function mxLiveHolidays(){ return lkHolidays('MX'); }
function mxHolidayNow(list, p){ return lkHolidayNow(list, mxTzFor(p)); }

function mxSunEvent(p){ return lkSunEvent(p); }
function mxMoon(){ return lkMoon(); }
async function mxLiveSky(p){
  const wx = await lkWeather(p, { tz: mxTzFor(p), hourly: 'cloud_cover' });
  return lkSky(wx);
}
