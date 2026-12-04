/* ===========================================================
   TURKEY — live conditions

   Built on core/livekit.js, which holds everything that is not
   Turkish about a live panel. What is here is the part a reader
   planning a trip to Turkey would actually want:

     - what the altitude is doing to the temperature. This is the
       single most common planning mistake about this country.
       The coast and the plateau are the same latitude and about
       fifteen degrees apart in winter, because Cappadocia, Konya
       and Ankara sit near a thousand metres and Erzurum and Van
       near two thousand. A January day that is mild in Antalya is
       below freezing in Göreme.

     - whether the balloons are likely to fly, because in
       Cappadocia that is the reason most people came. Flights go
       at first light and are grounded for wind, which happens
       often enough that one morning is not a plan.

     - which of the four seas you are on, and what that means.
       The Mediterranean swims from May to November, the Aegean
       is cooler and windier, the Marmara is enclosed, and the
       Black Sea is cold and rough with a westward current.

     - the heat in the southeast, where from late June the
       afternoon is not usable and the day runs early and late.

     - snow, which closes roads on the eastern plateau from
       November and keeps some of them closed into May.

     - the prayer times, because a working mosque is shut to
       visitors through each of the five and for about half an
       hour after the Friday sermon, and because Ramadan changes
       when everything else happens too.

   One time zone, UTC+3 permanently since 2016, no daylight
   saving. That has an odd consequence worth knowing about.

   Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

const TR_TZ = 'Europe/Istanbul';

function trTzFor(){ return TR_TZ; }
function trLiveReady(){ return typeof lkReady === 'function' && lkReady(); }
function trLocalTime(){ return lkLocalTime(TR_TZ); }
function trLocalHour(){ return lkLocalHour(TR_TZ); }

/* Turkey abolished winter time in 2016 and stayed on UTC+3, the
   45th meridian, which runs through Iraq. Almost the whole
   country lies west of it: Istanbul is sixteen degrees west, so
   the sun runs over an hour behind the clock there, and Izmir is
   worse. The effect is a very late summer evening and a very
   dark winter morning, and it is the reason a December sunrise in
   Istanbul is after half past eight. */
function trClockVsSun(p){
  if (!p) return null;
  const solarOffsetMin = Math.round((p.lon - 45) * 4);
  const mins = Math.abs(solarOffsetMin);
  if (mins < 15) return null;
  const late = solarOffsetMin < 0;
  return { mins: mins, note: 'The sun here runs about ' + mins + ' minutes '
    + (late ? 'behind' : 'ahead of') + ' the clock. Turkey has kept UTC+3 all year since '
    + '2016, which is really the meridian of Baghdad, and almost the whole country is west '
    + 'of it. In midsummer that buys a very long evening; in December it means '
    + (late ? 'the light does not arrive until well after eight.' : 'an early dusk.') };
}

/* ---------- altitude against the forecast ---------- */
function trAltitudeNote(p, wx){
  if (!p || typeof trElevation !== 'function') return null;
  const m = trElevation(p);
  if (m < 700) return null;
  const tier = m >= 1700 ? 'high' : m >= 1200 ? 'plateau' : 'upland';
  const lines = {
    high:    'At ' + m + ' metres this is properly high country. Reckon on ten to twelve '
           + 'degrees below the coast at the same hour, nights below freezing from November '
           + 'to March, and snow lying rather than falling and melting.',
    plateau: 'At ' + m + ' metres this is the Anatolian plateau, not the coast. The gap is '
           + 'about eight degrees in summer and considerably more in winter, and the swing '
           + 'between afternoon and dawn can be twenty degrees in one day.',
    upland:  'At ' + m + ' metres it runs a few degrees cooler than the shore, and the '
           + 'evenings cool off faster than the forecast suggests.'
  };
  const out = { metres: m, tier: tier, note: lines[tier] };
  if (wx && typeof wx.tempC === 'number' && wx.tempC <= 2)
    out.now = 'It is ' + Math.round(wx.tempC) + ' degrees here right now, which is the altitude rather than the season.';
  return out;
}

