/* ===========================================================
   FRANCE — the pages

     #/france                 the country, its regions, and the
                             obvious places to start
     #/france/region/<CODE>   everything the atlas has in one region
     #/france/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/fr.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function frEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function frRegionFace(code){
  const ids = frRegionPlaces(code);
  return ids[0] || null;
}

/* Six groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const FR_GROUPS = [
  ['Paris and around',     ['PAR','IDF']],
  ['The northwest',        ['NOR','BRE','PDL','HDF']],
  ['The Loire and centre', ['LOI','BFC','GES']],
  ['The southwest',        ['NAQ','OCC']],
  ['The Mediterranean',    ['PRO','COT','COR']],
  ['The mountains',        ['AUR']]
];

const FR_REGION_IDS = Object.keys(FR_REGIONS);

/* ===========================================================
   #/france
   =========================================================== */
function renderFrance(){
  const total = FR_PLACE_IDS.length;
  const regions = FR_REGION_IDS.length;
  const top = FR_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>France</h1>'
    + '<p class="pg-sub">' + 
    'Fifteen regions and ' + total + ' places, from painted caves thirty-six '
    + 'thousand years old to the highest mountain in western Europe, by way of three '
    + 'coasts that behave nothing alike. With live weather, sea, air and sky for '
    + 'every one of them, plus the things that run on a calendar rather than a map: '
    + 'the lavender, the harvest, the mistral and the tide. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => frCard(id, true)).join('')
    + '</div></div>';

  FR_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + frEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = FR_REGIONS[code];
          if (!r) return '';
          const face = frRegionFace(code);
          const n = frRegionPlaces(code).length;
          return '<a class="tr-card" href="#/france/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + frEsc(r[1]) + '</i>'
            + '<b>' + frEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountFrance(host){
  if (typeof guideWarm === 'function') guideWarm('FR');
  host.innerHTML = renderFrance();
  window.scrollTo(0, 0);
  frPaintPhotos(host);
}

/* ===========================================================
   #/france/region/<CODE>
   =========================================================== */
function renderFrRegion(code){
  const r = FR_REGIONS[code];
  /* A mistyped or stale region code should not be a dead end:
     name the country, say what went wrong and list the regions
     that do exist so the reader can carry on from here. */
  if (!r){
    const all = FR_REGION_IDS.map(code =>
      '<a class="tr-card" href="#/france/region/' + code + '">'
      + '<span class="tr-card-tx"><i>' + frEsc(FR_REGIONS[code][1]) + '</i>'
      + '<b>' + frEsc(FR_REGIONS[code][0]) + '</b>'
      + '<em title="Places in the atlas">' + frRegionPlaces(code).length + '</em>'
      + '</span></a>').join('');
    return '<section class="wrap pg">'
      + '<a class="pl-back" href="#/france">&larr; France</a>'
      + '<div class="pg-head"><div><span class="lab">Not found</span>'
      + '<h1>No region ' + frEsc(code) + '</h1>'
      + '<p class="pg-sub">That code is not one of the ' + FR_REGION_IDS.length
      + ' regions of France. Here they all are.</p></div></div>'
      + '<div class="pg-sec"><div class="tr-grid">' + all + '</div></div></section>';
  }

  const ids = frRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/france">&larr; France</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Community &middot; ' + frEsc(r[1]) + '</span>'
    + '<h1>' + frEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + frEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => frCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountFrRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('FR');
  host.innerHTML = renderFrRegion(code);
  window.scrollTo(0, 0);
  frPaintPhotos(host);
}

/* ===========================================================
   #/france/place/<id>
   =========================================================== */
function renderFrPlace(id){
  const p = frPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/france">&larr; France</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof frGuide === 'function') ? frGuide(id) : null;
  const region = FR_REGIONS[p.abbr];
  const near = frNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/france/region/' + p.abbr + '">&larr; ' + frEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + frEsc(frKindLabel(p.kind)) + ' &middot; ' + frEsc(region[0]) + '</span>'
    + '<h1>' + frEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + frEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, frTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('frLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + frEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + frEsc(s.n) + '</b>'
            + (s.t ? '<i>' + frEsc(s.t) + '</i>' : '')
            + '<p>' + frEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + frEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => frCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. France is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function frNearby(id, limit){
  const me = frPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return FR_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = frPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 150)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function frTagLabel(t){
  if (typeof FR_FLAG !== 'undefined' && FR_FLAG[t]) return FR_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function frCard(id, showRegion){
  const p = frPlaceGet(id);
  return '<a class="tr-card" href="#/france/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + frEsc(showRegion ? FR_REGIONS[p.abbr][0] : frKindLabel(p.kind)) + '</i>'
    + '<b>' + frEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountFrPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('FR');
  host.innerHTML = renderFrPlace(id);
  window.scrollTo(0, 0);
  frPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = frPlaceGet(id);
  if (p) wireFrLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function frPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = frPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = frPlaceGet(el.dataset.esphotoBig);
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
function frRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wireFrLive(host, p){
  const panel = host.querySelector('#frLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof frTzFor === 'function') ? frTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof frLocalTime === 'function') ? frLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(frRow('Local time',
      frEsc(clock.time) + ' <small>' + frEsc(clock.zone) + '</small>',
      frEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof frFiesta === 'function'){
    const f = frFiesta(p);
    if (f){
      rows.push(frRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        frEsc(f.name),
        frEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- what is open, which in France is a real question and
         not a joke about lunch --- */
  if (typeof frOpenNow === 'function'){
    const o = frOpenNow(p);
    if (o) rows.push(frRow('Right now', frEsc(o.now), frEsc(o.note)));
  }

  /* --- the tide, which on this coast has drowned people --- */
  if (typeof frTideNote === 'function'){
    const td = frTideNote(p);
    if (td) rows.push(frRow('Tide', frEsc(td.title), frEsc(td.note)));
  }

  /* --- lavender, which is six weeks rather than a season --- */
  if (typeof frLavenderNote === 'function'){
    const lv = frLavenderNote(p);
    if (lv) rows.push(frRow('Lavender',
      lv.state === 'open' ? 'In flower'
        : lv.state === 'starting' ? 'Turning'
        : lv.state === 'cut' ? 'Cut' : 'Out of season', frEsc(lv.note)));
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof frLiveWeather === 'function'){
    wx = await frLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(frRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        frEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(frRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', frEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof frLiveAir === 'function'){
    air = await frLiveAir(p);
    /* August, which empties the restaurants and fills the
       coast, and is a planning fact rather than a cliché. */
    if (typeof frAugustNote === 'function'){
      const au = frAugustNote(p);
      if (au) rows.push(frRow(frEsc(au.title), 'Note', frEsc(au.note)));
    }
    draw();
  }

  /* --- the season --- */
  if (typeof frSeasonNote === 'function'){
    const s = frSeasonNote(p);
    if (s) rows.push(frRow('Season', frEsc(s.name), frEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(frRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + frEsc(lkCompass(c.wind_direction_10m)),
        frEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(frRow('UV index', Math.round(d.uv_index_max[0]),
          frEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + frEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + frEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    /* The mistral, worked out from the wind rather than
       assumed from the postcode. */
    if (typeof frMistralNote === 'function'){
      const mi = frMistralNote(p, wx);
      if (mi) rows.push(frRow('Mistral', mi.speed + ' km/h', frEsc(mi.note)));
    }
    /* The alpine season, where the question is whether the pass
       and the lift are open. */
    if (typeof frAlpineNote === 'function'){
      const al = frAlpineNote(p, null, wx);
      if (al) rows.push(frRow('Mountain season',
        al.state === 'winter' ? 'Ski season'
          : al.state === 'summer' ? 'Walking season' : 'Between', frEsc(al.note)));
    }
    /* The harvest, which is September and October. */
    if (typeof frHarvestNote === 'function'){
      const hv = frHarvestNote(p);
      if (hv) rows.push(frRow('Vendange',
        hv.state === 'harvest' ? 'Harvest on' : 'Just after', frEsc(hv.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof frMaybeCoastal === 'function' && frMaybeCoastal(p) && typeof frLiveSea === 'function'){
    const sea = await frLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof frSeaOf === 'function') ? frSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(frRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', frEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(frRow('Waves', s.wave_height.toFixed(1) + ' m',
          frEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(frRow('Air quality', Math.round(a.us_aqi) + ' · ' + frEsc(lkAirWord(a.us_aqi)),
      frEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(frRow('Sun',
      'up ' + frEsc(lkClock(dl.sunrise, tz)) + ' · down ' + frEsc(lkClock(dl.sunset, tz)),
      frEsc(lkDayLengthWords(dl))));
  } else if (typeof frSunEvent === 'function'){
    const sun = frSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(frRow('Sun',
        'up ' + frEsc(lkClock(sun.sunrise, tz)) + ' · down ' + frEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  /* --- the queue, for the handful of places where the hour
         is the whole difference --- */
  if (typeof frCrowdNote === 'function'){
    const cr = frCrowdNote(p);
    if (cr) rows.push(frRow('Crowds', frEsc(cr.now), frEsc(cr.note)));
  }
  if (typeof frMoon === 'function'){
    const moon = frMoon();
    if (moon) rows.push(frRow('Moon', frEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof frLiveSky === 'function'){
    const sky = await frLiveSky(p);
    if (sky) rows.push(frRow('Stars tonight', sky.score + '/10', frEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof frLiveSeismic === 'function' && typeof frIsSeismic === 'function' && frIsSeismic(p)){
    const q = await frLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(frRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + frEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 150 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof frLiveHolidays === 'function'){
    const hol = await frLiveHolidays();
    const now = (typeof frHolidayNow === 'function') ? frHolidayNow(hol, p) : null;
    if (now){
      rows.push(frRow('Public holiday', frEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : frEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
