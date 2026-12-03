/* ===========================================================
   SOUTH KOREA — live conditions

   Built on core/livekit.js, which holds everything that is not
   Korean about a live panel. What is here is the part a reader
   planning a trip to Korea would actually want:

     - where the blossom front and the foliage front have got to.
       Korea has the most sharply marked seasons in the atlas and
       the two people travel for both move across the country a
       few days at a time: blossom south to north from Jeju in
       late March to Seoul in early April, foliage the other way
       from Seoraksan at the end of September to the southern
       parks in early November. Full bloom lasts about a week in
       any one place, so a date that is right for Busan is wrong
       for Seoul. The panel works it out from latitude and height
       rather than quoting one national date.

     - yellow dust and fine particulate, worst from March to May,
       when the whole west of the country can sit under it for
       days. This is the one air-quality fact that changes what
       you do on a given morning.

     - the cold, which is drier and sharper than people expect:
       Seoul in January sits below freezing for weeks and the
       wind off the continent makes it feel colder still.

     - whether the palaces and museums are shut, because almost
       all of them close one day a week and it is not the same day
       everywhere.

     - the tide, on the west coast, where the range is up to nine
       metres and is the entire point of several places.

   One time zone, UTC+9, no daylight saving since 1988.

   Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

const KR_TZ = 'Asia/Seoul';

function krTzFor(){ return KR_TZ; }
function krLiveReady(){ return typeof lkReady === 'function' && lkReady(); }
function krLocalTime(){ return lkLocalTime(KR_TZ); }
function krLocalHour(){ return lkLocalHour(KR_TZ); }

/* Korea keeps UTC+9, the Japanese meridian, for a country whose
   longitude is closer to UTC+8.5. The result is that the sun runs
   about thirty minutes behind the clock everywhere, which is why
   a Korean winter sunrise feels so late: Seoul in January does
   not get light until nearly eight. */
function krClockVsSun(p){
  if (!p) return null;
  const solarOffsetMin = Math.round((p.lon - 135) * 4);
  const mins = Math.abs(solarOffsetMin);
  if (mins < 12) return null;
  return { mins: mins, note: 'The sun here runs about ' + mins + ' minutes behind the clock. '
    + 'Korea keeps the 135th meridian, which is really Japan’s, so sunrise and sunset '
    + 'both land later than the hour suggests. In January it is not properly light until '
    + 'nearly eight.' };
}

/* ---------- the blossom front ---------- */
function krBlossomNote(p, date){
  if (!p || typeof krBlossomDay !== 'function') return null;
  const d = date || new Date();
  const doy = lkDayOfYear ? lkDayOfYear(d) : Math.floor(
    (d - Date.UTC(d.getUTCFullYear(), 0, 0)) / 86400000);
  const peak = krBlossomDay(p);
  if (peak == null) return null;
  const gap = peak - doy;

  if (gap >= -4 && gap <= 4)
    return { state: 'peak', note: 'Cherry blossom should be at or near full bloom here now. '
      + 'It lasts about a week and a windy day can end it, so this is the week.' };
  if (gap > 4 && gap <= 14)
    return { state: 'coming', days: gap,
      note: 'Blossom here is about ' + gap + ' days away. The front moves north from Jeju at '
        + 'roughly twenty-five kilometres a day, so the south is already out.' };
  if (gap < -4 && gap >= -14)
    return { state: 'over', note: 'Blossom here has just finished. It will still be out in '
      + 'the mountains and further north for another week or so.' };
  if (gap > 14 && gap <= 40)
    return { state: 'early', note: 'Too early for blossom here, though Jeju and the south '
      + 'coast will be out before this. Expect the first half of April in Seoul.' };
  return null;
}

/* ---------- the foliage front ---------- */
function krFoliageNote(p, date){
  if (!p || typeof krFoliageDay !== 'function') return null;
  const d = date || new Date();
  const doy = lkDayOfYear ? lkDayOfYear(d) : Math.floor(
    (d - Date.UTC(d.getUTCFullYear(), 0, 0)) / 86400000);
  const peak = krFoliageDay(p);
  if (peak == null) return null;
  const gap = peak - doy;

  if (gap >= -5 && gap <= 5)
    return { state: 'peak', note: 'Autumn colour should be at or near its peak here. This is '
      + 'the busiest fortnight of the year in the mountain parks, so start early and expect '
      + 'queues at the cable cars.' };
  if (gap > 5 && gap <= 16)
    return { state: 'coming', days: gap,
      note: 'Colour here is about ' + gap + ' days away. The front moves south and downhill '
        + 'from Seoraksan, so the high ground has already turned.' };
  if (gap < -5 && gap >= -16)
    return { state: 'over', note: 'The colour here has gone over. It will still be good '
      + 'further south and lower down for another week or two.' };
  return null;
}

