/* ===========================================================
   PORTUGAL — live conditions

   Built on core/livekit.js, which holds everything that is not
   Portuguese about a live panel. What is here is the part a
   reader planning a trip to Portugal would actually want:

     - the nortada. A north wind gets up on the west coast most
       summer afternoons, turns a hot morning into a cold one and
       flattens the surf. It is why the beach bars have
       windbreaks built into them and why the morning is the
       swimming half of the day.

     - the sea temperature, which is the thing people are most
       wrong about. The Atlantic off Lisbon is around seventeen
       degrees in August. The south-facing Algarve is five or six
       degrees warmer, which is the entire reason the Algarve
       exists as a holiday.

     - the swell, because Nazaré is in this atlas and a hundred-
       foot wave is a weather event rather than a surf report.

     - the islands, which have their own weather entirely: on
       Madeira the north coast can be in cloud while the south is
       in sun, and in the Azores four seasons in a day is a
       description rather than a joke.

     - the levadas, which close after rain and have unfenced
       drops, and which the forecast is therefore part of.

   The mainland and Madeira are on Lisbon time; the Azores are an
   hour behind. Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

const PT_TZ_MAINLAND = 'Europe/Lisbon';
const PT_TZ_MADEIRA  = 'Atlantic/Madeira';
const PT_TZ_AZORES   = 'Atlantic/Azores';

function ptTzFor(p){
  if (!p) return PT_TZ_MAINLAND;
  if (p.abbr === 'AZO') return PT_TZ_AZORES;
  if (p.abbr === 'MDR') return PT_TZ_MADEIRA;
  return PT_TZ_MAINLAND;
}

function ptLiveReady(){ return typeof lkReady === 'function' && lkReady(); }
function ptLocalTime(p){ return lkLocalTime(ptTzFor(p)); }
function ptLocalHour(p){ return lkLocalHour(ptTzFor(p)); }

/* The Azores are an hour behind the mainland, which matters for
   anyone booking a connection through Lisbon. */
function ptClockNote(p){
  if (!p) return null;
  if (p.abbr === 'AZO')
    return 'The Azores run an hour behind mainland Portugal all year. Flights are '
         + 'quoted in local time at each end, which has caught out a great many people '
         + 'at Ponta Delgada.';
  return null;
}

/* ---------- the nortada ---------- */

/* Not ordinary wind: a thermal northerly that builds from about
   midday on the west coast through the summer and drops again in
   the evening. Worked out from direction and speed rather than
   assumed from the date. */
function ptNortadaNote(p, wx){
  if (!p || typeof ptIsNortadaCoast !== 'function' || !ptIsNortadaCoast(p)) return null;
  if (!wx || !wx.current) return null;
  const c = wx.current;
  const kmh = c.wind_speed_10m, dir = c.wind_direction_10m;
  if (kmh == null || dir == null) return null;

  const northerly = (dir >= 315 || dir <= 45);
  const h = lkLocalHour(ptTzFor(p));

  if (northerly && kmh >= 25){
    return { speed: Math.round(kmh),
             note: 'The nortada is in. It will hold until evening and then drop. The '
                 + 'beach is ten degrees less pleasant than the forecast suggests, the '
                 + 'surf is blown out, and the sheltered end of the bay is the only '
                 + 'comfortable part of it.' };
  }
  if (northerly && kmh >= 15 && h >= 10 && h <= 14){
    return { speed: Math.round(kmh),
             note: 'The north wind is building, as it does most summer afternoons here. '
                 + 'Swim and sunbathe in the morning; by three it will be work.' };
  }
  if (h < 11){
    return { speed: Math.round(kmh),
             note: 'Calm for now. The north wind usually gets up around midday on this '
                 + 'coast and holds until evening.' };
  }
  return null;
}

/* ---------- the water ---------- */

/* The single most useful correction to expectations in this
   country: the Atlantic here is cold, and how cold depends on
   which way the beach faces. */
function ptWaterNote(p, sea){
  if (!p || typeof ptMaybeCoastal !== 'function' || !ptMaybeCoastal(p)) return null;
  const t = sea && sea.current && sea.current.sea_surface_temperature;
  if (t == null) return null;
  const where = (typeof ptSeaOf === 'function') ? ptSeaOf(p) : 'the Atlantic';

  let note;
  if (t < 15) note = 'Cold. A shortie is not enough; this is full wetsuit water and '
      + 'people do swim in it, briefly.';
  else if (t < 18) note = 'Cold by Mediterranean standards and normal by Portuguese '
      + 'ones. Most people get in, shout, and get used to it in about four minutes.';
  else if (t < 21) note = 'Pleasant for this coast. A long swim is comfortable, which '
      + 'on the west coast it often is not.';
  else note = 'Warm, which on this coast means you are on the south-facing Algarve or '
      + 'a long way out into the Atlantic.';

  /* The upwelling, which is the reason for all of the above. */
  const upwell = (typeof ptIsNortadaCoast === 'function') && ptIsNortadaCoast(p) && t < 19;
  return {
    temp: Math.round(t), where: where,
    note: note + (upwell
      ? ' The north wind pushes the surface water offshore and cold water comes up to '
        + 'replace it, so a windy week makes the sea colder rather than warmer.' : '')
  };
}

