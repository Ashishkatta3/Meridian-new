/* ===========================================================
   VIETNAM — live conditions

   Built on core/livekit.js, which holds everything that is not
   Vietnamese about a live panel. What is here is the part a
   reader planning a trip to Vietnam would actually want:

     - which of the three climates they are standing in. Vietnam
       is one country with three weather systems, and the centre
       is out of step with both ends: its wet season is September
       to December, peaking in October and November, which is
       exactly when the north and south are at their driest and
       therefore when most people travel. Hue in November is one
       of the wettest places in Southeast Asia. Nothing else about
       travelling here catches people out so reliably.

     - typhoons, which track south through the season and hit the
       centre hardest in September and October. Landfall closes Ha
       Long Bay and the Con Dao and Phu Quoc ferries for a day or
       two at a time.

     - the rice calendar for the northern terraces, which is the
       whole reason to go to Sapa, Mu Cang Chai or Hoang Su Phi
       and which has a window of about three weeks. Flooded and
       silver in late May, green all summer, gold from the middle
       of September, cut by October.

     - the cold, which nobody packs for. Hanoi drops to ten
       degrees in January, Sapa sees snow, and Da Lat needs a
       jacket at night in every month of the year.

     - Tet, the lunar new year, the one week when the country
       stops. Worked out from the lunar calendar rather than
       carried as a table of dates, because a table goes stale and
       then quietly misinforms someone a year later.

   One time zone, UTC+7, with no daylight saving.

   Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

const VN_TZ = 'Asia/Ho_Chi_Minh';

function vnTzFor(){ return VN_TZ; }
function vnLiveReady(){ return typeof lkReady === 'function' && lkReady(); }
function vnLocalTime(){ return lkLocalTime(VN_TZ); }
function vnLocalHour(){ return lkLocalHour(VN_TZ); }

/* Vietnam keeps one zone for seventeen hundred kilometres of
   latitude, which affects the day length rather than the clock:
   Sapa in December gets about eleven hours of daylight and Phu
   Quoc about eleven and a half, but the far north goes dark
   noticeably earlier in winter. */
function vnClockVsSun(p){
  if (!p) return null;
  const solarOffsetMin = Math.round((p.lon - 105) * 4);
  if (Math.abs(solarOffsetMin) < 12) return null;
  const mins = Math.abs(solarOffsetMin);
  return { mins: mins, note: solarOffsetMin > 0
    ? 'The sun here runs about ' + mins + ' minutes ahead of the clock, so sunrise and '
      + 'sunset both come earlier than they do in Hanoi.'
    : 'The sun here runs about ' + mins + ' minutes behind the clock.' };
}

/* ---------- which climate ---------- */
function vnZoneNote(p, date){
  if (!p || typeof vnZoneOf !== 'function') return null;
  const z = vnZoneOf(p);
  if (!z) return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const wet = (typeof vnWetMonths === 'function' ? vnWetMonths(p) : []).indexOf(m) !== -1;

  if (z === 'north'){
    if (m === 12 || m <= 2) return { zone: 'north', state: 'cool',
      note: 'Northern winter. Cold, often grey and drizzly rather than sunny, with Hanoi '
        + 'around ten to eighteen degrees and the mountains much colder. Dry, but not warm.' };
    if (m >= 3 && m <= 4) return { zone: 'north', state: 'good',
      note: 'Spring in the north, and the best stretch of the year here: warm, mostly dry '
        + 'and clear before the summer rain starts.' };
    if (wet) return { zone: 'north', state: 'wet',
      note: 'The northern wet season. Hot, humid and heavy afternoon rain, which is also '
        + 'when the terraces are at their greenest.' };
    return { zone: 'north', state: 'good',
      note: 'Autumn in the north, which Hanoi considers its best season: dry, clear and '
        + 'no longer hot. This is when the rice turns gold in the mountains.' };
  }

  if (z === 'centre'){
    if (m >= 9 && m <= 12) return { zone: 'centre', state: 'wet',
      note: 'The central wet season, and the thing that catches people out. The north and '
        + 'the south are both dry now and this strip is not: October and November are the '
        + 'wettest months of the year in Hue and Hoi An, with flooding in the old town most '
        + 'years and the Hai Van pass closed in the worst of it.' };
    if (m >= 2 && m <= 8) return { zone: 'centre', state: 'good',
      note: 'The dry half of the year in central Vietnam, which runs roughly February to '
        + 'August and is the opposite of the north’s. Hot from May, but dry.' };
    return { zone: 'centre', state: 'turning',
      note: 'Central Vietnam is between seasons. The rain is finishing and the beaches are '
        + 'coming back.' };
  }

  if (m >= 12 || m <= 4) return { zone: 'south', state: 'dry',
    note: 'The southern dry season, and the best months on the Mekong and Phu Quoc. Hot, '
      + 'but with almost no rain.' };
  return { zone: 'south', state: 'wet',
    note: 'The southern wet season, which means a heavy downpour most afternoons that rarely '
      + 'lasts more than an hour. It is not a reason to stay away.' };
}

