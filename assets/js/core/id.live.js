/* ===========================================================
   INDONESIA — live conditions

   Built on core/livekit.js, which holds everything that is not
   Indonesian about a live panel. What is here is the part a
   reader planning a trip would actually want:

     - the monsoon, which is the whole question, and which the
       national summary gets wrong. "Dry from April to October"
       is true of Java, Bali and the islands east of it and
       false of most of Sumatra, false of Kalimantan, and
       backwards in Maluku, where the wet season is July and
       August. The per-region table lives in data/id.places.js
       because the planner needs it too.

     - the volcanoes. There are about a hundred and thirty
       active ones and some of the best things to climb are on
       the list that gets closed without warning. Bromo, Ijen,
       Rinjani, Merapi and Agung have all been shut to visitors
       inside the last decade, sometimes for a season.

     - diving, which has its own calendar that does not match
       the rain. Raja Ampat is good from October to April and
       bad in July and August when the wind comes up. Komodo is
       the other way round.

     - the three time zones, and the fact that the sun does
       almost the same thing every day of the year. On the
       equator sunrise is near six and sunset near six, give or
       take twenty minutes, in January and in July alike.

     - Nyepi in Bali, which is not like any other public holiday
       anywhere: for twenty-four hours nobody goes outside, the
       airport closes, and hotel guests stay on the property.

     - the haze, which is a man-made season. Peat and plantation
       fires in Sumatra and Kalimantan from July to October can
       close airports and put the air quality into the hundreds.

   Open-Meteo, USGS and Nager.Date, all keyless.
   =========================================================== */

/* ---------- three time zones ----------

   WIB (UTC+7) covers Sumatra, Java, Madura, West and Central
   Kalimantan. WITA (UTC+8) covers Bali, Nusa Tenggara, Sulawesi
   and the rest of Kalimantan. WIT (UTC+9) covers Maluku and
   Papua. The line between the first two runs down the middle of
   Kalimantan and between Java and Bali, which is why a ferry
   from Banyuwangi to Gilimanuk takes forty minutes and an hour. */

const ID_TZ = {
  JKT: 'Asia/Jakarta',  BAN: 'Asia/Jakarta',  WJV: 'Asia/Jakarta',
  CJV: 'Asia/Jakarta',  YOG: 'Asia/Jakarta',  EJV: 'Asia/Jakarta',
  ACE: 'Asia/Jakarta',  NSU: 'Asia/Jakarta',  WSU: 'Asia/Jakarta',
  RIA: 'Asia/Jakarta',  SSU: 'Asia/Jakarta',  LPG: 'Asia/Jakarta',
  BKA: 'Asia/Jakarta',  KAL: 'Asia/Pontianak',
  BLI: 'Asia/Makassar', LBK: 'Asia/Makassar', FLO: 'Asia/Makassar',
  NTT: 'Asia/Makassar', NSW: 'Asia/Makassar', SSW: 'Asia/Makassar',
  MAL: 'Asia/Jayapura', PAP: 'Asia/Jayapura'
};

const ID_TZ_LABEL = {
  'Asia/Jakarta':   'WIB, Western Indonesian Time, UTC+7',
  'Asia/Pontianak': 'WIB, Western Indonesian Time, UTC+7',
  'Asia/Makassar':  'WITA, Central Indonesian Time, UTC+8',
  'Asia/Jayapura':  'WIT, Eastern Indonesian Time, UTC+9'
};

function idTzFor(p){ return (p && ID_TZ[p.abbr]) || 'Asia/Jakarta'; }
function idTzLabel(p){ return ID_TZ_LABEL[idTzFor(p)] || 'UTC+7'; }
function idLiveReady(){ return typeof lkReady === 'function' && lkReady(); }
function idLocalTime(p){ return lkLocalTime(idTzFor(p)); }
function idLocalHour(p){ return lkLocalHour(idTzFor(p)); }

