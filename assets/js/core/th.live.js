/* ===========================================================
   THAILAND — live conditions

   Built on core/livekit.js, which holds everything that is not
   Thai about a live panel. What is here is the part a reader
   planning a trip to Thailand would actually want:

     - which coast they are on, and therefore whether the month
       they have chosen is the good one or the wet one. The
       Andaman and the gulf are roughly six months out of step,
       and a traveller who books Phuket in September and Samui in
       November has managed to find the rain twice. This is the
       single most useful thing the panel says.

     - the burning season, February to April in the north, when
       field stubble and forest are burned and Chiang Mai
       regularly tops the world air-quality tables. Nobody
       mentions this when recommending the cool season, and the
       panel reads the actual particulate count rather than
       guessing from the date.

     - the heat index rather than the temperature. Thailand is
       humid, and thirty-four degrees at eighty per cent humidity
       is a different proposition from thirty-four in Morocco.

     - whether an open archaeological site is survivable at the
       hour you are reading, which at Ayutthaya and Sukhothai is
       the difference between a good morning and heatstroke.

     - temple hours and the dress code, which is enforced at the
       Grand Palace and relaxed almost everywhere else, and the
       Buddhist holy days when alcohol is not sold at all.

   One time zone, UTC+7, with no daylight saving, which makes
   this the simplest clock in the atlas.

   Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

const TH_TZ = 'Asia/Bangkok';

function thTzFor(){ return TH_TZ; }
function thLiveReady(){ return typeof lkReady === 'function' && lkReady(); }
function thLocalTime(){ return lkLocalTime(TH_TZ); }
function thLocalHour(){ return lkLocalHour(TH_TZ); }

/* Thailand keeps one zone and never moves the clocks, so the only
   thing worth saying about the time is how far the solar day has
   drifted from it. Bangkok at 100 degrees east is close to the
   middle of UTC+7, but Mae Hong Son in the far west runs about
   twenty-five minutes behind the clock and Ubon in the east about
   twenty ahead, which is why the sun sets so much earlier in
   Isan than it does on the Andaman coast. */
function thClockVsSun(p){
  if (!p) return null;
  const solarOffsetMin = Math.round((p.lon - 105) * 4);
  if (Math.abs(solarOffsetMin) < 12) return null;
  const mins = Math.abs(solarOffsetMin);
  return solarOffsetMin < 0
    ? { mins: mins, note: 'The sun here runs about ' + mins + ' minutes behind the clock. '
        + 'Thailand keeps one time zone for a country that spans eight degrees of '
        + 'longitude, so the west coast gets its daylight late and keeps it late.' }
    : { mins: mins, note: 'The sun here runs about ' + mins + ' minutes ahead of the clock, '
        + 'so first light and sunset both come earlier than they do in Bangkok.' };
}

/* ---------- the two monsoons ----------

   The southwest monsoon brings the rain from about mid-May to
   mid-October and hits the Andaman hardest. The northeast
   monsoon runs from about November to February and is the one
   that soaks the gulf islands, with November the wettest month
   on Samui. Between them the Andaman and the gulf have opposite
   calendars, which is the fact this whole panel exists to say.  */
function thMonsoonNote(p, date){
  if (!p) return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const andaman = typeof thIsAndaman === 'function' && thIsAndaman(p);
  const gulf = typeof thIsGulf === 'function' && thIsGulf(p);
  if (!andaman && !gulf) return null;

  if (andaman){
    if (m >= 5 && m <= 10)
      return { season: 'wet', note: 'Southwest monsoon on the Andaman. Expect heavy rain '
        + 'most days, usually in bursts rather than all day, with a real swell and red '
        + 'flags on the west-facing beaches. The gulf islands are at their best right now, '
        + 'about six hundred kilometres east.' };
    if (m === 11)
      return { season: 'turning', note: 'The Andaman is drying out and the sea is settling. '
        + 'A good month here, and the worst of the year on the gulf side.' };
    return { season: 'dry', note: 'Dry season on the Andaman, which is why this is the '
      + 'expensive half of the year. Flat seas, clear water and the marine parks open.' };
  }

  if (m === 11 || m === 12)
    return { season: 'wet', note: 'Northeast monsoon on the gulf. November is the wettest '
      + 'month on Samui and Pha Ngan and boats are cancelled in a blow. The Andaman coast '
      + 'is drying out and is the better bet this month.' };
  if (m >= 1 && m <= 4)
    return { season: 'dry', note: 'The gulf’s dry months, and the calmest sea of the year.' };
  if (m >= 5 && m <= 9)
    return { season: 'dry', note: 'The gulf stays largely dry while the Andaman gets the '
      + 'southwest monsoon, which is why Samui, Pha Ngan and Tao are the sensible choice '
      + 'between May and October.' };
  return { season: 'turning', note: 'The gulf is about to take the northeast monsoon, '
    + 'which peaks in November.' };
}