/* ---------- typhoons ---------- */
function vnTyphoonNote(p, date){
  if (!p || typeof vnTyphoonExposure !== 'function') return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  if (m < 6 || m > 11) return null;
  const e = vnTyphoonExposure(p);
  if (e === 'low') return null;
  if (e === 'high')
    return 'Typhoon season, and this coast takes the worst of it. September and October are '
      + 'the peak months; a landfall means two or three days of serious rain, cancelled '
      + 'flights and closed passes. Worth insuring and worth keeping the itinerary loose.';
  return 'Typhoon season. The north is exposed earliest, from about June to August. Ha Long '
    + 'Bay cruises are cancelled outright when a storm is near, which is the right call and '
    + 'is not usually refunded as a weather event.';
}

/* ---------- the rice calendar ----------

   The reason people go to the northern terraces, and a window of
   about three weeks. Worth being precise about, because the
   photographs that persuade people to go are all taken in the
   same fortnight of September.                                  */
function vnRiceNote(p, date){
  if (!p) return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1, day = d.getUTCDate();
  const terraces = typeof vnIsTerraces === 'function' && vnIsTerraces(p);
  const lowland = typeof vnIsLowlandRice === 'function' && vnIsLowlandRice(p);

  if (terraces){
    if (m === 5 || (m === 6 && day <= 15))
      return 'Water season on the terraces. The fields are flooded and mirror the sky, which '
        + 'is the other photograph people come for and is far less crowded than the harvest.';
    if (m >= 6 && m <= 8)
      return 'The terraces are green and growing. Handsome rather than spectacular, and the '
        + 'wettest months to be walking them.';
    if (m === 9 || (m === 10 && day <= 10))
      return 'Harvest. The terraces are gold for about three weeks from the middle of '
        + 'September, which is the narrow window every photograph of northern Vietnam is '
        + 'taken in. Beds in Mu Cang Chai and Sapa go months ahead for it.';
    if (m === 10 || m === 11)
      return 'Cut. The terraces are brown stubble now and will be until the water goes back '
        + 'on in May. Still a fine walk, but not the picture.';
    return 'Out of season on the terraces: bare earth and stubble until the flooding in May. '
      + 'These are one-crop fields, so there is no second chance in the year.';
  }

  if (lowland)
    return 'The delta and the lowland paddy run two or three crops a year, so there is green '
      + 'rice somewhere at almost any time and no season to wait for.';
  return null;
}

/* ---------- Tet ----------

   The lunar new year, which falls between late January and the
   middle of February. The country effectively closes for three to
   five days: transport sells out weeks ahead, a great many
   restaurants and museums shut, and prices rise. Worked out from
   the lunar calendar rather than tabulated.                     */