/* ---------- the clock and the sun ----------

   Near the equator the day barely changes length, which is a
   relief after anywhere temperate, but the three zones are drawn
   wide and the eastern edge of each one runs early. Jayapura at
   140 degrees sits almost exactly on UTC+9 and is honest. Aceh at
   95 degrees is ten degrees west of where UTC+7 belongs, so the
   sun there comes up at nearly seven and goes down at seven. */
function idClockVsSun(p){
  if (!p) return null;
  const tz = idTzFor(p);
  const meridian = tz === 'Asia/Jayapura' ? 135 : (tz === 'Asia/Makassar' ? 120 : 105);
  const mins = Math.round((meridian - p.lon) * 4);
  const label = idTzLabel(p);
  if (Math.abs(mins) < 25){
    return 'On ' + label + ', and close enough to the meridian that the clock and the sun agree. '
         + 'Within a few degrees of the equator the day is about twelve hours long in every '
         + 'month, so sunrise is near six and sunset near six all year.';
  }
  const dir = mins > 0 ? 'ahead of' : 'behind';
  const h = Math.floor(Math.abs(mins) / 60), r = Math.abs(mins) % 60;
  const span = h ? (h + (h === 1 ? ' hour' : ' hours') + (r ? ' and ' + r + ' minutes' : '')) : (Math.abs(mins) + ' minutes');
  return 'On ' + label + ', which here puts the clock ' + span + ' ' + dir + ' the sun. '
       + 'The day is still about twelve hours long in every month, but it starts and ends later '
       + 'by the clock than the equator would suggest.';
}

/* ---------- the monsoon ----------

   idWetMonths and idIsWetMonth live in data/id.places.js so the
   planner can use them when someone puts dates on a trip. What is
   here is the sentence that goes with the answer.                */

function idMonsoonNote(p, date){
  if (!p || typeof idWetMonths !== 'function') return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const wet = idWetMonths(p) || [];
  const now = wet.indexOf(m) !== -1;
  const reverse = typeof idIsReverseMonsoon === 'function' && idIsReverseMonsoon(p);

  const MON = ['January','February','March','April','May','June','July',
               'August','September','October','November','December'];
  const span = wet.length
    ? MON[wet[0] - 1] + ' to ' + MON[wet[wet.length - 1] - 1]
    : null;

  const out = { wet: now, months: wet };

  if (reverse){
    out.note = 'The monsoon runs backwards here. While Java and Bali are dry, Maluku is in its '
      + 'wet season, and the islands are at their best from September to April when most of the '
      + 'rest of the country is wet. Anyone who plans this leg off a national rule gets it wrong.';
  } else if (span){
    out.note = 'The wet season here runs roughly ' + span + '. In most of Indonesia that does not '
      + 'mean all-day rain: it means a clear morning, cloud building through the middle of the day '
      + 'and a heavy hour or two in the afternoon, then a warm evening. What it does mean is '
      + 'cancelled boats, slippery trails and volcano summits in cloud.';
  } else {
    out.note = 'Rain is spread through the year here rather than falling in a season.';
  }

  if (now){
    out.now = 'This is the wet half of the year. Plan outdoor things for the morning and keep a '
      + 'spare day for any crossing that needs a small boat.';
  } else {
    out.now = 'This is the drier half of the year here, which is also when prices and crowds are '
      + 'at their highest.';
  }
  return out;
}

/* ---------- volcanoes ----------

   Indonesia has more active volcanoes than any other country and
   the alert system runs on four levels: Normal, Waspada
   (advisory), Siaga (alert) and Awas (warning). A climb that is
   open one month can be closed the next, and the closures are
   decided by the volcanology agency rather than by the tour
   operators who keep selling the trip.                            */

