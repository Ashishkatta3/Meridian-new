/* ===========================================================
   MEXICO — the pages

     #/mexico                 the country, its regions, and the
                             obvious places to start
     #/mexico/region/<CODE>   everything the atlas has in one region
     #/mexico/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/mx.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function mxEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function mxRegionFace(code){
  const ids = mxRegionPlaces(code);
  return ids[0] || null;
}

/* Six groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const MX_GROUPS = [
  ['The centre',  ['CDX','MOR','PUE','GTO','SLP']],
  ['The west',    ['MIC','JAL','NAY','ZAC']],
  ['The north',   ['NVL','CHI','SON','BCN','BCS']],
  ['The south',   ['GRO','OAX','CHP']],
  ['The Gulf',    ['VER','CMP']],
  ['The Yucatán', ['YUC','RIV']]
];

const MX_REGION_IDS = Object.keys(MX_REGIONS);

/* ===========================================================
   #/mexico
   =========================================================== */
function renderMexico(){
  const total = MX_PLACE_IDS.length;
  const regions = MX_REGION_IDS.length;
  const top = MX_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>Mexico</h1>'
    + '<p class="pg-sub">' + 
    'Twenty-one regions and ' + total + ' places, from a capital built on a drained '
    + 'lake at two thousand two hundred metres to a reef you can snorkel off the '
    + 'sand, taking in eleven thousand years of cities that were already ruins when '
    + 'the Spanish arrived. With live weather, sea, air and sky for every one of '
    + 'them, plus the thing that decides a visit to an open archaeological site: what '
    + 'the heat is doing. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => mxCard(id, true)).join('')
    + '</div></div>';

  MX_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + mxEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = MX_REGIONS[code];
          if (!r) return '';
          const face = mxRegionFace(code);
          const n = mxRegionPlaces(code).length;
          return '<a class="tr-card" href="#/mexico/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + mxEsc(r[1]) + '</i>'
            + '<b>' + mxEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountMexico(host){
  if (typeof guideWarm === 'function') guideWarm('MX');
  host.innerHTML = renderMexico();
  window.scrollTo(0, 0);
  mxPaintPhotos(host);
}

/* ===========================================================
   #/mexico/region/<CODE>
   =========================================================== */
function renderMxRegion(code){
  const r = MX_REGIONS[code];
  /* A mistyped or stale region code should not be a dead end:
     name the country, say what went wrong and list the regions
     that do exist so the reader can carry on from here. */
  if (!r){
    const all = MX_REGION_IDS.map(code =>
      '<a class="tr-card" href="#/mexico/region/' + code + '">'
      + '<span class="tr-card-tx"><i>' + mxEsc(MX_REGIONS[code][1]) + '</i>'
      + '<b>' + mxEsc(MX_REGIONS[code][0]) + '</b>'
      + '<em title="Places in the atlas">' + mxRegionPlaces(code).length + '</em>'
      + '</span></a>').join('');
    return '<section class="wrap pg">'
      + '<a class="pl-back" href="#/mexico">&larr; Mexico</a>'
      + '<div class="pg-head"><div><span class="lab">Not found</span>'
      + '<h1>No region ' + mxEsc(code) + '</h1>'
      + '<p class="pg-sub">That code is not one of the ' + MX_REGION_IDS.length
      + ' regions of Mexico. Here they all are.</p></div></div>'
      + '<div class="pg-sec"><div class="tr-grid">' + all + '</div></div></section>';
  }

  const ids = mxRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/mexico">&larr; Mexico</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Community &middot; ' + mxEsc(r[1]) + '</span>'
    + '<h1>' + mxEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + mxEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => mxCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountMxRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('MX');
  host.innerHTML = renderMxRegion(code);
  window.scrollTo(0, 0);
  mxPaintPhotos(host);
}

/* ===========================================================
   #/mexico/place/<id>
   =========================================================== */
function renderMxPlace(id){
  const p = mxPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/mexico">&larr; Mexico</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof mxGuide === 'function') ? mxGuide(id) : null;
  const region = MX_REGIONS[p.abbr];
  const near = mxNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/mexico/region/' + p.abbr + '">&larr; ' + mxEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + mxEsc(mxKindLabel(p.kind)) + ' &middot; ' + mxEsc(region[0]) + '</span>'
    + '<h1>' + mxEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + mxEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, mxTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('mxLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + mxEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + mxEsc(s.n) + '</b>'
            + (s.t ? '<i>' + mxEsc(s.t) + '</i>' : '')
            + '<p>' + mxEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + mxEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => mxCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. Mexico is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function mxNearby(id, limit){
  const me = mxPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return MX_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = mxPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 220)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function mxTagLabel(t){
  if (typeof MX_FLAG !== 'undefined' && MX_FLAG[t]) return MX_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function mxCard(id, showRegion){
  const p = mxPlaceGet(id);
  return '<a class="tr-card" href="#/mexico/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + mxEsc(showRegion ? MX_REGIONS[p.abbr][0] : mxKindLabel(p.kind)) + '</i>'
    + '<b>' + mxEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountMxPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('MX');
  host.innerHTML = renderMxPlace(id);
  window.scrollTo(0, 0);
  mxPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = mxPlaceGet(id);
  if (p) wireMxLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function mxPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = mxPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = mxPlaceGet(el.dataset.esphotoBig);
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
function mxRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wireMxLive(host, p){
  const panel = host.querySelector('#mxLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof mxTzFor === 'function') ? mxTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof mxLocalTime === 'function') ? mxLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(mxRow('Local time',
      mxEsc(clock.time) + ' <small>' + mxEsc(clock.zone) + '</small>',
      mxEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof mxFiesta === 'function'){
    const f = mxFiesta(p);
    if (f){
      rows.push(mxRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        mxEsc(f.name),
        mxEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- which clock, because four zones and Quintana Roo
         keeps its own --- */
  if (typeof mxClockNote === 'function'){
    const cn = mxClockNote(p);
    if (cn) rows.push(mxRow('Time zone', 'Note', mxEsc(cn)));
  }

  /* --- the height, which is why the first evening feels odd --- */
  if (typeof mxAltitudeNote === 'function'){
    const alt = mxAltitudeNote(p);
    if (alt) rows.push(mxRow('Altitude', mxEsc(alt.title), mxEsc(alt.note)));
  }

  /* --- the hurricane season, which decides whether to book --- */
  if (typeof mxHurricaneNote === 'function'){
    const hur = mxHurricaneNote(p);
    if (hur && hur.state !== 'closed'){
      rows.push(mxRow('Hurricane season',
        hur.state === 'peak' ? 'Peak weeks' : 'In season', mxEsc(hur.note)));
    }
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof mxLiveWeather === 'function'){
    wx = await mxLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(mxRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        mxEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(mxRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', mxEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof mxLiveAir === 'function'){
    air = await mxLiveAir(p);
    /* Mexico City sits in a bowl at two thousand two hundred
       metres and the air stops moving in winter, which is a
       different problem from Saharan dust. */
    if (air && air.current && air.current.pm2_5 != null && p.abbr === 'CDX'){
      const pm = Math.round(air.current.pm2_5);
      if (pm >= 25){
        rows.push(mxRow('Valley air', 'PM2.5 ' + pm,
          mxEsc(pm >= 55
            ? 'A contingencia level. The city restricts traffic at these readings and '
              + 'the advice is to keep exercise indoors.'
            : 'The valley traps it, particularly on still winter mornings. Noticeable '
              + 'if you are running or asthmatic.')));
      }
    }
    draw();
  }

  /* --- the season --- */
  if (typeof mxSeasonNote === 'function'){
    const s = mxSeasonNote(p);
    if (s) rows.push(mxRow('Season', mxEsc(s.name), mxEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(mxRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + mxEsc(lkCompass(c.wind_direction_10m)),
        mxEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(mxRow('UV index', Math.round(d.uv_index_max[0]),
          mxEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + mxEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + mxEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    /* The wildlife calendars, both of which are hard seasons
       and both of which people book the wrong month for. */
    if (typeof mxMonarchNote === 'function'){
      const mo = mxMonarchNote(p);
      if (mo) rows.push(mxRow('Monarchs',
        mo.state === 'open' ? 'In season' : 'Closed', mxEsc(mo.note)));
    }
    if (typeof mxWhaleNote === 'function'){
      const wh = mxWhaleNote(p);
      if (wh) rows.push(mxRow('Whales',
        wh.state === 'open' ? 'In season'
          : wh.state === 'starting' ? 'Starting' : 'Out of season', mxEsc(wh.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof mxMaybeCoastal === 'function' && mxMaybeCoastal(p) && typeof mxLiveSea === 'function'){
    const sea = await mxLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof mxSeaOf === 'function') ? mxSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(mxRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', mxEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(mxRow('Waves', s.wave_height.toFixed(1) + ' m',
          mxEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(mxRow('Air quality', Math.round(a.us_aqi) + ' · ' + mxEsc(lkAirWord(a.us_aqi)),
      mxEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(mxRow('Sun',
      'up ' + mxEsc(lkClock(dl.sunrise, tz)) + ' · down ' + mxEsc(lkClock(dl.sunset, tz)),
      mxEsc(lkDayLengthWords(dl))));
  } else if (typeof mxSunEvent === 'function'){
    const sun = mxSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(mxRow('Sun',
        'up ' + mxEsc(lkClock(sun.sunrise, tz)) + ' · down ' + mxEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  /* --- the hour to be at an open site, which for a pyramid
         in the Yucatán is the whole visit --- */
  if (typeof mxSiteHour === 'function'){
    const sh = mxSiteHour(p, wx);
    if (sh) rows.push(mxRow('Best hour on site',
      mxEsc(sh.best) + ' <small>feels ' + sh.feels + '&deg;</small>', mxEsc(sh.note)));
  }
  if (typeof mxMoon === 'function'){
    const moon = mxMoon();
    if (moon) rows.push(mxRow('Moon', mxEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof mxLiveSky === 'function'){
    const sky = await mxLiveSky(p);
    if (sky) rows.push(mxRow('Stars tonight', sky.score + '/10', mxEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof mxLiveSeismic === 'function' && typeof mxIsSeismic === 'function' && mxIsSeismic(p)){
    const q = await mxLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(mxRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + mxEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 220 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof mxLiveHolidays === 'function'){
    const hol = await mxLiveHolidays();
    const now = (typeof mxHolidayNow === 'function') ? mxHolidayNow(hol, p) : null;
    if (now){
      rows.push(mxRow('Public holiday', mxEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : mxEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