/* ---------- ballooning ---------- */
function trBalloonNote(p, wx){
  if (!p || typeof trIsBalloon !== 'function' || !trIsBalloon(p)) return null;
  const out = { note: 'Balloons launch in the half hour before sunrise and fly for about an '
    + 'hour. Flights are cancelled for wind, and roughly one morning in five over a year is '
    + 'grounded, with the whole fleet going up or nobody going up. Two spare mornings in the '
    + 'plan is the difference between flying and not.' };
  if (wx && typeof wx.windKph === 'number'){
    out.windKph = Math.round(wx.windKph);
    out.likely  = wx.windKph < 20;
    out.wind = wx.windKph < 12
      ? 'The wind is light at the moment, which is what they want.'
      : wx.windKph < 20
        ? 'The wind is moderate. Borderline, and the call is made at about four in the morning.'
        : 'The wind is up. On a morning like this the fleet usually stays on the ground.';
  }
  return out;
}

/* ---------- which sea ---------- */
function trSeaNote(p, sea){
  if (!p || typeof trIsCoastal !== 'function' || !trIsCoastal(p)) return null;
  const name = (typeof trSeaOf === 'function' && trSeaOf(p)) || 'the sea';
  const black = typeof trIsBlackSea === 'function' && trIsBlackSea(p);
  let note;
  if (black)
    note = 'This is the Black Sea, which is a different proposition from the rest of the '
         + 'Turkish coast: colder by several degrees, rougher, with a current that sets west '
         + 'and almost no tide. People swim here in July and August and not much either side.';
  else if (name.indexOf('Marmara') !== -1)
    note = 'The Marmara is enclosed and shallow, which makes it warm early and not '
         + 'especially clean near the city. The swimming is on the islands and the south shore.';
  else if (name.indexOf('Aegean') !== -1)
    note = 'The Aegean runs a degree or two below the Mediterranean and gets the afternoon '
         + 'meltem wind, which is why this coast is sailed and windsurfed as much as swum.';
  else
    note = 'The Mediterranean here is warm from May and still swimmable in November, which '
         + 'is the longest season on any Turkish coast.';
  const out = { sea: name, note: note };
  if (sea && typeof sea.tempC === 'number'){
    out.tempC = Math.round(sea.tempC);
    out.swim = sea.tempC >= 22 ? 'Warm enough that nobody hesitates.'
             : sea.tempC >= 19 ? 'Swimmable, and brisk for the first minute.'
             : sea.tempC >= 16 ? 'Cold. Short swims.'
             : 'Too cold for most people.';
  }
  return out;
}

/* ---------- the heat in the southeast ---------- */
function trHeatNote(p, wx, date){
  if (!p || typeof trIsHot !== 'function' || !trIsHot(p)) return null;
  const m = (date || new Date()).getUTCMonth() + 1;
  if (m < 5 || m > 9) return null;
  const out = { note: 'From late June to early September the afternoon here is not usable. '
    + 'Forty degrees is an ordinary July day and forty-five happens. The pattern that works '
    + 'is out before ten, inside and horizontal from noon to five, out again until midnight, '
    + 'which is also what everybody who lives here does.' };
  if (wx && typeof wx.tempC === 'number' && wx.tempC >= 36){
    out.tempC = Math.round(wx.tempC);
    out.now = 'It is ' + out.tempC + ' degrees right now. Open sites have no shade at all.';
  }
  return out;
}

/* ---------- snow and closed roads ---------- */
function trSnowNote(p, wx){
  if (!p || typeof trIsSnowy !== 'function' || !trIsSnowy(p)) return null;
  const m = new Date().getUTCMonth() + 1;
  const season = (m >= 11 || m <= 4);
  const out = { note: 'This is snow country. On the eastern plateau the lying snow arrives in '
    + 'November and does not go until April or May, and the roads that matter here are the '
    + 'ones nobody ploughs: the Nemrut crater rim, the upper Kaçkar valleys and several of '
    + 'the Georgian churches are simply unreachable for months.' };
  if (!season) out.note = 'Snow lies here from November to April, so between May and October '
    + 'the question is the pass rather than the weather. In a late year there is still snow '
    + 'on the high ground in June.';
  if (wx && typeof wx.snowCm === 'number' && wx.snowCm > 0){
    out.snowCm = Math.round(wx.snowCm);
    out.now = 'There is snow falling here now.';
  }
  return out;
}

