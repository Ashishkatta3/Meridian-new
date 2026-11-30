/* ===========================================================
   PERU — live conditions

   Built on core/livekit.js, which holds everything that is not
   Peruvian about a live panel. What is here is the part a reader
   planning a trip to Peru would actually want:

     - altitude, which is the organising fact of the country and
       the one thing in this atlas that can put somebody in
       hospital. Cusco is at three thousand four hundred metres
       and people fly into it from sea level that morning. The
       panel leads with it, says how high, and says what to do.

     - the wet season, which in the Andes runs December to March,
       closes the Inca Trail for all of February and turns a lot
       of trekking into mud. The dry season is also the cold one,
       which catches people out in the other direction.

     - permits. Five hundred Inca Trail places a day including
       guides and porters, which in practice is about two hundred
       walkers, sold months ahead. Machu Picchu itself is on timed
       circuits with a daily cap.

     - the garúa, Lima's own grey: a marine layer that sits on the
       city from May to November, all day, with no rain under it.
       It is why Lima in August looks nothing like the brochure.

     - river level in the selva, which moves about ten metres
       between seasons and decides where a boat can go.

   One time zone for the whole country, which after Mexico is a
   relief. Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

const PE_TZ = 'America/Lima';

function peTzFor(){ return PE_TZ; }
function peLiveReady(){ return typeof lkReady === 'function' && lkReady(); }

function peLocalTime(){ return lkLocalTime(PE_TZ); }
function peLocalHour(){ return lkLocalHour(PE_TZ); }

/* ---------- altitude, which comes first ---------- */

/* What the height actually means, in the words a doctor would
   use. The thresholds are the standard ones: symptoms are
   common above two thousand five hundred metres, serious above
   three thousand five hundred, and above four thousand five
   hundred a night's sleep is a real undertaking. */
function peAltitudeNote(p){
  if (!p || typeof peElevation !== 'function') return null;
  const m = peElevation(p);
  if (m < 2000) return null;

  const band = (typeof peSoroche === 'function') ? peSoroche(p) : 'moderate';
  const metres = m.toLocaleString('en-GB') + ' m';

  if (band === 'severe')
    return { title: metres, level: 'severe',
             note: 'Above four thousand five hundred metres. Do not come here on your '
                 + 'first day in the Andes. Sleep lower, come up for the day, and turn '
                 + 'round if the headache does not lift when you descend.' };
  if (band === 'serious')
    return { title: metres, level: 'serious',
             note: 'High enough that altitude sickness is common and occasionally '
                 + 'serious. Arrive, do nothing for a day, drink more water than feels '
                 + 'sensible and leave the alcohol alone until the second night.' };
  if (band === 'moderate')
    return { title: metres, level: 'moderate',
             note: 'High enough to feel on the first day: short of breath on stairs, '
                 + 'poor sleep, a headache by evening. It passes in a day or two.' };
  return { title: metres, level: 'mild',
           note: 'Mild altitude. Most people notice nothing beyond being out of breath '
               + 'sooner than they expect.' };
}

/* The honest version of the acclimatisation advice, which is
   about the order you do things in rather than about pills. */
function peAcclimatiseNote(p){
  if (!p || typeof peElevation !== 'function') return null;
  const m = peElevation(p);
  if (m < 2800) return null;
  if (p.abbr === 'CUS')
    return 'Cusco is higher than the Sacred Valley by six hundred metres. If the whole '
         + 'trip is flexible, sleep in Urubamba or Ollantaytambo for the first two '
         + 'nights and come up to Cusco afterwards, which is the opposite of what most '
         + 'itineraries do and much the better way round.';
  if (p.abbr === 'TIT')
    return 'Puno is higher than Cusco. Coming here directly from the coast is the most '
         + 'common way people get properly ill in Peru.';
  if (m >= 4000)
    return 'Whatever you have done so far, this is higher. Go slowly, eat lightly and '
         + 'turn back rather than push through a bad headache.';
  return null;
}

/* ---------- the seasons, which differ by zone ---------- */

