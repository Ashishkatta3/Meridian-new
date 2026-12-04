/* ===========================================================
   THE ATLAS REGISTRY

   Twelve countries plus the United States grew up as twelve
   separate islands: each one has its own place table, its own
   accessor, its own region names and its own route. That was the
   right call while they were being built one at a time, but it
   left the search box, the planner and the trip list able to see
   the United States and nothing else.

   This is the one place that knows about all of them. Everything
   that wants to work across the whole atlas (search, the planner,
   trips, the world page) goes through here instead of naming
   thirteen sets of globals itself.

   The trick that makes it cheap: a place id always begins with its
   own region code, and no region code is claimed by two countries.
   277 codes, checked. So the country of "CDX-centro-historico" is
   a lookup on "CDX", not a scan of two and a half thousand places.

   atlasPlaceGet(id)     a place from any country, plus cc and href
   atlasCountryOf(id)    which country an id belongs to
   atlasAllIds()         every place id in the atlas
   atlasRegionName(code) the region's name, whichever country it is in
   atlasByContinent()    countries grouped, for the world page

   Load order: after every *.places.js file, before search.js.
   =========================================================== */

/* Reading a global that may not have loaded. A `const` at the top
   level of a classic script is NOT a property of window, so the
   usual window['NAME'] probe cannot see PLACE_IDS or MX_REGIONS at
   all; a direct reference in a closure can, and the try/catch
   covers both "not declared" and "declared but not yet run". */
function atRef(fn, fallback){
  try { const v = fn(); return v === undefined ? fallback : v; }
  catch(e){ return fallback; }
}

/* One row per country. `slug` is the route prefix: the United
   States has none because it is the atlas's own home ground and
   its places sit at #/place/<id>, while every other country keeps
   its places under #/<slug>/place/<id>. */
