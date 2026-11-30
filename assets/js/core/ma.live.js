/* ===========================================================
   MOROCCO — live conditions

   Built on core/livekit.js, which holds everything that is not
   Moroccan about a live panel. What is here is the part a reader
   planning a trip to Morocco would actually want:

     - the Islamic calendar, worked out rather than guessed. The
       Hijri year is eleven days shorter than the Gregorian one,
       so Ramadan moves backwards through the seasons and a
       traveller who books without checking will find the kitchens
       shut by day, the medina transformed after sunset, and the
       country keeping different hours entirely.

     - whether the souks are open, which turns on the hour and on
       the day: most of the medina shuts for Friday midday prayers
       and a good deal of it stays shut all Friday afternoon.

     - the heat, in two different forms. The pre-Saharan south
       passes forty-five degrees in July and the advice is simply
       not to be there. Marrakesh is a dry forty, which is
       survivable and still shapes the whole day.

     - the chergui, the Saharan wind that can add fifteen degrees
       to an Atlantic afternoon in a few hours and fill the air
       with dust while it does.

     - snow, which surprises people: the High Atlas passes close
       and Toubkal needs crampons into May.

   One time zone, which since 2018 stays on UTC+1 all year except
   during Ramadan, when the country moves back an hour. That is
   handled by the zone database rather than guessed at here.

   Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

const MA_TZ = 'Africa/Casablanca';

function maTzFor(){ return MA_TZ; }
function maLiveReady(){ return typeof lkReady === 'function' && lkReady(); }
function maLocalTime(){ return lkLocalTime(MA_TZ); }
function maLocalHour(){ return lkLocalHour(MA_TZ); }

/* ---------- the Islamic calendar ---------- */

/* Read from the platform's own Umm al-Qura calendar rather than
   computed, because lunar months depend on observation and any
   arithmetic version drifts by a day either way. */
function maHijri(date){
  try {
    const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',
      { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: MA_TZ });
    const parts = fmt.formatToParts(date || new Date());
    const get = t => Number((parts.find(x => x.type === t) || {}).value);
    const d = get('day'), m = get('month'), y = get('year');
    if (!d || !m || !y) return null;
    return { day: d, month: m, year: y, name: MA_HIJRI_MONTHS[m - 1] || '' };
  } catch (e){ return null; }
}

const MA_HIJRI_MONTHS = [
  'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
  'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Shaban',
  'Ramadan', 'Shawwal', 'Dhu al-Qidah', 'Dhu al-Hijjah'
];

/* What the religious calendar means in practice, which is the
   only reason to show it. */
function maIslamicNote(p, date){
  const h = maHijri(date);
  if (!h) return null;
  const hour = lkLocalHour(MA_TZ);

  if (h.month === 9){
    const last = h.day >= 25;
    return {
      title: h.day + ' Ramadan ' + h.year,
      note: (hour >= 5 && hour < 19
        ? 'Fasting hours. Most restaurants outside the hotels are shut, cafés are '
          + 'closed and eating or drinking in the street is not done. '
        : 'After the fast. The medina is busier now than at any other time of year and '
          + 'the food stalls run until very late. ')
        + 'Opening hours for sites and offices are shortened throughout the month'
        + (last ? ', and the last ten nights are the busiest of all.' : '.')
    };
  }
  if (h.month === 10 && h.day <= 3)
    return { title: 'Eid al-Fitr', note: 'The end of Ramadan. Almost everything is shut '
           + 'for two or three days, transport is full and the whole country is '
           + 'travelling to family.' };
  if (h.month === 12 && h.day >= 9 && h.day <= 13)
    return { title: 'Eid al-Adha', note: 'The feast of the sacrifice. Shops, transport '
           + 'and most sites close for several days and a sheep is bought and killed in '
           + 'almost every household, which is visible everywhere.' };
  if (h.month === 8 && h.day >= 20)
    return { title: h.day + ' Shaban ' + h.year,
             note: 'Ramadan begins in about ' + (30 - h.day) + ' days, give or take a '
                 + 'day depending on the moon sighting. Worth knowing if the trip runs '
                 + 'into it.' };

  return { title: h.day + ' ' + h.name + ' ' + h.year, note: null };
}

/* ---------- what is open ---------- */

/* The practical question in a medina, which is neither the
   weather nor the date but whether the shutters are up. */