/* The marine parks that close outright rather than merely getting
   wet, which is a closed gate and catches people who have flown a
   long way for it. */
function thClosureNote(p){
  if (!p || typeof thClosedSeason !== 'function') return null;
  const w = thClosedSeason(p);
  if (!w) return null;
  return 'Open from ' + w[0] + ' to ' + w[1] + ' only. Outside those months the park is '
    + 'closed to visitors altogether, not merely rough, so check before booking a flight '
    + 'around it.';
}

/* ---------- the burning season ----------

   February to April in the north, and the reason to check the air
   before booking Chiang Mai in what every guide calls the best
   season. The panel reads the live particulate count, because the
   severity varies enormously year to year. */
function thBurnNote(p, air){
  if (!p || typeof thIsBurnSeasonProne !== 'function' || !thIsBurnSeasonProne(p)) return null;
  const pm = air && air.pm25 != null ? air.pm25 : null;
  const m = new Date().getUTCMonth() + 1;
  const inSeason = m >= 2 && m <= 4;

  if (pm == null){
    return inSeason
      ? { level: 'unknown', note: 'This is the burning season in the north, when stubble '
          + 'and forest fires fill the valley with smoke. No reading right now, but it is '
          + 'worth checking before you commit to a hill walk.' }
      : null;
  }
  if (pm >= 150)
    return { pm: Math.round(pm), level: 'hazardous',
      note: 'Hazardous. This is what the burning season does to the northern valleys: '
        + 'the mountains disappear, flights are occasionally diverted, and an N95 mask is '
        + 'not an overreaction. Viewpoints are pointless today.' };
  if (pm >= 75)
    return { pm: Math.round(pm), level: 'unhealthy',
      note: 'Unhealthy. Smoke from field and forest burning. Anyone with asthma will feel '
        + 'it, and the famous viewpoints will show white rather than mountains.' };
  if (pm >= 35)
    return { pm: Math.round(pm), level: 'moderate',
      note: 'Hazy. Noticeable smoke but not a day-changer unless you are sensitive.' };
  if (inSeason)
    return { pm: Math.round(pm), level: 'clear',
      note: 'Clear air today, which in February to April in the north is luck rather than '
        + 'the rule. Worth doing the viewpoints while it holds.' };
  return null;
}

/* ---------- heat ----------

   Thailand is humid, so the apparent temperature is the number
   that matters and it runs well above the thermometer. April is
   the hottest month almost everywhere, before the rains break. */
function thHeatNote(p, wx){
  if (!p || !wx || !wx.current) return null;
  const feels = wx.current.apparent_temperature;
  const rh = wx.current.relative_humidity_2m;
  if (feels == null) return null;

  const open = typeof thIsOpenSite === 'function' && thIsOpenSite(p);
  const hi = typeof thIsHighland === 'function' && thIsHighland(p);

  if (feels >= 45)
    return { level: 'extreme', feels: Math.round(feels),
      note: 'Dangerous, and the humidity is why: sweat stops evaporating and the body '
        + 'cannot shed heat. Stay in the shade between eleven and four and drink more than '
        + 'you think you need.' };
  if (feels >= 40)
    return { level: 'severe', feels: Math.round(feels),
      note: 'Very hot and very humid.' + (open
        ? ' There is no shade on an open site like this. Go at opening, be finished by '
          + 'eleven, and treat the afternoon as lost.'
        : ' The middle of the day is for a long lunch indoors, which is what everyone here '
          + 'already does.') };
  if (feels >= 35)
    return { level: 'hot', feels: Math.round(feels),
      note: 'Hot and sticky'
        + (rh != null ? ' at ' + Math.round(rh) + ' per cent humidity' : '')
        + '. Manageable in the morning and after four, hard work in between.' };
  if (feels <= 12 && hi)
    return { level: 'cold', feels: Math.round(feels),
      note: 'Cold for Thailand, and the northern hills do get cold: Doi Inthanon sees '
        + 'frost in January. Almost nothing up here is heated, so take a layer.' };
  return null;
}