const ATLAS_COUNTRIES = [
  { cc: 'US', name: 'United States', continent: 'North America', slug: '',
    ids:    () => atRef(() => PLACE_IDS, []),
    get:    id => atRef(() => placeGet(id), null),
    region: c  => atRef(() => stateName(c), c),
    kind:   k  => k,
    /* The United States files the region table under a different
       name and calls them states, which is the one irregularity
       in the thirteen. */
    regions: () => atRef(() => STATE_NAME, {}) },

  { cc: 'IT', name: 'Italy', continent: 'Europe', slug: 'italy',
    ids: () => atRef(() => IT_PLACE_IDS, []), get: id => atRef(() => itPlaceGet(id), null),
    region: c => atRef(() => itRegionName(c), c), kind: k => atRef(() => itKindLabel(k), k),
    regions: () => atRef(() => IT_REGIONS, {}) },

  { cc: 'ES', name: 'Spain', continent: 'Europe', slug: 'spain',
    ids: () => atRef(() => ES_PLACE_IDS, []), get: id => atRef(() => esPlaceGet(id), null),
    region: c => atRef(() => esRegionName(c), c), kind: k => atRef(() => esKindLabel(k), k),
    regions: () => atRef(() => ES_REGIONS, {}) },

  { cc: 'FR', name: 'France', continent: 'Europe', slug: 'france',
    ids: () => atRef(() => FR_PLACE_IDS, []), get: id => atRef(() => frPlaceGet(id), null),
    region: c => atRef(() => frRegionName(c), c), kind: k => atRef(() => frKindLabel(k), k),
    regions: () => atRef(() => FR_REGIONS, {}) },

  { cc: 'PT', name: 'Portugal', continent: 'Europe', slug: 'portugal',
    ids: () => atRef(() => PT_PLACE_IDS, []), get: id => atRef(() => ptPlaceGet(id), null),
    region: c => atRef(() => ptRegionName(c), c), kind: k => atRef(() => ptKindLabel(k), k),
    regions: () => atRef(() => PT_REGIONS, {}) },

  { cc: 'IS', name: 'Iceland', continent: 'Europe', slug: 'iceland',
    ids: () => atRef(() => IS_PLACE_IDS, []), get: id => atRef(() => isPlaceGet(id), null),
    region: c => atRef(() => isRegionName(c), c), kind: k => atRef(() => isKindLabel(k), k),
    regions: () => atRef(() => IS_REGIONS, {}) },

  { cc: 'MX', name: 'Mexico', continent: 'North America', slug: 'mexico',
    ids: () => atRef(() => MX_PLACE_IDS, []), get: id => atRef(() => mxPlaceGet(id), null),
    region: c => atRef(() => mxRegionName(c), c), kind: k => atRef(() => mxKindLabel(k), k),
    regions: () => atRef(() => MX_REGIONS, {}) },

  { cc: 'CR', name: 'Costa Rica', continent: 'North America', slug: 'costarica',
    ids: () => atRef(() => CR_PLACE_IDS, []), get: id => atRef(() => crPlaceGet(id), null),
    region: c => atRef(() => crRegionName(c), c), kind: k => atRef(() => crKindLabel(k), k),
    regions: () => atRef(() => CR_REGIONS, {}) },

  { cc: 'PE', name: 'Peru', continent: 'South America', slug: 'peru',
    ids: () => atRef(() => PE_PLACE_IDS, []), get: id => atRef(() => pePlaceGet(id), null),
    region: c => atRef(() => peRegionName(c), c), kind: k => atRef(() => peKindLabel(k), k),
    regions: () => atRef(() => PE_REGIONS, {}) },

  { cc: 'MA', name: 'Morocco', continent: 'Africa', slug: 'morocco',
    ids: () => atRef(() => MA_PLACE_IDS, []), get: id => atRef(() => maPlaceGet(id), null),
    region: c => atRef(() => maRegionName(c), c), kind: k => atRef(() => maKindLabel(k), k),
    regions: () => atRef(() => MA_REGIONS, {}) },

  /* Egypt sits across the Suez, with Sinai on the Asian side.
     Filed under Africa, which is where the country is normally
     counted and where a traveller would look for it. */
  { cc: 'EG', name: 'Egypt', continent: 'Africa', slug: 'egypt',
    ids: () => atRef(() => EG_PLACE_IDS, []), get: id => atRef(() => egPlaceGet(id), null),
    region: c => atRef(() => egRegionName(c), c), kind: k => atRef(() => egKindLabel(k), k),
    regions: () => atRef(() => EG_REGIONS, {}) },

  { cc: 'IN', name: 'India', continent: 'Asia', slug: 'india',
    ids: () => atRef(() => IN_PLACE_IDS, []), get: id => atRef(() => inPlaceGet(id), null),
    region: c => atRef(() => inRegionName(c), c), kind: k => atRef(() => inKindLabel(k), k),
    regions: () => atRef(() => IN_REGIONS, {}) },

  { cc: 'JP', name: 'Japan', continent: 'Asia', slug: 'japan',
    ids: () => atRef(() => JP_PLACE_IDS, []), get: id => atRef(() => jpPlaceGet(id), null),
    region: c => atRef(() => jpRegionName(c), c), kind: k => atRef(() => jpKindLabel(k), k),
    regions: () => atRef(() => JP_REGIONS, {}) },

  { cc: 'KR', name: 'South Korea', continent: 'Asia', slug: 'korea',
    ids: () => atRef(() => KR_PLACE_IDS, []), get: id => atRef(() => krPlaceGet(id), null),
    region: c => atRef(() => krRegionName(c), c), kind: k => atRef(() => krKindLabel(k), k),
    regions: () => atRef(() => KR_REGIONS, {}) },

  { cc: 'TH', name: 'Thailand', continent: 'Asia', slug: 'thailand',
    ids: () => atRef(() => TH_PLACE_IDS, []), get: id => atRef(() => thPlaceGet(id), null),
    region: c => atRef(() => thRegionName(c), c), kind: k => atRef(() => thKindLabel(k), k),
    regions: () => atRef(() => TH_REGIONS, {}) },

  { cc: 'VN', name: 'Vietnam', continent: 'Asia', slug: 'vietnam',
    ids: () => atRef(() => VN_PLACE_IDS, []), get: id => atRef(() => vnPlaceGet(id), null),
    region: c => atRef(() => vnRegionName(c), c), kind: k => atRef(() => vnKindLabel(k), k),
    regions: () => atRef(() => VN_REGIONS, {}) },

  { cc: 'CN', name: 'China', continent: 'Asia', slug: 'china',
    ids: () => atRef(() => CN_PLACE_IDS, []), get: id => atRef(() => cnPlaceGet(id), null),
    region: c => atRef(() => cnRegionName(c), c), kind: k => atRef(() => cnKindLabel(k), k),
    regions: () => atRef(() => CN_REGIONS, {}) },

  { cc: 'ID', name: 'Indonesia', continent: 'Asia', slug: 'indonesia',
    ids: () => atRef(() => ID_PLACE_IDS, []), get: id => atRef(() => idPlaceGet(id), null),
    region: c => atRef(() => idRegionName(c), c), kind: k => atRef(() => idKindLabel(k), k),
    regions: () => atRef(() => ID_REGIONS, {}) },

  { cc: 'TR', name: 'Turkey', continent: 'Asia', slug: 'turkey',
    ids: () => atRef(() => TR_PLACE_IDS, []), get: id => atRef(() => trPlaceGet(id), null),
    region: c => atRef(() => trRegionName(c), c), kind: k => atRef(() => trKindLabel(k), k),
    regions: () => atRef(() => TR_REGIONS, {}) },
];

