/* ===========================================================
   FRANCE — live conditions

   Built on core/livekit.js, which holds everything that is not
   French about a live panel. What is here is the part a reader
   planning a trip to France would actually want:

     - the tide, which on the Channel and Atlantic coasts runs to
       fourteen metres at Mont-Saint-Michel and has drowned people
       who walked out at the wrong hour. The Mediterranean barely
       moves, so the panel only raises it where it matters.

     - the mistral, which comes down the Rhône valley at over a
       hundred kilometres an hour for three, six or nine days at a
       time, clears the sky completely and takes eight degrees off
       what the thermometer says.

     - lavender, which is six weeks and not a season. Valensole
       flowers from about the twentieth of June and is cut in the
       third week of July; Sault, three hundred metres higher, is
       two to three weeks behind. Most of the disappointed arrive
       in early August.

     - the August shutdown, which is real: a good proportion of
       restaurants outside the resorts close for two or three
       weeks and a good proportion of cities empty.

     - the alpine season, where the question is whether the pass
       and the lift are open rather than what the temperature is.

   One time zone. Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

const FR_TZ = 'Europe/Paris';

function frTzFor(){ return FR_TZ; }
function frLiveReady(){ return typeof lkReady === 'function' && lkReady(); }

function frLocalTime(){ return lkLocalTime(FR_TZ); }
function frLocalHour(){ return lkLocalHour(FR_TZ); }

/* ---------- what is open ---------- */

/* French opening hours are the most common practical trip-up
   after the tide. Lunch service is roughly twelve to two and
   dinner from seven thirty, and a kitchen that has closed will
   not reopen for you. Small shops shut for lunch outside the
   cities, and a great deal is shut on Sunday and Monday. */
function frOpenNow(p, date){
  const d = date || new Date();
  const h = lkLocalHour(FR_TZ);
  const day = new Date(lkLocalDateStr(FR_TZ) + 'T12:00:00').getDay();

  let now, note;
  if (h < 7){ now = 'Everything shut'; note = 'Bakeries from about seven.'; }
  else if (h < 12){ now = 'Morning'; note = 'Markets finish around one and the good '
      + 'stalls sell out well before that.'; }
  else if (h < 14){ now = 'Lunch service'; note = 'Kitchens take last orders around '
      + 'one thirty and most will not seat you after two.'; }
  else if (h < 19){ now = 'Between services'; note = 'Kitchens are shut. Cafés serve '
      + 'drinks and often a croque, and nothing else until seven thirty.'; }
  else if (h < 22){ now = 'Dinner service'; note = 'Service starts at seven thirty in '
      + 'the provinces and eight in Paris, and last orders are around nine thirty '
      + 'outside the cities.'; }
  else { now = 'Late'; note = 'Kitchens closed outside Paris and the resorts. Bars are '
      + 'open.'; }

  /* Sunday and Monday close a great deal, which surprises people
     who assumed the museums would be the exception. */
  if (day === 0) note += ' It is Sunday: most shops are shut and a good many '
      + 'restaurants close after lunch.';
  if (day === 1) note += ' It is Monday, when a great many restaurants and several '
      + 'national museums take their day off.';

  return { now: now, note: note };
}

/* The August closure, which is a genuine planning fact rather
   than a cliché. */
function frAugustNote(p, date){
  const doy = lkDayOfYear(date || new Date());
  if (doy < 213 || doy > 243) return null;    /* roughly 1 to 31 August */
  if (['COT','PRO','COR','NAQ','BRE','PDL'].indexOf(p && p.abbr) !== -1)
    return { title: 'High August',
             note: 'The coast is at its fullest. Book everything, expect queues at the '
                 + 'beach car parks by nine and avoid the changeover Saturdays on the '
                 + 'motorways entirely.' };
  return { title: 'August',
           note: 'A good proportion of restaurants and small shops close for two or '
               + 'three weeks, particularly in Paris and the inland towns. The cities '
               + 'are quiet, which is pleasant, until you want dinner.' };
}

/* ---------- the tide ---------- */

/* Not a tide table, which would need another API, but the thing
   that actually matters: whether this is a coast where the tide
   changes what you can do, and what the local hazard is. */