/* ---------- temples ----------

   Shoulders and knees covered, shoes off inside the ordination
   hall. The Grand Palace turns people away at the gate; most
   other temples hand out a sarong or say nothing. Worth stating
   plainly because it is the most common avoidable problem a
   visitor has here. */
function thTempleNote(p, date){
  if (!p || typeof thIsTemple !== 'function' || !thIsTemple(p)) return null;
  const h = date ? lkLocalHour(TH_TZ) : lkLocalHour(TH_TZ);
  const strict = ['BKK-grand-palace', 'BKK-wat-phra-kaew'].indexOf(p.id) !== -1;

  let note = strict
    ? 'Dress code enforced at the gate: shoulders and knees covered, no vest tops, no '
      + 'see-through clothing. They hire out cover-ups but the queue for it is long. '
    : 'Shoulders and knees covered, and shoes off before the ordination hall. ';
  if (h >= 16) note += 'Most temples close their halls around five, though the grounds '
    + 'often stay open and are at their best then.';
  else if (h < 8) note += 'Early is the right time: the monks are about, the light is low '
    + 'and the coach parties have not arrived.';
  else note += 'Busiest between ten and two.';
  return note;
}

/* ---------- the Buddhist calendar ----------

   Four holy days a month follow the moon, and on the major ones
   alcohol is not sold anywhere in the country, bars close, and
   temples are full from before dawn. A traveller who has booked a
   beach party on Visakha Bucha will find the island dry.        */
function thBuddhistDayNote(){
  if (typeof lkMoon !== 'function') return null;
  const moon = lkMoon();
  if (!moon || moon.illumination == null) return null;
  const phase = moon.phase != null ? moon.phase : null;
  const full = moon.illumination > 0.97;
  const newMoon = moon.illumination < 0.03;
  if (!full && !newMoon) return null;
  return full
    ? 'Full moon, which is a Buddhist holy day. Temples fill before dawn and three of the '
      + 'full moons in the year are national holidays on which no alcohol is sold anywhere '
      + 'in Thailand, bars included.'
    : 'New moon, one of the four lunar observance days. Quieter than the full moon but the '
      + 'temples will be busy in the early morning.';
}

/* ---------- the festival calendar ----------

   The two that reshape a trip are Songkran, when the whole
   country stops for three days and throws water, and Loi Krathong
   with Yi Peng in the north, when Chiang Mai is unbookable.     */
function thFestival(p, date){
  const d = date || new Date();
  const m = d.getUTCMonth() + 1, day = d.getUTCDate();
  const north = p && ['CHM', 'CRI', 'MHS', 'SUK'].indexOf(p.abbr) !== -1;

  if (m === 4 && day >= 11 && day <= 17)
    return { name: 'Songkran',
      note: 'Thai new year, and a nationwide water fight for three days. Banks and a great '
        + 'many businesses close, long-distance buses and trains are full, and anything '
        + 'electronic you carry outside needs a dry bag. It is enormous fun and it is also '
        + 'the worst week of the year to try to get anything done.' };
  if (m === 11 && day >= 1 && day <= 20)
    return { name: 'Loi Krathong',
      note: north
        ? 'Loi Krathong falls on the November full moon, and in the north it coincides with '
          + 'Yi Peng, when thousands of lanterns go up over Chiang Mai. Every bed in the '
          + 'city is taken months ahead.'
        : 'Loi Krathong falls on the November full moon, when floats of banana leaf and '
          + 'candles go onto every river and canal in the country.' };
  if (m === 10)
    return { name: 'Vegetarian Festival',
      note: 'Nine days around the ninth lunar month, observed hardest in Phuket, where the '
        + 'street processions involve a degree of self-mortification that visitors are not '
        + 'always prepared for. Excellent vegetarian food everywhere, marked by yellow flags.' };
  if (m === 12 && day >= 3 && day <= 6)
    return { name: 'Father’s Day',
      note: 'The late king’s birthday, a national holiday, with temples busy and some '
        + 'government sites closed.' };
  return null;
}

