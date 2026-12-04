/* ===========================================================
   INDONESIA — the pages

     #/indonesia                 the country, its regions, and the
                             obvious places to start
     #/indonesia/region/<CODE>   everything the atlas has in one region
     #/indonesia/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/id.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function idEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function idRegionFace(code){
  const ids = idRegionPlaces(code);
  return ids[0] || null;
}

/* Six groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const ID_GROUPS = [
  ['Java',                   ['JKT','BAN','WJV','CJV','YOG','EJV']],
  ['Bali and Nusa Tenggara', ['BLI','LBK','FLO','NTT']],
  ['Sumatra',                ['ACE','NSU','WSU','RIA','SSU','LPG','BKA']],
  ['Kalimantan',             ['KAL']],
  ['Sulawesi',               ['NSW','SSW']],
  ['Maluku and Papua',       ['MAL','PAP']]
];

const ID_REGION_IDS = Object.keys(ID_REGIONS);

/* ===========================================================
   #/indonesia
   =========================================================== */
function renderIndonesia(){
  const total = ID_PLACE_IDS.length;
  const regions = ID_REGION_IDS.length;
  const top = ID_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>Indonesia</h1>'
    + '<p class="pg-sub">' + 
    'Twenty-two regions and ' + total + ' places, across seventeen thousand '
    + 'islands, three time zones and about a hundred and thirty active volcanoes. The '
    + 'thing almost every plan gets wrong is the monsoon: the national rule is dry '
    + 'from April to October, and it is false for most of Sumatra and backwards in '
    + 'Maluku. With live weather, sea, air and sky for every place, plus the four '
    + 'things that decide a trip here: which monsoon you are in, whether the volcano '
    + 'is open, what the dive season is doing, and where Nyepi falls. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => idCard(id, true)).join('')
    + '</div></div>';

  ID_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + idEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = ID_REGIONS[code];
          if (!r) return '';
          const face = idRegionFace(code);
          const n = idRegionPlaces(code).length;
          return '<a class="tr-card" href="#/indonesia/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + idEsc(r[1]) + '</i>'
            + '<b>' + idEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountIndonesia(host){
  if (typeof guideWarm === 'function') guideWarm('ID');
  host.innerHTML = renderIndonesia();
  window.scrollTo(0, 0);
  idPaintPhotos(host);
}

/* ===========================================================
   #/indonesia/region/<CODE>
   =========================================================== */
function renderIdRegion(code){
  const r = ID_REGIONS[code];
  if (!r) return '<section class="wrap pg"><a class="pl-back" href="#/indonesia">&larr; Indonesia</a>'
    + '<p>No such region.</p></section>';

  const ids = idRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/indonesia">&larr; Indonesia</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Region &middot; ' + idEsc(r[1]) + '</span>'
    + '<h1>' + idEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + idEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => idCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountIdRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('ID');
  host.innerHTML = renderIdRegion(code);
  window.scrollTo(0, 0);
  idPaintPhotos(host);
}

/* ===========================================================
   #/indonesia/place/<id>
   =========================================================== */
function renderIdPlace(id){
  const p = idPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/indonesia">&larr; Indonesia</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof idGuide === 'function') ? idGuide(id) : null;
  const region = ID_REGIONS[p.abbr];
  const near = idNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/indonesia/region/' + p.abbr + '">&larr; ' + idEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + idEsc(idKindLabel(p.kind)) + ' &middot; ' + idEsc(region[0]) + '</span>'
    + '<h1>' + idEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + idEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, idTagLabel);

  const sections = [{ id: 'es-now', label: 'Right now' }];
  if (g && g.intro && g.intro.length) sections.push({ id: 'es-place', label: 'The place' });
  if (g && g.see && g.see.length)     sections.push({ id: 'es-do',    label: 'What to do' });
  const practical = g ? [['when','When to go'],['stay','How long'],
                         ['move','Getting there'],['eat','What to eat']]
                        .filter(r => g[r[0]]) : [];
  if (practical.length) sections.push({ id: 'es-prac', label: 'Practical' });
  if (near.length)      sections.push({ id: 'es-near', label: 'Nearby' });
  h += pvJumpNav(sections);

  h += pvColumnsOpen();
  h += '<div id="es-now" class="pv-anchor">' + pvAside('idLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + idEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + idEsc(s.n) + '</b>'
            + (s.t ? '<i>' + idEsc(s.t) + '</i>' : '')
            + '<p>' + idEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + idEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => idCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. Indonesia is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function idNearby(id, limit){
  const me = idPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return ID_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = idPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 150)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function idTagLabel(t){
  if (typeof ID_FLAG !== 'undefined' && ID_FLAG[t]) return ID_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function idCard(id, showRegion){
  const p = idPlaceGet(id);
  return '<a class="tr-card" href="#/indonesia/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + idEsc(showRegion ? ID_REGIONS[p.abbr][0] : idKindLabel(p.kind)) + '</i>'
    + '<b>' + idEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountIdPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('ID');
  host.innerHTML = renderIdPlace(id);
  window.scrollTo(0, 0);
  idPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = idPlaceGet(id);
  if (p) wireIdLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function idPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = idPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = idPlaceGet(el.dataset.esphotoBig);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.src, 1200,
        img => {
          el.style.backgroundImage = 'url("' + img.src + '")';
          el.classList.add('is-on');
          if (ph.credit){
            const c = document.createElement('span');
            c.className = 'it-hero-cr';
            c.textContent = ph.credit;
            el.appendChild(c);
          }
        },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });
}

/* ===========================================================
   THE LIVE PANEL
   ===========================================================*/
function idRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wireIdLive(host, p){
  const panel = host.querySelector('#idLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof idTzFor === 'function') ? idTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof idLocalTime === 'function') ? idLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(idRow('Local time',
      idEsc(clock.time) + ' <small>' + idEsc(clock.zone) + '</small>',
      idEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof idFiesta === 'function'){
    const f = idFiesta(p);
    if (f){
      rows.push(idRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        idEsc(f.name),
        idEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- what is open, which is the Indonesia question --- */
  if (typeof idMealClock === 'function'){
    const m = idMealClock(p);
    if (m) rows.push(idRow('Right now', idEsc(m.now), idEsc(m.note)));
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof idLiveWeather === 'function'){
    wx = await idLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(idRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        idEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(idRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', idEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof idLiveAir === 'function'){
    air = await idLiveAir(p);
    if (typeof idCalima === 'function'){
      const cal = idCalima(air, p);
      if (cal) rows.push(idRow('Calima',
        'PM10 ' + cal.pm10, idEsc(cal.note)));
    }
    draw();
  }

  /* --- the season --- */
  if (typeof idSeasonNote === 'function'){
    const s = idSeasonNote(p);
    if (s) rows.push(idRow('Season', idEsc(s.name), idEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(idRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + idEsc(lkCompass(c.wind_direction_10m)),
        idEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(idRow('UV index', Math.round(d.uv_index_max[0]),
          idEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + idEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + idEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    if (typeof idSnowNote === 'function'){
      const sn = idSnowNote(p, wx);
      if (sn) rows.push(idRow('Snow forecast', sn.cm + ' cm', idEsc(sn.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof idMaybeCoastal === 'function' && idMaybeCoastal(p) && typeof idLiveSea === 'function'){
    const sea = await idLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof idSeaOf === 'function') ? idSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(idRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', idEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(idRow('Waves', s.wave_height.toFixed(1) + ' m',
          idEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(idRow('Air quality', Math.round(a.us_aqi) + ' · ' + idEsc(lkAirWord(a.us_aqi)),
      idEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(idRow('Sun',
      'up ' + idEsc(lkClock(dl.sunrise, tz)) + ' · down ' + idEsc(lkClock(dl.sunset, tz)),
      idEsc(lkDayLengthWords(dl))));
  } else if (typeof idSunEvent === 'function'){
    const sun = idSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(idRow('Sun',
        'up ' + idEsc(lkClock(sun.sunrise, tz)) + ' · down ' + idEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  if (typeof idClockVsSun === 'function'){
    const cs = idClockVsSun(p);
    if (cs) rows.push(idRow('Sun vs clock',
      cs.mins + ' min ' + (cs.early ? 'early' : 'late'), idEsc(cs.note)));
  }
  if (typeof idMoon === 'function'){
    const moon = idMoon();
    if (moon) rows.push(idRow('Moon', idEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof idLiveSky === 'function'){
    const sky = await idLiveSky(p);
    if (sky) rows.push(idRow('Stars tonight', sky.score + '/10', idEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof idLiveSeismic === 'function' && typeof idIsSeismic === 'function' && idIsSeismic(p)){
    const q = await idLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(idRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + idEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 150 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof idLiveHolidays === 'function'){
    const hol = await idLiveHolidays();
    const now = (typeof idHolidayNow === 'function') ? idHolidayNow(hol, p) : null;
    if (now){
      rows.push(idRow('Public holiday', idEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : idEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