function frTideNote(p){
  if (!p || typeof frIsBigTide !== 'function' || !frIsBigTide(p)) return null;

  if (p.id === 'NOR-mont-saint-michel')
    return { title: 'Fourteen metres',
             note: 'The largest tidal range in continental Europe. The incoming tide '
                 + 'crosses the sand faster than a person walks and the flats have '
                 + 'quicksand in them. Cross with a guide or stay on the causeway, and '
                 + 'check the day’s times before you plan the car park.' };
  if ((p.flags || []).indexOf('tides') !== -1)
    return { title: 'Big tide',
             note: 'The range here runs to ten metres or more. What is a beach at low '
                 + 'water is open sea six hours later, and the causeways and sandbars '
                 + 'go under on a schedule rather than gradually.' };
  const sea = (typeof frSeaOf === 'function') ? frSeaOf(p) : '';
  return { title: 'Tidal coast',
           note: 'The ' + (sea === 'the Channel' ? 'Channel' : 'Atlantic') + ' here moves '
               + 'several metres twice a day, which changes the beach, the swimming and '
               + 'the rock pools completely between morning and afternoon.' };
}

/* ---------- the mistral ---------- */

/* Worked out from the wind rather than guessed: a strong
   north-westerly in the Rhône corridor with a clear sky is a
   mistral, and it behaves differently from ordinary wind. */
function frMistralNote(p, wx){
  if (!p || typeof frIsMistralBelt !== 'function' || !frIsMistralBelt(p)) return null;
  if (!wx || !wx.current) return null;
  const c = wx.current;
  const kmh = c.wind_speed_10m;
  const dir = c.wind_direction_10m;
  if (kmh == null || dir == null) return null;

  const northerly = (dir >= 290 || dir <= 40);
  if (!northerly || kmh < 30) return null;

  const hard = kmh >= 60;
  return {
    speed: Math.round(kmh),
    note: hard
      ? 'A full mistral. It will blow for three, six or nine days, the sky will be '
        + 'completely clear, and it will feel eight or ten degrees colder than the '
        + 'thermometer says. Terraces shut, the ferries to the islands stop and the '
        + 'plane trees look like they are being tested.'
      : 'A mistral getting up. Clear hard light, which is why the painters came, and a '
        + 'wind that takes the warmth out of an otherwise warm day.'
  };
}

/* ---------- lavender ---------- */

/* The single most mistimed trip in France. The plateau fields
   flower from about 20 June and are cut from about 15 July;
   the higher ground around Sault runs two to three weeks later. */
function frLavenderNote(p, date){
  if (!p || typeof frIsLavender !== 'function' || !frIsLavender(p)) return null;
  const doy = lkDayOfYear(date || new Date());
  const late = (typeof frLavenderLate === 'function') && frLavenderLate(p);
  const open  = late ? 186 : 171;             /* 5 July / 20 June */
  const close = late ? 227 : 201;             /* 15 August / 20 July */

  if (doy < open - 20)
    return { state: 'early',
             note: 'Green rows and nothing else yet. The colour starts around '
                 + (late ? 'the first week of July' : 'the twentieth of June')
                 + ' and the fields are cut about a month after that.' };
  if (doy < open)
    return { state: 'starting',
             note: 'Turning now. Another week or two for the full colour.' };
  if (doy <= close)
    return { state: 'open',
             note: 'In flower. Early morning for the light and the bees, and remember '
                 + 'that these are somebody’s crop rather than a public garden.' };
  if (doy <= close + 21)
    return { state: 'cut',
             note: 'Cut. The fields are stubble and will be until next summer. '
                 + (late ? '' : 'The higher fields around Sault run two to three weeks '
                    + 'later and may still have colour.') };
  return { state: 'closed',
           note: 'Out of season entirely. The fields are bare rows.' };
}

/* ---------- the alpine season ---------- */

function frAlpineNote(p, date, wx){
  if (!p || typeof frIsAlpine !== 'function' || !frIsAlpine(p)) return null;
  const doy = lkDayOfYear(date || new Date());
  const snow = wx && wx.daily && wx.daily.snowfall_sum
    ? wx.daily.snowfall_sum.slice(0, 5).reduce((a, b) => a + (b || 0), 0) : null;

  if (doy >= 335 || doy <= 90)
    return { state: 'winter',
             note: 'Ski season. The high passes are shut, the resorts are open and the '
                 + 'approach roads need winter tyres, which are a legal requirement in '
                 + 'the mountain departments from November to March.'
                 + (snow ? ' About ' + Math.round(snow) + ' cm forecast in the next five days.' : '') };
  if (doy >= 152 && doy <= 258)
    return { state: 'summer',
             note: 'Walking season. The passes are open, the lifts run for walkers and '
                 + 'bikes, and the refuges are staffed. Afternoon thunderstorms build '
                 + 'quickly, so start early and be off the ridge by two.' };
  return { state: 'between',
           note: 'Between seasons. Lifts mostly shut, high passes possibly still closed '
               + 'by snow, and the refuges unstaffed. Check each one rather than '
               + 'assuming.' };
}