function vnTetDate(year){
  try {
    /* The Chinese lunar calendar that the browser carries is the
       same one Vietnam uses for Tet in all but a handful of years,
       where a time-zone difference moves it by a day. Close enough
       to warn someone, and the panel says so. */
    const f = new Intl.DateTimeFormat('en-u-ca-chinese-nu-latn',
      { month: 'numeric', day: 'numeric', timeZone: 'UTC' });
    for (let d = Date.UTC(year, 0, 15); d <= Date.UTC(year, 1, 25); d += 86400000){
      const parts = f.format(new Date(d)).split('/');
      if (+parts[0] === 1 && +parts[1] === 1) return new Date(d);
    }
  } catch(e){}
  return null;
}

function vnTetNote(date){
  const d = date || new Date();
  const tet = vnTetDate(d.getUTCFullYear()) || vnTetDate(d.getUTCFullYear() + 1);
  if (!tet) return null;
  const days = Math.round((tet.getTime() - d.getTime()) / 86400000);

  if (days <= 0 && days > -6)
    return { state: 'now', note: 'Tet. The country is closed: most restaurants and museums '
      + 'shut for three to five days, transport is full of people going home, and the cities '
      + 'empty out while the villages fill. Beautiful to witness and very hard to travel in.' };
  if (days > 0 && days <= 21)
    return { state: 'soon', days: days,
      note: 'Tet falls in ' + days + ' day' + (days === 1 ? '' : 's') + '. Trains, buses and '
        + 'flights sell out well before this point, hotels raise their rates, and a great '
        + 'many businesses close for the week around it. Plan around it rather than through it.' };
  if (days < 0 && days >= -14)
    return { state: 'after', note: 'The fortnight after Tet, when the country is still half '
      + 'on holiday and the pagodas are at their busiest of the year.' };
  return null;
}

/* ---------- heat and cold ---------- */
function vnHeatNote(p, wx){
  if (!p || !wx || !wx.current) return null;
  const feels = wx.current.apparent_temperature;
  const rh = wx.current.relative_humidity_2m;
  if (feels == null) return null;
  const hi = typeof vnIsHighland === 'function' && vnIsHighland(p);

  if (feels >= 42)
    return { level: 'extreme', feels: Math.round(feels),
      note: 'Dangerous, and humid, which is the part that matters: the body cannot shed heat '
        + 'when the air is this wet. Nothing strenuous between eleven and four.' };
  if (feels >= 37)
    return { level: 'severe', feels: Math.round(feels),
      note: 'Very hot and very humid. The Vietnamese answer is a long lunch and a nap, and '
        + 'it is the correct one.' };
  if (feels >= 33)
    return { level: 'hot', feels: Math.round(feels),
      note: 'Hot and sticky' + (rh != null ? ' at ' + Math.round(rh) + ' per cent humidity' : '')
        + '. Fine early and after four.' };
  if (feels <= 10)
    return { level: 'cold', feels: Math.round(feels),
      note: hi
        ? 'Genuinely cold, and the northern mountains are not heated. Sapa and Ha Giang get '
          + 'down to freezing in January and occasionally see snow, which almost nobody '
          + 'packs for.'
        : 'Cold for Vietnam. Northern winters are damp and grey rather than crisp, and the '
          + 'buildings have no heating, so it feels colder indoors than out.' };
  return null;
}

/* ---------- the caves ---------- */
function vnCaveNote(p){
  if (!p || typeof vnCaveSeason !== 'function') return null;
  const w = vnCaveSeason(p);
  if (!w) return null;
  return 'Open from ' + w[0] + ' to ' + w[1] + '. The river caves flood when the water is '
    + 'high and close without much notice, and the expedition caves do not run at all '
    + 'outside their season, so book the trip before the flights.';
}

/* ---------- the season, in a sentence ---------- */
function vnSeasonNote(p, date){
  const z = vnZoneNote(p, date);
  return z ? z.note : null;
}

/* ---------- the live calls ---------- */
async function vnLiveWeather(p){
  return lkWeather(p, {
    tz: VN_TZ,
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,'
           + 'weather_code,wind_speed_10m,wind_direction_10m,cloud_cover',
    hourly: 'temperature_2m,precipitation_probability,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,'
         + 'precipitation_probability_max,uv_index_max'
  });
}

