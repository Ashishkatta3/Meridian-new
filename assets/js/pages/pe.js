/* ===========================================================
   PERU — the pages

     #/peru                 the country, its regions, and the
                             obvious places to start
     #/peru/region/<CODE>   everything the atlas has in one region
     #/peru/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/pe.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function peEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function peRegionFace(code){
  const ids = peRegionPlaces(code);
  return ids[0] || null;
}

/* Six groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const PE_GROUPS = [
  ['The coast',              ['LMA','ICA','TRU','LAM','PIU']],
  ['Cusco & the valley',     ['CUS','SAC']],
  ['The southern Andes',     ['TIT','AQP']],
  ['The central Andes',      ['AYA','ANC']],
  ['The northern highlands', ['CAJ']],
  ['The Amazon',             ['IQU','MDD']]
];

const PE_REGION_IDS = Object.keys(PE_REGIONS);

/* ===========================================================
   #/peru
   =========================================================== */
function renderPeru(){
  const total = PE_PLACE_IDS.length;
  const regions = PE_REGION_IDS.length;
  const top = PE_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>Peru</h1>'
    + '<p class="pg-sub">' + 
    'Fourteen regions and ' + total + ' places, from desert that sees rain once a '
    + 'decade to rainforest with more bird species than any other protected area on '
    + 'earth, with the Andes in between. With live weather, sea, air and sky for '
    + 'every one of them, plus the figure that matters most here and that nothing '
    + 'else in the atlas needs: how high you are about to go, and what that will do '
    + 'to you. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => peCard(id, true)).join('')
    + '</div></div>';

  PE_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + peEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = PE_REGIONS[code];
          if (!r) return '';
          const face = peRegionFace(code);
          const n = peRegionPlaces(code).length;
          return '<a class="tr-card" href="#/peru/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + peEsc(r[1]) + '</i>'
            + '<b>' + peEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountPeru(host){
  if (typeof guideWarm === 'function') guideWarm('PE');
  host.innerHTML = renderPeru();
  window.scrollTo(0, 0);
  pePaintPhotos(host);
}

/* ===========================================================
   #/peru/region/<CODE>
   =========================================================== */
function renderPeRegion(code){
  const r = PE_REGIONS[code];
  /* A mistyped or stale region code should not be a dead end:
     name the country, say what went wrong and list the regions
     that do exist so the reader can carry on from here. */
  if (!r){
    const all = PE_REGION_IDS.map(code =>
      '<a class="tr-card" href="#/peru/region/' + code + '">'
      + '<span class="tr-card-tx"><i>' + peEsc(PE_REGIONS[code][1]) + '</i>'
      + '<b>' + peEsc(PE_REGIONS[code][0]) + '</b>'
      + '<em title="Places in the atlas">' + peRegionPlaces(code).length + '</em>'
      + '</span></a>').join('');
    return '<section class="wrap pg">'
      + '<a class="pl-back" href="#/peru">&larr; Peru</a>'
      + '<div class="pg-head"><div><span class="lab">Not found</span>'
      + '<h1>No region ' + peEsc(code) + '</h1>'
      + '<p class="pg-sub">That code is not one of the ' + PE_REGION_IDS.length
      + ' regions of Peru. Here they all are.</p></div></div>'
      + '<div class="pg-sec"><div class="tr-grid">' + all + '</div></div></section>';
  }

  const ids = peRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/peru">&larr; Peru</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Community &middot; ' + peEsc(r[1]) + '</span>'
    + '<h1>' + peEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + peEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => peCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountPeRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('PE');
  host.innerHTML = renderPeRegion(code);
  window.scrollTo(0, 0);
  pePaintPhotos(host);
}

/* ===========================================================
   #/peru/place/<id>
   =========================================================== */
function renderPePlace(id){
  const p = pePlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/peru">&larr; Peru</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof peGuide === 'function') ? peGuide(id) : null;
  const region = PE_REGIONS[p.abbr];
  const near = peNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/peru/region/' + p.abbr + '">&larr; ' + peEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + peEsc(peKindLabel(p.kind)) + ' &middot; ' + peEsc(region[0]) + '</span>'
    + '<h1>' + peEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + peEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, peTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('peLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + peEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + peEsc(s.n) + '</b>'
            + (s.t ? '<i>' + peEsc(s.t) + '</i>' : '')
            + '<p>' + peEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + peEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => peCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. Peru is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function peNearby(id, limit){
  const me = pePlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return PE_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = pePlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 250)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function peTagLabel(t){
  if (typeof PE_FLAG !== 'undefined' && PE_FLAG[t]) return PE_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function peCard(id, showRegion){
  const p = pePlaceGet(id);
  return '<a class="tr-card" href="#/peru/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + peEsc(showRegion ? PE_REGIONS[p.abbr][0] : peKindLabel(p.kind)) + '</i>'
    + '<b>' + peEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountPePlace(host, id){
  if (typeof guideReady === 'function') await guideReady('PE');
  host.innerHTML = renderPePlace(id);
  window.scrollTo(0, 0);
  pePaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = pePlaceGet(id);
  if (p) wirePeLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function pePaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = pePlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = pePlaceGet(el.dataset.esphotoBig);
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
function peRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wirePeLive(host, p){
  const panel = host.querySelector('#peLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof peTzFor === 'function') ? peTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof peLocalTime === 'function') ? peLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(peRow('Local time',
      peEsc(clock.time) + ' <small>' + peEsc(clock.zone) + '</small>',
      peEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof peFiesta === 'function'){
    const f = peFiesta(p);
    if (f){
      rows.push(peRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        peEsc(f.name),
        peEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- altitude first, because it is the one thing here that
         can put somebody in hospital --- */
  if (typeof peAltitudeNote === 'function'){
    const alt = peAltitudeNote(p);
    if (alt){
      rows.push(peRow('Altitude', peEsc(alt.title), peEsc(alt.note)));
      if (typeof peAcclimatiseNote === 'function'){
        const ac = peAcclimatiseNote(p);
        if (ac) rows.push(peRow('Acclimatising', 'Order matters', peEsc(ac)));
      }
    }
  }

  /* --- permits, which sell out months ahead --- */
  if (typeof pePermitNote === 'function'){
    const pm = pePermitNote(p);
    if (pm) rows.push(peRow('Permits',
      pm.state === 'closed' ? 'Closed' : 'Capped', peEsc(pm.note)));
  }

  /* --- the condor hour, which is the whole trip to Colca --- */
  if (typeof peCondorHour === 'function'){
    const cd = peCondorHour(p);
    if (cd) rows.push(peRow('Condors', peEsc(cd.now), peEsc(cd.note)));
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof peLiveWeather === 'function'){
    wx = await peLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(peRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        peEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(peRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', peEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof peLiveAir === 'function'){
    air = await peLiveAir(p);
    /* Lima's grey, which is not rain and is not in any
       forecast as weather. */
    if (typeof peGaruaNote === 'function'){
      const g = peGaruaNote(p, wx);
      if (g) rows.push(peRow(peEsc(g.title), 'Marine layer', peEsc(g.note)));
    }
    draw();
  }

  /* --- the season --- */
  if (typeof peSeasonNote === 'function'){
    const s = peSeasonNote(p);
    if (s) rows.push(peRow('Season', peEsc(s.name), peEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(peRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + peEsc(lkCompass(c.wind_direction_10m)),
        peEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(peRow('UV index', Math.round(d.uv_index_max[0]),
          peEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + peEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + peEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    /* Trails the wet season makes a bad idea rather than
       merely a wet one. */
    if (typeof peTrailNote === 'function'){
      const tn = peTrailNote(p);
      if (tn) rows.push(peRow('On the trail', 'Wet season', peEsc(tn)));
    }
    /* River level, which in the selva decides where a boat can go. */
    if (typeof peRiverNote === 'function'){
      const rv = peRiverNote(p);
      if (rv) rows.push(peRow('River level',
        rv.state === 'high' ? 'High water'
          : rv.state === 'low' ? 'Low water' : 'Turning', peEsc(rv.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof peMaybeCoastal === 'function' && peMaybeCoastal(p) && typeof peLiveSea === 'function'){
    const sea = await peLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof peSeaOf === 'function') ? peSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(peRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', peEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(peRow('Waves', s.wave_height.toFixed(1) + ' m',
          peEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(peRow('Air quality', Math.round(a.us_aqi) + ' · ' + peEsc(lkAirWord(a.us_aqi)),
      peEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(peRow('Sun',
      'up ' + peEsc(lkClock(dl.sunrise, tz)) + ' · down ' + peEsc(lkClock(dl.sunset, tz)),
      peEsc(lkDayLengthWords(dl))));
  } else if (typeof peSunEvent === 'function'){
    const sun = peSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(peRow('Sun',
        'up ' + peEsc(lkClock(sun.sunrise, tz)) + ' · down ' + peEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  /* --- the southern sky, which at this height is the best
         part of the night --- */
  if (typeof peSkyNote === 'function'){
    const sk = peSkyNote(p);
    if (sk) rows.push(peRow('The night sky', 'Southern', peEsc(sk)));
  }
  if (typeof peMoon === 'function'){
    const moon = peMoon();
    if (moon) rows.push(peRow('Moon', peEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof peLiveSky === 'function'){
    const sky = await peLiveSky(p);
    if (sky) rows.push(peRow('Stars tonight', sky.score + '/10', peEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof peLiveSeismic === 'function' && typeof peIsSeismic === 'function' && peIsSeismic(p)){
    const q = await peLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(peRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + peEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 250 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof peLiveHolidays === 'function'){
    const hol = await peLiveHolidays();
    const now = (typeof peHolidayNow === 'function') ? peHolidayNow(hol, p) : null;
    if (now){
      rows.push(peRow('Public holiday', peEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : peEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
