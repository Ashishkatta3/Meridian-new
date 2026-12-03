/* ===========================================================
   THE WORLD

   One page for everywhere outside the United States, which until
   now was twelve pages with no way between them and no way to see
   them together.

   Two halves that say the same thing:

     the map     Natural Earth outlines, coloured by whether you
                 have been or want to go. Clicking a country takes
                 you to its card below.
     the list    every country grouped by continent, each with the
                 two buttons, a count of what is in it, and a way
                 into the country's own section of the atlas.

   Been and want are marked on WHOLE COUNTRIES here, not on the
   places inside them. That is deliberate: a country is the unit
   people actually talk about having been to, and marking two and
   a half thousand individual places one at a time is not a thing
   anyone would finish. The places keep their own marks, which is
   a different question and is answered on their own pages.

   The map is a quarter of a megabyte and arrives separately, so
   the list is painted first and the map fills in behind it.
   =========================================================== */

function wdEsc(s){
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wdCount(n, one, many){
  return n.toLocaleString() + ' ' + (n === 1 ? one : (many || one + 's'));
}

/* ---------- the list ---------- */

function wdCountryCard(c){
  const s = atlasCountryStats(c.cc);
  const m = countryMarkOf(c.cc);
  const regionWord = c.cc === 'US' ? 'states' : 'regions';

  return '<article class="wd-c' + (m ? ' is-' + m : '') + '" id="wd-' + c.cc + '" data-cc="' + c.cc + '">'
    + '<a class="wd-c-go" href="' + atlasCountryHref(c.cc) + '">'
    +   '<b>' + wdEsc(c.name) + '</b>'
    +   '<i>' + wdCount(s.places, 'place') + ' · ' + s.regions + ' ' + regionWord + '</i>'
    + '</a>'
    /* The two marks sit on the card rather than behind a menu: the
       whole point of the page is that they are one press each. */
    + '<div class="wd-c-marks">'
    +   '<button class="wd-m' + (m === 'been' ? ' is-on' : '') + '" data-mark="been" data-cc="' + c.cc + '"'
    +     ' aria-pressed="' + (m === 'been') + '">Been</button>'
    +   '<button class="wd-m' + (m === 'want' ? ' is-on' : '') + '" data-mark="want" data-cc="' + c.cc + '"'
    +     ' aria-pressed="' + (m === 'want') + '">Want</button>'
    + '</div>'
    /* What you have marked INSIDE the country, which is the other
       half of the picture and the reason to go in. Shown only when
       there is something to show. */
    + ((s.been || s.want)
        ? '<p class="wd-c-in">' + [s.been ? s.been + ' been' : '', s.want ? s.want + ' on the list' : '']
            .filter(Boolean).join(' · ') + ' inside</p>'
        : '')
    + '</article>';
}

function wdList(){
  const groups = atlasByContinent({ skipUS: true });
  return groups.map(g =>
    '<section class="wd-cont" id="wd-cont-' + g.continent.replace(/\s+/g, '-').toLowerCase() + '">'
    + '<h2>' + wdEsc(g.continent) + '</h2>'
    + '<div class="wd-grid">' + g.countries.map(wdCountryCard).join('') + '</div>'
    + '</section>').join('');
}

/* ---------- the map ---------- */

function wdMapHTML(){
  if (typeof WORLD_SHAPES === 'undefined') return '';
  const V = WORLD_VIEW;
  const loaded = {};
  atlasLoaded().forEach(c => { loaded[c.cc] = c; });

  const shapes = Object.keys(WORLD_SHAPES).filter(cc => loaded[cc]);

  return '<svg class="wd-map" viewBox="0 0 ' + V[0] + ' ' + V[1] + '" role="img"'
    + ' aria-label="A world map with the countries in the atlas marked">'
    + '<path class="wd-sea" d="' + WORLD_SPHERE + '"/>'
    + '<path class="wd-grat" d="' + WORLD_GRATICULE + '"/>'
    + '<path class="wd-rest" d="' + WORLD_REST + '"/>'
    + '<g class="wd-countries">'
    + shapes.map(cc => {
        const m = countryMarkOf(cc);
        const name = loaded[cc].name;
        /* The United States is here for the shape of the continent
           rather than as one of the twelve, so it is drawn a shade
           back and never carries a mark. */
        return '<path class="wd-ct' + (cc === 'US' ? ' is-home' : '') + (m ? ' is-' + m : '')
          + '" data-ct="' + cc + '" d="' + WORLD_SHAPES[cc].d + '">'
          + '<title>' + wdEsc(name) + (cc === 'US' ? ' (has its own map)' : '') + '</title></path>';
      }).join('')
    + '</g>'
    /* Costa Rica is about twenty pixels across at this size and
       Iceland is not much better, so every country also gets an
       invisible disc at its anchor that is easier to hit than the
       shape. The radius comes from the geometry file, where it is
       capped at half the distance to the nearest other country:
       Thailand and Vietnam sit thirteen pixels apart and two equal
       discs over them would mean clicking one and getting the
       other. */
    + '<g class="wd-hits">'
    + shapes.map(cc => {
        const s = WORLD_SHAPES[cc];
        return '<circle class="wd-hit" data-ct="' + cc + '" cx="' + s.cx + '" cy="' + s.cy
          + '" r="' + (s.r || 10) + '">'
          + '<title>' + wdEsc(loaded[cc].name) + '</title></circle>';
      }).join('')
    + '</g>'
    + '</svg>';
}

/* ---------- the page ---------- */

function renderWorld(){
  const n = atlasForeignIds().length;
  const countries = atlasLoaded().filter(c => c.cc !== 'US').length;
  const cm = countryMarkCounts();

  return '<section class="wrap pg wd">'
    + '<div class="pg-head"><div>'
    +   '<span class="lab">The world</span><h1>Everywhere else</h1>'
    +   '<p class="pg-sub">' + countries + ' countries and ' + n.toLocaleString()
    +     ' places outside the United States, each one written up the same way. '
    +     'Mark a country been or want from here; the places inside keep their own marks.</p>'
    + '</div>'
    + '<div class="wd-tally"><span><b id="wdBeen">' + cm.been + '</b>been</span>'
    +   '<span><b id="wdWant">' + cm.want + '</b>want to go</span>'
    +   '<span><b>' + countries + '</b>in the atlas</span></div>'
    + '</div>'

    /* The map arrives separately, so this starts as a reserved band
       rather than nothing: the list below must not jump down the
       page when a quarter of a megabyte lands. */
    + '<div class="wd-map-wrap" id="wdMap"><p class="wd-map-wait">Drawing the map…</p></div>'
    + '<p class="pg-note wd-src">Outlines from Natural Earth, public domain, on an Equal Earth '
    +   'projection, which draws every country at its true relative size.</p>'

    + '<div id="wdList">' + wdList() + '</div>'
    + '</section>';
}

function mountWorld(host){
  host.innerHTML = renderWorld();
  window.scrollTo(0, 0);

  /* Repaint one country everywhere it appears rather than redrawing
     the page: the map is thousands of path nodes and rebuilding it
     for a single button press is visible as a flicker. */
  function paintCC(cc){
    const m = countryMarkOf(cc);
    const card = host.querySelector('#wd-' + cc);
    if (card){
      card.classList.toggle('is-been', m === 'been');
      card.classList.toggle('is-want', m === 'want');
      card.querySelectorAll('[data-mark]').forEach(b => {
        const on = b.dataset.mark === m;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on);
      });
    }
    host.querySelectorAll('.wd-ct[data-ct="' + cc + '"]').forEach(p => {
      p.classList.toggle('is-been', m === 'been');
      p.classList.toggle('is-want', m === 'want');
    });
    const cm = countryMarkCounts();
    const b = host.querySelector('#wdBeen'), w = host.querySelector('#wdWant');
    if (b) b.textContent = cm.been;
    if (w) w.textContent = cm.want;
  }

  /* Pressing the mark that is already on clears it, which is the
     same rule as every other mark in the atlas. */
  host.addEventListener('click', e => {
    const btn = e.target.closest('[data-mark]');
    if (!btn) return;
    const cc = btn.dataset.cc, want = btn.dataset.mark;
    setCountryMark(cc, countryMarkOf(cc) === want ? '' : want);
    paintCC(cc);
  });

  /* Clicking a country on the map takes you to its card. Scrolling
     to it rather than toggling the mark: a map is for finding, and
     a mis-click on a country the size of Costa Rica should not
     silently change what the page records about you.

     The United States is drawn because leaving a hole in North
     America would look like a mistake, but this page is everywhere
     else, so it has no card. Clicking it goes to its own map
     instead of doing nothing. */
  function wireMap(){
    host.querySelectorAll('[data-ct]').forEach(el => {
      el.addEventListener('click', () => {
        const cc = el.dataset.ct;
        if (cc === 'US'){ location.hash = '#/map'; return; }
        const card = host.querySelector('#wd-' + cc);
        if (!card) return;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('is-found');
        setTimeout(() => card.classList.remove('is-found'), 1400);
      });
    });
  }

  if (typeof worldMapReady === 'function'){
    worldMapReady().then(okay => {
      const slot = host.querySelector('#wdMap');
      if (!slot) return;                         /* navigated away */
      if (!okay || typeof WORLD_SHAPES === 'undefined'){
        /* The list is the page; the map is the illustration. Say so
           plainly rather than leaving a grey box. */
        slot.innerHTML = '<p class="wd-map-wait">The map could not be loaded. '
          + 'Everything on this page works without it.</p>';
        return;
      }
      slot.innerHTML = wdMapHTML();
      wireMap();
    });
  }

  /* Marks can change in another tab, or come down from the account
     after a sign-in, and the page should follow. */
  document.addEventListener('marks:changed', e => {
    if (!host.isConnected) return;
    const id = e && e.detail && e.detail.id;
    if (id && String(id).slice(0, 2) === 'c:') paintCC(String(id).slice(2));
    else if (!id) atlasLoaded().forEach(c => paintCC(c.cc));   /* a whole replacement */
  });
}
