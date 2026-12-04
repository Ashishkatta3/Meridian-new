/* ===========================================================
   TURKEY — the pages

     #/turkey                 the country, its regions, and the
                             obvious places to start
     #/turkey/region/<CODE>   everything the atlas has in one region
     #/turkey/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/tr.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function trEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function trRegionFace(code){
  const ids = trRegionPlaces(code);
  return ids[0] || null;
}

/* Seven groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const TR_GROUPS = [
  ['Istanbul and Thrace', ['IST','THR']],
  ['The Marmara',         ['BUR']],
  ['The Aegean',          ['IZM','BOD','PAM']],
  ['The Mediterranean',   ['ANT','ALY']],
  ['The plateau',         ['CAP','ANK','KON']],
  ['The Black Sea',       ['BLK','TRZ']],
  ['The east',            ['KAC','VAN','SNL']]
];

const TR_REGION_IDS = Object.keys(TR_REGIONS);

/* ===========================================================
   #/turkey
   =========================================================== */
function renderTurkey(){
  const total = TR_PLACE_IDS.length;
  const regions = TR_REGION_IDS.length;
  const top = TR_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>Turkey</h1>'
    + '<p class="pg-sub">' + 
    'Sixteen regions and ' + total + ' places, across four seas, two straits and a '
    + 'plateau at a thousand metres. The thing almost every plan gets wrong is '
    + 'distance: Istanbul, Cappadocia and the Lycian coast are each a long way from '
    + 'the others. With live weather, sea, air and sky for every one of them, plus '
    + 'the two facts that decide a trip here: what the altitude is doing to the '
    + 'temperature, and whether the balloons are flying. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => trCard(id, true)).join('')
    + '</div></div>';

  TR_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + trEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = TR_REGIONS[code];
          if (!r) return '';
          const face = trRegionFace(code);
          const n = trRegionPlaces(code).length;
          return '<a class="tr-card" href="#/turkey/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + trEsc(r[1]) + '</i>'
            + '<b>' + trEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountTurkey(host){
  if (typeof guideWarm === 'function') guideWarm('TR');
  host.innerHTML = renderTurkey();
  window.scrollTo(0, 0);
  trPaintPhotos(host);
}

/* ===========================================================
   #/turkey/region/<CODE>
   =========================================================== */
function renderTrRegion(code){
  const r = TR_REGIONS[code];
  if (!r) return '<section class="wrap pg"><a class="pl-back" href="#/turkey">&larr; Turkey</a>'
    + '<p>No such region.</p></section>';

  const ids = trRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/turkey">&larr; Turkey</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Region &middot; ' + trEsc(r[1]) + '</span>'
    + '<h1>' + trEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + trEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => trCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountTrRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('TR');
  host.innerHTML = renderTrRegion(code);
  window.scrollTo(0, 0);
  trPaintPhotos(host);
}

/* ===========================================================
   #/turkey/place/<id>
   =========================================================== */
function renderTrPlace(id){
  const p = trPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/turkey">&larr; Turkey</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof trGuide === 'function') ? trGuide(id) : null;
  const region = TR_REGIONS[p.abbr];
  const near = trNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/turkey/region/' + p.abbr + '">&larr; ' + trEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + trEsc(trKindLabel(p.kind)) + ' &middot; ' + trEsc(region[0]) + '</span>'
    + '<h1>' + trEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + trEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, trTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('trLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + trEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + trEsc(s.n) + '</b>'
            + (s.t ? '<i>' + trEsc(s.t) + '</i>' : '')
            + '<p>' + trEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + trEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => trCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. Turkey is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function trNearby(id, limit){
  const me = trPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return TR_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = trPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 180)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function trTagLabel(t){
  if (typeof TR_FLAG !== 'undefined' && TR_FLAG[t]) return TR_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function trCard(id, showRegion){
  const p = trPlaceGet(id);
  return '<a class="tr-card" href="#/turkey/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + trEsc(showRegion ? TR_REGIONS[p.abbr][0] : trKindLabel(p.kind)) + '</i>'
    + '<b>' + trEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountTrPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('TR');
  host.innerHTML = renderTrPlace(id);
  window.scrollTo(0, 0);
  trPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = trPlaceGet(id);
  if (p) wireTrLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function trPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = trPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = trPlaceGet(el.dataset.esphotoBig);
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
function trRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wireTrLive(host, p){
  const panel = host.querySelector('#trLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof trTzFor === 'function') ? trTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof trLocalTime === 'function') ? trLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(trRow('Local time',
      trEsc(clock.time) + ' <small>' + trEsc(clock.zone) + '</small>',
      trEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof trFiesta === 'function'){
    const f = trFiesta(p);
    if (f){
      rows.push(trRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        trEsc(f.name),
        trEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- what is open, which is the Turkey question --- */
  if (typeof trMealClock === 'function'){
    const m = trMealClock(p);
    if (m) rows.push(trRow('Right now', trEsc(m.now), trEsc(m.note)));
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof trLiveWeather === 'function'){
    wx = await trLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(trRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        trEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      const heat = lkHeatAdvice(c.apparent_temperature);
      if (heat) rows.push(trRow('Feels like',
        Math.round(c.apparent_temperature) + '&deg;C', trEsc(heat)));
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof trLiveAir === 'function'){
    air = await trLiveAir(p);
    if (typeof trCalima === 'function'){
      const cal = trCalima(air, p);
      if (cal) rows.push(trRow('Calima',
        'PM10 ' + cal.pm10, trEsc(cal.note)));
    }
    draw();
  }

  /* --- the season --- */
  if (typeof trSeasonNote === 'function'){
    const s = trSeasonNote(p);
    if (s) rows.push(trRow('Season', trEsc(s.name), trEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(trRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + trEsc(lkCompass(c.wind_direction_10m)),
        trEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(trRow('UV index', Math.round(d.uv_index_max[0]),
          trEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + trEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + trEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    if (typeof trSnowNote === 'function'){
      const sn = trSnowNote(p, wx);
      if (sn) rows.push(trRow('Snow forecast', sn.cm + ' cm', trEsc(sn.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof trMaybeCoastal === 'function' && trMaybeCoastal(p) && typeof trLiveSea === 'function'){
    const sea = await trLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof trSeaOf === 'function') ? trSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(trRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', trEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(trRow('Waves', s.wave_height.toFixed(1) + ' m',
          trEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(trRow('Air quality', Math.round(a.us_aqi) + ' · ' + trEsc(lkAirWord(a.us_aqi)),
      trEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(trRow('Sun',
      'up ' + trEsc(lkClock(dl.sunrise, tz)) + ' · down ' + trEsc(lkClock(dl.sunset, tz)),
      trEsc(lkDayLengthWords(dl))));
  } else if (typeof trSunEvent === 'function'){
    const sun = trSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(trRow('Sun',
        'up ' + trEsc(lkClock(sun.sunrise, tz)) + ' · down ' + trEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  if (typeof trClockVsSun === 'function'){
    const cs = trClockVsSun(p);
    if (cs) rows.push(trRow('Sun vs clock',
      cs.mins + ' min ' + (cs.early ? 'early' : 'late'), trEsc(cs.note)));
  }
  if (typeof trMoon === 'function'){
    const moon = trMoon();
    if (moon) rows.push(trRow('Moon', trEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof trLiveSky === 'function'){
    const sky = await trLiveSky(p);
    if (sky) rows.push(trRow('Stars tonight', sky.score + '/10', trEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof trLiveSeismic === 'function' && typeof trIsSeismic === 'function' && trIsSeismic(p)){
    const q = await trLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(trRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + trEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 180 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof trLiveHolidays === 'function'){
    const hol = await trLiveHolidays();
    const now = (typeof trHolidayNow === 'function') ? trHolidayNow(hol, p) : null;
    if (now){
      rows.push(trRow('Public holiday', trEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : trEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