/* ---------- yellow dust ---------- */
function krDustNote(p, air){
  if (!p || typeof krIsDustExposed !== 'function') return null;
  const pm = air && air.pm10 != null ? air.pm10 : (air && air.pm25 != null ? air.pm25 : null);
  const m = new Date().getUTCMonth() + 1;
  const season = m >= 3 && m <= 5;
  const exposed = krIsDustExposed(p);

  if (pm == null){
    return (season && exposed)
      ? 'Yellow dust season. Spring brings sand off the Gobi and the north China plain, and '
        + 'the west of the country can sit under it for days. No reading right now; the '
        + 'forecast is on every Korean weather app and is worth a look before a long walk.'
      : null;
  }
  if (pm >= 150)
    return 'Very bad air. At this level Korean schools cancel outdoor activities and the '
      + 'mountains simply will not be visible. A KF94 mask is what everyone around you will '
      + 'be wearing, and they are sold in every convenience store.';
  if (pm >= 80)
    return 'Poor air' + (season ? ', which in spring usually means yellow dust off the '
      + 'continent' : '') + '. Noticeable haze, and worth skipping a summit day for.';
  if (pm >= 35)
    return 'Moderate haze. Fine for most people, less good for the view from a ridge.';
  if (season && exposed)
    return 'Clear today, which in the dust season is worth taking advantage of.';
  return null;
}

/* ---------- cold ---------- */
function krColdNote(p, wx){
  if (!p || !wx || !wx.current) return null;
  const feels = wx.current.apparent_temperature;
  if (feels == null) return null;
  const mtn = typeof krIsMountain === 'function' && krIsMountain(p);

  if (feels <= -15)
    return { level: 'severe', feels: Math.round(feels),
      note: 'Severely cold. The wind here comes off the Asian landmass and is dry, so it '
        + 'takes skin fast. Korean winters catch out anyone expecting a maritime climate.' };
  if (feels <= -5)
    return { level: 'cold', feels: Math.round(feels),
      note: 'Properly cold.' + (mtn ? ' On the ridges this means crampons and a real jacket; '
        + 'Korean hikers are extremely well equipped and there is a reason for it.'
        : ' The heated floors indoors are the compensation, and the bathhouses are the other.') };
  if (feels <= 2)
    return { level: 'chilly', feels: Math.round(feels),
      note: 'Around freezing. Dry cold rather than damp, which is more bearable than the '
        + 'number suggests as long as the wind is down.' };
  if (feels >= 35)
    return { level: 'hot', feels: Math.round(feels),
      note: 'Hot and very humid, which is what a Korean summer actually is. July and August '
        + 'are the months people leave the cities for.' };
  return null;
}

/* ---------- jangma, the rainy season ----------

   Late June into late July, when a stationary front sits over
   the peninsula and delivers about a third of the annual rain in
   a month. It is not a washout but it is relentless.            */
function krRainySeasonNote(date){
  const d = date || new Date();
  const m = d.getUTCMonth() + 1, day = d.getUTCDate();
  if (m === 6 && day >= 20)
    return 'Jangma, the rainy season, is starting. A stationary front sits over the '
      + 'peninsula from about the end of June to late July and brings a third of the year’s '
      + 'rain. Mountain trails close in heavy spells.';
  if (m === 7)
    return 'Jangma. Expect long wet stretches rather than afternoon showers, and check '
      + 'whether the national park trails are open before setting out; they close for '
      + 'landslide risk and the closures are enforced.';
  if (m === 8)
    return 'Past the worst of the rain and into the hottest, most humid weeks of the year, '
      + 'with the occasional typhoon reaching the south coast.';
  return null;
}

/* ---------- what is shut ----------

   Almost every palace, museum and major heritage site closes one
   day a week, and it is not the same day everywhere: the main
   palaces take Tuesday, the national museums Monday. Getting this
   wrong wastes a day in a country where everything else runs
   perfectly.                                                    */
