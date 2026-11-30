/* ===========================================================
   PORTUGAL — the pages

     #/portugal                 the country, its regions, and the
                             obvious places to start
     #/portugal/region/<CODE>   everything the atlas has in one region
     #/portugal/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/pt.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function ptEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function ptRegionFace(code){
  const ids = ptRegionPlaces(code);
  return ids[0] || null;
}

/* Five groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const PT_GROUPS = [
  ['Lisbon and around',    ['LIS','SIN','CEN']],
  ['The south',            ['ALE','ALG']],
  ['Porto and the north',  ['POR','DOU','MIN']],
  ['The interior',         ['TMD','BEI']],
  ['The Atlantic islands', ['MDR','AZO']]
];

const PT_REGION_IDS = Object.keys(PT_REGIONS);

/* ===========================================================
   #/portugal
   =========================================================== */
function renderPortugal(){
  const total = PT_PLACE_IDS.length;
  const regions = PT_REGION_IDS.length;
  const top = PT_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>Portugal</h1>'
    + '<p class="pg-sub">' + 
    'Twelve regions and ' + total + ' places, from a capital of seven hills to '
    + 'crater lakes a third of the way across the Atlantic, by way of the oldest '
    + 'demarcated wine region in the world and the biggest wave ever surfed. With '
    + 'live weather, sea, air and sky for every one of them, plus the wind that gets '
    + 'up every summer afternoon on the west coast and catches out everyone who '
    + 'booked for the morning. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => ptCard(id, true)).join('')
    + '</div></div>';

  PT_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + ptEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = PT_REGIONS[code];
          if (!r) return '';
          const face = ptRegionFace(code);
          const n = ptRegionPlaces(code).length;
          return '<a class="tr-card" href="#/portugal/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + ptEsc(r[1]) + '</i>'
            + '<b>' + ptEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountPortugal(host){
  if (typeof guideWarm === 'function') guideWarm('PT');
  host.innerHTML = renderPortugal();
  window.scrollTo(0, 0);
  ptPaintPhotos(host);
}

/* ===========================================================
   #/portugal/region/<CODE>
   =========================================================== */
function renderPtRegion(code){
  const r = PT_REGIONS[code];
  /* A mistyped or stale region code should not be a dead end:
     name the country, say what went wrong and list the regions
     that do exist so the reader can carry on from here. */
  if (!r){
    const all = PT_REGION_IDS.map(code =>
      '<a class="tr-card" href="#/portugal/region/' + code + '">'
      + '<span class="tr-card-tx"><i>' + ptEsc(PT_REGIONS[code][1]) + '</i>'
      + '<b>' + ptEsc(PT_REGIONS[code][0]) + '</b>'
      + '<em title="Places in the atlas">' + ptRegionPlaces(code).length + '</em>'
      + '</span></a>').join('');
    return '<section class="wrap pg">'
      + '<a class="pl-back" href="#/portugal">&larr; Portugal</a>'
      + '<div class="pg-head"><div><span class="lab">Not found</span>'
      + '<h1>No region ' + ptEsc(code) + '</h1>'
      + '<p class="pg-sub">That code is not one of the ' + PT_REGION_IDS.length
      + ' regions of Portugal. Here they all are.</p></div></div>'
      + '<div class="pg-sec"><div class="tr-grid">' + all + '</div></div></section>';
  }

  const ids = ptRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/portugal">&larr; Portugal</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Community &middot; ' + ptEsc(r[1]) + '</span>'
    + '<h1>' + ptEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + ptEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => ptCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountPtRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('PT');
  host.innerHTML = renderPtRegion(code);
  window.scrollTo(0, 0);
  ptPaintPhotos(host);
}

/* ===========================================================
   #/portugal/place/<id>
   =========================================================== */
function renderPtPlace(id){
  const p = ptPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/portugal">&larr; Portugal</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof ptGuide === 'function') ? ptGuide(id) : null;
  const region = PT_REGIONS[p.abbr];
  const near = ptNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/portugal/region/' + p.abbr + '">&larr; ' + ptEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + ptEsc(ptKindLabel(p.kind)) + ' &middot; ' + ptEsc(region[0]) + '</span>'
    + '<h1>' + ptEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + ptEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, ptTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('ptLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + ptEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + ptEsc(s.n) + '</b>'
            + (s.t ? '<i>' + ptEsc(s.t) + '</i>' : '')
            + '<p>' + ptEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + ptEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => ptCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. Portugal is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function ptNearby(id, limit){
  const me = ptPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return PT_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = ptPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 140)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function ptTagLabel(t){
  if (typeof PT_FLAG !== 'undefined' && PT_FLAG[t]) return PT_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function ptCard(id, showRegion){
  const p = ptPlaceGet(id);
  return '<a class="tr-card" href="#/portugal/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + ptEsc(showRegion ? PT_REGIONS[p.abbr][0] : ptKindLabel(p.kind)) + '</i>'
    + '<b>' + ptEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountPtPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('PT');
  host.innerHTML = renderPtPlace(id);
  window.scrollTo(0, 0);
  ptPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = ptPlaceGet(id);
  if (p) wirePtLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function ptPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = ptPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = ptPlaceGet(el.dataset.esphotoBig);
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
function ptRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wirePtLive(host, p){
  const panel = host.querySelector('#ptLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof ptTzFor === 'function') ? ptTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof ptLocalTime === 'function') ? ptLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(ptRow('Local time',
      ptEsc(clock.time) + ' <small>' + ptEsc(clock.zone) + '</small>',
      ptEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof ptFiesta === 'function'){
    const f = ptFiesta(p);
    if (f){
      rows.push(ptRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        ptEsc(f.name),
        ptEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- the Azores run an hour behind, which catches people
         out at the connection --- */
  if (typeof ptClockNote === 'function'){
    const cn = ptClockNote(p);
    if (cn) rows.push(ptRow('Time zone', 'Note', ptEsc(cn)));
  }

  /* --- island weather, which is a different animal --- */
  if (typeof ptIslandNote === 'function'){
    const il = ptIslandNote(p);
    if (il) rows.push(ptRow(ptEsc(il.title), 'Note', ptEsc(il.note)));
  }

  /* --- the levadas, which close after rain and have no railing --- */
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof ptLiveWeather === 'function'){
    wx = await ptLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(ptRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        ptEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(ptRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', ptEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof ptLiveAir === 'function'){
    air = await ptLiveAir(p);
    /* Nothing country-specific to add from the air feed here;
       the general air quality row below covers it. */
    draw();
  }

  /* --- the season --- */
  if (typeof ptSeasonNote === 'function'){
    const s = ptSeasonNote(p);
    if (s) rows.push(ptRow('Season', ptEsc(s.name), ptEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(ptRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + ptEsc(lkCompass(c.wind_direction_10m)),
        ptEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(ptRow('UV index', Math.round(d.uv_index_max[0]),
          ptEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + ptEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + ptEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    /* The nortada, which turns a hot morning into a cold
       afternoon on the whole west coast. */
    if (typeof ptNortadaNote === 'function'){
      const no = ptNortadaNote(p, wx);
      if (no) rows.push(ptRow('Nortada', no.speed + ' km/h', ptEsc(no.note)));
    }
    if (typeof ptLevadaNote === 'function'){
      const lv = ptLevadaNote(p, wx);
      if (lv) rows.push(ptRow(ptEsc(lv.title), 'Before you go', ptEsc(lv.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof ptMaybeCoastal === 'function' && ptMaybeCoastal(p) && typeof ptLiveSea === 'function'){
    const sea = await ptLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof ptSeaOf === 'function') ? ptSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(ptRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', ptEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(ptRow('Waves', s.wave_height.toFixed(1) + ' m',
          ptEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(ptRow('Air quality', Math.round(a.us_aqi) + ' · ' + ptEsc(lkAirWord(a.us_aqi)),
      ptEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(ptRow('Sun',
      'up ' + ptEsc(lkClock(dl.sunrise, tz)) + ' · down ' + ptEsc(lkClock(dl.sunset, tz)),
      ptEsc(lkDayLengthWords(dl))));
  } else if (typeof ptSunEvent === 'function'){
    const sun = ptSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(ptRow('Sun',
        'up ' + ptEsc(lkClock(sun.sunrise, tz)) + ' · down ' + ptEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  /* --- nothing further; the sun and moon rows above cover
         what Portugal needs here --- */
  if (typeof ptMoon === 'function'){
    const moon = ptMoon();
    if (moon) rows.push(ptRow('Moon', ptEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof ptLiveSky === 'function'){
    const sky = await ptLiveSky(p);
    if (sky) rows.push(ptRow('Stars tonight', sky.score + '/10', ptEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof ptLiveSeismic === 'function' && typeof ptIsSeismic === 'function' && ptIsSeismic(p)){
    const q = await ptLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(ptRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + ptEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 140 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof ptLiveHolidays === 'function'){
    const hol = await ptLiveHolidays();
    const now = (typeof ptHolidayNow === 'function') ? ptHolidayNow(hol, p) : null;
    if (now){
      rows.push(ptRow('Public holiday', ptEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : ptEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