/* ---------- the season, in a sentence ---------- */
function thSeasonNote(p, date){
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const hi = typeof thIsHighland === 'function' && thIsHighland(p);

  if (m === 12 || m === 1 || m === 2)
    return hi
      ? 'The cool season, and in the hills it is genuinely cool: single figures before dawn '
        + 'on the high ground. The best months for walking and the clearest skies.'
      : 'The cool season, which in the lowlands means pleasant rather than cold. The busiest '
        + 'and most expensive months, and worth every baht of it.';
  if (m === 3 || m === 4)
    return 'The hot season, building to April, which is the hottest month in the country. '
      + 'Also when the northern air is at its worst and when Songkran falls.';
  if (m >= 5 && m <= 10)
    return 'The green season. Rain comes in heavy bursts rather than all day, the country is '
      + 'at its most beautiful, prices are at their lowest, and which coast you choose '
      + 'matters more than in any other month.';
  return 'The turn of the year, when the northeast monsoon is on the gulf and the Andaman is '
    + 'drying out. The two coasts are at their most different right now.';
}

/* ---------- the live calls ---------- */
async function thLiveWeather(p){
  return lkWeather(p, {
    tz: TH_TZ,
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,'
           + 'weather_code,wind_speed_10m,wind_direction_10m,cloud_cover',
    hourly: 'temperature_2m,precipitation_probability,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,'
         + 'precipitation_probability_max,uv_index_max'
  });
}

async function thLiveSea(p){ return lkSea(p, TH_TZ); }
async function thLiveAir(p){ return lkAir(p, TH_TZ, 'pm2_5'); }

/* The panel's air row is called calima in the Spanish template,
   which is the Saharan dust that reaches the Canaries. Thailand's
   equivalent is smoke rather than dust, and this is where it is
   answered under the shared name. */
function thCalima(air, p){ return thBurnNote(p, air); }

/* Snow does not fall in Thailand. The shared layout asks anyway,
   so this answers honestly and the row is simply never drawn. */
function thSnowNote(){ return null; }

/* Thailand sits off the main plate boundaries but the Andaman
   coast felt the 2004 rupture and the north has shallow faults
   that produce the occasional damaging quake around Chiang Rai. */
function thIsSeismic(p){
  if (!p) return false;
  return ['CRI', 'CHM', 'MHS', 'PHU', 'KRB', 'TRG'].indexOf(p.abbr) !== -1;
}

async function thLiveSeismic(p){
  if (!thIsSeismic(p)) return null;
  return lkQuakes(p, { radiusKm: 400, minMag: 4.0, days: 30 });
}

async function thLiveHolidays(){ return lkHolidays('TH'); }
function thHolidayNow(list){ return lkHolidayNow(list, TH_TZ); }

function thSunEvent(p){ return lkSunEvent(p); }
function thMoon(){ return lkMoon(); }
async function thLiveSky(p){
  const wx = await lkWeather(p, { tz: TH_TZ, hourly: 'cloud_cover' });
  return lkSky(wx);
}

/* Where the sky is actually worth looking at. Most of Thailand is
   too humid and too lit, but the northern ridges above the haze
   and the outer islands are genuinely dark. */
function thSkyNote(p){
  if (!p) return null;
  const dark = ['CHM-doi-inthanon', 'ISN-phu-kradueng', 'MHS-ban-rak-thai',
                'CRI-phu-chi-fa', 'SUK-umphang', 'TRG-tarutao', 'PHU-similan'];
  if (dark.indexOf(p.id) === -1) return null;
  return 'Dark enough here for the Milky Way on a clear moonless night, which almost nowhere '
    + 'else in Thailand is. In the north the limiting factor is haze rather than light.';
}

/* The meal clock. Thailand eats early and continuously rather
   than in sittings, which is worth saying to anyone arriving from
   a country where kitchens close. */
function thMealClock(){
  const h = lkLocalHour(TH_TZ);
  if (h < 6) return 'Nothing much before six, when the rice-soup and the coffee carts go out.';
  if (h < 10) return 'Breakfast hours: jok, patongko and the morning markets, which are '
    + 'mostly finished by nine.';
  if (h < 14) return 'Lunch, which in Thailand runs from about eleven and is eaten quickly.';
  if (h < 17) return 'The quiet stretch. Street carts are being set up rather than selling.';
  if (h < 22) return 'Prime eating hours. The night markets are at their fullest between '
    + 'seven and nine.';
  return 'Late. The night markets are closing, but a city of any size will still have '
    + 'someone frying something.';
}