async function vnLiveSea(p){ return lkSea(p, VN_TZ); }
async function vnLiveAir(p){ return lkAir(p, VN_TZ, 'pm2_5'); }

/* Hanoi and Ho Chi Minh City both have serious particulate
   problems, Hanoi worst from November to March when cold air
   traps the smoke from the delta brick kilns and the traffic. */
function vnCalima(air, p){
  if (!p || !air || air.pm25 == null) return null;
  const city = ['HAN', 'SGN'].indexOf(p.abbr) !== -1;
  const pm = air.pm25;
  if (pm >= 150)
    return { pm: Math.round(pm), level: 'hazardous',
      note: 'Hazardous air.' + (city ? ' Hanoi’s winter inversions trap traffic exhaust '
        + 'and smoke from the delta brick kilns for days at a time.' : '')
        + ' A mask is sensible and the long walk can wait.' };
  if (pm >= 75)
    return { pm: Math.round(pm), level: 'unhealthy',
      note: 'Unhealthy air. Noticeable as a haze over the city and as a taste. Anyone with '
        + 'asthma will feel it.' };
  if (pm >= 35)
    return { pm: Math.round(pm), level: 'moderate',
      note: 'Hazy but not a day-changer.' };
  return null;
}

/* Snow falls in Vietnam perhaps once a year, on the highest
   northern passes, and makes the national news when it does. */
function vnSnowNote(p, wx){
  if (!p || typeof vnIsHighland !== 'function' || !vnIsHighland(p)) return null;
  if (vnElevation(p) < 1400) return null;
  const lo = wx && wx.daily && wx.daily.temperature_2m_min
    ? wx.daily.temperature_2m_min[0] : null;
  if (lo == null || lo > 3) return null;
  return 'Close to freezing up here. Snow and rime ice do happen on Fansipan and the Ha '
    + 'Giang passes a few days most winters, which closes roads and brings half of Hanoi up '
    + 'to look at it.';
}

/* Vietnam is seismically quiet by regional standards; the
   northwest has shallow faults and the rest very little. */
function vnIsSeismic(p){
  if (!p) return false;
  return ['SAP', 'HAG'].indexOf(p.abbr) !== -1;
}

async function vnLiveSeismic(p){
  if (!vnIsSeismic(p)) return null;
  return lkQuakes(p, { radiusKm: 400, minMag: 4.0, days: 30 });
}

async function vnLiveHolidays(){ return lkHolidays('VN'); }
function vnHolidayNow(list){ return lkHolidayNow(list, VN_TZ); }

function vnSunEvent(p){ return lkSunEvent(p); }
function vnMoon(){ return lkMoon(); }
async function vnLiveSky(p){
  const wx = await lkWeather(p, { tz: VN_TZ, hourly: 'cloud_cover' });
  return lkSky(wx);
}

function vnSkyNote(p){
  if (!p) return null;
  const dark = ['HAG-ma-pi-leng', 'HAG-du-gia', 'SAP-y-ty', 'QBI-hang-en',
                'PQC-con-dao', 'PQC-nam-du', 'QNH-ly-son'];
  if (dark.indexOf(p.id) === -1) return null;
  return 'Dark enough here for the Milky Way on a clear moonless night. The northern '
    + 'mountains and the offshore islands are the only places in Vietnam that are.';
}

/* The meal clock. Vietnam eats very early and the good places
   sell out rather than close, which is a different problem. */
function vnMealClock(){
  const h = lkLocalHour(VN_TZ);
  if (h < 6) return 'Too early for most things, though the pho pots are already on.';
  if (h < 10) return 'Breakfast, which here means pho or banh mi, eaten between six and nine. '
    + 'The best pho places sell out and shut by ten.';
  if (h < 14) return 'Lunch, from about eleven. Com binh dan, the point-at-it rice shops, are '
    + 'at their best now and empty by two.';
  if (h < 17) return 'The quiet stretch, filled with iced coffee on a low stool.';
  if (h < 22) return 'Evening. Bia hoi from about five, and the street kitchens from six.';
  return 'Late, but a city of any size will still have a chao or a banh mi cart going.';
}