function peSeasonNote(p, date){
  if (!p || typeof peZone !== 'function') return null;
  const zone = peZone(p);
  const doy = lkDayOfYear(date || new Date());
  const wet = doy >= 335 || doy <= 90;       /* December to end March */

  if (zone === 'sierra'){
    if (wet)
      return { name: 'Wet season',
               note: 'Rain most afternoons, cloud on the peaks, mud on the trails and '
                   + 'landslides on the roads. Everything is green, nothing is booked '
                   + 'out and the prices are lower, which is the trade.' };
    if (doy >= 152 && doy <= 227)
      return { name: 'Dry season, and the cold one',
               note: 'June to August: clear days, hard frosts at night, and the busiest '
                   + 'months of the year. Expect ten degrees of swing between noon and '
                   + 'three in the morning.' };
    return { name: 'Shoulder',
             note: 'April to May and September to November are the quiet sweet spot: '
                 + 'mostly dry, still green, and far fewer people on everything.' };
  }

  if (zone === 'selva'){
    if (wet)
      return { name: 'High water',
               note: 'The rivers are up by several metres, which opens creeks a boat '
                   + 'can get into and floods the forest floor. More rain, more '
                   + 'mosquitoes, better access by water.' };
    return { name: 'Low water',
             note: 'Rivers down, beaches exposed, better walking on the forest floor '
                 + 'and easier wildlife spotting at the clay licks. Less rain, though '
                 + 'this is rainforest and there is always some.' };
  }

  /* costa */
  if (doy >= 335 || doy <= 90)
    return { name: 'Coastal summer',
             note: 'December to March is the only time the Lima coast gets sun, and the '
                 + 'only time the water is tolerable without a wetsuit.' };
  return { name: 'Garúa season',
           note: 'May to November the coast sits under a marine layer: grey all day, '
               + 'damp, and almost no actual rain. It lifts about twenty kilometres '
               + 'inland and a hundred metres up.' };
}

/* Lima's grey, specifically, because it is the thing people are
   most surprised by and it is not in any forecast as weather. */
function peGaruaNote(p, wx){
  if (!p || typeof peIsGaruaBelt !== 'function' || !peIsGaruaBelt(p)) return null;
  const doy = lkDayOfYear(new Date());
  if (doy < 120 || doy > 334) return null;
  const cloud = wx && wx.current && wx.current.cloud_cover;
  return {
    title: 'Garúa',
    note: (cloud != null && cloud > 80
            ? 'The marine layer is in, as it is most days now. '
            : 'Some break in the layer today, which is unusual for the season. ')
        + 'It is damp rather than raining, it will not burn off, and it stops at the '
        + 'first hills. An hour inland is in sunshine.'
  };
}

/* ---------- permits and closures ---------- */

function pePermitNote(p, date){
  if (!p) return null;
  const doy = lkDayOfYear(date || new Date());

  if (p.id === 'SAC-inca-trail'){
    if (doy >= 32 && doy <= 59)
      return { state: 'closed',
               note: 'Closed for the whole of February every year for maintenance. The '
                   + 'Salkantay and Lares routes stay open and need no permit.' };
    return { state: 'open',
             note: 'Five hundred permits a day including guides and porters, which is '
                 + 'about two hundred walkers. They go on sale in October for the '
                 + 'following year and the June to August dates are gone in days.' };
  }

  if (typeof peNeedsPermit === 'function' && peNeedsPermit(p))
    return { state: 'open',
             note: 'Numbers are capped and entry is on a timed circuit. Book before you '
                 + 'book the flights, not after.' };
  return null;
}

/* Trails that the wet season makes a bad idea rather than merely
   a wet one. */
function peTrailNote(p, date){
  if (!p || typeof peWetSeasonAffected !== 'function' || !peWetSeasonAffected(p)) return null;
  const doy = lkDayOfYear(date || new Date());
  if (doy >= 335 || doy <= 90)
    return 'Wet season on this route: mud, river crossings that rise through the day, '
         + 'cloud on the passes and a real chance of a landslide closing the road in '
         + 'or out. Doable with the right guide, not advisable alone.';
  return null;
}

/* ---------- the condors ---------- */

/* Colca is the one place in this atlas where the hour is the
   whole trip: the birds use the morning thermals and are gone by
   about ten. */
function peCondorHour(p){
  if (!p || (p.flags || []).indexOf('condor') === -1) return null;
  const h = lkLocalHour(PE_TZ);
  if (h < 7) return { now: 'Too early', note: 'The thermals have not built yet. They '
                      + 'start rising from about eight.' };
  if (h >= 7 && h < 10) return { now: 'Now', note: 'This is the window. The birds ride '
                      + 'the thermals out of the canyon between about eight and ten, '
                      + 'and on a good morning pass within a few metres of the wall.' };
  if (h < 16) return { now: 'Past it', note: 'The morning flight is over. There is a '
                      + 'smaller late-afternoon showing around four, which far fewer '
                      + 'people wait for.' };
  if (h < 18) return { now: 'Second chance', note: 'The late-afternoon flight, which is '
                      + 'less reliable than the morning but much quieter.' };
  return { now: 'Tomorrow', note: 'Be at the viewpoint by eight.' };
}