function krClosedTodayNote(p, date){
  if (!p || typeof krIsPalace !== 'function' || !krIsPalace(p)) return null;
  const d = date || new Date();
  const wd = new Date(d.toLocaleString('en-US', { timeZone: KR_TZ })).getDay();
  const palace = p.kind === 'palace' || (p.flags || []).indexOf('palace') !== -1;
  const museum = p.kind === 'museum';

  if (palace && wd === 2)
    return 'The Seoul palaces close on Tuesdays, except Changdeokgung, which closes Monday. '
      + 'Check before you walk over.';
  if (museum && wd === 1)
    return 'Most of the national and public museums close on Mondays.';
  if (palace)
    return 'Open today. The palaces close on Tuesdays, Changdeokgung on Mondays, and the '
      + 'last admission is an hour before the gate shuts.';
  return null;
}

/* ---------- the tide ----------

   Nine metres at spring tide on the west coast, which is among
   the largest ranges in the world and is the entire point of
   Jindo's sea parting, the clam flats and the causeway islands. */
function krTideNote(p){
  if (!p || typeof krIsBigTide !== 'function' || !krIsBigTide(p)) return null;
  return 'The Yellow Sea has a tidal range of up to nine metres here, among the largest '
    + 'anywhere. It uncovers kilometres of flats at low water and covers causeways at high, '
    + 'so the tide table decides the day rather than the clock.';
}

/* ---------- festivals and the holidays that close things ---------- */
function krFiesta(p, date){
  const d = date || new Date();
  const m = d.getUTCMonth() + 1, day = d.getUTCDate();

  if (m === 10 && day <= 12)
    return { name: 'Chuseok, roughly',
      note: 'Chuseok, the autumn harvest holiday, falls on the eighth lunar month’s full '
        + 'moon, usually in September or early October. The country travels home for three '
        + 'days, trains sell out weeks ahead and many restaurants close, though the palaces '
        + 'open free.' };
  if (m === 5 && day >= 1 && day <= 10)
    return { name: 'Lotus Lantern Festival',
      note: 'The weeks around the Buddha’s birthday, when temples hang lanterns the '
        + 'length of their courtyards and Seoul holds a lantern parade through Jongno.' };
  if (m === 1 || (m === 2 && day <= 20))
    return { name: 'Seollal',
      note: 'The lunar new year falls between late January and mid-February. Three days when '
        + 'the country goes home, transport is full and much is shut, though palaces and '
        + 'museums usually open free in hanbok.' };
  if (m === 10 && day >= 20)
    return { name: 'Autumn festival season',
      note: 'The busiest festival weeks of the year, with the fireworks festival in Seoul '
        + 'and lanterns on the river at Jinju.' };
  return null;
}

/* ---------- the season, in a sentence ---------- */
function krSeasonNote(p, date){
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  if (m === 12 || m <= 2)
    return 'Winter: cold, dry and often brilliantly clear, with real snow in Gangwon and on '
      + 'the east coast. The quietest and cheapest months, and the bathhouses make sense.';
  if (m === 3)
    return 'Early spring. Still cold, the first blossom in the far south, and the start of '
      + 'the yellow dust season.';
  if (m === 4 || m === 5)
    return 'Spring, which with autumn is the reason to come: blossom in April, azalea and '
      + 'green hills in May, and comfortable walking everywhere.';
  if (m === 6)
    return 'Warm and getting humid, with the rainy season arriving at the end of the month.';
  if (m === 7 || m === 8)
    return 'Hot, humid and wet. The cities are hard work and everyone who can goes to the '
      + 'coast or the mountains.';
  if (m === 9)
    return 'The humidity breaks and the best weeks of the year begin. Colour starts in '
      + 'Seoraksan at the end of the month.';
  if (m === 10)
    return 'Autumn, which most Koreans will tell you is the best month, and they are right: '
      + 'dry, clear, warm by day and the colour moving down the country.';
  return 'Late autumn. The colour is in the southern parks and the first real cold is coming.';
}

/* ---------- the live calls ---------- */
async function krLiveWeather(p){
  return lkWeather(p, {
    tz: KR_TZ,
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,'
           + 'weather_code,wind_speed_10m,wind_direction_10m,cloud_cover',
    hourly: 'temperature_2m,precipitation_probability,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,'
         + 'precipitation_probability_max,uv_index_max,snowfall_sum'
  });
}