/* ---------- the swell ---------- */

/* Nazaré is the reason this exists. The canyon focuses Atlantic
   groundswell and the result is not a surf report but a thing
   worth standing on the cliff for. */
function ptSwellNote(p, sea){
  if (!p || typeof ptIsBigSwell !== 'function' || !ptIsBigSwell(p)) return null;
  const h = sea && sea.current && sea.current.wave_height;
  const per = sea && sea.current && sea.current.wave_period;
  if (h == null) return null;

  const nazare = p.id === 'CEN-nazare';
  let note;
  if (h >= 6) note = nazare
    ? 'A big day. When the swell is this size and the period is long, the canyon turns '
      + 'it into something that gets towed into and the fort headland fills with people '
      + 'watching. Do not go down to the north beach.'
    : 'Very big. This is a day for watching rather than swimming, and the beach may be '
      + 'closed outright.';
  else if (h >= 3) note = nazare
    ? 'Solid, though not the famous size. Praia do Norte is working; the town beach '
      + 'inside the headland stays sheltered.'
    : 'Serious surf. Strong rips, and the lifeguards will have the red flag up.';
  else if (h >= 1.5) note = 'Normal Atlantic swell. Fine for experienced swimmers, and '
      + 'watch for the rip where the water runs back out.';
  else note = 'Small for this coast. The nearest thing to flat the Atlantic offers.';

  return {
    m: h.toFixed(1),
    period: per != null ? Math.round(per) : null,
    note: note + (per != null && per >= 14
      ? ' The period is long, which means groundswell from a storm a long way out and '
        + 'more power than the height suggests.' : '')
  };
}

/* ---------- the levadas ---------- */

function ptLevadaNote(p, wx){
  if (!p || typeof ptIsLevada !== 'function' || !ptIsLevada(p)) return null;
  const rain = wx && wx.daily && wx.daily.precipitation_probability_max
    ? wx.daily.precipitation_probability_max[0] : null;
  return {
    title: 'Levada walking',
    note: 'A maintenance path beside an irrigation channel, often a metre wide with an '
        + 'unfenced drop on the other side, and frequently through unlit tunnels where '
        + 'a torch is not optional. '
        + (rain != null && rain >= 50
           ? 'Rain is likely today, and the authorities close levadas after heavy rain '
             + 'because of rockfall. Check the official closure list before setting off.'
           : 'Check the official closure list anyway; sections shut for rockfall with '
             + 'no notice.')
  };
}

/* ---------- island weather ---------- */

function ptIslandNote(p){
  if (!p || typeof ptIsIsland !== 'function' || !ptIsIsland(p)) return null;
  if (p.abbr === 'MDR')
    return { title: 'Two islands in one',
             note: 'The ridge splits the weather. The north coast can be in cloud and '
                 + 'rain while Funchal on the south is in full sun, and the high ground '
                 + 'is usually above both. If the forecast looks bad, drive over the '
                 + 'top rather than cancelling.' };
  return { title: 'Four seasons in a day',
           note: 'Mid-Atlantic weather moves fast and the forecast is a statement of '
               + 'probability rather than fact. Carry a waterproof in July. The '
               + 'compensation is that it also clears fast.' };
}

/* ---------- the season ---------- */