function idVolcanoNote(p){
  if (!p || typeof idIsVolcano !== 'function' || !idIsVolcano(p)) return null;
  const out = { note: 'This is an active volcano. Indonesia runs a four-level alert system and '
    + 'access is closed above level two, which happens several times a year on the busier cones. '
    + 'Check the current status with the volcanology agency before booking a guide, and treat a '
    + 'tour company that says it is fine as a sales pitch rather than information.' };
  if (typeof idIsEruptive === 'function' && idIsEruptive(p)){
    out.eruptive = 'This one has erupted in the last decade and has been closed to visitors for '
      + 'months at a time. Have a second plan for the day.';
  }
  out.gas = 'The other hazard is gas rather than lava. Crater rims hold sulphur dioxide in still '
    + 'air, the wind shifts at first light, and a mask that filters particulates does nothing '
    + 'about it. If your eyes sting, walk back round to windward.';
  return out;
}

/* ---------- diving ----------

   The dive calendar is not the rain calendar. Raja Ampat is
   flat and clear from October to April and windy from July to
   September. Komodo is the reverse. Bunaken is good almost all
   year. Lembeh works whenever you can get to it.                 */

function idDiveNote(p, date){
  if (!p || typeof idDiveSeason !== 'function') return null;
  const s = idDiveSeason(p);
  if (!s) return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const best = (s.best || []).indexOf(m) !== -1;
  const worst = (s.worst || []).indexOf(m) !== -1;
  const out = { best: best, worst: worst, note: s.note || null };
  if (best) out.now = 'This is the good half of the dive season here: flat water and the best '
    + 'visibility of the year.';
  else if (worst) out.now = 'This is the worst of the dive season here. Boats get cancelled for '
    + 'wind and the far sites may be off the schedule entirely.';
  else out.now = 'Diveable, between the two seasons, with conditions that vary week to week.';
  return out;
}

/* ---------- the haze ----------

   Not weather. Peat and plantation clearing in Sumatra and
   Kalimantan burns from July into October, worst in an El Niño
   year, and in a bad one the smoke closes airports in Pekanbaru,
   Pontianak and Palembang and crosses to Singapore and Malaysia. */

const ID_HAZE = { RIA: 3, SSU: 3, KAL: 3, LPG: 2, NSU: 2, WSU: 1, BKA: 1, JKT: 1 };

function idHazeNote(p, date){
  if (!p) return null;
  const score = ID_HAZE[p.abbr] || 0;
  if (!score) return null;
  const m = (date || new Date()).getUTCMonth() + 1;
  if (m < 6 || m > 10) return null;
  const base = 'This is the fire season. Land clearing in the peat produces smoke from July into '
    + 'October, and it is thickest in a dry year.';
  return score >= 3
    ? base + ' In a bad year it grounds flights for days and the air quality reading goes into the '
           + 'hundreds, which is worth building slack into an itinerary for.'
    : base + ' It usually shows here as haze on the horizon rather than anything worse.';
}

/* The shared panel asks every country for a dust note under the
   same name. Indonesia's version of it is the haze. */
function idCalima(air, p){
  if (!air || typeof air.pm10 !== 'number') return null;
  if (air.pm10 < 50) return null;
  const fire = (ID_HAZE[p && p.abbr] || 0) >= 2;
  return { pm10: Math.round(air.pm10), note: fire
    ? 'The particulate reading is up, and in this part of the country that normally means smoke '
      + 'from land clearing rather than traffic. It can sit for a week at a time and it is worth '
      + 'a mask if you have a chest.'
    : 'The particulate reading is up. In the cities that is traffic and construction; near a '
      + 'volcano it may be ash.' };
}

/* ---------- altitude, which surprises people ----------

   Nobody packs a fleece for the tropics and then finds that the
   Bromo viewpoint at two thousand four hundred metres is five
   degrees before dawn, that Ijen at two thousand is colder, and
   that the Rinjani crater rim in the small hours is close to
   freezing with wind on it.                                       */