/* ---------- wine ---------- */

function frHarvestNote(p, date){
  if (!p || typeof frIsWineCountry !== 'function' || !frIsWineCountry(p)) return null;
  const doy = lkDayOfYear(date || new Date());
  if (doy >= 244 && doy <= 288)
    return { state: 'harvest',
             note: 'Vendange. Tractors on every lane, cellars working flat out and some '
                 + 'tasting rooms shut because everybody is in the vines. It is also '
                 + 'the best few weeks of the year to be here.' };
  if (doy >= 289 && doy <= 320)
    return { state: 'after',
             note: 'Harvest over and the leaves turning. The growers have time to talk, '
                 + 'which they did not a month ago.' };
  return null;
}

/* ---------- the season ---------- */

function frSeasonNote(p, date){
  const doy = lkDayOfYear(date || new Date());
  if (doy >= 152 && doy <= 258)
    return { name: 'Summer',
             note: 'Long evenings, everything open, and the coast and the honeypots at '
                 + 'their busiest. Inland and in the north it is the best weather of '
                 + 'the year by a distance.' };
  if (doy >= 259 && doy <= 319)
    return { name: 'Autumn',
             note: 'The best season for most of the country: warm, quiet, the harvest '
                 + 'in, and the light that painters came for.' };
  if (doy >= 320 || doy <= 59)
    return { name: 'Winter',
             note: 'Short grey days in the north, bright cold ones in the south, and '
                 + 'the museums and the food at their best with nobody in them.' };
  return { name: 'Spring',
           note: 'Unreliable and worth it. Gardens open from April, the Atlantic is '
               + 'still cold and the mountains are still under snow.' };
}

/* ---------- the crowd hour ---------- */

/* For the handful of places where a ticket time is the whole
   difference between the visit and the queue. */
function frCrowdNote(p){
  if (!p || typeof frIsBusySite !== 'function' || !frIsBusySite(p)) return null;
  const h = lkLocalHour(FR_TZ);
  if (h < 9) return { now: 'Before the coaches', note: 'The hour after opening is the '
      + 'only quiet one. Timed tickets are worth booking for exactly this.' };
  if (h < 11) return { now: 'Filling', note: 'The coaches arrive from about ten and the '
      + 'queue builds for the next three hours.' };
  if (h < 16) return { now: 'Peak', note: 'The worst of it. If you have a flexible '
      + 'ticket, come back after four.' };
  if (h < 18) return { now: 'Thinning', note: 'The day trips have left. Last entry is '
      + 'usually an hour before closing.' };
  return { now: 'Closed or closing', note: 'Most sites take last entry an hour before '
      + 'they shut.' };
}

/* ---------- data ---------- */

async function frLiveWeather(p){
  return lkWeather(p, {
    tz: FR_TZ,
    hourly: 'temperature_2m,apparent_temperature,precipitation_probability,cloud_cover',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,'
         + 'precipitation_probability_max,uv_index_max,wind_gusts_10m_max,'
         + 'snowfall_sum,sunrise,sunset,daylight_duration'
  });
}

async function frLiveSea(p){ return lkSea(p, FR_TZ); }
async function frLiveAir(p){ return lkAir(p, FR_TZ); }

/* France is not seismically quiet: the Pyrenees, the Alps and
   the Rhine graben all move, and the 1909 Provence earthquake
   killed forty-six people. */
function frIsSeismic(p){
  if (!p) return false;
  return ['AUR','COT','PRO','OCC','NAQ','GES'].indexOf(p.abbr) !== -1;
}

async function frLiveSeismic(p){
  if (!frIsSeismic(p)) return null;
  return lkQuakes(p, { radiusKm: 250, minMag: 3.0, days: 30 });
}

async function frLiveHolidays(){ return lkHolidays('FR'); }
function frHolidayNow(list){ return lkHolidayNow(list, FR_TZ); }

function frSunEvent(p){ return lkSunEvent(p); }
function frMoon(){ return lkMoon(); }
async function frLiveSky(p){
  const wx = await lkWeather(p, { tz: FR_TZ, hourly: 'cloud_cover' });
  return lkSky(wx);
}
