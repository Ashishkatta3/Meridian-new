/* ===========================================================
   CHINA — the pages

     #/china                 the country, its regions, and the
                             obvious places to start
     #/china/region/<CODE>   everything the atlas has in one region
     #/china/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/cn.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function cnEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function cnRegionFace(code){
  const ids = cnRegionPlaces(code);
  return ids[0] || null;
}

/* undefined groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const CN_GROUPS = [
  ['The north',           ['BJS','TJN','HEB','SXI','NMG']],
  ['The northeast',       ['LNG','JIL','HLJ']],
  ['The lower Yangtze',   ['SHA','JSU','ZHJ','ANH']],
  ['The southeast',       ['FUJ','JXI','GDG','GXI','HAI']],
  ['The central plain',   ['SDG','HEN','HUB','HUN']],
  ['The southwest',       ['CQG','SCH','GZH','YUN']],
  ['The northwest',       ['SHX','GSU','NXA','QHI','XJG']],
  ['The plateau',         ['XZG']],
  ['Hong Kong and Macau', ['HKG','MAC']]
];

const CN_REGION_IDS = Object.keys(CN_REGIONS);

/* ===========================================================
   #/china
   =========================================================== */
function renderChina(){
  const total = CN_PLACE_IDS.length;
  const regions = CN_REGION_IDS.length;
  const top = CN_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>China</h1>'
    + '<p class="pg-sub">' + 
    'Thirty-three provinces and ' + total + ' places, five thousand kilometres from '
    + 'Kashgar to Shanghai on a single clock, running from permafrost to coral. The '
    + 'high-speed railway has changed what is possible here more than any other fact '
    + 'about the country, and the places that are still difficult are the ones it has '
    + 'not reached. With live weather, sea, air and sky for every place, plus the '
    + 'four things that decide a trip here: the altitude, the heating line, the two '
    + 'holidays that fill the whole country at once, and whether you need a permit. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => cnCard(id, true)).join('')
    + '</div></div>';

  CN_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + cnEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = CN_REGIONS[code];
          if (!r) return '';
          const face = cnRegionFace(code);
          const n = cnRegionPlaces(code).length;
          return '<a class="tr-card" href="#/china/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + cnEsc(r[1]) + '</i>'
            + '<b>' + cnEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountChina(host){
  if (typeof guideWarm === 'function') guideWarm('CN');
  host.innerHTML = renderChina();
  window.scrollTo(0, 0);
  cnPaintPhotos(host);
}

/* ===========================================================
   #/china/region/<CODE>
   =========================================================== */
function renderCnRegion(code){
  const r = CN_REGIONS[code];
  if (!r) return '<section class="wrap pg"><a class="pl-back" href="#/china">&larr; China</a>'
    + '<p>No such region.</p></section>';

  const ids = cnRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/china">&larr; China</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Region &middot; ' + cnEsc(r[1]) + '</span>'
    + '<h1>' + cnEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + cnEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => cnCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountCnRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('CN');
  host.innerHTML = renderCnRegion(code);
  window.scrollTo(0, 0);
  cnPaintPhotos(host);
}

/* ===========================================================
   #/china/place/<id>
   =========================================================== */
function renderCnPlace(id){
  const p = cnPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/china">&larr; China</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof cnGuide === 'function') ? cnGuide(id) : null;
  const region = CN_REGIONS[p.abbr];
  const near = cnNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/china/region/' + p.abbr + '">&larr; ' + cnEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + cnEsc(cnKindLabel(p.kind)) + ' &middot; ' + cnEsc(region[0]) + '</span>'
    + '<h1>' + cnEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + cnEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, cnTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('cnLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + cnEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + cnEsc(s.n) + '</b>'
            + (s.t ? '<i>' + cnEsc(s.t) + '</i>' : '')
            + '<p>' + cnEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + cnEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => cnCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. China is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function cnNearby(id, limit){
  const me = cnPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return CN_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = cnPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 220)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function cnTagLabel(t){
  if (typeof CN_FLAG !== 'undefined' && CN_FLAG[t]) return CN_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function cnCard(id, showRegion){
  const p = cnPlaceGet(id);
  return '<a class="tr-card" href="#/china/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + cnEsc(showRegion ? CN_REGIONS[p.abbr][0] : cnKindLabel(p.kind)) + '</i>'
    + '<b>' + cnEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountCnPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('CN');
  host.innerHTML = renderCnPlace(id);
  window.scrollTo(0, 0);
  cnPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = cnPlaceGet(id);
  if (p) wireCnLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function cnPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = cnPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = cnPlaceGet(el.dataset.esphotoBig);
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
function cnRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wireCnLive(host, p){
  const panel = host.querySelector('#cnLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof cnTzFor === 'function') ? cnTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof cnLocalTime === 'function') ? cnLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(cnRow('Local time',
      cnEsc(clock.time) + ' <small>' + cnEsc(clock.zone) + '</small>',
      cnEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof cnFiesta === 'function'){
    const f = cnFiesta(p);
    if (f){
      rows.push(cnRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        cnEsc(f.name),
        cnEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- what is open, which is the China question --- */
  if (typeof cnMealClock === 'function'){
    const m = cnMealClock(p);
    if (m) rows.push(cnRow('Right now', cnEsc(m.now), cnEsc(m.note)));
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof cnLiveWeather === 'function'){
    wx = await cnLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(cnRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        cnEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(cnRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', cnEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof cnLiveAir === 'function'){
    air = await cnLiveAir(p);
    if (typeof cnCalima === 'function'){
      const cal = cnCalima(air, p);
      if (cal) rows.push(cnRow('Calima',
        'PM10 ' + cal.pm10, cnEsc(cal.note)));
    }
    draw();
  }

  /* --- the season --- */
  if (typeof cnSeasonNote === 'function'){
    const s = cnSeasonNote(p);
    if (s) rows.push(cnRow('Season', cnEsc(s.name), cnEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(cnRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + cnEsc(lkCompass(c.wind_direction_10m)),
        cnEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(cnRow('UV index', Math.round(d.uv_index_max[0]),
          cnEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + cnEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + cnEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    if (typeof cnSnowNote === 'function'){
      const sn = cnSnowNote(p, wx);
      if (sn) rows.push(cnRow('Snow forecast', sn.cm + ' cm', cnEsc(sn.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof cnMaybeCoastal === 'function' && cnMaybeCoastal(p) && typeof cnLiveSea === 'function'){
    const sea = await cnLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof cnSeaOf === 'function') ? cnSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(cnRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', cnEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(cnRow('Waves', s.wave_height.toFixed(1) + ' m',
          cnEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(cnRow('Air quality', Math.round(a.us_aqi) + ' · ' + cnEsc(lkAirWord(a.us_aqi)),
      cnEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(cnRow('Sun',
      'up ' + cnEsc(lkClock(dl.sunrise, tz)) + ' · down ' + cnEsc(lkClock(dl.sunset, tz)),
      cnEsc(lkDayLengthWords(dl))));
  } else if (typeof cnSunEvent === 'function'){
    const sun = cnSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(cnRow('Sun',
        'up ' + cnEsc(lkClock(sun.sunrise, tz)) + ' · down ' + cnEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  if (typeof cnClockVsSun === 'function'){
    const cs = cnClockVsSun(p);
    if (cs) rows.push(cnRow('Sun vs clock',
      cs.mins + ' min ' + (cs.early ? 'early' : 'late'), cnEsc(cs.note)));
  }
  if (typeof cnMoon === 'function'){
    const moon = cnMoon();
    if (moon) rows.push(cnRow('Moon', cnEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof cnLiveSky === 'function'){
    const sky = await cnLiveSky(p);
    if (sky) rows.push(cnRow('Stars tonight', sky.score + '/10', cnEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof cnLiveSeismic === 'function' && typeof cnIsSeismic === 'function' && cnIsSeismic(p)){
    const q = await cnLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(cnRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + cnEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 220 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof cnLiveHolidays === 'function'){
    const hol = await cnLiveHolidays();
    const now = (typeof cnHolidayNow === 'function') ? cnHolidayNow(hol, p) : null;
    if (now){
      rows.push(cnRow('Public holiday', cnEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : cnEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