function idAltitudeNote(p, wx){
  if (!p || typeof idIsHighland !== 'function' || !idIsHighland(p)) return null;
  const m = typeof idElevation === 'function' ? idElevation(p) : 0;
  const out = { metres: m, note: 'At ' + m + ' metres this is not tropical weather. Reckon on six '
    + 'degrees less than the coast for every thousand metres, which puts a pre-dawn start here in '
    + 'single figures, and the sunrise viewpoints are all pre-dawn starts. Bring a layer, a hat and '
    + 'gloves if you are going above two thousand.' };
  if (wx && typeof wx.tempC === 'number'){
    out.tempC = Math.round(wx.tempC);
    if (wx.tempC <= 12) out.now = 'It is ' + out.tempC + ' degrees up here right now.';
  }
  return out;
}

/* Indonesia has no snow, which the shared panel still asks about.
   Reporting the cold on the high cones is the useful answer. */
function idSnowNote(p, wx){
  if (!p || typeof idElevation !== 'function') return null;
  if (idElevation(p) < 2000) return null;
  const out = { note: 'No snow in Indonesia outside the last shrinking ice on Puncak Jaya, but '
    + 'frost does form on the highest Javanese plateaux in the dry season, and the Dieng ponds '
    + 'ice over in July often enough to have a local name for it.' };
  if (wx && typeof wx.tempC === 'number' && wx.tempC <= 8){
    out.tempC = Math.round(wx.tempC);
    out.now = 'It is ' + out.tempC + ' degrees, which is cold enough to matter on an overnight.';
  }
  return out;
}

/* ---------- the sea ---------- */
function idSeaNote(p, sea){
  if (!p || typeof idIsCoastal !== 'function' || !idIsCoastal(p)) return null;
  const where = typeof idSeaOf === 'function' ? idSeaOf(p) : null;
  const out = { note: 'On ' + (where || 'the sea') + '. Water temperature runs between twenty-seven '
    + 'and thirty degrees all year, which means no wetsuit and also means no relief from the heat.' };
  if (['FLO', 'NTT', 'LBK'].indexOf(p.abbr) !== -1){
    out.current = 'The straits through Nusa Tenggara run hard. The Indonesian Throughflow pushes '
      + 'water from the Pacific to the Indian Ocean through gaps a few kilometres wide, and the '
      + 'currents at Nusa Penida, around Komodo and in the Alor strait are strong enough that '
      + 'drift diving is the only way to dive them. Snorkelling off a beach is a different matter '
      + 'from snorkelling off a boat here.';
  }
  if (p.abbr === 'PAP'){
    out.current = 'Raja Ampat is sheltered and the currents are tidal rather than oceanic, which '
      + 'is why the coral there is as good as it is.';
  }
  if (sea && typeof sea.tempC === 'number'){
    out.tempC = Math.round(sea.tempC);
  }
  return out;
}

/* ---------- malaria and dengue ---------- */
function idHealthNote(p){
  if (!p) return null;
  const mal = typeof idIsMalarial === 'function' && idIsMalarial(p);
  const out = {};
  if (mal){
    out.malaria = 'Malaria is present in this part of the country, which is not true of Java or '
      + 'Bali. Papua has the highest rate in Indonesia. Worth a conversation with a travel clinic '
      + 'six weeks before you go rather than a fortnight.';
  }
  out.dengue = 'Dengue is countrywide, including Bali and the cities, and the mosquito that carries '
    + 'it bites in the daytime. Repellent in the morning and late afternoon does more than a net '
    + 'at night.';
  return out;
}

