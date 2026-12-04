/* ===========================================================
   ROUTER

   Two views for now: the home map (#/) and a place page
   (#/place/<id>). The hash is the whole state — share a place URL
   and it opens straight to that place. No framework; just show one
   view and hide the other, and let mountPlace build the page.

   Home is left in the DOM when a place is open (its map stays built
   and ready), so going back is instant.
   =========================================================== */

(function router(){
  /* 'home' keeps the built map in the DOM; everything else renders
     into the one secondary view and is thrown away on the way out. */
  function view(name){
    const home = document.getElementById('view-home');
    const page = document.getElementById('view-place');
    if (!home || !page) return;
    if (name === 'home'){ page.hidden = true; page.innerHTML = ''; home.hidden = false; }
    else { home.hidden = true; page.hidden = false; }
    navMark(name);
  }

  /* The country views have no nav link of their own any
     more; they live behind "The world", so that is what lights up
     for all of them as well as for the world page itself. */
  const NAV_UNDER_WORLD = ['world', 'italy', 'costarica', 'india', 'japan', 'spain',
    'egypt', 'iceland', 'mexico', 'peru', 'france', 'portugal', 'morocco',
    'thailand', 'vietnam', 'korea', 'turkey', 'indonesia', 'china'];

  /* light up the matching nav item */
  function navMark(name){
    const world = NAV_UNDER_WORLD.indexOf(name) !== -1;
    document.querySelectorAll('[data-nav]').forEach(a => {
      const n = a.dataset.nav;
      a.classList.toggle('is-on', n === name || (world && n === 'world'));
    });
  }

  function route(){
    const hash = location.hash.replace(/^#/, '');
    const page = document.getElementById('view-place');

    let m = hash.match(/^\/place\/(.+)$/);
    if (m){
      const id = decodeURIComponent(m[1]);
      /* placeGet() now answers for the whole atlas, so this route
         would happily mount the American place page for a Mexican
         place. Each country has its own page, so send the visitor
         there instead. It matters for links made before the other
         countries existed, and for anything shared or bookmarked
         against the old path. */
      if (typeof atlasCC === 'function'){
        const cc = atlasCC(id);
        if (cc && cc !== 'US'){
          const href = atlasPlaceHref(id);
          if (href !== '#/place/' + id){ location.replace(href); return; }
        }
      }
      if (typeof mountPlace === 'function' && placeGet(id)){
        mountPlace(page, id); view('place'); return;
      }
    }

    /* The escape hatch, before anything else can get in the way: if
       this browser is holding a broken copy of the site, #/reset has
       to work even when the rest of it does not. */
    /* Password recovery. Deliberately matched before '/reset', which
       clears the service worker cache: a recovery link must never
       trip that and destroy the session it just established. The
       startsWith check is because Supabase may append its own token
       parameters to the fragment. */
    if (hash.indexOf('/recover') === 0 && typeof mountRecover === 'function'){
      mountRecover(page); view('account'); return;
    }

    if (hash === '/reset' && typeof mountReset === 'function'){
      mountReset(page); view('planner'); return;
    }

    /* A shared trip comes first: somebody arriving on a link may have
       no account and no trips of their own, and nothing else on the
       way in should get a chance to redirect them. */
    m = hash.match(/^\/shared\/([A-Za-z0-9_-]+)$/);
    if (m && typeof mountShared === 'function'){
      mountShared(page, m[1]); view('shared'); return;
    }

    m = hash.match(/^\/sheet\/(.+)$/);
    if (m && typeof mountSheet === 'function'){
      mountSheet(page, decodeURIComponent(m[1])); view('planner'); return;
    }

    m = hash.match(/^\/planner\/(.+)$/);
    if (m && typeof mountPlanner === 'function'){
      mountPlanner(page, decodeURIComponent(m[1])); view('planner'); return;
    }
    if (hash === '/planner' && typeof mountPlanner === 'function'){
      mountPlanner(page, null); view('planner'); return;
    }
    if (hash === '/trips' && typeof mountTrips === 'function'){
      mountTrips(page); view('trips'); return;
    }
    if (hash === '/welcome' && typeof mountWelcome === 'function'){
      mountWelcome(page); view('account'); return;
    }
    if (hash === '/account' && typeof mountAccount === 'function'){
      mountAccount(page); view('account'); return;
    }
    /* ---- Italy ----
       Matched before #/map and #/state so that the longer Italian
       paths cannot be swallowed by a shorter pattern. */
    m = hash.match(/^\/italy\/place\/(.+)$/);
    if (m && typeof mountItPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof itPlaceGet === 'function' && itPlaceGet(pid)){
        mountItPlace(page, pid); view('italy'); return;
      }
    }
    m = hash.match(/^\/italy\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountItRegion === 'function'){
      mountItRegion(page, m[1].toUpperCase()); view('italy'); return;
    }
    if (hash === '/italy' && typeof mountItaly === 'function'){
      mountItaly(page); view('italy'); return;
    }

    /* ---- Costa Rica ----
       Same ordering rule as Italy: the longer paths are matched before
       the bare country route, and all three before #/map and #/state.
       The region pattern is anchored to exactly three letters so that
       "/costarica/place/..." cannot be caught by it. */
    m = hash.match(/^\/costarica\/place\/(.+)$/);
    if (m && typeof mountCrPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof crPlaceGet === 'function' && crPlaceGet(pid)){
        mountCrPlace(page, pid); view('costarica'); return;
      }
    }
    m = hash.match(/^\/costarica\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountCrRegion === 'function'){
      mountCrRegion(page, m[1].toUpperCase()); view('costarica'); return;
    }
    if (hash === '/costarica' && typeof mountCostaRica === 'function'){
      mountCostaRica(page); view('costarica'); return;
    }

    /* ---- India ---- */
    m = hash.match(/^\/india\/place\/(.+)$/);
    if (m && typeof mountInPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof inPlaceGet === 'function' && inPlaceGet(pid)){
        mountInPlace(page, pid); view('india'); return;
      }
    }
    m = hash.match(/^\/india\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountInRegion === 'function'){
      mountInRegion(page, m[1].toUpperCase()); view('india'); return;
    }
    if (hash === '/india' && typeof mountIndia === 'function'){
      mountIndia(page); view('india'); return;
    }

    /* ---- Japan ---- */
    m = hash.match(/^\/japan\/place\/(.+)$/);
    if (m && typeof mountJpPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof jpPlaceGet === 'function' && jpPlaceGet(pid)){
        mountJpPlace(page, pid); view('japan'); return;
      }
    }
    m = hash.match(/^\/japan\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountJpRegion === 'function'){
      mountJpRegion(page, m[1].toUpperCase()); view('japan'); return;
    }
    if (hash === '/japan' && typeof mountJapan === 'function'){
      mountJapan(page); view('japan'); return;
    }

    /* ---- Spain ---- */
    m = hash.match(/^\/spain\/place\/(.+)$/);
    if (m && typeof mountEsPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof esPlaceGet === 'function' && esPlaceGet(pid)){
        mountEsPlace(page, pid); view('spain'); return;
      }
    }
    m = hash.match(/^\/spain\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountEsRegion === 'function'){
      mountEsRegion(page, m[1].toUpperCase()); view('spain'); return;
    }
    if (hash === '/spain' && typeof mountSpain === 'function'){
      mountSpain(page); view('spain'); return;
    }

    /* ---- Egypt ---- */
    m = hash.match(/^\/egypt\/place\/(.+)$/);
    if (m && typeof mountEgPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof egPlaceGet === 'function' && egPlaceGet(pid)){
        mountEgPlace(page, pid); view('egypt'); return;
      }
    }
    m = hash.match(/^\/egypt\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountEgRegion === 'function'){
      mountEgRegion(page, m[1].toUpperCase()); view('egypt'); return;
    }
    if (hash === '/egypt' && typeof mountEgypt === 'function'){
      mountEgypt(page); view('egypt'); return;
    }

    /* ---- Iceland ---- */
    m = hash.match(/^\/iceland\/place\/(.+)$/);
    if (m && typeof mountIsPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof isPlaceGet === 'function' && isPlaceGet(pid)){
        mountIsPlace(page, pid); view('iceland'); return;
      }
    }
    m = hash.match(/^\/iceland\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountIsRegion === 'function'){
      mountIsRegion(page, m[1].toUpperCase()); view('iceland'); return;
    }
    if (hash === '/iceland' && typeof mountIceland === 'function'){
      mountIceland(page); view('iceland'); return;
    }

    /* ---- Mexico ---- */
    m = hash.match(/^\/mexico\/place\/(.+)$/);
    if (m && typeof mountMxPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof mxPlaceGet === 'function' && mxPlaceGet(pid)){
        mountMxPlace(page, pid); view('mexico'); return;
      }
    }
    m = hash.match(/^\/mexico\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountMxRegion === 'function'){
      mountMxRegion(page, m[1].toUpperCase()); view('mexico'); return;
    }
    if (hash === '/mexico' && typeof mountMexico === 'function'){
      mountMexico(page); view('mexico'); return;
    }

    /* ---- Peru ---- */
    m = hash.match(/^\/peru\/place\/(.+)$/);
    if (m && typeof mountPePlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof pePlaceGet === 'function' && pePlaceGet(pid)){
        mountPePlace(page, pid); view('peru'); return;
      }
    }
    m = hash.match(/^\/peru\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountPeRegion === 'function'){
      mountPeRegion(page, m[1].toUpperCase()); view('peru'); return;
    }
    if (hash === '/peru' && typeof mountPeru === 'function'){
      mountPeru(page); view('peru'); return;
    }

    /* ---- France ---- */
    m = hash.match(/^\/france\/place\/(.+)$/);
    if (m && typeof mountFrPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof frPlaceGet === 'function' && frPlaceGet(pid)){
        mountFrPlace(page, pid); view('france'); return;
      }
    }
    m = hash.match(/^\/france\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountFrRegion === 'function'){
      mountFrRegion(page, m[1].toUpperCase()); view('france'); return;
    }
    if (hash === '/france' && typeof mountFrance === 'function'){
      mountFrance(page); view('france'); return;
    }

    /* ---- Portugal ---- */
    m = hash.match(/^\/portugal\/place\/(.+)$/);
    if (m && typeof mountPtPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof ptPlaceGet === 'function' && ptPlaceGet(pid)){
        mountPtPlace(page, pid); view('portugal'); return;
      }
    }
    m = hash.match(/^\/portugal\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountPtRegion === 'function'){
      mountPtRegion(page, m[1].toUpperCase()); view('portugal'); return;
    }
    if (hash === '/portugal' && typeof mountPortugal === 'function'){
      mountPortugal(page); view('portugal'); return;
    }

    /* ---- Morocco ---- */
    m = hash.match(/^\/morocco\/place\/(.+)$/);
    if (m && typeof mountMaPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof maPlaceGet === 'function' && maPlaceGet(pid)){
        mountMaPlace(page, pid); view('morocco'); return;
      }
    }
    m = hash.match(/^\/morocco\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountMaRegion === 'function'){
      mountMaRegion(page, m[1].toUpperCase()); view('morocco'); return;
    }
    if (hash === '/morocco' && typeof mountMorocco === 'function'){
      mountMorocco(page); view('morocco'); return;
    }

    /* ---- Thailand ---- */
    m = hash.match(/^\/thailand\/place\/(.+)$/);
    if (m && typeof mountThPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof thPlaceGet === 'function' && thPlaceGet(pid)){
        mountThPlace(page, pid); view('thailand'); return;
      }
    }
    m = hash.match(/^\/thailand\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountThRegion === 'function'){
      mountThRegion(page, m[1].toUpperCase()); view('thailand'); return;
    }
    if (hash === '/thailand' && typeof mountThailand === 'function'){
      mountThailand(page); view('thailand'); return;
    }

    /* ---- Vietnam ---- */
    m = hash.match(/^\/vietnam\/place\/(.+)$/);
    if (m && typeof mountVnPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof vnPlaceGet === 'function' && vnPlaceGet(pid)){
        mountVnPlace(page, pid); view('vietnam'); return;
      }
    }
    m = hash.match(/^\/vietnam\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountVnRegion === 'function'){
      mountVnRegion(page, m[1].toUpperCase()); view('vietnam'); return;
    }
    if (hash === '/vietnam' && typeof mountVietnam === 'function'){
      mountVietnam(page); view('vietnam'); return;
    }

    /* ---- Korea ---- */
    m = hash.match(/^\/korea\/place\/(.+)$/);
    if (m && typeof mountKrPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof krPlaceGet === 'function' && krPlaceGet(pid)){
        mountKrPlace(page, pid); view('korea'); return;
      }
    }
    m = hash.match(/^\/korea\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountKrRegion === 'function'){
      mountKrRegion(page, m[1].toUpperCase()); view('korea'); return;
    }
    if (hash === '/korea' && typeof mountKorea === 'function'){
      mountKorea(page); view('korea'); return;
    }

    /* ---- Turkey ---- */
    m = hash.match(/^\/turkey\/place\/(.+)$/);
    if (m && typeof mountTrPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof trPlaceGet === 'function' && trPlaceGet(pid)){
        mountTrPlace(page, pid); view('turkey'); return;
      }
    }
    m = hash.match(/^\/turkey\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountTrRegion === 'function'){
      mountTrRegion(page, m[1].toUpperCase()); view('turkey'); return;
    }
    if (hash === '/turkey' && typeof mountTurkey === 'function'){
      mountTurkey(page); view('turkey'); return;
    }

    /* ---- Indonesia ---- */
    m = hash.match(/^\/indonesia\/place\/(.+)$/);
    if (m && typeof mountIdPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof idPlaceGet === 'function' && idPlaceGet(pid)){
        mountIdPlace(page, pid); view('indonesia'); return;
      }
    }
    m = hash.match(/^\/indonesia\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountIdRegion === 'function'){
      mountIdRegion(page, m[1].toUpperCase()); view('indonesia'); return;
    }
    if (hash === '/indonesia' && typeof mountIndonesia === 'function'){
      mountIndonesia(page); view('indonesia'); return;
    }

    /* ---- China ---- */
    m = hash.match(/^\/china\/place\/(.+)$/);
    if (m && typeof mountCnPlace === 'function'){
      const pid = decodeURIComponent(m[1]);
      if (typeof cnPlaceGet === 'function' && cnPlaceGet(pid)){
        mountCnPlace(page, pid); view('china'); return;
      }
    }
    m = hash.match(/^\/china\/region\/([A-Za-z]{3})$/);
    if (m && typeof mountCnRegion === 'function'){
      mountCnRegion(page, m[1].toUpperCase()); view('china'); return;
    }
    if (hash === '/china' && typeof mountChina === 'function'){
      mountChina(page); view('china'); return;
    }

    if (hash === '/world' && typeof mountWorld === 'function'){
      mountWorld(page); view('world'); return;
    }

    if (hash === '/map' && typeof mountMapPage === 'function'){
      mountMapPage(page); view('map'); return;
    }
    m = hash.match(/^\/state\/([A-Za-z]{2})$/);
    if (m && typeof mountState === 'function'){
      mountState(page, m[1].toUpperCase()); view('map'); return;
    }

    view('home');
  }

  window.addEventListener('hashchange', route);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', route);
  else route();
})();