/* The order continents appear in on the world page. Alphabetical
   would put Africa first and North America in the middle, which
   reads as arbitrary; this runs west to east, the way an atlas
   does, so a reader moving down the page is moving round the
   globe rather than through a filing cabinet. */
const ATLAS_CONTINENT_ORDER = ['North America', 'South America', 'Europe', 'Africa', 'Asia', 'Oceania'];

const ATLAS_BY_CC = (function(){
  const m = {};
  ATLAS_COUNTRIES.forEach(c => { m[c.cc] = c; });
  return m;
})();

function atlasCountry(cc){ return ATLAS_BY_CC[cc] || null; }

/* A country counts as loaded when its place table actually arrived.
   Everything below works off this rather than off the registry, so
   a page that ships without, say, Japan's data still works and
   simply has no Japan in it. */
function atlasLoaded(){
  return ATLAS_COUNTRIES.filter(c => c.ids().length > 0);
}

/* ---------- region code -> country ----------

   Built once, lazily, on first use. Reading the region out of each
   packed record would mean touching all 2,481 of them; reading the
   region TABLES instead is 277 keys, and every place id is
   prefixed by a code that appears in its country's table. The
   fallback scan is there for a country whose table were ever to
   fall out of step with its places. */
let ATLAS_OWNER = null;

function atlasOwners(){
  if (ATLAS_OWNER) return ATLAS_OWNER;
  const owner = {};
  let incomplete = false;
  atlasLoaded().forEach(c => {
    const regions = c.regions() || {};
    /* A country with places but no region table has not finished
       loading: the United States keeps its STATE_NAME in
       core/geo.js, which is a later script tag than this file, so
       an early caller can catch it halfway. Build the table anyway
       so the call is answered, but do not CACHE a half-built one,
       or every American place id is unresolvable for the rest of
       the session. */
    if (!Object.keys(regions).length) incomplete = true;
    Object.keys(regions).forEach(code => {
      if (!owner[code]) owner[code] = c.cc;
    });
  });
  if (!incomplete) ATLAS_OWNER = owner;
  return owner;
}

/* A place id is "<REGION>-<slug>", and a stop id may carry a spot
   index ("#3"), a repeat marker ("@2") or be a custom pin ("x:…").
   Reduce all of those to the bare place id first. */
function atlasBaseId(id){
  let s = String(id || '');
  if (s.slice(0, 2) === 'x:') return '';
  const at = s.indexOf('@'); if (at !== -1) s = s.slice(0, at);
  const hash = s.indexOf('#'); if (hash !== -1) s = s.slice(0, hash);
  return s;
}

function atlasCC(id){
  const base = atlasBaseId(id);
  if (!base) return '';
  const dash = base.indexOf('-');
  if (dash === -1) return '';
  const cc = atlasOwners()[base.slice(0, dash)];
  if (cc) return cc;
  /* Last resort: ask each country whether the id is one of its own.
     Only reached if a region table is missing a code its places
     use, which the test suite forbids, so this should never run. */
  const hit = atlasLoaded().find(c => c.get(base));
  return hit ? hit.cc : '';
}

function atlasCountryOf(id){ return atlasCountry(atlasCC(id)); }

/* ---------- places ----------

   One accessor over the whole atlas. The extra fields are the ones
   a cross-country caller needs and a single-country page already
   knew from context: which country this is, what its region is
   called in words, and where the page lives. */
function atlasDecorate(c, base, p){
  return Object.assign({}, p, {
    cc: c.cc,
    country: c.name,
    continent: c.continent,
    regionName: c.region(p.abbr),
    kindLabel: c.kind(p.kind),
    href: c.slug ? '#/' + c.slug + '/place/' + base : '#/place/' + base
  });
}

function atlasPlaceGet(id){
  const base = atlasBaseId(id);
  if (!base) return null;
  const c = atlasCountryOf(base);
  if (!c) return null;
  const p = c.get(base);
  return p ? atlasDecorate(c, base, p) : null;
}