/* ---------- seasons ---------- */
function idSeasonNote(p, date){
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const wet = typeof idIsWetMonth === 'function' ? idIsWetMonth(p, d) : false;
  const reverse = typeof idIsReverseMonsoon === 'function' && idIsReverseMonsoon(p);
  const dive = typeof idDiveSeason === 'function' ? idDiveSeason(p) : null;

  if (reverse){
    if (wet) return { tier: 'low', note: 'Maluku is wet now while the rest of the country is dry, '
      + 'which is the single most misunderstood thing about travelling here. Boats to the smaller '
      + 'islands stop running for days at a time.' };
    return { tier: 'peak', note: 'The good season in Maluku, roughly September to April, and it '
      + 'runs opposite to Java and Bali. Flat water, open boats and almost nobody about.' };
  }

  if (m === 7 || m === 8)
    return { tier: 'peak', note: 'The height of the dry season and the European and Australian '
      + 'holidays at once. Bali, Lombok and Flores are full, prices are at their highest and the '
      + 'Komodo boats are booked out weeks ahead. The weather is the best of the year.' };
  if (m === 12 || m === 1)
    return { tier: wet ? 'shoulder' : 'peak', note: 'Christmas and new year fill Bali and the Gilis '
      + 'again, on top of the wet season in most of the country. Expensive and rainy at the same '
      + 'time, which is an unusual combination.' };
  if (m >= 4 && m <= 6)
    return { tier: 'shoulder', note: 'The best weeks for most of Java, Bali and Nusa Tenggara: the '
      + 'rain has stopped, the landscape is still green from it, and the July crowds have not '
      + 'arrived. Rice is in the terraces in April and May.' };
  if (m === 9 || m === 10)
    return { tier: 'shoulder', note: 'The other good window. Dry, quieter than August, and the best '
      + 'of the year for Raja Ampat as the wind drops. Hazy in Sumatra and Kalimantan.' };
  if (wet)
    return { tier: 'low', note: 'Wet season. Cheap, green and quiet, with afternoon rain most days '
      + 'and the occasional washed-out week. Volcano summits spend a lot of the time in cloud.' };
  return { tier: 'shoulder', note: 'Between the seasons, with warm days, some rain and reasonable '
    + 'prices. ' + (dive ? 'Dive conditions vary week to week at this time of year.' : '') };
}

/* ---------- festivals ---------- */
function idFiesta(p, date){
  if (!p) return null;
  const d = date || new Date();
  const m = d.getUTCMonth() + 1;
  const out = [];

  if (p.abbr === 'BLI'){
    out.push({ name: 'Nyepi', note: 'The Balinese new year, one day in March, and not like any '
      + 'other public holiday: nobody goes outside, the airport closes for twenty-four hours, '
      + 'lights stay off and hotel guests stay on the property. The night before has street '
      + 'parades of ogoh-ogoh effigies and is one of the best evenings in Indonesia.' });
    if (m === 3 || m === 4) out.push({ name: 'Nyepi is near', note: 'If your dates are in March, '
      + 'check them against Nyepi before booking a flight through Denpasar.' });
    out.push({ name: 'Galungan and Kuningan', note: 'Ten days of temple offerings and bamboo '
      + 'penjor poles down every street, twice in a Balinese year of two hundred and ten days, '
      + 'so the dates move against the Gregorian calendar.' });
  }
  if (p.abbr === 'YOG' && (m === 4 || m === 5))
    out.push({ name: 'Waisak at Borobudur', note: 'The Buddha’s birthday, on the May full moon, '
      + 'with monks walking from Mendut to Borobudur and lanterns released at night. Ticketed, '
      + 'and it sells out.' });
  if (p.abbr === 'NSU')
    out.push({ name: 'Toba Batak funerals and weddings', note: 'Not timed for visitors and not '
      + 'performances, but they happen constantly around the lake and they are the real reason '
      + 'the gondang music is still played.' });
  if (p.abbr === 'NTT' && (m === 2 || m === 3))
    out.push({ name: 'Pasola', note: 'The Sumba spear-throwing festival on horseback, held in '
      + 'February and March when the nyale sea worms arrive, and timed by priests rather than '
      + 'by a calendar.' });
  if (p.abbr === 'SSW' && (m === 7 || m === 8))
    out.push({ name: 'Toraja funerals', note: 'The season for the big ceremonies, which run for '
      + 'days, involve the slaughter of buffalo, and are open to visitors who come with a local '
      + 'contact and a gift rather than a camera.' });
  if (p.abbr === 'EJV' && (m >= 6 && m <= 8))
    out.push({ name: 'Kasada at Bromo', note: 'The Tenggerese throw offerings into the crater '
      + 'once a year, on a date set by their own calendar, usually in the middle of the year.' });
  if ((p.flags || []).indexOf('surf') !== -1 && (m >= 5 && m <= 9))
    out.push({ name: 'The surf season', note: 'The southwest swell runs from May to September, '
      + 'which is when the west coast of Bali, the Mentawais and south Lombok all work.' });

  return out.length ? out : null;
}

