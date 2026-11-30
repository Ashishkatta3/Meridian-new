/* ===========================================================
   MOROCCO — the pages

     #/morocco                 the country, its regions, and the
                             obvious places to start
     #/morocco/region/<CODE>   everything the atlas has in one region
     #/morocco/place/<id>      one place, what to do there, and what is
                             true about it right now

   Same shared place-page layout as the rest of the atlas: a
   jump bar under the photo, the guide in the main column, and
   the live panel in a sticky column on the right that collapses
   under the photo on a phone.

   The live rows themselves come from core/ma.live.js, which is
   where everything specific to this country lives.
   =========================================================== */

function maEsc(s){
  return (s == null ? '' : String(s)).replace(/[&<>"]/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function maRegionFace(code){
  const ids = maRegionPlaces(code);
  return ids[0] || null;
}

/* Five groupings. Every region code appears exactly once and the
   test suite checks it. These are how people actually describe
   where they are going, not an official division. */
const MA_GROUPS = [
  ['The imperial cities', ['MRK','FES','RAB','CAS']],
  ['The north',           ['TAN','CHE','OUJ']],
  ['The mountains',       ['ATH','ATM','ATA']],
  ['The desert',          ['DAD','SAH']],
  ['The Atlantic',        ['ESS','AGA','DAK']]
];

const MA_REGION_IDS = Object.keys(MA_REGIONS);

/* ===========================================================
   #/morocco
   =========================================================== */
function renderMorocco(){
  const total = MA_PLACE_IDS.length;
  const regions = MA_REGION_IDS.length;
  const top = MA_PLACE_IDS.slice(0, 16);

  let h = '<section class="wrap pg">'
    + '<div class="pg-head"><div><span class="lab">The atlas</span><h1>Morocco</h1>'
    + '<p class="pg-sub">' + 
    'Fifteen regions and ' + total + ' places, from a Mediterranean coast to the '
    + 'Sahara in six hundred kilometres, with a four-thousand-metre range in the '
    + 'middle of it. With live weather, sea, air and sky for every one of them, plus '
    + 'the two things that decide a day here: how hot it is about to get, and whether '
    + 'the souks are open. '+ '</p>'
    + '<p class="pg-note">' + total + ' places &middot; ' + regions + ' regions'
    + '</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><h2>Start here</h2><div class="tr-grid">'
    + top.map(id => maCard(id, true)).join('')
    + '</div></div>';

  MA_GROUPS.forEach(g => {
    h += '<div class="pg-sec"><h2>' + maEsc(g[0]) + '</h2><div class="tr-grid">'
      + g[1].map(code => {
          const r = MA_REGIONS[code];
          if (!r) return '';
          const face = maRegionFace(code);
          const n = maRegionPlaces(code).length;
          return '<a class="tr-card" href="#/morocco/region/' + code + '">'
            + '<span class="tr-card-ph" data-esphoto="' + (face || '') + '"></span>'
            + '<span class="tr-card-tx">'
            + '<i>' + maEsc(r[1]) + '</i>'
            + '<b>' + maEsc(r[0]) + '</b>'
            + '<em title="Places in the atlas">' + n + '</em></span></a>';
        }).join('')
      + '</div></div>';
  });

  return h + '</section>';
}

function mountMorocco(host){
  if (typeof guideWarm === 'function') guideWarm('MA');
  host.innerHTML = renderMorocco();
  window.scrollTo(0, 0);
  maPaintPhotos(host);
}

/* ===========================================================
   #/morocco/region/<CODE>
   =========================================================== */
function renderMaRegion(code){
  const r = MA_REGIONS[code];
  /* A mistyped or stale region code should not be a dead end:
     name the country, say what went wrong and list the regions
     that do exist so the reader can carry on from here. */
  if (!r){
    const all = MA_REGION_IDS.map(code =>
      '<a class="tr-card" href="#/morocco/region/' + code + '">'
      + '<span class="tr-card-tx"><i>' + maEsc(MA_REGIONS[code][1]) + '</i>'
      + '<b>' + maEsc(MA_REGIONS[code][0]) + '</b>'
      + '<em title="Places in the atlas">' + maRegionPlaces(code).length + '</em>'
      + '</span></a>').join('');
    return '<section class="wrap pg">'
      + '<a class="pl-back" href="#/morocco">&larr; Morocco</a>'
      + '<div class="pg-head"><div><span class="lab">Not found</span>'
      + '<h1>No region ' + maEsc(code) + '</h1>'
      + '<p class="pg-sub">That code is not one of the ' + MA_REGION_IDS.length
      + ' regions of Morocco. Here they all are.</p></div></div>'
      + '<div class="pg-sec"><div class="tr-grid">' + all + '</div></div></section>';
  }

  const ids = maRegionPlaces(code);
  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/morocco">&larr; Morocco</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">Community &middot; ' + maEsc(r[1]) + '</span>'
    + '<h1>' + maEsc(r[0]) + '</h1>'
    + '<p class="pg-sub">' + maEsc(r[3]) + '</p>'
    + '<p class="pg-note">' + ids.length + (ids.length === 1 ? ' place' : ' places')
    + ' in the atlas</p>'
    + '</div></div>';

  h += '<div class="pg-sec"><div class="tr-grid">'
    + ids.map(id => maCard(id, false)).join('')
    + '</div></div>';

  return h + '</section>';
}

function mountMaRegion(host, code){
  if (typeof guideWarm === 'function') guideWarm('MA');
  host.innerHTML = renderMaRegion(code);
  window.scrollTo(0, 0);
  maPaintPhotos(host);
}

/* ===========================================================
   #/morocco/place/<id>
   =========================================================== */
function renderMaPlace(id){
  const p = maPlaceGet(id);
  if (!p) return '<section class="wrap pg"><a class="pl-back" href="#/morocco">&larr; Morocco</a>'
    + '<p>No such place.</p></section>';

  const g = (typeof maGuide === 'function') ? maGuide(id) : null;
  const region = MA_REGIONS[p.abbr];
  const near = maNearby(id, 6);

  let h = '<section class="wrap pg">'
    + '<a class="pl-back" href="#/morocco/region/' + p.abbr + '">&larr; ' + maEsc(region[0]) + '</a>'
    + '<div class="pg-head"><div>'
    + '<span class="lab">' + maEsc(maKindLabel(p.kind)) + ' &middot; ' + maEsc(region[0]) + '</span>'
    + '<h1>' + maEsc(p.name) + '</h1>'
    + '<p class="pg-sub">' + maEsc(p.blurb) + '</p>'
    + '</div></div>';

  h += '<div class="it-hero" data-esphoto-big="' + id + '"></div>';

  h += pvChips(p, maTagLabel);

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
  h += '<div id="es-now" class="pv-anchor">' + pvAside('maLive') + '</div>';
  h += pvMainOpen();

  if (g){
    if (g.intro && g.intro.length){
      h += '<div class="pg-sec pv-anchor" id="es-place"><h2>The place</h2>'
        + '<div class="it-prose">'
        + g.intro.map(x => '<p>' + maEsc(x) + '</p>').join('') + '</div></div>';
    }
    if (g.see && g.see.length){
      h += '<div class="pg-sec pv-anchor" id="es-do"><h2>What to do</h2><ol class="it-todo">'
        + g.see.map(s => '<li><b>' + maEsc(s.n) + '</b>'
            + (s.t ? '<i>' + maEsc(s.t) + '</i>' : '')
            + '<p>' + maEsc(s.d) + '</p></li>').join('')
        + '</ol></div>';
    }
    if (practical.length){
      h += '<div class="pg-sec pv-anchor" id="es-prac"><h2>Practical</h2><dl class="it-prac">'
        + practical.map(r => '<div><dt>' + r[1] + '</dt><dd>' + maEsc(g[r[0]]) + '</dd></div>').join('')
        + '</dl></div>';
    }
  }

  if (near.length){
    h += '<div class="pg-sec pv-anchor" id="es-near"><h2>Nearby</h2><div class="tr-grid">'
      + near.map(n => maCard(n.id, true)).join('')
      + '</div></div>';
  }

  h += pvMainClose();
  h += pvColumnsClose();
  return h + '</section>';
}

/* Straight-line neighbours, nearest first.

   Capped at two hundred and fifty kilometres. Morocco is a compact
   country with two island groups a long way off it, and without a
   cap Tenerife's nearest neighbours come out as Cádiz. */
function maNearby(id, limit){
  const me = maPlaceGet(id);
  if (!me || typeof haversine !== 'function') return [];
  return MA_PLACE_IDS.filter(o => o !== id).map(oid => {
    const o = maPlaceGet(oid);
    return { id: oid, km: haversine(me.lat, me.lon, o.lat, o.lon) * 1.609 };
  }).filter(x => x.km <= 200)
    .sort((a, b) => a.km - b.km).slice(0, limit || 6);
}

function maTagLabel(t){
  if (typeof MA_FLAG !== 'undefined' && MA_FLAG[t]) return MA_FLAG[t][0];
  if (typeof tagLabel === 'function') return tagLabel(t);
  return t;
}

function maCard(id, showRegion){
  const p = maPlaceGet(id);
  return '<a class="tr-card" href="#/morocco/place/' + id + '">'
    + '<span class="tr-card-ph" data-esphoto="' + id + '"></span>'
    + '<span class="tr-card-tx">'
    + '<i>' + maEsc(showRegion ? MA_REGIONS[p.abbr][0] : maKindLabel(p.kind)) + '</i>'
    + '<b>' + maEsc(p.name) + '</b>'
    + '<em title="How well known">' + (p.prom || 1) + '/10</em></span></a>';
}

async function mountMaPlace(host, id){
  if (typeof guideReady === 'function') await guideReady('MA');
  host.innerHTML = renderMaPlace(id);
  window.scrollTo(0, 0);
  maPaintPhotos(host);
  if (typeof pvWire === 'function') pvWire(host);
  if (typeof pvWatchSections === 'function') pvWatchSections(host);
  const p = maPlaceGet(id);
  if (p) wireMaLive(host, p);
}

/* ===========================================================
   PHOTOGRAPHS
   =========================================================== */
function maPaintPhotos(host){
  if (typeof placePhoto !== 'function') return;

  host.querySelectorAll('[data-esphoto]').forEach(el => {
    const pid = el.dataset.esphoto;
    if (!pid){ el.classList.add('is-empty'); return; }
    const p = maPlaceGet(pid);
    if (!p){ el.classList.add('is-empty'); return; }
    placePhoto(p).then(ph => {
      if (!ph || !ph.src){ el.classList.add('is-empty'); return; }
      loadImage(ph.thumb || ph.src, 320,
        img => { el.style.backgroundImage = 'url("' + img.src + '")'; el.classList.add('is-on'); },
        () => el.classList.add('is-empty'));
    }).catch(() => el.classList.add('is-empty'));
  });

  host.querySelectorAll('[data-esphoto-big]').forEach(el => {
    const p = maPlaceGet(el.dataset.esphotoBig);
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
function maRow(label, value, sub){
  return '<div class="pl-lv"><span class="pl-lv-k">' + label + '</span>'
    + '<span class="pl-lv-v">' + value + '</span>'
    + (sub ? '<span class="pl-lv-s">' + sub + '</span>' : '') + '</div>';
}

async function wireMaLive(host, p){
  const panel = host.querySelector('#maLive');
  if (!panel) return;

  const rows = [];
  const sources = [];
  const tz = (typeof maTzFor === 'function') ? maTzFor(p) : 'Europe/Madrid';
  const draw = () => {
    if (!document.body.contains(panel)) return;
    panel.innerHTML = (typeof pvLiveBody === 'function')
      ? pvLiveBody(rows, sources)
      : '<h3>Right now</h3>' + rows.join('');
    if (typeof pvRestoreMore === 'function') pvRestoreMore(panel);
  };

  /* --- the clock --- */
  const clock = (typeof maLocalTime === 'function') ? maLocalTime(p) : null;
  if (clock){
    const off = (typeof lkOffsetWords === 'function') ? lkOffsetWords(clock.diffMin) : '';
    rows.push(maRow('Local time',
      maEsc(clock.time) + ' <small>' + maEsc(clock.zone) + '</small>',
      maEsc(clock.date + (off ? ' · ' + off : ''))));
    draw();
  }

  /* --- a fiesta outranks everything, because it decides whether
         there is a bed --- */
  if (typeof maFiesta === 'function'){
    const f = maFiesta(p);
    if (f){
      rows.push(maRow(f.when === 'now' ? 'Happening now' : 'Coming up',
        maEsc(f.name),
        maEsc((f.when === 'now' ? '' : f.date + ' · in ' + f.away + ' days · ') + f.note)));
    }
  }

  /* --- the Islamic calendar, which changes the hours of the
         whole country for a month a year --- */
  if (typeof maIslamicNote === 'function'){
    const isl = maIslamicNote(p);
    if (isl) rows.push(maRow('Islamic calendar', maEsc(isl.title),
      maEsc(isl.note || '')));
  }

  /* --- whether the souk is up, which is the practical question
         in a medina --- */
  if (typeof maSoukClock === 'function'){
    const sk = maSoukClock(p);
    if (sk) rows.push(maRow('Right now', maEsc(sk.now), maEsc(sk.note)));
  }
  draw();

  /* --- weather --- */
  let wx = null;
  if (typeof maLiveWeather === 'function'){
    wx = await maLiveWeather(p);
    if (wx && wx.current){
      const c = wx.current;
      rows.push(maRow('Weather',
        Math.round(c.temperature_2m) + '&deg;C',
        maEsc(lkWeatherWord(c.weather_code))
          + (c.apparent_temperature != null
             ? ' · feels ' + Math.round(c.apparent_temperature) + '&deg;' : '')
          + (c.relative_humidity_2m != null
             ? ' · ' + Math.round(c.relative_humidity_2m) + '% humidity' : '')));

      if (typeof maHeatNote === 'function'){
        const ht = maHeatNote(p, wx);
        if (ht) rows.push(maRow('Heat',
          ht.level === 'extreme' ? 'Dangerous'
            : ht.level === 'severe' ? 'Very hot'
            : ht.level === 'cold' ? 'Cold' : 'Hot', maEsc(ht.note)));
      }
      sources.push('weather from Open-Meteo');
      draw();
    }
  }

  /* --- Saharan dust --- */
  let air = null;
  if (typeof maLiveAir === 'function'){
    air = await maLiveAir(p);
    /* The chergui, which is wind direction and dust together
       rather than either on its own. */
    if (typeof maCherguiNote === 'function'){
      const ch = maCherguiNote(p, wx, air);
      if (ch) rows.push(maRow('Chergui', 'Off the desert', maEsc(ch.note)));
    }
    draw();
  }

  /* --- the season --- */
  if (typeof maSeasonNote === 'function'){
    const s = maSeasonNote(p);
    if (s) rows.push(maRow('Season', maEsc(s.name), maEsc(s.note)));
    draw();
  }

  /* --- the rest of the forecast --- */
  if (wx && wx.current){
    const c = wx.current;
    if (c.wind_speed_10m != null){
      rows.push(maRow('Wind',
        Math.round(c.wind_speed_10m) + ' km/h ' + maEsc(lkCompass(c.wind_direction_10m)),
        maEsc((lkBeaufort(c.wind_speed_10m) || {}).word || '')
          + (c.wind_gusts_10m != null ? ' · gusting ' + Math.round(c.wind_gusts_10m) : '')));
    }
    if (wx.daily && wx.daily.time){
      const d = wx.daily;
      if (d.uv_index_max && d.uv_index_max[0] != null){
        rows.push(maRow('UV index', Math.round(d.uv_index_max[0]),
          maEsc(lkUvWord(d.uv_index_max[0]))
            + (d.uv_index_max[0] >= 8 ? ' · the southern sun is stronger than it feels' : '')));
      }
      const strip = d.time.slice(0, 5).map((t, i) =>
        '<span><i>' + maEsc(lkDayName(t, tz)) + '</i>'
        + '<b>' + Math.round(d.temperature_2m_max[i]) + '&deg;</b>'
        + '<em>' + maEsc(lkWeatherWord(d.weather_code[i]))
        + (d.precipitation_probability_max && d.precipitation_probability_max[i] != null
           ? ' ' + d.precipitation_probability_max[i] + '%' : '')
        + '</em></span>').join('');
      rows.push('<div class="pl-fc">' + strip + '</div>');
    }
    /* Snow and the passes, which shut without much warning. */
    if (typeof maSnowNote === 'function'){
      const sn = maSnowNote(p, wx);
      if (sn) rows.push(maRow('Snow', sn.cm ? sn.cm + ' cm' : 'Season',
        maEsc(sn.note)));
    }
    /* The desert at night, which nobody packs for. */
    if (typeof maDesertNightNote === 'function'){
      const dn = maDesertNightNote(p, wx);
      if (dn) rows.push(maRow('Tonight', dn.low + '&deg;C', maEsc(dn.note)));
    }
    /* The trade wind coast, where the wind is the attraction. */
    if (typeof maWindNote === 'function'){
      const wn = maWindNote(p, wx);
      if (wn) rows.push(maRow('Trade wind', wn.knots + ' kn', maEsc(wn.note)));
    }
    draw();
  }

  /* --- the sea --- */
  if (typeof maMaybeCoastal === 'function' && maMaybeCoastal(p) && typeof maLiveSea === 'function'){
    const sea = await maLiveSea(p);
    if (sea && sea.current){
      const s = sea.current;
      const where = (typeof maSeaOf === 'function') ? maSeaOf(p) : 'the sea';
      if (s.sea_surface_temperature != null){
        rows.push(maRow('Sea temperature',
          Math.round(s.sea_surface_temperature) + '&deg;C', maEsc('in ' + where)));
      }
      if (s.wave_height != null){
        rows.push(maRow('Waves', s.wave_height.toFixed(1) + ' m',
          maEsc(lkSeaState(s.wave_height))
            + (s.wave_period != null ? ' · ' + Math.round(s.wave_period) + 's period' : '')));
      }
      sources.push('sea from Open-Meteo Marine');
      draw();
    }
  }

  /* --- air --- */
  if (air && air.current && air.current.us_aqi != null){
    const a = air.current;
    rows.push(maRow('Air quality', Math.round(a.us_aqi) + ' · ' + maEsc(lkAirWord(a.us_aqi)),
      maEsc(lkAirAdvice(a.us_aqi))
        + (a.pm2_5 != null ? ' · PM2.5 ' + Math.round(a.pm2_5) : '')));
    sources.push('air from Open-Meteo');
    draw();
  }

  /* --- sun, moon, stars --- */
  const dl = (typeof lkDaylightFrom === 'function') ? lkDaylightFrom(wx) : null;
  if (dl && dl.sunrise){
    rows.push(maRow('Sun',
      'up ' + maEsc(lkClock(dl.sunrise, tz)) + ' · down ' + maEsc(lkClock(dl.sunset, tz)),
      maEsc(lkDayLengthWords(dl))));
  } else if (typeof maSunEvent === 'function'){
    const sun = maSunEvent(p);
    if (sun && sun.sunrise){
      rows.push(maRow('Sun',
        'up ' + maEsc(lkClock(sun.sunrise, tz)) + ' · down ' + maEsc(lkClock(sun.sunset, tz)), ''));
    }
  }
  /* --- the desert sky, which is as dark as it gets --- */
  if (typeof maSkyNote === 'function'){
    const sk = maSkyNote(p);
    if (sk) rows.push(maRow('The night sky', 'Dark', maEsc(sk)));
  }
  if (typeof maMoon === 'function'){
    const moon = maMoon();
    if (moon) rows.push(maRow('Moon', maEsc(moon.name),
      Math.round(moon.illumination * 100) + '% lit'));
  }
  if (typeof maLiveSky === 'function'){
    const sky = await maLiveSky(p);
    if (sky) rows.push(maRow('Stars tonight', sky.score + '/10', maEsc(sky.note)));
  }
  draw();

  /* --- the ground --- */
  if (typeof maLiveSeismic === 'function' && typeof maIsSeismic === 'function' && maIsSeismic(p)){
    const q = await maLiveSeismic(p);
    if (q && q.features && q.features.length){
      const top = q.features.reduce((a, b) =>
        (b.properties.mag > a.properties.mag ? b : a), q.features[0]);
      rows.push(maRow('Seismic activity',
        q.features.length + (q.features.length === 1 ? ' tremor' : ' tremors') + ' in 30 days',
        'strongest M' + top.properties.mag + ' · '
          + maEsc(lkAgo(new Date(top.properties.time).toISOString()))
          + ' · within 200 km'));
      sources.push('seismicity from USGS');
      draw();
    }
  }

  /* --- is anything shut --- */
  if (typeof maLiveHolidays === 'function'){
    const hol = await maLiveHolidays();
    const now = (typeof maHolidayNow === 'function') ? maHolidayNow(hol, p) : null;
    if (now){
      rows.push(maRow('Public holiday', maEsc(now.name),
        now.when === 'today'
          ? 'today · shops shut, bars do not'
          : maEsc(lkDayName(now.when, tz)) + ' · coming up'));
      sources.push('holidays from Nager.Date');
      draw();
    }
  }

  draw();
}