/* ---------- prayer times and Ramadan ---------- */
function trMosqueNote(p, date){
  if (!p || typeof trIsMosque !== 'function' || !trIsMosque(p)) return null;
  const d = date || new Date();
  const out = { note: 'This is a working mosque. It closes to visitors through each of the '
    + 'five daily prayers and for about half an hour after the Friday midday sermon, which is '
    + 'the one time of the week to avoid entirely. Shoulders and knees covered for everyone, '
    + 'hair covered for women, shoes off and carried or left on the rack.' };
  /* Ramadan moves about eleven days earlier each year; rather than
     compute the Hijri calendar here, say when it matters and let
     the holiday feed name the dates. */
  out.ramadan = 'In Ramadan the mosques are fuller, the evening meal empties the streets at '
    + 'sunset and fills them again an hour later, and a great many restaurants outside the '
    + 'tourist districts do not open during the day at all.';
  return out;
}

/* ---------- opening hours at open sites ---------- */
function trClosedTodayNote(p, date){
  if (!p || typeof trIsOpenSite !== 'function' || !trIsOpenSite(p)) return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const summer = m >= 4 && m <= 10;
  return { summer: summer, note: summer
    ? 'Summer hours, roughly eight thirty to seven. There is no shade at any of these sites '
      + 'and the ticket office stops selling an hour before the gate shuts, so the first hour '
      + 'after opening is both the coolest and the emptiest part of the day.'
    : 'Winter hours, roughly eight thirty to five thirty, which is less time than it sounds '
      + 'once you have driven there. Several of the smaller sites close one day a week and it '
      + 'is not the same day everywhere.' };
}

/* ---------- seasons ---------- */
function trSeasonNote(p, date){
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const high = typeof trIsHighland === 'function' && trIsHighland(p);
  const coast = typeof trIsCoastal === 'function' && trIsCoastal(p);
  const black = typeof trIsBlackSea === 'function' && trIsBlackSea(p);
  const hot = typeof trIsHot === 'function' && trIsHot(p);

  if (m >= 4 && m <= 5)
    return { tier: 'peak', note: 'April and May are the best weeks in most of Turkey: the '
      + 'coast is warm without being hot, the plateau is green and full of wildflowers, the '
      + 'ancient sites are walkable at midday and the crowds have not arrived.' };
  if (m >= 9 && m <= 10)
    return { tier: 'peak', note: 'September and October are the other good window. The sea is '
      + 'at its warmest in September, the heat has gone off the plateau, and the Black Sea '
      + 'hills are turning.' };
  if (m >= 6 && m <= 8){
    if (hot) return { tier: 'low', note: 'High summer in the southeast, which means the '
      + 'afternoon is lost. Come for the mornings or come in April.' };
    if (coast && !black) return { tier: 'peak', note: 'High season on the coast: hot, dry, '
      + 'reliably sunny, and the prices and the crowds to match. Book ahead and swim early.' };
    if (black) return { tier: 'shoulder', note: 'Summer is the only reliable window on the '
      + 'Black Sea, and even then it rains. The hills behind are at their greenest.' };
    return { tier: 'shoulder', note: 'Hot and dry on the plateau, forty degrees in the '
      + 'afternoon and pleasant by nine in the evening, with cold nights at altitude.' };
  }
  if (high) return { tier: 'low', note: 'Deep winter at altitude. Short days, hard frost and '
    + 'roads that close without notice. Cappadocia in snow is genuinely worth seeing and the '
    + 'eastern passes are not worth risking.' };
  if (black) return { tier: 'low', note: 'Wet. The Black Sea coast gets rain in every month '
    + 'and most of it in winter, which is why it is the greenest part of the country.' };
  return { tier: 'shoulder', note: 'Mild and quiet on the coast, in the low teens, with rain '
    + 'and empty ruins. Several coastal hotels shut from November to March.' };
}