/* ---------- Ramadan ---------- */
function idRamadanNote(p){
  if (!p) return null;
  if (p.abbr === 'BLI') return { note: 'Bali is Hindu rather than Muslim, so Ramadan affects it '
    + 'much less than the rest of the country, though ferries and flights fill around the Eid '
    + 'holiday when the whole archipelago travels home.' };
  return { note: 'Indonesia has the largest Muslim population of any country, and in Ramadan the '
    + 'rhythm of the day changes: an early breakfast before light, many restaurants outside the '
    + 'tourist areas closed until sunset, then everything open and busy until late. The Eid '
    + 'holiday at the end of it is the biggest movement of people in the country and no train, '
    + 'bus or ferry has a seat on it.' };
}

/* ---------- earthquakes and tsunami ---------- */
function idIsSeismic(p){
  /* The whole archipelago sits on the Ring of Fire. Saying so
     everywhere would be noise; what matters is that it is true
     everywhere, so the panel reports recent activity for any
     place rather than a selected list. */
  return !!p;
}

async function idLiveSeismic(p){
  return lkQuakes(p, { radiusKm: 350, days: 30, minMag: 4.0, limit: 15 });
}

function idTsunamiNote(p){
  if (!p || typeof idIsCoastal !== 'function' || !idIsCoastal(p)) return null;
  return { note: 'Low coast on a subduction margin. The rule everywhere on this coast is the same '
    + 'and it is worth knowing before you need it: if the ground shakes hard enough that standing '
    + 'is difficult, go uphill or inland immediately and do not wait for a siren. The 2004 wave '
    + 'reached Aceh in under half an hour.' };
}

/* ---------- the standard feeds ---------- */
async function idLiveWeather(p){
  const wx = await lkWeather(p, idTzFor(p));
  if (wx && typeof idElevation === 'function') wx.metres = idElevation(p);
  return wx;
}
async function idLiveSea(p){ return lkSea(p, idTzFor(p)); }
async function idLiveAir(p){ return lkAir(p, idTzFor(p), 'dust'); }
async function idLiveHolidays(){ return lkHolidays('ID'); }
function idHolidayNow(list){ return lkHolidayNow(list, 'Asia/Jakarta'); }
function idSunEvent(p){ return lkSunEvent(p); }
function idMoon(){ return lkMoon(); }
async function idLiveSky(p){ return lkSky(p, idTzFor(p)); }

function idSkyNote(p){
  if (!p) return null;
  const high = typeof idIsHighland === 'function' && idIsHighland(p);
  const remote = typeof idIsRemote === 'function' && idIsRemote(p);
  if (!high && !remote) return null;
  return { note: 'Dark skies, and from this latitude both hemispheres are visible: the Southern '
    + 'Cross and the Magellanic Clouds to the south and Polaris just about on the northern horizon '
    + 'at the same time. The dry season is the time for it.' };
}

function idMealClock(){
  return { breakfast: '06:00 to 09:00, and it is usually rice. Nasi goreng, nasi uduk or bubur, '
             + 'eaten early because everything here starts early',
           lunch:     '11:30 to 14:00, often at a warung where the dishes are already out in the '
             + 'window and you point at what you want',
           dinner:    '18:30 to 21:00, and the night markets and the satay carts come out at dusk '
             + 'and are gone by eleven',
           note:      'Padang restaurants work differently from everywhere else: fifteen bowls '
             + 'arrive unasked, you eat what you want and pay for what you touched. The rice and '
             + 'the broth are free.' };
}
