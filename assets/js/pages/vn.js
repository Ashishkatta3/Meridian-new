/* ===========================================================
   VIETNAM — the pages

     #/vietnam                 the country, its regions, and the
                             obvious places to start
     #/vietnam/region/<CODE>   everything the atlas has in one region
     #/vietnam/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/vn.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function vnEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function vnRegionFace(code){
  const ids = vnRegionPlaces(code);
  return ids[0] || null;
}

/* Five groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const VN_GROUPS = [
  ['The north',       ['HAN','HAG','HAL','SAP','NBI']],
  ['The centre',      ['QBI','HUE','DNG']],
  ['The south coast', ['QNH','NTR']],
  ['The highlands',   ['DAL']],
  ['The south',       ['SGN','MEK','PQC']]
];

const VN_REGION_IDS = Object.keys(VN_REGIONS);

/* ===========================================================
   #/vietnam
   =========================================================== */
function renderVietnam(){
  const total = VN_PLACE_IDS.length;
  const regions = VN_REGION_IDS.length;
  const top = VN_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>Vietnam</h1>'
    + '<p class="pg-sub">' + 
    'Fourteen regions and ' + total + ' places down seventeen hundred kilometres of '
    + 'coast, from rice terraces on the Chinese border to the nine mouths of the '
    + 'Mekong. With live weather, sea, air and sky for every one of them, plus the '
    + 'fact that catches everyone out: the middle of the country has its wet season '
    + 'when both ends are dry. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => vnCard(id, true)).join('')
    + '</div></div>';

  VN_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + vnEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = VN_REGIONS[code];
          if (!r) return '';
          const face = vnRegionFace(code);
          const n = vnRegionPlaces(code).length;
          return '<a class="tr-card" href="#/vietnam/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + vnEsc(r[1]) + '</i>'
            + '<b>' + vnEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountVietnam(host){
  if (typeof guideWarm === 'function') guideWarm('VN');
  host.innerHTML = renderVietnam();
  window.scrollTo(0, 0);
  vnPaintPhotos(host);
}

/* ===========================================================
   #/vietnam/region/<CODE>
   =========================================================== */
function renderVnRegion(code){
  const r = VN_REGIONS[code];
  if (!r) return '<section class="wrap pg"><a class="pl-back" href="#/vietnam">&larr; Vietnam</a>'
    + '<p>No such region.</p></section>';

  const ids = vnRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/vietnam">&larr; Vietnam</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Region &middot; ' + vnEsc(r[1]) + '</span>'
    + '<h1>' + vnEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + vnEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => vnCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountVnRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('VN');
  host.innerHTML = renderVnRegion(code);
  window.scrollTo(0, 0);
  vnPaintPhotos(host);
}

/* ===========================================================
   #/vietnam/place/<id>
   =========================================================== */
function renderVnPlace(id){
  const p = vnPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/vietnam">&larr; Vietnam</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof vnGuide === 'function') ? vnGuide(id) : null;
  const region = VN_REGIONS[p.abbr];
  const near = vnNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/vietnam/region/' + p.abbr + '">&larr; ' + vnEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + vnEsc(vnKindLabel(p.kind)) + ' &middot; ' + vnEsc(region[0]) + '</span>'
    + '<h1>' + vnEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + vnEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, vnTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('vnLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + vnEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + vnEsc(s.n) + '</b>'
            + (s.t ? '<i>' + vnEsc(s.t) + '</i>' : '')
            + '<p>' + vnEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + vnEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => vnCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. Vietnam is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function vnNearby(id, limit){
  const me = vnPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return VN_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = vnPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 160)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function vnTagLabel(t){
  if (typeof VN_FLAG !== 'undefined' && VN_FLAG[t]) return VN_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function vnCard(id, showRegion){
  const p = vnPlaceGet(id);
  return '<a class="tr-card" href="#/vietnam/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + vnEsc(showRegion ? VN_REGIONS[p.abbr][0] : vnKindLabel(p.kind)) + '</i>'
    + '<b>' + vnEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountVnPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('VN');
  host.innerHTML = renderVnPlace(id);
  window.scrollTo(0, 0);
  vnPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = vnPlaceGet(id);
  if (p) wireVnLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function vnPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = vnPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = vnPlaceGet(el.dataset.esphotoBig);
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
function vnRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wireVnLive(host, p){
  const panel = host.querySelector('#vnLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof vnTzFor === 'function') ? vnTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof vnLocalTime === 'function') ? vnLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(vnRow('Local time',
      vnEsc(clock.time) + ' <small>' + vnEsc(clock.zone) + '</small>',
      vnEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof vnFiesta === 'function'){
    const f = vnFiesta(p);
    if (f){
      rows.push(vnRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        vnEsc(f.name),
        vnEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- what is open, which is the Vietnam question --- */
  if (typeof vnMealClock === 'function'){
    const m = vnMealClock(p);
    if (m) rows.push(vnRow('Right now', vnEsc(m.now), vnEsc(m.note)));
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof vnLiveWeather === 'function'){
    wx = await vnLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(vnRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        vnEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(vnRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', vnEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof vnLiveAir === 'function'){
    air = await vnLiveAir(p);
    if (typeof vnCalima === 'function'){
      const cal = vnCalima(air, p);
      if (cal) rows.push(vnRow('Calima',
        'PM10 ' + cal.pm10, vnEsc(cal.note)));
    }
    draw();
  }

  /* --- the season --- */
  if (typeof vnSeasonNote === 'function'){
    const s = vnSeasonNote(p);
    if (s) rows.push(vnRow('Season', vnEsc(s.name), vnEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(vnRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + vnEsc(lkCompass(c.wind_direction_10m)),
        vnEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(vnRow('UV index', Math.round(d.uv_index_max[0]),
          vnEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + vnEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + vnEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    if (typeof vnSnowNote === 'function'){
      const sn = vnSnowNote(p, wx);
      if (sn) rows.push(vnRow('Snow forecast', sn.cm + ' cm', vnEsc(sn.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof vnMaybeCoastal === 'function' && vnMaybeCoastal(p) && typeof vnLiveSea === 'function'){
    const sea = await vnLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof vnSeaOf === 'function') ? vnSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(vnRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', vnEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(vnRow('Waves', s.wave_height.toFixed(1) + ' m',
          vnEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(vnRow('Air quality', Math.round(a.us_aqi) + ' · ' + vnEsc(lkAirWord(a.us_aqi)),
      vnEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(vnRow('Sun',
      'up ' + vnEsc(lkClock(dl.sunrise, tz)) + ' · down ' + vnEsc(lkClock(dl.sunset, tz)),
      vnEsc(lkDayLengthWords(dl))));
  } else if (typeof vnSunEvent === 'function'){
    const sun = vnSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(vnRow('Sun',
        'up ' + vnEsc(lkClock(sun.sunrise, tz)) + ' · down ' + vnEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  if (typeof vnClockVsSun === 'function'){
    const cs = vnClockVsSun(p);
    if (cs) rows.push(vnRow('Sun vs clock',
      cs.mins + ' min ' + (cs.early ? 'early' : 'late'), vnEsc(cs.note)));
  }
  if (typeof vnMoon === 'function'){
    const moon = vnMoon();
    if (moon) rows.push(vnRow('Moon', vnEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof vnLiveSky === 'function'){
    const sky = await vnLiveSky(p);
    if (sky) rows.push(vnRow('Stars tonight', sky.score + '/10', vnEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof vnLiveSeismic === 'function' && typeof vnIsSeismic === 'function' && vnIsSeismic(p)){
    const q = await vnLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(vnRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + vnEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 160 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof vnLiveHolidays === 'function'){
    const hol = await vnLiveHolidays();
    const now = (typeof vnHolidayNow === 'function') ? vnHolidayNow(hol, p) : null;
    if (now){
      rows.push(vnRow('Public holiday', vnEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : vnEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