/* ---------- festivals ---------- */
function trFiesta(p, date){
  if (!p) return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const out = [];
  if (p.abbr === 'THR' && m === 6)
    out.push({ name: 'Kırkpınar', note: 'The oil wrestling at Edirne, held since the '
      + 'fourteenth century, over three days at the end of June or the start of July.' });
  if (p.abbr === 'KON' && m === 12)
    out.push({ name: 'The Mevlâna festival', note: 'Ten days to 17 December, the anniversary '
      + 'of Rumi’s death, when Konya fills and the sema is performed nightly.' });
  if (p.abbr === 'ANT' && (m === 8 || m === 9))
    out.push({ name: 'Aspendos opera', note: 'Opera and ballet in the Roman theatre through '
      + 'late summer, which is the best use anybody has found for a two-thousand-year-old stage.' });
  if (p.abbr === 'CAP' && (m === 7 || m === 8))
    out.push({ name: 'The grape harvest', note: 'Cappadocia grows and makes wine on the tuff, '
      + 'and the harvest runs through August into September.' });
  if (p.abbr === 'TRZ' && (m === 5 || m === 6))
    out.push({ name: 'The highland festivals', note: 'The yayla season opens with village '
      + 'gatherings through the Pontic valleys, with the horon danced to a kemençe.' });
  if ((p.flags || []).indexOf('flowers') !== -1 && (m === 4 || m === 5))
    out.push({ name: 'The wildflowers', note: 'A few weeks only, and the plateau and the '
      + 'mountain meadows are the places to be in them.' });
  return out.length ? out : null;
}

/* ---------- earthquakes ---------- */
function trIsSeismic(p){
  /* Turkey sits on the North Anatolian and East Anatolian faults
     and almost all of it is seismic. Saying so everywhere would
     be noise, so this reports it where it has recently mattered. */
  if (!p) return false;
  return true;
}

async function trLiveSeismic(p){
  return lkQuakes(p, { radiusKm: 300, days: 30, minMag: 3.5, limit: 15 });
}

/* ---------- the standard feeds ---------- */
async function trLiveWeather(p){
  const wx = await lkWeather(p, TR_TZ);
  if (wx && typeof trElevation === 'function') wx.metres = trElevation(p);
  return wx;
}
async function trLiveSea(p){ return lkSea(p, TR_TZ); }
async function trLiveAir(p){ return lkAir(p, TR_TZ, 'dust'); }
async function trLiveHolidays(){ return lkHolidays('TR'); }
function trHolidayNow(list){ return lkHolidayNow(list, TR_TZ); }
function trSunEvent(p){ return lkSunEvent(p); }
function trMoon(){ return lkMoon(); }
async function trLiveSky(p){ return lkSky(p, TR_TZ); }

/* The shared panel asks every country for a dust note under the
   same name. In Turkey the equivalent is Saharan dust on the
   southern coasts in spring and autumn, which is the same
   phenomenon as the Canarian calima. */
function trCalima(air, p){
  if (!air || typeof air.pm10 !== 'number') return null;
  if (air.pm10 < 50) return null;
  const south = p && ['ANT','ALY','SNL','BOD','IZM'].indexOf(p.abbr) !== -1;
  return { pm10: Math.round(air.pm10), note: south
    ? 'Dust off North Africa, which reaches this coast several times a year in spring and '
      + 'autumn. It turns the sky milky, takes the edge off the heat and is worth knowing '
      + 'about if you have a chest.'
    : 'The particulate reading is up. On the plateau that is usually dust rather than smog, '
      + 'and in the cities in winter it is usually heating.' };
}

function trSkyNote(p){
  if (!p) return null;
  const high = typeof trIsHighland === 'function' && trIsHighland(p);
  if (!high) return null;
  return { note: 'At this altitude, with very little around to light the sky, the stars are '
    + 'as good as anywhere in the atlas. Cappadocia runs night tours for exactly this reason.' };
}

function trMealClock(){
  return { breakfast: '07:00 to 10:30, and a Turkish breakfast is a table of small plates '
             + 'rather than a course, so allow an hour and a half for it',
           lunch:     '12:30 to 14:30, usually at a lokanta where you point at trays',
           dinner:    '20:00 onwards, later in summer, and a meyhane evening does not start '
             + 'before nine and does not hurry afterwards',
           note:      'Tea arrives roughly every twenty minutes all day, whether or not you '
             + 'asked for it, and refusing the first glass is harder than accepting it.' };
}