/* Everywhere EXCEPT the United States.

   placeGet() in data/places.js calls this when it does not
   recognise an id, which is what lets the sixty-odd call sites
   written against the American atlas (the planner's internals, the
   day sheet, the photo painter, the offline cache) carry a Kyoto or
   an Oaxaca without each one being rewritten.

   That makes the two functions mutually recursive, so this one must
   never call back: an id whose region code belongs to the United
   States is refused here rather than handed to placeGet, which is
   where it has just come from. */
function atlasForeignPlaceGet(id){
  const base = atlasBaseId(id);
  if (!base) return null;
  const c = atlasCountryOf(base);
  if (!c || c.cc === 'US') return null;
  const p = c.get(base);
  return p ? atlasDecorate(c, base, p) : null;
}

function atlasPlaceHref(id){
  const base = atlasBaseId(id);
  const c = atlasCountryOf(base);
  if (!c) return '#/place/' + base;
  return c.slug ? '#/' + c.slug + '/place/' + base : '#/place/' + base;
}

function atlasRegionHref(abbr){
  const c = atlasCountry(atlasOwners()[abbr] || '');
  if (!c) return '#/map';
  return c.slug ? '#/' + c.slug + '/' + abbr : '#/state/' + abbr;
}

function atlasCountryHref(cc){
  const c = atlasCountry(cc);
  if (!c) return '#/world';
  return c.slug ? '#/' + c.slug : '#/map';
}

/* The name of a region, without the caller having to know which
   country it is in. */
function atlasRegionName(abbr){
  const c = atlasCountry(atlasOwners()[abbr] || '');
  return c ? c.region(abbr) : abbr;
}

/* Every place id in the atlas. Cached: search builds its index off
   this and the list does not change within a session. */
let ATLAS_ALL_IDS = null;
function atlasAllIds(){
  if (ATLAS_ALL_IDS) return ATLAS_ALL_IDS;
  const out = [];
  atlasLoaded().forEach(c => { c.ids().forEach(id => out.push(id)); });
  ATLAS_ALL_IDS = out;
  return out;
}

/* Everywhere except the United States, which several callers want
   separately because the US has its own long-standing paths. */
function atlasForeignIds(){
  return atlasAllIds().filter(id => atlasCC(id) !== 'US');
}

function atlasCountryPlaces(cc){
  const c = atlasCountry(cc);
  return c ? c.ids().slice() : [];
}

/* ---------- the world page ---------- */

function atlasByContinent(opts){
  const o = opts || {};
  const groups = {};
  atlasLoaded().forEach(c => {
    if (o.skipUS && c.cc === 'US') return;
    (groups[c.continent] = groups[c.continent] || []).push(c);
  });
  return ATLAS_CONTINENT_ORDER
    .filter(name => groups[name])
    .map(name => ({
      continent: name,
      countries: groups[name].slice().sort((a, b) => a.name.localeCompare(b.name))
    }));
}

/* How many places a country has, and how many of them are marked.
   The world page shows this under each country so the been/want
   buttons are not the only thing on the card. */
function atlasCountryStats(cc){
  const ids = atlasCountryPlaces(cc);
  let been = 0, want = 0;
  if (typeof markOf === 'function'){
    ids.forEach(id => {
      const m = markOf(id);
      if (m === 'been') been++; else if (m === 'want') want++;
    });
  }
  const c = atlasCountry(cc);
  return { places: ids.length, regions: Object.keys((c && c.regions()) || {}).length,
           been: been, want: want };
}

/* ---------- been and want on a whole country ----------

   The place marks are keyed by place id, and a country is not a
   place, so a country mark is stored under a key no place can
   have: "c:MX". That keeps it in the same store, so it rides the
   same cloud sync and the same offline copy as everything else,
   with no second table to keep in step.

   markCounts() and markedIds() in state.js skip these keys, so the
   atlas counters stay counts of places. */
function atlasCountryMarkId(cc){ return 'c:' + cc; }

function countryMarkOf(cc){
  return typeof markOf === 'function' ? markOf(atlasCountryMarkId(cc)) : '';
}

function setCountryMark(cc, value){
  if (typeof setMark === 'function') setMark(atlasCountryMarkId(cc), value);
}

/* been -> want -> unmarked -> been, the same cycle as a place */
function cycleCountryMark(cc){
  const now = countryMarkOf(cc);
  setCountryMark(cc, now === 'been' ? 'want' : now === 'want' ? '' : 'been');
  return countryMarkOf(cc);
}

function countryMarkCounts(){
  let been = 0, want = 0;
  atlasLoaded().forEach(c => {
    const m = countryMarkOf(c.cc);
    if (m === 'been') been++; else if (m === 'want') want++;
  });
  return { been: been, want: want, countries: atlasLoaded().length };
}