function ptSeasonNote(p, date){
  const doy = lkDayOfYear(date || new Date());
  if (!p) return null;

  if (typeof ptIsIsland === 'function' && ptIsIsland(p)){
    if (p.abbr === 'AZO'){
      if (doy >= 152 && doy <= 258)
        return { name: 'Summer',
                 note: 'The settled half of the year, hydrangeas out from June and the '
                     + 'sea at its warmest in September. Also when the flights are full.' };
      if (doy >= 90 && doy <= 151)
        return { name: 'Spring',
                 note: 'Blue whales pass through in April and May, which is the single '
                     + 'best reason to come in the shoulder.' };
      return { name: 'Winter',
               note: 'Mild, green and wet, with Atlantic depressions coming through one '
                   + 'after another. Few visitors and the sperm whales are still here.' };
    }
    if (doy >= 152 && doy <= 273)
      return { name: 'Summer',
               note: 'Warm, dry and busy, with the laurel forest at its most pleasant '
                   + 'and the levadas at their driest.' };
    return { name: 'The green half',
             note: 'Cooler and wetter on the north coast, still mild in Funchal, and the '
                 + 'flowers come in from January.' };
  }

  if (doy >= 152 && doy <= 258)
    return { name: 'Summer',
             note: 'Hot inland, cool on the west coast because of the sea, and busy '
                 + 'everywhere from mid-July. The Algarve is at capacity in August.' };
  if (doy >= 259 && doy <= 319)
    return { name: 'Autumn',
             note: 'The best season: the sea is at its warmest in September, the harvest '
                 + 'is on in the Douro and the crowds have gone.' };
  if (doy >= 320 || doy <= 59)
    return { name: 'Winter',
             note: 'Mild and wet in the north, mild and bright in the south, and Lisbon '
                 + 'at its most liveable. The Algarve gets three hundred days of sun and '
                 + 'this is some of them.' };
  return { name: 'Spring',
           note: 'Wildflowers in the Alentejo, almond blossom in the Algarve in February '
               + 'and the sea still too cold for most.' };
}

/* ---------- the calendar ---------- */

function ptFiesta(p, date){
  const d = date || new Date();
  const y = d.getFullYear();
  const doy = lkDayOfYear(d);
  const out = [];

  const add = (name, md, note, regions) => {
    if (regions && regions.indexOf(p && p.abbr) === -1) return;
    const target = lkDayOfYear(new Date(y, md[0] - 1, md[1]));
    const away = target - doy;
    if (away >= -3 && away <= 30)
      out.push({ name: name, date: md[1] + ' ' +
        ['January','February','March','April','May','June','July','August',
         'September','October','November','December'][md[0] - 1],
        away: away, when: away <= 0 ? 'now' : 'soon', note: note });
  };

  add('Santo António', [6, 13],
      'Lisbon grills sardines in every street in the old quarters for the whole of June, '
    + 'and the night of the 12th is the one everybody is out for.', ['LIS','SIN']);
  add('São João', [6, 24],
      'Porto stays up all night hitting strangers on the head with plastic hammers, '
    + 'which is a real tradition and much more fun than it sounds.', ['POR','DOU','MIN']);
  add('Festa dos Tabuleiros', [7, 7],
      'Tomar, every four years: women carry trays of thirty loaves stacked as high as '
    + 'they are tall through the streets.', ['CEN']);
  add('Festa da Flor', [5, 1],
      'Funchal’s flower festival, with a wall of blooms built by children and a '
    + 'parade through the town.', ['MDR']);
  add('Festas do Divino Espírito Santo', [6, 1],
      'The Azorean festival, held in small chapels across all nine islands through '
    + 'spring and early summer, with free soup for the whole village.', ['AZO']);
  add('New Year', [12, 31],
      'Funchal fires one of the largest firework displays in the world over the bay, '
    + 'and the cruise ships come in to watch it.', ['MDR']);

  if (!out.length) return null;
  out.sort((a, b) => a.away - b.away);
  return out[0];
}

/* ---------- data ---------- */

async function ptLiveWeather(p){
  return lkWeather(p, {
    tz: ptTzFor(p),
    hourly: 'temperature_2m,apparent_temperature,precipitation_probability,cloud_cover',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,'
         + 'precipitation_probability_max,uv_index_max,wind_gusts_10m_max,'
         + 'sunrise,sunset,daylight_duration'
  });
}

async function ptLiveSea(p){ return lkSea(p, ptTzFor(p)); }
async function ptLiveAir(p){ return lkAir(p, ptTzFor(p)); }

/* The 1755 Lisbon earthquake is the reason the Baixa is on a
   grid, and the Azores sit directly on the mid-Atlantic ridge
   with an active volcanic system under them. */
function ptIsSeismic(p){
  if (!p) return false;
  return p.abbr === 'AZO' || ['LIS','SIN','ALG','ALE'].indexOf(p.abbr) !== -1;
}

async function ptLiveSeismic(p){
  if (!ptIsSeismic(p)) return null;
  return lkQuakes(p, { radiusKm: p.abbr === 'AZO' ? 200 : 300,
                       minMag: p.abbr === 'AZO' ? 2.5 : 3.0, days: 14 });
}

async function ptLiveHolidays(){ return lkHolidays('PT'); }
function ptHolidayNow(list, p){ return lkHolidayNow(list, ptTzFor(p)); }

function ptSunEvent(p){ return lkSunEvent(p); }
function ptMoon(){ return lkMoon(); }
async function ptLiveSky(p){
  const wx = await lkWeather(p, { tz: ptTzFor(p), hourly: 'cloud_cover' });
  return lkSky(wx);
}