/* ---------- river level in the selva ---------- */

function peRiverNote(p, date){
  if (!p || typeof peIsRiverSeason !== 'function' || !peIsRiverSeason(p)) return null;
  const doy = lkDayOfYear(date || new Date());
  if (doy >= 335 || doy <= 120)
    return { state: 'high',
             note: 'High water. The river is up by several metres and boats can get into '
                 + 'flooded forest that is dry ground in August, which is the better '
                 + 'season for seeing things from a canoe.' };
  if (doy >= 182 && doy <= 273)
    return { state: 'low',
             note: 'Low water. Sand beaches are exposed, trails on the forest floor are '
                 + 'walkable and the clay licks are at their busiest.' };
  return { state: 'turning',
           note: 'Between levels. Either is possible depending on what has fallen in the '
               + 'Andes in the last fortnight.' };
}

/* ---------- the calendar ---------- */

function peFiesta(p, date){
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

  add('Inti Raymi', [6, 24],
      'The Inca festival of the sun, re-enacted at Sacsayhuamán with several hundred '
    + 'performers. Cusco is full for the whole week around it.', ['CUS','SAC']);
  add('Virgen de la Candelaria', [2, 2],
      'Two weeks of dance in Puno with tens of thousands of costumed dancers, on the '
    + 'UNESCO intangible list and the biggest festival in the Andes.', ['TIT']);
  add('Fiestas Patrias', [7, 28],
      'Independence, and the country takes the best part of a week off. Everything is '
    + 'booked and the domestic flights are full.');
  add('Qoyllur Rit’i', [5, 30],
      'A pilgrimage to a glacier at four thousand six hundred metres before Corpus '
    + 'Christi, with tens of thousands walking up overnight.', ['CUS']);
  add('Señor de los Milagros', [10, 18],
      'Purple processions through Lima carrying an image painted by an Angolan slave '
    + 'in the 1650s, which survived the earthquake that flattened the wall around it.', ['LMA']);

  if (!out.length) return null;
  out.sort((a, b) => a.away - b.away);
  return out[0];
}

/* ---------- data ---------- */

async function peLiveWeather(p){
  return lkWeather(p, {
    tz: PE_TZ,
    hourly: 'temperature_2m,apparent_temperature,precipitation_probability,cloud_cover,uv_index',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,'
         + 'precipitation_probability_max,uv_index_max,wind_gusts_10m_max,'
         + 'sunrise,sunset,daylight_duration'
  });
}

async function peLiveSea(p){ return lkSea(p, PE_TZ); }
async function peLiveAir(p){ return lkAir(p, PE_TZ); }

/* The whole Peruvian coast sits on the subduction zone, and Lima
   has had several destructive earthquakes. */
function peIsSeismic(p){
  if (!p) return false;
  return ['LMA','ICA','AQP','TRU','LAM','PIU','ANC','CUS'].indexOf(p.abbr) !== -1;
}

async function peLiveSeismic(p){
  if (!peIsSeismic(p)) return null;
  return lkQuakes(p, { radiusKm: 350, minMag: 3.5, days: 14 });
}

async function peLiveHolidays(){ return lkHolidays('PE'); }
function peHolidayNow(list){ return lkHolidayNow(list, PE_TZ); }

function peSunEvent(p){ return lkSunEvent(p); }
function peMoon(){ return lkMoon(); }
async function peLiveSky(p){
  const wx = await lkWeather(p, { tz: PE_TZ, hourly: 'cloud_cover' });
  return lkSky(wx);
}

/* The southern sky, which from here includes the Magellanic
   Clouds and the Southern Cross, and which the high dry Andes
   show better than almost anywhere. */
function peSkyNote(p){
  if (!p) return null;
  if (typeof peElevation === 'function' && peElevation(p) >= 3000)
    return 'At this height and this latitude the sky is exceptional: the Magellanic '
         + 'Clouds, the Southern Cross and the dark constellations the Inca named in '
         + 'the dust lanes of the Milky Way rather than in the stars.';
  return null;
}
