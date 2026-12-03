/* ===========================================================
   THAILAND — the pages

     #/thailand                 the country, its regions, and the
                             obvious places to start
     #/thailand/region/<CODE>   everything the atlas has in one region
     #/thailand/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/th.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function thEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function thRegionFace(code){
  const ids = thRegionPlaces(code);
  return ids[0] || null;
}

/* Six groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const TH_GROUPS = [
  ['Bangkok and the centre', ['BKK','AYU','KAN']],
  ['The north',              ['SUK','CHM','CRI','MHS']],
  ['The northeast',          ['ISN']],
  ['The east',               ['PAT','CHG']],
  ['The gulf',               ['HUA','SAM']],
  ['The Andaman',            ['PHU','KRB','TRG']]
];

const TH_REGION_IDS = Object.keys(TH_REGIONS);

/* ===========================================================
   #/thailand
   =========================================================== */
function renderThailand(){
  const total = TH_PLACE_IDS.length;
  const regions = TH_REGION_IDS.length;
  const top = TH_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>Thailand</h1>'
    + '<p class="pg-sub">' + 
    'Fifteen regions and ' + total + ' places, from a capital of eleven million on '
    + 'a river delta to limestone towers standing straight out of the sea, taking in '
    + 'two coasts whose seasons are six months out of step with each other. With live '
    + 'weather, sea, air and sky for every one of them, plus the two things that '
    + 'decide a trip here: which monsoon is on, and what the northern air is doing. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => thCard(id, true)).join('')
    + '</div></div>';

  TH_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + thEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = TH_REGIONS[code];
          if (!r) return '';
          const face = thRegionFace(code);
          const n = thRegionPlaces(code).length;
          return '<a class="tr-card" href="#/thailand/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + thEsc(r[1]) + '</i>'
            + '<b>' + thEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountThailand(host){
  if (typeof guideWarm === 'function') guideWarm('TH');
  host.innerHTML = renderThailand();
  window.scrollTo(0, 0);
  thPaintPhotos(host);
}

/* ===========================================================
   #/thailand/region/<CODE>
   =========================================================== */
function renderThRegion(code){
  const r = TH_REGIONS[code];
  if (!r) return '<section class="wrap pg"><a class="pl-back" href="#/thailand">&larr; Thailand</a>'
    + '<p>No such region.</p></section>';

  const ids = thRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/thailand">&larr; Thailand</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Region &middot; ' + thEsc(r[1]) + '</span>'
    + '<h1>' + thEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + thEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => thCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountThRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('TH');
  host.innerHTML = renderThRegion(code);
  window.scrollTo(0, 0);
  thPaintPhotos(host);
}

/* ===========================================================
   #/thailand/place/<id>
   =========================================================== */
function renderThPlace(id){
  const p = thPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/thailand">&larr; Thailand</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof thGuide === 'function') ? thGuide(id) : null;
  const region = TH_REGIONS[p.abbr];
  const near = thNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/thailand/region/' + p.abbr + '">&larr; ' + thEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + thEsc(thKindLabel(p.kind)) + ' &middot; ' + thEsc(region[0]) + '</span>'
    + '<h1>' + thEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + thEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, thTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('thLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + thEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + thEsc(s.n) + '</b>'
            + (s.t ? '<i>' + thEsc(s.t) + '</i>' : '')
            + '<p>' + thEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + thEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => thCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. Thailand is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function thNearby(id, limit){
  const me = thPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return TH_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = thPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 150)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function thTagLabel(t){
  if (typeof TH_FLAG !== 'undefined' && TH_FLAG[t]) return TH_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function thCard(id, showRegion){
  const p = thPlaceGet(id);
  return '<a class="tr-card" href="#/thailand/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + thEsc(showRegion ? TH_REGIONS[p.abbr][0] : thKindLabel(p.kind)) + '</i>'
    + '<b>' + thEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountThPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('TH');
  host.innerHTML = renderThPlace(id);
  window.scrollTo(0, 0);
  thPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = thPlaceGet(id);
  if (p) wireThLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function thPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = thPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = thPlaceGet(el.dataset.esphotoBig);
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
function thRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wireThLive(host, p){
  const panel = host.querySelector('#thLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof thTzFor === 'function') ? thTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof thLocalTime === 'function') ? thLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(thRow('Local time',
      thEsc(clock.time) + ' <small>' + thEsc(clock.zone) + '</small>',
      thEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof thFiesta === 'function'){
    const f = thFiesta(p);
    if (f){
      rows.push(thRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        thEsc(f.name),
        thEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- what is open, which is the Thailand question --- */
  if (typeof thMealClock === 'function'){
    const m = thMealClock(p);
    if (m) rows.push(thRow('Right now', thEsc(m.now), thEsc(m.note)));
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof thLiveWeather === 'function'){
    wx = await thLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(thRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        thEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(thRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', thEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof thLiveAir === 'function'){
    air = await thLiveAir(p);
    if (typeof thCalima === 'function'){
      const cal = thCalima(air, p);
      if (cal) rows.push(thRow('Calima',
        'PM10 ' + cal.pm10, thEsc(cal.note)));
    }
    draw();
  }

  /* --- the season --- */
  if (typeof thSeasonNote === 'function'){
    const s = thSeasonNote(p);
    if (s) rows.push(thRow('Season', thEsc(s.name), thEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(thRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + thEsc(lkCompass(c.wind_direction_10m)),
        thEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(thRow('UV index', Math.round(d.uv_index_max[0]),
          thEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + thEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + thEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    if (typeof thSnowNote === 'function'){
      const sn = thSnowNote(p, wx);
      if (sn) rows.push(thRow('Snow forecast', sn.cm + ' cm', thEsc(sn.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof thMaybeCoastal === 'function' && thMaybeCoastal(p) && typeof thLiveSea === 'function'){
    const sea = await thLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof thSeaOf === 'function') ? thSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(thRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', thEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(thRow('Waves', s.wave_height.toFixed(1) + ' m',
          thEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(thRow('Air quality', Math.round(a.us_aqi) + ' · ' + thEsc(lkAirWord(a.us_aqi)),
      thEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(thRow('Sun',
      'up ' + thEsc(lkClock(dl.sunrise, tz)) + ' · down ' + thEsc(lkClock(dl.sunset, tz)),
      thEsc(lkDayLengthWords(dl))));
  } else if (typeof thSunEvent === 'function'){
    const sun = thSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(thRow('Sun',
        'up ' + thEsc(lkClock(sun.sunrise, tz)) + ' · down ' + thEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  if (typeof thClockVsSun === 'function'){
    const cs = thClockVsSun(p);
    if (cs) rows.push(thRow('Sun vs clock',
      cs.mins + ' min ' + (cs.early ? 'early' : 'late'), thEsc(cs.note)));
  }
  if (typeof thMoon === 'function'){
    const moon = thMoon();
    if (moon) rows.push(thRow('Moon', thEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof thLiveSky === 'function'){
    const sky = await thLiveSky(p);
    if (sky) rows.push(thRow('Stars tonight', sky.score + '/10', thEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof thLiveSeismic === 'function' && typeof thIsSeismic === 'function' && thIsSeismic(p)){
    const q = await thLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(thRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + thEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 150 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof thLiveHolidays === 'function'){
    const hol = await thLiveHolidays();
    const now = (typeof thHolidayNow === 'function') ? thHolidayNow(hol, p) : null;
    if (now){
      rows.push(thRow('Public holiday', thEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : thEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