async function krLiveSea(p){ return lkSea(p, KR_TZ); }
async function krLiveAir(p){ return lkAir(p, KR_TZ, 'dust'); }

/* The shared layout's air row. In Spain it is Saharan calima; in
   Korea it is Gobi dust, which arrives on the same kind of wind
   and is answered here under the same name. */
function krCalima(air, p){
  const note = krDustNote(p, air);
  if (!note) return null;
  return { note: note, pm: air && (air.pm10 != null ? Math.round(air.pm10)
    : (air.pm25 != null ? Math.round(air.pm25) : null)) };
}

/* Snow, which in Gangwon and on the Sea of Japan side is a real
   quantity rather than a dusting: the east coast gets lake-effect
   snow off a warm sea and can take a metre in a day. */
function krSnowNote(p, wx){
  if (!p) return null;
  const snow = wx && wx.daily && wx.daily.snowfall_sum ? wx.daily.snowfall_sum[0] : null;
  const lo = wx && wx.daily && wx.daily.temperature_2m_min
    ? wx.daily.temperature_2m_min[0] : null;
  const east = ['GAW', 'GYB'].indexOf(p.abbr) !== -1;

  if (snow != null && snow >= 10)
    return 'Heavy snow forecast here. The east coast and Gangwon take the worst of it, off a '
      + 'sea that is warmer than the air, and mountain roads close with little warning.';
  if (snow != null && snow > 0)
    return 'Snow forecast. Korean hikers carry chains for their boots in winter and the '
      + 'granite ridges are genuinely dangerous without them.';
  if (lo != null && lo <= -5 && east)
    return 'Cold enough for snow if the wind swings onto the sea. This coast can take half a '
      + 'metre in a day when it does.';
  return null;
}

/* Korea is far quieter than Japan but not silent, and the
   southeast has had damaging shallow quakes at Gyeongju and
   Pohang in the last decade. */
function krIsSeismic(p){
  if (!p) return false;
  return ['GYJ', 'GYB', 'BUS', 'GYN', 'DAE'].indexOf(p.abbr) !== -1;
}

async function krLiveSeismic(p){
  if (!krIsSeismic(p)) return null;
  return lkQuakes(p, { radiusKm: 300, minMag: 3.5, days: 60 });
}

async function krLiveHolidays(){ return lkHolidays('KR'); }
function krHolidayNow(list){ return lkHolidayNow(list, KR_TZ); }

function krSunEvent(p){ return lkSunEvent(p); }
function krMoon(){ return lkMoon(); }
async function krLiveSky(p){
  const wx = await lkWeather(p, { tz: KR_TZ, hourly: 'cloud_cover' });
  return lkSky(wx);
}

function krSkyNote(p){
  if (!p) return null;
  const dark = ['GAW-seoraksan', 'GAW-odaesan', 'JEJ-hallasan', 'GYB-ulleungdo',
                'JLN-cheongsando', 'INC-baengnyeong', 'CHC-sobaeksan'];
  if (dark.indexOf(p.id) === -1) return null;
  return 'One of the few genuinely dark skies in a very brightly lit country. Korea is small '
    + 'and almost entirely illuminated, so these places are the exception rather than the rule.';
}

/* The meal clock. Korea eats on a fixed schedule and a great many
   restaurants take a break between lunch and dinner, which is
   worth knowing before walking to one at four. */
function krMealClock(){
  const h = lkLocalHour(KR_TZ);
  if (h < 7) return 'Early. Haejangguk, the hangover soup places, are the ones that are open.';
  if (h < 11) return 'Breakfast is not a big meal here; most people eat the same food as at '
    + 'any other time, or a coffee and a pastry.';
  if (h < 14) return 'Lunch, from about half past eleven. Office districts are packed between '
    + 'twelve and one and the set menus are the best value of the day.';
  if (h < 17) return 'The break. A good many restaurants close between about three and five, '
    + 'which catches people out; the cafes are where everyone is.';
  if (h < 22) return 'Dinner from about six, and this is when Korea eats properly: grilled '
    + 'meat, stews and the drinking that goes with them.';
  return 'Late, which Korea is very good at. Fried chicken, pojangmacha tents and the '
    + 'twenty-four-hour places are all going.';
}
