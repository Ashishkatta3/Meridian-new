/* ===========================================================
   SOUTH KOREA — the pages

     #/korea                 the country, its regions, and the
                             obvious places to start
     #/korea/region/<CODE>   everything the atlas has in one region
     #/korea/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/kr.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function krEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function krRegionFace(code){
  const ids = krRegionPlaces(code);
  return ids[0] || null;
}

/* Six groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const KR_GROUPS = [
  ['Seoul and around', ['SEO','GYG','INC','DMZ']],
  ['The east',         ['GAW']],
  ['The centre',       ['CHC']],
  ['The southwest',    ['JLB','JLN']],
  ['The southeast',    ['GYB','GYJ','DAE','GYN','BUS']],
  ['Jeju',             ['JEJ']]
];

const KR_REGION_IDS = Object.keys(KR_REGIONS);

/* ===========================================================
   #/korea
   =========================================================== */
function renderKorea(){
  const total = KR_PLACE_IDS.length;
  const regions = KR_REGION_IDS.length;
  const top = KR_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>South Korea</h1>'
    + '<p class="pg-sub">' + 
    'Fourteen regions and ' + total + ' places in a country small enough to cross '
    + 'in three hours by train, from five Joseon palaces in the middle of a city of '
    + 'ten million to a shield volcano in the sea. With live weather, sea, air and '
    + 'sky for every one of them, plus the two fronts that decide when to come: where '
    + 'the cherry blossom has reached, and where the autumn colour has. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => krCard(id, true)).join('')
    + '</div></div>';

  KR_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + krEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = KR_REGIONS[code];
          if (!r) return '';
          const face = krRegionFace(code);
          const n = krRegionPlaces(code).length;
          return '<a class="tr-card" href="#/korea/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + krEsc(r[1]) + '</i>'
            + '<b>' + krEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountKorea(host){
  if (typeof guideWarm === 'function') guideWarm('KR');
  host.innerHTML = renderKorea();
  window.scrollTo(0, 0);
  krPaintPhotos(host);
}

/* ===========================================================
   #/korea/region/<CODE>
   =========================================================== */
function renderKrRegion(code){
  const r = KR_REGIONS[code];
  if (!r) return '<section class="wrap pg"><a class="pl-back" href="#/korea">&larr; South Korea</a>'
    + '<p>No such region.</p></section>';

  const ids = krRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/korea">&larr; South Korea</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Region &middot; ' + krEsc(r[1]) + '</span>'
    + '<h1>' + krEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + krEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => krCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountKrRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('KR');
  host.innerHTML = renderKrRegion(code);
  window.scrollTo(0, 0);
  krPaintPhotos(host);
}

/* ===========================================================
   #/korea/place/<id>
   =========================================================== */
function renderKrPlace(id){
  const p = krPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/korea">&larr; South Korea</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof krGuide === 'function') ? krGuide(id) : null;
  const region = KR_REGIONS[p.abbr];
  const near = krNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/korea/region/' + p.abbr + '">&larr; ' + krEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + krEsc(krKindLabel(p.kind)) + ' &middot; ' + krEsc(region[0]) + '</span>'
    + '<h1>' + krEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + krEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, krTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('krLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + krEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + krEsc(s.n) + '</b>'
            + (s.t ? '<i>' + krEsc(s.t) + '</i>' : '')
            + '<p>' + krEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + krEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => krCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. South Korea is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function krNearby(id, limit){
  const me = krPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return KR_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = krPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 120)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function krTagLabel(t){
  if (typeof KR_FLAG !== 'undefined' && KR_FLAG[t]) return KR_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function krCard(id, showRegion){
  const p = krPlaceGet(id);
  return '<a class="tr-card" href="#/korea/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + krEsc(showRegion ? KR_REGIONS[p.abbr][0] : krKindLabel(p.kind)) + '</i>'
    + '<b>' + krEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountKrPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('KR');
  host.innerHTML = renderKrPlace(id);
  window.scrollTo(0, 0);
  krPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = krPlaceGet(id);
  if (p) wireKrLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function krPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = krPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = krPlaceGet(el.dataset.esphotoBig);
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
function krRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wireKrLive(host, p){
  const panel = host.querySelector('#krLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof krTzFor === 'function') ? krTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof krLocalTime === 'function') ? krLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(krRow('Local time',
      krEsc(clock.time) + ' <small>' + krEsc(clock.zone) + '</small>',
      krEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof krFiesta === 'function'){
    const f = krFiesta(p);
    if (f){
      rows.push(krRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        krEsc(f.name),
        krEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- what is open, which is the South Korea question --- */
  if (typeof krMealClock === 'function'){
    const m = krMealClock(p);
    if (m) rows.push(krRow('Right now', krEsc(m.now), krEsc(m.note)));
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof krLiveWeather === 'function'){
    wx = await krLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(krRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        krEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(krRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', krEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof krLiveAir === 'function'){
    air = await krLiveAir(p);
    if (typeof krCalima === 'function'){
      const cal = krCalima(air, p);
      if (cal) rows.push(krRow('Calima',
        'PM10 ' + cal.pm10, krEsc(cal.note)));
    }
    draw();
  }

  /* --- the season --- */
  if (typeof krSeasonNote === 'function'){
    const s = krSeasonNote(p);
    if (s) rows.push(krRow('Season', krEsc(s.name), krEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(krRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + krEsc(lkCompass(c.wind_direction_10m)),
        krEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(krRow('UV index', Math.round(d.uv_index_max[0]),
          krEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + krEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + krEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    if (typeof krSnowNote === 'function'){
      const sn = krSnowNote(p, wx);
      if (sn) rows.push(krRow('Snow forecast', sn.cm + ' cm', krEsc(sn.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof krMaybeCoastal === 'function' && krMaybeCoastal(p) && typeof krLiveSea === 'function'){
    const sea = await krLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof krSeaOf === 'function') ? krSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(krRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', krEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(krRow('Waves', s.wave_height.toFixed(1) + ' m',
          krEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(krRow('Air quality', Math.round(a.us_aqi) + ' · ' + krEsc(lkAirWord(a.us_aqi)),
      krEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(krRow('Sun',
      'up ' + krEsc(lkClock(dl.sunrise, tz)) + ' · down ' + krEsc(lkClock(dl.sunset, tz)),
      krEsc(lkDayLengthWords(dl))));
  } else if (typeof krSunEvent === 'function'){
    const sun = krSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(krRow('Sun',
        'up ' + krEsc(lkClock(sun.sunrise, tz)) + ' · down ' + krEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  if (typeof krClockVsSun === 'function'){
    const cs = krClockVsSun(p);
    if (cs) rows.push(krRow('Sun vs clock',
      cs.mins + ' min ' + (cs.early ? 'early' : 'late'), krEsc(cs.note)));
  }
  if (typeof krMoon === 'function'){
    const moon = krMoon();
    if (moon) rows.push(krRow('Moon', krEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof krLiveSky === 'function'){
    const sky = await krLiveSky(p);
    if (sky) rows.push(krRow('Stars tonight', sky.score + '/10', krEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof krLiveSeismic === 'function' && typeof krIsSeismic === 'function' && krIsSeismic(p)){
    const q = await krLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(krRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + krEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 120 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof krLiveHolidays === 'function'){
    const hol = await krLiveHolidays();
    const now = (typeof krHolidayNow === 'function') ? krHolidayNow(hol, p) : null;
    if (now){
      rows.push(krRow('Public holiday', krEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : krEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