function maSoukClock(p, date){
  if (!p || typeof maIsMedina !== 'function' || !maIsMedina(p)) return null;
  const hour = lkLocalHour(MA_TZ);
  const day = new Date(lkLocalDateStr(MA_TZ) + 'T12:00:00').getDay();
  const friday = (day === 5);

  const h = maHijri(date);
  if (h && h.month === 9)
    return { now: 'Ramadan hours',
             note: 'The souks open late, shut in the afternoon and then run until well '
                 + 'after midnight. The evening is when the medina is at its best all '
                 + 'year, and in Ramadan that is doubly true.' };

  if (friday && hour >= 11 && hour < 15)
    return { now: 'Friday prayers',
             note: 'Most of the souk is shut between about noon and three on a Friday, '
                 + 'and some of it stays shut for the rest of the day. It is also '
                 + 'couscous day, which every household observes.' };
  if (hour < 9) return { now: 'Opening', note: 'Shutters go up from about nine. The '
      + 'first hour is the only quiet one, and the light in the covered lanes is best '
      + 'then.' };
  if (hour < 13) return { now: 'Open', note: 'The working morning, which is when the '
      + 'craftsmen are actually at the bench rather than selling.' };
  if (hour < 16) return { now: 'Quiet', note: 'A good deal shuts for a few hours in the '
      + 'afternoon, particularly in the heat. The tourist lanes stay open.' };
  if (hour < 21) return { now: 'Open and busy', note: 'The evening, which is when the '
      + 'medina fills up with people who live there rather than visit it.' };
  return { now: 'Closing', note: 'Most of the souk is down by nine, though the food '
      + 'stalls on the main squares run much later.' };
}

/* ---------- the heat ---------- */

function maHeatNote(p, wx){
  if (!p || !wx || !wx.current) return null;
  const feels = wx.current.apparent_temperature;
  if (feels == null) return null;

  const furnace = (typeof maIsFurnace === 'function') && maIsFurnace(p);
  const site = (typeof maIsOpenSite === 'function') && maIsOpenSite(p);

  if (feels >= 45)
    return { level: 'extreme',
             note: 'Dangerous. In the pre-Saharan south this is normal for July and '
                 + 'August and the honest advice is to be somewhere else. If you are '
                 + 'here, do nothing between eleven and five.' };
  if (feels >= 40)
    return { level: 'severe',
             note: 'Very hot, and dry, which hides how much water you are losing. '
                 + (site ? 'There is no shade on an open site. Go at opening and be '
                         + 'finished by eleven.' : 'Plan around the middle of the day.') };
  if (feels >= 35)
    return { level: 'hot',
             note: 'Hot but manageable in the dry air. The locals stop between one and '
                 + 'four and so should you; the evening is when the country comes out.' };
  if (feels <= 5 && typeof maIsHighAltitude === 'function' && maIsHighAltitude(p))
    return { level: 'cold',
             note: 'Cold. Mountain and desert nights here go below freezing and most '
                 + 'riads and kasbah guesthouses are not heated beyond a brazier.' };
  return null;
}

/* The desert at night, which is the thing nobody packs for. */
function maDesertNightNote(p, wx){
  if (!p || typeof maIsDesert !== 'function' || !maIsDesert(p)) return null;
  const lo = wx && wx.daily && wx.daily.temperature_2m_min
    ? wx.daily.temperature_2m_min[0] : null;
  if (lo == null) return null;
  if (lo <= 8)
    return { low: Math.round(lo),
             note: 'The desert loses its heat the moment the sun goes, and a camp at '
                 + 'this low needs more than the blanket they hand you. Take a fleece '
                 + 'and socks even in a hot month.' };
  if (lo <= 15)
    return { low: Math.round(lo),
             note: 'Cool after dark, which after a forty-degree afternoon feels colder '
                 + 'than the number.' };
  return null;
}

/* ---------- the chergui ---------- */

/* A hot dry easterly off the Sahara. On the Atlantic coast it
   reverses the usual sea breeze and can put fifteen degrees on
   an afternoon; inland it fills the air with dust. */
function maCherguiNote(p, wx, air){
  if (!p || typeof maIsCherguiProne !== 'function' || !maIsCherguiProne(p)) return null;
  if (!wx || !wx.current) return null;
  const dir = wx.current.wind_direction_10m;
  const t = wx.current.temperature_2m;
  if (dir == null) return null;

  const easterly = (dir >= 60 && dir <= 160);
  const pm10 = air && air.current && air.current.pm10;
  const dusty = pm10 != null && pm10 > 60;

  if (!easterly && !dusty) return null;
  return {
    note: (easterly
      ? 'The wind is off the desert rather than the sea, which is the chergui. '
      : 'Dust in the air from the interior. ')
      + (t != null && t >= 35 ? 'It can add ten or fifteen degrees to a coastal '
         + 'afternoon and it will not drop until the wind backs. ' : '')
      + (dusty ? 'PM10 is at ' + Math.round(pm10) + ', which is haze you can see and '
         + 'grit you can taste.' : 'Expect haze rather than the usual clear light.')
  };
}

/* ---------- snow and the passes ---------- */

function maSnowNote(p, wx){
  if (!p || typeof maIsMountain !== 'function' || !maIsMountain(p)) return null;
  const doy = lkDayOfYear(new Date());
  const snow = wx && wx.daily && wx.daily.snowfall_sum
    ? wx.daily.snowfall_sum.slice(0, 5).reduce((a, b) => a + (b || 0), 0) : 0;

  if (snow >= 3)
    return { cm: Math.round(snow),
             note: 'Snow forecast. The Tichka and Test passes close without much warning '
                 + 'when it comes down, and the alternative is several hundred '
                 + 'kilometres round.' };
  if (doy >= 335 || doy <= 90)
    return { cm: 0,
             note: 'Winter in the Atlas. The high passes can shut at any time, Toubkal '
                 + 'is a snow climb needing crampons and an axe, and the valley '
                 + 'guesthouses are cold.' };
  if (doy >= 91 && doy <= 151 && typeof maElevation === 'function' && maElevation(p) >= 2500)
    return { cm: 0,
             note: 'Snow lingers on the north faces into May up here, and the Toubkal '
                 + 'summit is still a winter proposition well into spring.' };
  return null;
}

/* ---------- the wind coast ---------- */

function maWindNote(p, wx){
  if (!p || typeof maIsWindCoast !== 'function' || !maIsWindCoast(p)) return null;
  if (!wx || !wx.current) return null;
  const kmh = wx.current.wind_speed_10m;
  if (kmh == null) return null;
  const knots = Math.round(kmh / 1.852);

  if (knots >= 20)
    return { knots: knots,
             note: 'Blowing properly. This is what people come here for, and it is also '
                 + 'why the beach is not a sunbathing proposition this afternoon.' };
  if (knots >= 12)
    return { knots: knots,
             note: 'A working breeze, which suits a bigger sail or a kite. It usually '
                 + 'builds through the afternoon.' };
  return { knots: knots,
           note: 'Light for here. The trade wind normally gets up around midday and '
               + 'holds until evening.' };
}

/* ---------- the season ---------- */

function maSeasonNote(p, date){
  if (!p) return null;
  const doy = lkDayOfYear(date || new Date());

  if (typeof maIsDesert === 'function' && maIsDesert(p)){
    if (doy >= 152 && doy <= 258)
      return { name: 'Desert summer',
               note: 'The wrong half of the year for the Sahara. Forty-five degrees is '
                   + 'routine and the camps mostly shut. October to April is the season.' };
    return { name: 'Desert season',
             note: 'Warm days, cold nights and clear skies, which is what the desert is '
                 + 'for. December and January nights go near freezing.' };
  }
  if (typeof maIsMountain === 'function' && maIsMountain(p)){
    if (doy >= 152 && doy <= 273)
      return { name: 'Walking season',
               note: 'June to September is when the Atlas is for walking: passes open, '
                   + 'refuges staffed, and twenty degrees cooler than Marrakesh.' };
    return { name: 'Snow season',
             note: 'Cold, with snow on the high ground and some of it on the roads. '
                 + 'Oukaïmeden runs lifts when there is enough.' };
  }
  if (doy >= 60 && doy <= 151)
    return { name: 'Spring',
             note: 'The best season in the country: almond and rose blossom, green '
                 + 'valleys, comfortable cities and the desert still cool.' };
  if (doy >= 259 && doy <= 334)
    return { name: 'Autumn',
             note: 'The other good one. The heat has gone, the dates are harvested and '
                 + 'the light is at its best.' };
  if (doy >= 152 && doy <= 258)
    return { name: 'Summer',
             note: 'Hot inland and pleasant on the Atlantic, where the sea breeze keeps '
                 + 'Essaouira and Agadir fifteen degrees below Marrakesh.' };
  return { name: 'Winter',
           note: 'Mild and bright in the cities, cold at night everywhere, and wet in '
               + 'the north. The riads without heating are the thing to check.' };
}

/* ---------- data ---------- */

async function maLiveWeather(p){
  return lkWeather(p, {
    tz: MA_TZ,
    hourly: 'temperature_2m,apparent_temperature,precipitation_probability,uv_index',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,'
         + 'precipitation_probability_max,uv_index_max,wind_gusts_10m_max,'
         + 'snowfall_sum,sunrise,sunset,daylight_duration'
  });
}

async function maLiveSea(p){ return lkSea(p, MA_TZ); }
async function maLiveAir(p){ return lkAir(p, MA_TZ, 'dust'); }

/* Agadir was destroyed in 1960 by a moderate earthquake at very
   shallow depth, and the Al Haouz earthquake of 2023 was in the
   High Atlas south of Marrakesh. */
function maIsSeismic(p){
  if (!p) return false;
  return ['AGA','MRK','ATH','TAN','CHE','OUJ','ATM'].indexOf(p.abbr) !== -1;
}

async function maLiveSeismic(p){
  if (!maIsSeismic(p)) return null;
  return lkQuakes(p, { radiusKm: 300, minMag: 3.0, days: 30 });
}

async function maLiveHolidays(){ return lkHolidays('MA'); }
function maHolidayNow(list){ return lkHolidayNow(list, MA_TZ); }

function maSunEvent(p){ return lkSunEvent(p); }
function maMoon(){ return lkMoon(); }
async function maLiveSky(p){
  const wx = await lkWeather(p, { tz: MA_TZ, hourly: 'cloud_cover' });
  return lkSky(wx);
}

/* The Sahara and the Anti-Atlas have some of the darkest
   accessible skies in the northern hemisphere. */
function maSkyNote(p){
  if (!p) return null;
  if ((p.flags || []).indexOf('darksky') === -1) return null;
  return 'Almost no light pollution out here. The Milky Way is visible to the naked eye '
       + 'on a moonless night and the desert camps turn their lamps off for it.';
}
