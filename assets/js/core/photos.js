/* ===========================================================
   PHOTOS

   One picture per place, fetched by the browser from Wikipedia when
   the place is actually shown.

   Why this way rather than storing images:

     - It is free and needs no API key, so nothing secret ships in the
       page and nothing can be scraped out of it.
     - Wikipedia's REST API sends CORS headers, so a plain fetch from
       the page works. Most image APIs do not allow that.
     - The licence is clean. Google's terms forbid storing their place
       photos at all; Wikipedia's are reusable with attribution, which
       is why every caption links back to the article.
     - Nothing is downloaded at build time, so the atlas can grow
       without anyone hand-collecting a thousand images.

   The cost is that some places have no article photo. That is handled
   by falling back to a drawn placeholder rather than a broken image.

   The summary also carries a one-line description, which is used for
   places whose blurb has not been written yet.
   =========================================================== */

const PHOTO_API = 'https://en.wikipedia.org/api/rest_v1/page/summary/';
const PHOTO_MEM = {};                 // id -> result, for this page view

const STATE_FULL = {
  AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',
  CT:'Connecticut',DE:'Delaware',DC:'Washington, D.C.',FL:'Florida',GA:'Georgia',
  HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',
  LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',
  MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',
  NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',
  OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',
  SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',
  VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'
};

/* Which article titles to try, and in what order.

   A city usually needs its state to be unambiguous ("Portland, Oregon"),
   while a park almost never does — "Yosemite National Park, California"
   is not an article. So the order flips depending on what the place is. */
/* Names that belong to more than one place in the atlas.

   Eight of them do: two Portlands, two Charlestons, two Kansas
   Citys, and a Garden of the Gods in both Colorado and Illinois.
   For those the bare name is whichever one Wikipedia considers
   primary, which is exactly how the Illinois page ended up showing
   Colorado's red rocks.

   Worked out once from the atlas rather than hardcoded, so adding a
   second Springfield later fixes itself. */
let SHARED_NAMES = null;
function nameIsShared(name){
  if (!SHARED_NAMES){
    SHARED_NAMES = {};
    const seen = {};
    try {
      Object.keys(PLACES).forEach(id => {
        const n = (PLACES[id][0] || '').toLowerCase();
        if (seen[n]) SHARED_NAMES[n] = 1; else seen[n] = 1;
      });
    } catch(e){}
  }
  return !!SHARED_NAMES[(name || '').toLowerCase()];
}

/* Italy disambiguates the other way round.

   A US city almost always needs its state — bare "Portland" is a
   disambiguation page — so the US branch asks for "Portland, Oregon"
   first. Italian places are usually the primary topic for their own
   name: "Positano", "Matera" and "Alberobello" all go straight to the
   right article, and "Positano, Campania" is not an article at all.

   So Italy tries the bare name first, and the genuine exceptions —
   the ones filed under an English name like "Phlegraean Fields" or a
   qualified one like "Ragusa, Sicily" — are listed in IT_WIKI rather
   than guessed at. Guessing is what put Colorado's red rocks on the
   Illinois page. */
function photoTitlesIT(place){
  const n = place.name;
  const out = [];
  /* An override goes FIRST, not INSTEAD. Wikipedia titles are
     case-sensitive past the first letter, so one wrong capital in the
     list would otherwise mean that place silently never gets a
     photograph, with no second chance. */
  try {
    if (typeof IT_WIKI !== 'undefined' && IT_WIKI[place.id]) out.push(IT_WIKI[place.id]);
  } catch(e){}
  out.push(n);
  try {
    if (typeof IT_REGIONS !== 'undefined' && IT_REGIONS[place.abbr])
      out.push(n + ', ' + IT_REGIONS[place.abbr][0]);
  } catch(e){}
  out.push(n + ', Italy', n + ' (Italy)');
  /* An override often equals one of the generated candidates, and
     asking Wikipedia the same question twice just doubles the wait
     before the real fallback is reached. */
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* Costa Rica, where the name collisions are worse than Italy's.

   Three things differ from the Italian resolver. The display name is
   not always a title: two beaches really are called Playa Hermosa, so
   the atlas disambiguates them for the reader — "Playa Hermosa (Jacó)"
   — and that parenthetical is ours, not Wikipedia's, so it comes off
   before the name is used as a lookup. Protected areas are filed
   under their full title far more often than Italian ones ("Carara
   National Park", not "Carara"). And a beach is usually filed with
   its Playa prefix even when everyone drops it in speech. */
function photoTitlesCR(place){
  const n = String(place.name || '').replace(/\s*\([^)]*\)\s*$/, '').trim();
  const out = [];
  /* An override goes FIRST, not INSTEAD — same reason as Italy: one
     wrong capital in the list would otherwise mean that place never
     gets a photograph at all, with no second chance. */
  try {
    if (typeof CR_WIKI !== 'undefined' && CR_WIKI[place.id]) out.push(CR_WIKI[place.id]);
  } catch(e){}
  out.push(n);
  if (place.kind === 'np'      && !/National Park$/.test(n)) out.push(n + ' National Park');
  if (place.kind === 'volcano' && !/Volcano/.test(n))
    out.push(n + ' Volcano', n + ' Volcano National Park');
  if (place.kind === 'refuge'  && !/Refuge$/.test(n))  out.push(n + ' Wildlife Refuge');
  if (place.kind === 'reserve' && !/Reserve$/.test(n)) out.push(n + ' Biological Reserve');
  if (place.kind === 'beach'   && !/^Playa /.test(n))  out.push('Playa ' + n);
  out.push(n + ', Costa Rica', n + ' (Costa Rica)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* India, where the atlas name and the article title part company more
   often than anywhere else in this project.

   Three things this resolver does that the others do not. Several
   entries deliberately pair two places on one card — "Belur &
   Halebidu", "Mathura & Vrindavan" — which helps a reader and is not
   a title, so each half is offered separately. The better-known name
   is often the one in brackets, not the one outside it: a picture of
   "Alappuzha (Alleppey)" is far more likely to be filed under
   Alleppey, so both are tried. And protected areas are almost always
   filed under a full title, which is generated from the kind rather
   than listed one park at a time. */
function photoTitlesIN(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof IN_WIKI !== 'undefined' && IN_WIKI[place.id]) out.push(IN_WIKI[place.id]);
  } catch(e){}

  /* "Alappuzha (Alleppey)" -> both halves, outer name first */
  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  /* "Belur & Halebidu" -> each on its own; "the" dropped from
     "Kasol & the Parvati Valley" */
  const parts = bare.split(/\s*&\s*/).map(s => s.replace(/^the\s+/i, '').trim());
  parts.forEach(s => s && out.push(s));
  if (alt) out.push(alt);

  const n = parts[0] || bare;
  if (place.kind === 'np'        && !/National Park$/.test(n)) out.push(n + ' National Park');
  if (place.kind === 'sanctuary' && !/Sanctuary$/.test(n))     out.push(n + ' Wildlife Sanctuary');
  if (place.kind === 'temple'    && !/Temple$/.test(n))        out.push(n + ' Temple');
  if (place.kind === 'fort'      && !/Fort$/.test(n))          out.push(n + ' Fort');
  if (place.kind === 'monastery' && !/Monastery$/.test(n))     out.push(n + ' Monastery');
  if (place.kind === 'cave'      && !/Caves$/.test(n))         out.push(n + ' Caves');
  if (place.kind === 'falls'     && !/Falls$/.test(n))         out.push(n + ' Falls');
  if (place.kind === 'palace'    && !/Palace$/.test(n))        out.push(n + ' Palace');

  try {
    if (typeof IN_REGIONS !== 'undefined' && IN_REGIONS[place.abbr])
      out.push(n + ', ' + IN_REGIONS[place.abbr][0]);
  } catch(e){}
  out.push(n + ', India', n + ' (India)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* Japan. The naming quirks that matter for a Wikipedia lookup:

     - "Kiyomizu-dera" is already the article title, so appending
       "Temple" produces a miss rather than a hit
     - several places here are a pair joined by "&" ("Furano & Biei"),
       and the article is under one half
     - "Naha & Shuri" style names where the second half is the
       actual monument
     - a romanised name with a macron in the article title is not
       something this data carries, so the plain spelling is tried
       first and the region-qualified form after
*/
function photoTitlesJP(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof JP_WIKI !== 'undefined' && JP_WIKI[place.id]) out.push(JP_WIKI[place.id]);
  } catch(e){}

  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  const parts = bare.split(/\s*&\s*/).map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));
  if (alt) out.push(alt);

  const n = parts[0] || bare;

  /* Only add a suffix when the name does not already carry one in
     either language. "-ji", "-dera" and "-in" are temples; "-jinja",
     "-taisha" and "-gu" are shrines; "-jo" is a castle. */
  const isTemple = /(-ji|-dera|-in|temple)$/i.test(n);
  const isShrine = /(-jinja|-taisha|-gu|jingu|shrine)$/i.test(n);
  const isCastle = /(-jo|castle)$/i.test(n);

  if (place.kind === 'temple'   && !isTemple) out.push(n + ' Temple');
  if (place.kind === 'shrine'   && !isShrine) out.push(n + ' Shrine');
  if (place.kind === 'castle'   && !isCastle) out.push(n + ' Castle');
  if (place.kind === 'onsen'    && !/onsen$/i.test(n))    out.push(n + ' Onsen');
  if (place.kind === 'np'       && !/National Park$/i.test(n)) out.push(n + ' National Park');
  if (place.kind === 'falls'    && !/falls$/i.test(n))    out.push(n + ' Falls');
  if (place.kind === 'island'   && !/island/i.test(n))    out.push(n + ' Island');
  if (place.kind === 'mountain' && !/^mount|yama$|dake$/i.test(n)) out.push('Mount ' + n);
  if (place.kind === 'volcano'  && !/^mount/i.test(n))    out.push('Mount ' + n);
  if (place.kind === 'garden'   && !/garden/i.test(n))    out.push(n + ' Garden');
  if (place.kind === 'gorge'    && !/gorge|valley/i.test(n)) out.push(n + ' Gorge');

  try {
    if (typeof JP_REGIONS !== 'undefined' && JP_REGIONS[place.abbr])
      out.push(n + ', ' + JP_REGIONS[place.abbr][0]);
  } catch(e){}
  out.push(n + ', Japan', n + ' (Japan)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* Spain. The display name often carries a disambiguator this atlas
   added for the reader ("Nerja & Frigiliana"), an ampersand joining
   two places, or a regional-language form. Wikipedia files Spanish
   places under a mix of Spanish, Catalan, Basque and Galician
   titles, which is why the override map carries most of the load
   and the generated fallbacks are deliberately generous. */
function photoTitlesES(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof ES_WIKI !== 'undefined' && ES_WIKI[place.id]) out.push(ES_WIKI[place.id]);
  } catch(e){}

  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  /* "Úbeda & Baeza" is two towns; either article will do. */
  const parts = bare.split(/\s*&\s*/).map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));
  if (alt) out.push(alt);

  const n = parts[0] || bare;
  if (place.kind === 'np'        && !/National Park$/i.test(n)) out.push(n + ' National Park');
  if (place.kind === 'park'      && !/Park$/i.test(n))          out.push(n + ' Natural Park');
  if (place.kind === 'cathedral' && !/Cathedral/i.test(n))      out.push(n + ' Cathedral');
  if (place.kind === 'castle'    && !/Castle|Alc[áa]zar/i.test(n)) out.push('Castle of ' + n);
  if (place.kind === 'monastery' && !/Monastery/i.test(n))      out.push('Monastery of ' + n);
  if (place.kind === 'sierra'    && !/^Sierra/i.test(n))        out.push('Sierra de ' + n);
  if (place.kind === 'beach'     && !/^Playa|Beach/i.test(n))   out.push('Playa de ' + n);
  if (place.kind === 'island'    && !/island|isla/i.test(n))    out.push(n + ' island');
  if (place.kind === 'cave'      && !/cave|cueva/i.test(n))     out.push('Cave of ' + n);

  try {
    if (typeof ES_REGIONS !== 'undefined' && ES_REGIONS[place.abbr])
      out.push(n + ', ' + ES_REGIONS[place.abbr][0]);
  } catch(e){}
  out.push(n + ', Spain', n + ' (Spain)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* Egypt. Transliteration is the whole problem here: el- and al-,
   hyphens, and the English name sitting beside the Arabic one. The
   override map carries nearly every entry, and the generated
   fallbacks mostly exist so that a new place added later still gets
   a picture before anybody writes its override. */
function photoTitlesEG(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof EG_WIKI !== 'undefined' && EG_WIKI[place.id]) out.push(EG_WIKI[place.id]);
  } catch(e){}

  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  const parts = bare.split(/\s*&\s*/).map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));
  if (alt) out.push(alt);

  const n = parts[0] || bare;
  /* el- and al- are the same prefix romanised two ways, and
     Wikipedia is not consistent about which it files under. */
  if (/\bel-/i.test(n))  out.push(n.replace(/\bel-/gi, 'al-'));
  if (/\bal-/i.test(n))  out.push(n.replace(/\bal-/gi, 'el-'));

  if (place.kind === 'temple'    && !/Temple/i.test(n))    out.push('Temple of ' + n);
  if (place.kind === 'pyramid'   && !/Pyramid/i.test(n))   out.push('Pyramid of ' + n);
  if (place.kind === 'monastery' && !/Monastery/i.test(n)) out.push('Monastery of ' + n);
  if (place.kind === 'oasis'     && !/Oasis/i.test(n))     out.push(n + ' Oasis');
  if (place.kind === 'desert'    && !/Desert/i.test(n))    out.push(n + ' Desert');
  if (place.kind === 'island'    && !/island/i.test(n))    out.push(n + ' Island');
  if (place.kind === 'mosque'    && !/Mosque/i.test(n))    out.push('Mosque of ' + n);

  out.push(n + ', Egypt', n + ' (Egypt)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* Iceland. Almost every name has at least one character outside
   ASCII, and the three that matter are þ, ð and the accented
   vowels. Wikipedia keeps the Icelandic spelling as the article
   title, so the override map is mostly there for the handful of
   English-titled articles and for places this atlas groups under a
   name of its own. A transliterated fallback is generated so that a
   reader whose keyboard produced "Thingvellir" still gets a photo. */
function photoTitlesIS(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof IS_WIKI !== 'undefined' && IS_WIKI[place.id]) out.push(IS_WIKI[place.id]);
  } catch(e){}

  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  const parts = bare.split(/\s*&\s*/).map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));
  if (alt) out.push(alt);

  const n = parts[0] || bare;
  const ascii = n
    .replace(/Þ/g, 'Th').replace(/þ/g, 'th')
    .replace(/Ð/g, 'D').replace(/ð/g, 'd')
    .replace(/Æ/g, 'Ae').replace(/æ/g, 'ae')
    .replace(/Ö/g, 'O').replace(/ö/g, 'o')
    .replace(/[ÁÉÍÓÚÝ]/g, c => 'AEIOUY'['ÁÉÍÓÚÝ'.indexOf(c)])
    .replace(/[áéíóúý]/g, c => 'aeiouy'['áéíóúý'.indexOf(c)]);
  if (ascii !== n) out.push(ascii);

  if (place.kind === 'np'      && !/National Park$/i.test(n)) out.push(n + ' National Park');
  if (place.kind === 'falls'   && !/foss$/i.test(n))          out.push(n + 'foss');
  if (place.kind === 'glacier' && !/j[öo]kull$/i.test(n))     out.push(n + 'jökull');
  if (place.kind === 'island'  && !/ey$|island/i.test(n))     out.push(n + ' Island');
  if (place.kind === 'pool'    && !/laug$|baths?$/i.test(n))  out.push(n + ' (hot spring)');

  out.push(n + ', Iceland', n + ' (Iceland)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- Mexico ----------

   Two things trip up a Mexican lookup. Many sites are known by a
   Spanish descriptive name that Wikipedia files under the place
   rather than the thing ("Huacas del Sol y de la Luna" lives at
   "Huaca del Sol"), and the accents in the names are present on
   Wikipedia but frequently absent from how people type them. So
   the accented form goes first, an ASCII fallback follows, and
   the state qualifier catches the rest, since Mexico has a great
   many towns of the same name in different states. */
function photoTitlesMX(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof MX_WIKI !== 'undefined' && MX_WIKI[place.id]) out.push(MX_WIKI[place.id]);
  } catch(e){}

  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  /* "Eggin í Gleðivík" style ampersand and "y" pairs: the article
     is almost always filed under the first of them. */
  const parts = bare.split(/\s*&\s*|\s+y\s+(?=[A-ZÁÉÍÓÚÑ])/)
    .map(x => x.replace(/^(the|el|la|los|las)\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));
  if (alt) out.push(alt);

  const n = parts[0] || bare;
  const ascii = n.normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (ascii !== n) out.push(ascii);

  if (place.kind === 'np'      && !/National Park$/i.test(n)) out.push(n + ' National Park');
  if (place.kind === 'cenote'  && !/^Cenote/i.test(n))        out.push('Cenote ' + n);
  if (place.kind === 'island'  && !/^Isla|Island/i.test(n))   out.push('Isla ' + n);
  if (place.kind === 'volcano' && !/volc/i.test(n))           out.push(n + ' (volcano)');

  const st = (typeof MX_REGIONS !== 'undefined' && MX_REGIONS[place.abbr])
    ? MX_REGIONS[place.abbr][0] : '';
  if (st) out.push(n + ', ' + st);
  out.push(n + ', Mexico', n + ' (Mexico)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- Peru ----------

   Quechua names are transliterated several ways and Wikipedia
   picks one, so both the k/q and the hua/wa spellings are tried.
   Machu Picchu aside, most sites are filed under the bare name. */
function photoTitlesPE(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof PE_WIKI !== 'undefined' && PE_WIKI[place.id]) out.push(PE_WIKI[place.id]);
  } catch(e){}

  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  const parts = bare.split(/\s*&\s*/)
    .map(x => x.replace(/^(the|el|la|los|las)\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));
  if (alt) out.push(alt);

  const n = parts[0] || bare;
  const ascii = n.normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (ascii !== n) out.push(ascii);

  /* The two common Quechua transliteration pairs. */
  const q = n.replace(/\bHua/g, 'Wa').replace(/\bhua/g, 'wa');
  if (q !== n) out.push(q);
  const k = n.replace(/\bQ(?=[aeiou])/g, 'K').replace(/\bq(?=[aeiou])/g, 'k');
  if (k !== n) out.push(k);

  if (place.kind === 'np'    && !/National Park$/i.test(n))  out.push(n + ' National Park');
  if (place.kind === 'trek'  && !/trek|trail/i.test(n))      out.push(n + ' trek');
  if (place.kind === 'lagoon'&& !/^Laguna/i.test(n))         out.push('Laguna ' + n);

  out.push(n + ', Peru', n + ' (Peru)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- France ----------

   French place names carry a great many hyphens and a leading
   article, and Wikipedia is inconsistent about whether a château
   is filed under the building or the commune. Both are tried. */
function photoTitlesFR(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof FR_WIKI !== 'undefined' && FR_WIKI[place.id]) out.push(FR_WIKI[place.id]);
  } catch(e){}

  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  const parts = bare.split(/\s*&\s*/).map(x => x.trim());
  parts.forEach(x => x && out.push(x));
  if (alt) out.push(alt);

  const n = parts[0] || bare;

  /* "Château de X" is as often filed under "X" alone, and the
     reverse is true for the famous ones. Try both directions. */
  const stripped = n.replace(/^(Château|Abbaye|Mosteiro|Cathédrale|Musée|Palais|Parc national|Grotte|Gorges|Forêt|Massif|Plage|Réserve|Cirque|Chaîne|Baie|Côte|Pointe|Vallée|Cascades?)\s+(de\s+l[ae]\s+|de\s+|du\s+|des\s+|d['’])?/i, '');
  if (stripped && stripped !== n) out.push(stripped);

  const ascii = n.normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (ascii !== n) out.push(ascii);

  if (place.kind === 'chateau'   && !/^Château/i.test(n)) out.push('Château de ' + n);
  if (place.kind === 'cathedral' && !/Cathedral|Cathédrale/i.test(n)) out.push(n + ' Cathedral');
  if (place.kind === 'abbey'     && !/Abbey|Abbaye/i.test(n)) out.push(n + ' Abbey');
  if (place.kind === 'np'        && !/National Park$/i.test(n)) out.push(n + ' National Park');

  out.push(n + ', France', n + ' (France)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- Portugal ----------

   The Portuguese article is part of a good many names and
   Wikipedia drops it. The English name also wins for the better
   known monasteries, so both are offered. */
function photoTitlesPT(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof PT_WIKI !== 'undefined' && PT_WIKI[place.id]) out.push(PT_WIKI[place.id]);
  } catch(e){}

  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  const parts = bare.split(/\s*&\s*/).map(x => x.trim());
  parts.forEach(x => x && out.push(x));
  if (alt) out.push(alt);

  const n = parts[0] || bare;

  const stripped = n.replace(/^(Mosteiro|Convento|Palácio|Castelo|Igreja|Museu|Parque Nacional|Serra|Praia|Cabo|Vale|Lagoa|Gruta|Cascata|Ponta|Ria|Reserva)\s+(d[aeo]s?\s+|d['’])?/i, '');
  if (stripped && stripped !== n) out.push(stripped);

  const ascii = n.normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (ascii !== n) out.push(ascii);

  if (place.kind === 'monastery' && !/Monastery|Mosteiro/i.test(n)) out.push(n + ' Monastery');
  if (place.kind === 'palace'    && !/Palace|Palácio/i.test(n))     out.push(n + ' Palace');
  if (place.kind === 'island'    && !/^Ilha|Island/i.test(n))       out.push(n + ' Island');
  if (place.kind === 'np'        && !/National Park$/i.test(n))     out.push(n + ' National Park');

  out.push(n + ', Portugal', n + ' (Portugal)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- Morocco ----------

   Arabic and Amazigh names reach Wikipedia through French
   transliteration, which means ou for u, ch for sh, dj for j and
   a floating definite article. The common swaps are tried in
   both directions rather than guessed at once. */
function photoTitlesMA(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof MA_WIKI !== 'undefined' && MA_WIKI[place.id]) out.push(MA_WIKI[place.id]);
  } catch(e){}

  const paren = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(raw);
  const bare  = paren ? paren[1].trim() : raw;
  const alt   = paren ? paren[2].trim() : '';

  const parts = bare.split(/\s*&\s*/)
    .map(x => x.replace(/^(the|les|la|le)\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));
  if (alt) out.push(alt);

  const n = parts[0] || bare;
  const ascii = n.normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (ascii !== n) out.push(ascii);

  /* The French transliteration swaps, each way. */
  const swaps = [
    [/ou/g, 'u'], [/u(?![aeiou])/g, 'ou'],
    [/ch/g, 'sh'], [/sh/g, 'ch'],
    [/\bEl[- ]/g, 'Al '], [/\bAl[- ]/g, 'El ']
  ];
  swaps.forEach(([re, to]) => {
    const v = n.replace(re, to);
    if (v !== n) out.push(v);
  });

  if (place.kind === 'kasbah' && !/Kasbah|Ksar/i.test(n))   out.push('Kasbah ' + n);
  if (place.kind === 'np'     && !/National Park$/i.test(n)) out.push(n + ' National Park');
  if (place.kind === 'dunes'  && !/^Erg/i.test(n))           out.push('Erg ' + n);
  if (place.kind === 'medina' && !/Medina/i.test(n))         out.push('Medina of ' + n);

  out.push(n + ', Morocco', n + ' (Morocco)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- Thailand ----------

   Two problems, both about transliteration rather than language.
   The island prefix is spelled Ko in the romanisation Thailand
   itself uses and Koh almost everywhere else, so Ko Samui and Koh
   Samui are both live article titles depending on the island; and
   the generic words that start half the names — Wat for a temple,
   Doi for a northern mountain, Khao for a southern one, Ao for a
   bay, Hat for a beach — are sometimes part of the article title
   and sometimes dropped for an English equivalent. Both forms go
   in, most specific first. */
function photoTitlesTH(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof TH_WIKI !== 'undefined' && TH_WIKI[place.id]) out.push(TH_WIKI[place.id]);
  } catch(e){}

  /* "Wat Rong Khun, the White Temple" is two usable titles, and
     "Ko Mook & the Emerald Cave" is two places in one entry. */
  const parts = raw.split(/\s*(?:&|,)\s*/)
    .map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));

  const n = parts[0] || raw;

  /* Ko and Koh are the same word. Offer whichever this is not. */
  if (/^Ko\s/i.test(n))       out.push(n.replace(/^Ko\s/i, 'Koh '));
  else if (/^Koh\s/i.test(n)) out.push(n.replace(/^Koh\s/i, 'Ko '));

  /* The generic word dropped, which is how several of these are
     filed: Inthanon rather than Doi Inthanon. */
  const stripped = n.replace(/^(Wat|Doi|Khao|Ao|Hat|Laem|Mu Ko|Tham|Prasat|Phu)\s+/i, '');
  if (stripped && stripped !== n) out.push(stripped);

  /* The Thai generic word goes on the front only when it is not
     already there, so that Tham Lod does not become Tham Tham Lod. */
  const pre = (word, s) => {
    if (new RegExp('^' + word + '\\s', 'i').test(s)) return;
    out.push(word + ' ' + s);
  };
  if (place.kind === 'wat')                                       pre('Wat', n);
  if (place.kind === 'island'   && !/Island/i.test(n))          { pre('Ko', n); out.push(n + ' Island'); }
  if (place.kind === 'park'     && !/National Park$/i.test(n))    out.push(n + ' National Park');
  if (place.kind === 'marine'   && !/National Park$/i.test(n))    out.push(n + ' National Park');
  if (place.kind === 'falls'    && !/Waterfall|Falls$/i.test(n))  out.push(n + ' Waterfall');
  if (place.kind === 'cave'     && !/Cave$/i.test(n))           { out.push(n + ' Cave'); pre('Tham', n); }
  if (place.kind === 'mountain' && !/^Khao\s/i.test(n))           pre('Doi', n);
  if (place.kind === 'beach'    && !/Beach$/i.test(n))          { out.push(n + ' Beach'); pre('Hat', n); }

  out.push(n + ', Thailand', n + ' (Thailand)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- Vietnam ----------

   Vietnamese is written with a lot of diacritics and Wikipedia
   files most of these under the accented form — Hạ Long, Hội An,
   Đà Nẵng — with the plain-ASCII spelling as a redirect. The
   plain form is what this atlas carries and what is tried first,
   because a redirect resolves perfectly well; the generic words
   are then offered in both languages, since Chua and Pagoda,
   Nui and Mountain, Hang and Cave are all live article titles
   somewhere in the country. Saigon is kept beside Ho Chi Minh
   City because the older name is still the commoner one in
   article titles about the city's districts. */
function photoTitlesVN(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof VN_WIKI !== 'undefined' && VN_WIKI[place.id]) out.push(VN_WIKI[place.id]);
  } catch(e){}

  const parts = raw.split(/\s*(?:&|,)\s*/)
    .map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));

  const n = parts[0] || raw;

  const stripped = n.replace(/^(Hang|Chua|Nui|Vinh|Ho|Bai|Cho|Dinh|Thap|Cu Lao)\s+/i, '');
  if (stripped && stripped !== n) out.push(stripped);

  /* The Vietnamese generic goes on the front only when it is not
     already there: Hang Son Doong is a cave called Hang Son Doong,
     not a cave called Hang Hang Son Doong. */
  const pre = (word, s) => {
    if (new RegExp('^' + word + '\\s', 'i').test(s)) return;
    out.push(word + ' ' + s);
  };
  if (place.kind === 'cave'     && !/Cave$/i.test(n))          { out.push(n + ' Cave'); pre('Hang', n); }
  if (place.kind === 'pagoda'   && !/Pagoda$/i.test(n))        { out.push(n + ' Pagoda'); pre('Chua', n); }
  if (place.kind === 'temple'   && !/Temple$/i.test(n))          out.push(n + ' Temple');
  if (place.kind === 'park'     && !/National Park$/i.test(n))   out.push(n + ' National Park');
  if (place.kind === 'island'   && !/Island$/i.test(n))        { out.push(n + ' Island'); pre('Cu Lao', n); }
  if (place.kind === 'mountain' && !/Mountain$/i.test(n))      { pre('Mount', n); pre('Nui', n); }
  if (place.kind === 'bay'      && !/Bay$/i.test(n))           { out.push(n + ' Bay'); pre('Vinh', n); }
  if (place.kind === 'beach'    && !/Beach$/i.test(n))         { out.push(n + ' Beach'); pre('Bai', n); }
  if (place.kind === 'market'   && !/Market$/i.test(n))        { out.push(n + ' Market'); pre('Cho', n); }
  if (place.kind === 'pass'     && !/Pass$/i.test(n))            out.push(n + ' Pass');

  if (/Saigon/i.test(n))             out.push(n.replace(/Saigon/i, 'Ho Chi Minh City'));
  if (/Ho Chi Minh City/i.test(n))   out.push(n.replace(/Ho Chi Minh City/i, 'Saigon'));

  out.push(n + ', Vietnam', n + ' (Vietnam)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- South Korea ----------

   Korean place names carry their category as a suffix rather than
   a separate word: -sa is a temple, -san a mountain, -gung a
   palace, -do an island, -cheon a stream, -seowon an academy. So
   Bulguksa already means Bulguk Temple and Wikipedia files it
   under the fused form, which is what this atlas carries and what
   goes in first. The split forms go in behind it, because a
   handful are filed the other way round: Mount Seorak and Seorak
   Mountain both resolve.

   The second problem is that Korea changed romanisation system in
   2000. McCune-Reischauer, which everything published before then
   used, writes the same consonants as k, t, p and ch where Revised
   Romanisation writes g, d, b and j: Gyeongju and Kyongju, Busan
   and Pusan. Older photographs are filed under the older spelling,
   so the initial consonant is offered both ways. */
function photoTitlesKR(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof KR_WIKI !== 'undefined' && KR_WIKI[place.id]) out.push(KR_WIKI[place.id]);
  } catch(e){}

  const parts = raw.split(/\s*(?:&|,)\s*/)
    .map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));

  const n = parts[0] || raw;

  /* The fused suffix unpacked into English, for the few filed
     that way, and the bare stem for the ones filed under it. */
  const suffix = [
    [/san$/i,     [' Mountain', ''], 'Mount '],
    [/sa$/i,      [' Temple',   '']],
    [/gung$/i,    [' Palace',   '']],
    [/gul$/i,     [' Cave',     '']],
    [/sanseong$/i,[' Fortress', '']],
    [/seowon$/i,  [' Confucian Academy', '']]
  ];
  suffix.forEach(([re, [word, _], pre]) => {
    if (!re.test(n)) return;
    const stem = n.replace(re, '');
    if (!stem) return;
    out.push(stem + word);
    if (pre) out.push(pre + stem);
  });

  if (place.kind === 'temple'   && !/sa$|Temple$/i.test(n))       out.push(n + ' Temple');
  if (place.kind === 'mountain' && !/san$|Mountain$/i.test(n))    out.push(n + 'san', 'Mount ' + n);
  if (place.kind === 'park'     && !/National Park$/i.test(n))    out.push(n + ' National Park');
  if (place.kind === 'island'   && !/do$|Island$/i.test(n))       out.push(n + 'do', n + ' Island');
  if (place.kind === 'market'   && !/Market$/i.test(n))           out.push(n + ' Market');
  if (place.kind === 'fortress' && !/Fortress$/i.test(n))         out.push(n + ' Fortress');
  if (place.kind === 'tomb'     && !/Tomb|tumul/i.test(n))         out.push(n + ' Tombs');

  /* The pre-2000 romanisation of the initial consonant, applied
     only to single-word names. Those are the Korean ones, where
     the swap is the point; a name with a space in it has English
     words in it, and turning Third into Dhird helps nobody. */
  const mr = { G: 'K', D: 'T', B: 'P', J: 'Ch', K: 'G', T: 'D', P: 'B' };
  if (!/\s/.test(n) && mr[n.charAt(0)]) out.push(mr[n.charAt(0)] + n.slice(1));

  out.push(n + ', South Korea', n + ' (South Korea)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- Turkey ----------

   Turkish puts the generic word after the name and joins it on:
   Nemrut Dagi is Mount Nemrut, Pamukkale is the cotton castle,
   Sumela Manastiri is Sumela Monastery. Wikipedia files most of
   these under the English form and keeps the Turkish as a
   redirect, so both are offered. The dotted and dotless i and the
   s-cedilla are the other half of the problem: this atlas carries
   the Turkish spelling and the ASCII fold is tried alongside it,
   because the fold is almost always a live redirect.             */
function photoTitlesTR(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof TR_WIKI !== 'undefined' && TR_WIKI[place.id]) out.push(TR_WIKI[place.id]);
  } catch(e){}

  const parts = raw.split(/\s*(?:&|,)\s*/)
    .map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));

  const n = parts[0] || raw;

  /* The ASCII fold, which is what most redirects are filed under. */
  const fold = str => str
    .replace(/İ/g, 'I').replace(/ı/g, 'i')
    .replace(/Ş/g, 'S').replace(/ş/g, 's')
    .replace(/Ğ/g, 'G').replace(/ğ/g, 'g')
    .replace(/Ç/g, 'C').replace(/ç/g, 'c')
    .replace(/Ö/g, 'O').replace(/ö/g, 'o')
    .replace(/Ü/g, 'U').replace(/ü/g, 'u');
  const flat = fold(n);
  if (flat !== n) out.push(flat);

  /* A leading generic word dropped, which is how several are
     filed: Nemrut rather than Mount Nemrut. */
  const stripped = n.replace(/^(Mount|Lake|Cape|The)\s+/i, '');
  if (stripped && stripped !== n){ out.push(stripped); if (fold(stripped) !== stripped) out.push(fold(stripped)); }

  /* And a trailing Turkish generic dropped, for the same reason. */
  const detail = n.replace(/\s+(Dagi|Dağı|Gol|Gölü|Manastiri|Manastırı|Camii|Kalesi|Hamami|Hamamı|Carsisi|Çarşısı|Sarayi|Sarayı)$/i, '');
  if (detail && detail !== n) out.push(detail);

  /* The English generic on the front, only where it is not there. */
  const pre = (word, str) => {
    if (new RegExp('^' + word + '\\s', 'i').test(str)) return;
    out.push(word + ' ' + str);
  };
  if (place.kind === 'mountain' || place.kind === 'peak')         { pre('Mount', n); out.push(n + ' Dagi'); }
  if (place.kind === 'lake'     && !/Lake/i.test(n))             { pre('Lake', n);  out.push(n + ' Golu'); }
  if (place.kind === 'mosque'   && !/Mosque/i.test(n))             out.push(n + ' Mosque', n + ' Camii');
  if (place.kind === 'monastery'&& !/Monastery/i.test(n))           out.push(n + ' Monastery', n + ' Manastiri');
  if (place.kind === 'castle'   && !/Castle|Kalesi/i.test(n))      out.push(n + ' Castle', n + ' Kalesi');
  if (place.kind === 'palace'   && !/Palace/i.test(n))             out.push(n + ' Palace', n + ' Sarayi');
  if (place.kind === 'ruins' || place.kind === 'site')             out.push(n + ' (ancient city)', 'Ancient city of ' + n);
  if (place.kind === 'island'   && !/Island/i.test(n))             out.push(n + ' Island', n + ' Adasi');
  if (place.kind === 'beach'    && !/Beach/i.test(n))              out.push(n + ' Beach');
  if (place.kind === 'falls'    && !/Waterfall|Falls/i.test(n))    out.push(n + ' Waterfall');
  if (place.kind === 'canyon'   && !/Canyon/i.test(n))             out.push(n + ' Canyon');
  if (place.kind === 'market'   && !/Bazaar|Market/i.test(n))      out.push(n + ' Bazaar');

  out.push(n + ', Turkey', n + ' (Turkey)');
  if (flat !== n) out.push(flat + ', Turkey');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- Indonesia ----------

   Indonesian builds place names out of generics that are joined
   on the front: Gunung is a mountain, Pulau an island, Danau a
   lake, Pura a Balinese temple, Candi a Javanese one, Air Terjun
   a waterfall, Tanjung a cape, Teluk a bay, Goa a cave. Wikipedia
   files these inconsistently, sometimes under the Indonesian
   compound and sometimes under the bare name with Mount or Island
   in English, so both are offered. Ko and Koh have no equivalent
   here, but Jogja, Jogjakarta and Yogyakarta all resolve to the
   same city and the first two are commoner in captions.          */
function photoTitlesID(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof ID_WIKI !== 'undefined' && ID_WIKI[place.id]) out.push(ID_WIKI[place.id]);
  } catch(e){}

  const parts = raw.split(/\s*(?:&|,)\s*/)
    .map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));

  const n = parts[0] || raw;

  /* A leading Indonesian generic dropped, which is how a good
     many of these are filed: Bromo rather than Gunung Bromo. */
  const stripped = n.replace(/^(Gunung|Pulau|Danau|Pura|Candi|Goa|Gua|Air Terjun|Tanjung|Teluk|Pantai|Kawah|Taman Nasional|Mount|Lake)\s+/i, '');
  if (stripped && stripped !== n) out.push(stripped);

  /* The generic on the front, only where it is not there, so that
     Gunung Bromo does not become Gunung Gunung Bromo. */
  const pre = (word, str) => {
    if (new RegExp('^' + word + '\\s', 'i').test(str)) return;
    out.push(word + ' ' + str);
  };
  const base = stripped && stripped !== n ? stripped : n;

  if (place.kind === 'volcano' || place.kind === 'mountain'){ pre('Mount', base); pre('Gunung', base); }
  if (place.kind === 'island'  && !/Island/i.test(base))    { out.push(base + ' Island'); pre('Pulau', base); }
  if (place.kind === 'lake'    && !/Lake/i.test(base))      { pre('Lake', base); pre('Danau', base); }
  if (place.kind === 'temple')                              { pre('Pura', base); pre('Candi', base); }
  if (place.kind === 'falls'   && !/Waterfall|Falls/i.test(base)) { out.push(base + ' Waterfall'); pre('Air Terjun', base); }
  if (place.kind === 'cave'    && !/Cave/i.test(base))      { out.push(base + ' Cave'); pre('Goa', base); }
  if (place.kind === 'beach'   && !/Beach/i.test(base))     { out.push(base + ' Beach'); pre('Pantai', base); }
  if (place.kind === 'park'    && !/National Park$/i.test(base)) { out.push(base + ' National Park'); pre('Taman Nasional', base); }
  if (place.kind === 'reserve' && !/National Park$/i.test(base))   out.push(base + ' National Park');
  if (place.kind === 'bay'     && !/Bay/i.test(base))       { out.push(base + ' Bay'); pre('Teluk', base); }
  if (place.kind === 'terrace')                               out.push(base + ' rice terraces');

  /* Yogyakarta's short names, which a great many captions use. */
  if (/^Yogyakarta/i.test(n)) out.push('Jogja', 'Jogjakarta');

  out.push(n + ', Indonesia', n + ' (Indonesia)');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

/* ---------- China ----------

   Two spelling systems and a generic-word problem. Pinyin is what
   this atlas carries and what Wikipedia files almost everything
   under, but the older Wade-Giles forms are still the article
   titles for a handful of famous things, and the pre-1980 names
   turn up constantly in captions: Peking, Canton, Amoy, Nanking.
   The generics are fused onto the end in pinyin, so Huangshan is
   Mount Huang, Taishan is Mount Tai, Xi Hu is West Lake and
   Shaolin Si is Shaolin Temple. Both forms are offered, because
   Wikipedia is split roughly down the middle on which it uses.   */

const CN_OLD_NAME = {
  'Beijing': 'Peking', 'Guangzhou': 'Canton', 'Xiamen': 'Amoy',
  'Nanjing': 'Nanking', 'Suzhou': 'Soochow', 'Hangzhou': 'Hangchow',
  'Chongqing': 'Chungking', 'Qingdao': 'Tsingtao', 'Tianjin': 'Tientsin',
  'Xi’an': 'Sian', 'Shantou': 'Swatow', 'Kashgar': 'Kashi',
  'Ürümqi': 'Urumqi', 'Macau': 'Macao'
};

function photoTitlesCN(place){
  const raw = String(place.name || '').trim();
  const out = [];
  try {
    if (typeof CN_WIKI !== 'undefined' && CN_WIKI[place.id]) out.push(CN_WIKI[place.id]);
  } catch(e){}

  const parts = raw.split(/\s*(?:&|,)\s*/)
    .map(x => x.replace(/^the\s+/i, '').trim());
  parts.forEach(x => x && out.push(x));

  const n = parts[0] || raw;

  /* The curly apostrophe this atlas uses is not what article
     titles use, so offer the straight one and the bare form. */
  if (/’/.test(n)) out.push(n.replace(/’/g, "'"), n.replace(/’/g, ''));

  /* Older romanisations and pre-1980 names, where there is one. */
  const plain = n.replace(/’/g, '’');
  if (CN_OLD_NAME[plain]) out.push(CN_OLD_NAME[plain]);

  /* A leading English generic dropped. */
  const stripped = n.replace(/^(Mount|Lake|The)\s+/i, '');
  if (stripped && stripped !== n) out.push(stripped);

  /* The fused pinyin generics split off the end, which is the
     single most useful transform here: Huangshan to Mount Huang,
     Taishan to Mount Tai, Shaolin Si to Shaolin Temple. */
  if (/shan$/i.test(n) && n.length > 5){
    const stem = n.replace(/shan$/i, '');
    out.push('Mount ' + stem, stem + ' Mountain', stem + ' Shan');
  }
  if (/\s+Hu$/i.test(n)) out.push(n.replace(/\s+Hu$/i, '') + ' Lake');
  if (/\s+Si$/i.test(n)) out.push(n.replace(/\s+Si$/i, '') + ' Temple');

  /* The English generic on the end, only where it is not there. */
  const pre = (word, str) => {
    if (new RegExp('^' + word + '\\s', 'i').test(str)) return;
    out.push(word + ' ' + str);
  };
  if (place.kind === 'mountain' || place.kind === 'peak'){
    pre('Mount', n);
    if (!/Mountain|Shan$/i.test(n)) out.push(n + ' Mountain');
  }
  if (place.kind === 'lake'      && !/Lake/i.test(n))      { pre('Lake', n); out.push(n + ' Lake'); }
  if (place.kind === 'temple'    && !/Temple/i.test(n))       out.push(n + ' Temple');
  if (place.kind === 'monastery' && !/Monastery/i.test(n))    out.push(n + ' Monastery');
  if (place.kind === 'mosque'    && !/Mosque/i.test(n))       out.push(n + ' Mosque');
  if (place.kind === 'pagoda'    && !/Pagoda/i.test(n))       out.push(n + ' Pagoda');
  if (place.kind === 'palace'    && !/Palace/i.test(n))       out.push(n + ' Palace');
  if (place.kind === 'garden'    && !/Garden/i.test(n))       out.push(n + ' Garden');
  if (place.kind === 'grottoes'  && !/Caves|Grottoes/i.test(n)) out.push(n + ' Caves', n + ' Grottoes');
  if (place.kind === 'island'    && !/Island/i.test(n))       out.push(n + ' Island');
  if (place.kind === 'gorge'     && !/Gorge/i.test(n))        out.push(n + ' Gorge');
  if (place.kind === 'falls'     && !/Waterfall|Falls/i.test(n)) out.push(n + ' Waterfall');
  if (place.kind === 'dunes'     && !/Dunes/i.test(n))        out.push(n + ' Dunes');
  if (place.kind === 'park'      && !/National Park$/i.test(n)) out.push(n + ' National Park');
  if (place.kind === 'tomb'      && !/Tomb/i.test(n))         out.push(n + ' Tombs');
  if (place.kind === 'grassland' && !/Grassland/i.test(n))    out.push(n + ' Grassland');
  if (place.kind === 'terrace')                               out.push(n + ' rice terraces');
  if (place.kind === 'market'    && !/Market|Bazaar/i.test(n)) out.push(n + ' Market');

  /* Hong Kong and Macau are filed under their own names rather
     than under China. */
  const where = (place.abbr === 'HKG') ? 'Hong Kong'
              : (place.abbr === 'MAC') ? 'Macau' : 'China';
  out.push(n + ', ' + where, n + ' (' + where + ')');
  return out.filter((t, i) => t && out.indexOf(t) === i);
}

function photoTitles(place){
  if (place && place.country === 'IT') return photoTitlesIT(place);
  if (place && place.country === 'CR') return photoTitlesCR(place);
  if (place && place.country === 'IN') return photoTitlesIN(place);
  if (place && place.country === 'JP') return photoTitlesJP(place);
  if (place && place.country === 'ES') return photoTitlesES(place);
  if (place && place.country === 'EG') return photoTitlesEG(place);
  if (place && place.country === 'IS') return photoTitlesIS(place);
  if (place && place.country === 'MX') return photoTitlesMX(place);
  if (place && place.country === 'PE') return photoTitlesPE(place);
  if (place && place.country === 'FR') return photoTitlesFR(place);
  if (place && place.country === 'PT') return photoTitlesPT(place);
  if (place && place.country === 'MA') return photoTitlesMA(place);
  if (place && place.country === 'TH') return photoTitlesTH(place);
  if (place && place.country === 'VN') return photoTitlesVN(place);
  if (place && place.country === 'KR') return photoTitlesKR(place);
  if (place && place.country === 'TR') return photoTitlesTR(place);
  if (place && place.country === 'ID') return photoTitlesID(place);
  if (place && place.country === 'CN') return photoTitlesCN(place);
  const st = STATE_FULL[place.abbr] || place.abbr;
  const n  = place.name;
  /* Shared name: qualify first, bare name only as a last resort. */
  if (nameIsShared(n)) return [n + ' (' + st + ')', n + ', ' + st, n];
  if (place.kind === 'city') return [n + ', ' + st, n];
  return [n, n + ' (' + st + ')', n + ', ' + st];
}

/* Where a resolved photograph is remembered between visits.

   This was sessionStorage, which empties the moment the tab closes.
   Since none of the Italian places carry a baked-in picture, every
   fresh visit asked Wikipedia again for every place the reader opened
   — a round trip each, on what may be a phone with one bar in a hill
   town. Keeping it in localStorage is what makes the second visit
   instant, which is the whole point of pulling the pictures live
   rather than shipping them.

   A lead image does get replaced now and again, so the record is not
   kept for ever: a month is long enough to make return visits fast
   and short enough that a changed picture arrives on its own. */
const PHOTO_TTL = 30 * 86400 * 1000;
const PHOTO_KEY = 'meridian.photo.';

/* localStorage first, then sessionStorage. Either can be missing or
   throw outright — Safari in private mode, a browser with site data
   blocked — so each is tried and neither is assumed. */
function photoStores(){
  const out = [];
  try { if (window.localStorage)   out.push(window.localStorage); }   catch(e){}
  try { if (window.sessionStorage) out.push(window.sessionStorage); } catch(e){}
  return out;
}

function photoCached(id){
  if (PHOTO_MEM[id] !== undefined) return PHOTO_MEM[id];
  for (const store of photoStores()){
    let raw = null;
    try { raw = store.getItem(PHOTO_KEY + id); } catch(e){ continue; }
    if (!raw) continue;
    let rec;
    try { rec = JSON.parse(raw); } catch(e){ continue; }

    /* Records written before this cache had an expiry are bare values,
       not { v, t } — a reader upgrading mid-session still has a pocket
       full of them, so they are honoured rather than thrown away. */
    if (!rec || typeof rec !== 'object' || !('t' in rec)) return (PHOTO_MEM[id] = rec);

    if (Date.now() - rec.t > PHOTO_TTL){
      try { store.removeItem(PHOTO_KEY + id); } catch(e){}
      continue;
    }
    return (PHOTO_MEM[id] = rec.v);
  }
  return undefined;
}

/* Drop every expired record. Only called when a write has already
   failed for want of room, so the cost is paid once and only when it
   buys something. */
function photoPrune(store){
  const dead = [];
  try {
    for (let i = 0; i < store.length; i++){
      const k = store.key(i);
      if (!k || k.indexOf(PHOTO_KEY) !== 0) continue;
      let rec; try { rec = JSON.parse(store.getItem(k)); } catch(e){ dead.push(k); continue; }
      if (rec && typeof rec === 'object' && 't' in rec && Date.now() - rec.t > PHOTO_TTL) dead.push(k);
    }
    dead.forEach(k => store.removeItem(k));
  } catch(e){}
  return dead.length;
}

function photoStore(id, val){
  PHOTO_MEM[id] = val;
  const rec = JSON.stringify({ v: val, t: Date.now() });
  for (const store of photoStores()){
    try { store.setItem(PHOTO_KEY + id, rec); return; }
    catch(e){
      /* out of room: clear what has expired and try this store once
         more before falling back to the next one */
      if (photoPrune(store)){
        try { store.setItem(PHOTO_KEY + id, rec); return; } catch(e2){}
      }
    }
  }
}

/* Returns { src, page, extract } or null. Never throws and never
   rejects — a place without a picture is normal, not an error. */
async function placePhoto(place){
  if (!place) return null;

  /* Prefer the curated, licence-checked photo baked in at build time.
     It is instant, needs no network, and is guaranteed reusable. The
     live Wikipedia fetch below is only a fallback for places added
     after the last data merge. */
  const loc = (typeof photoLocal === 'function') && photoLocal(place.id);
  if (loc){
    const info = (typeof infoOf === 'function') && infoOf(place.id);
    return { src: loc.s, thumb: loc.t, page: loc.u, by: loc.by, lic: loc.lic,
             src_kind: loc.src, extract: (info && info.sum) || '' };
  }

  const hit = photoCached(place.id);
  if (hit !== undefined) return hit;

  for (const title of photoTitles(place)){
    try {
      const r = await fetch(PHOTO_API + encodeURIComponent(title), {
        headers: { 'Accept': 'application/json' }
      });
      if (!r.ok) continue;
      const j = await r.json();
      if (j.type === 'disambiguation') continue;
      const src = (j.thumbnail && j.thumbnail.source)
               || (j.originalimage && j.originalimage.source);
      if (!src) continue;
      const out = {
        src: src.replace(/\/\d+px-/, '/800px-'),       // ask for a usable size
        page: (j.content_urls && j.content_urls.desktop && j.content_urls.desktop.page) || '',
        extract: j.extract || ''
      };
      photoStore(place.id, out);
      return out;
    } catch(e){ /* offline, blocked, or no such article — try the next title */ }
  }
  photoStore(place.id, null);
  return null;
}

/* A drawn stand-in for places with no article photo: the place's own
   icon on a tinted field. Better than an empty grey box, and it never
   fails to load. */
/* ===========================================================
   SIZING

   photos.js stores full-size originals — often eight or ten
   megabytes each. Dropping those straight into a card the size of a
   postcard is what made the site crawl, so nothing ever loads an
   original if a smaller copy can be had.

   Wikimedia generates those smaller copies itself and serves them
   from its CDN, which is far faster than resizing an original
   somewhere else. There are two ways to address one, plus a resizing
   proxy as a safety net, so loadImage() walks the list until a
   picture arrives and remembers which kind of address worked. After
   the first picture of a session, every later one goes straight
   there.
   =========================================================== */
function cdnImg(url, w){
  if (!url) return '';
  if (!/^https?:\/\//.test(url)) return url;            /* a local file */
  if (/wsrv\.nl/.test(url)) return url;                 /* already resized */
  return 'https://wsrv.nl/?url=' + url.replace(/^https?:\/\//, '')
       + (w ? '&w=' + w : '') + '&output=jpg&q=82&n=-1';
}

/* Pull a Wikimedia original apart: which project, which two hash
   folders, which file. Every other address for the picture can be
   built from those three. */
function wmParse(url){
  if (!url) return null;

  /* Wikimedia changed two things that together broke every live photo
     lookup, and the fix has to track both:

       1. Thumbnails are now served from thumb.wikimedia.org, where for
          years they came from upload.wikimedia.org. Both hosts appear.
       2. The API appends a tracking query — "?utm_source=...&utm_campaign
          =api&utm_content=thumbnail" — to every source URL.

     The old regex pinned the host to upload.wikimedia.org and ended at
     the filename with $, so a thumb.wikimedia.org URL with a ?query on
     the end matched neither branch and parsed as null. That is what put
     "no image" on places that plainly have one. We strip the query
     first and accept either host; the three facts we pull out are the
     same, and every real address is rebuilt from them.

     A thumbnail  /wikipedia/commons/thumb/4/42/Name.jpg/320px-Name.jpg
     An original  /wikipedia/commons/4/42/Name.jpg                      */
  const clean = String(url).split(/[?#]/)[0];
  let m = /^https?:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/([a-z]+)\/thumb\/([0-9a-f])\/([0-9a-f]{2})\/([^\/]+)\/[^\/]*$/.exec(clean);
  if (!m) m = /^https?:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/([a-z]+)\/([0-9a-f])\/([0-9a-f]{2})\/([^\/]+)$/.exec(clean);

  if (!m) return null;
  return { proj: m[1], dir: m[2] + '/' + m[3], file: m[4],
           wiki: m[1] === 'commons' ? 'commons.wikimedia.org' : m[1] + '.wikipedia.org' };
}

/* Every address the same picture can be reached at, cheapest first. */
/* Photographs the site hosts itself, written by tools/photos-hq.js as
   assets/photos/<id>-<width>.jpg. Two widths exist — a hero and a
   card — so asking for one size and being handed the other is the
   difference between a 40KB thumbnail and a 400KB hero on a phone. */
const LOCAL_SIZES = [640, 1600];
function localParse(url){
  const m = /^(assets\/photos\/.+)-(\d+)\.jpg$/.exec(url || '');
  return m ? { base: m[1], size: +m[2] } : null;
}

/* Not every original is something a browser can draw. Two of the US
   photographs are TIFFs, straight off a Library of Congress scan, and
   no browser decodes TIFF. Wikimedia does not serve one either — it
   serves a JPEG rendering, and names it by appending .jpg to the whole
   original filename, so the thumbnail of Savannah.tif is
   "800px-Savannah.tif.jpg" and "800px-Savannah.tif" is a 404. An SVG
   is the opposite case: browsers render it natively and it scales for
   free, so it is better left alone than thumbnailed. */
const THUMB_SUFFIX = { tif: '.jpg', tiff: '.jpg', pdf: '.jpg', djvu: '.jpg' };
function photoExt(file){ return (String(file).split('.').pop() || '').toLowerCase(); }
function photoDrawable(file){
  return !THUMB_SUFFIX[photoExt(file)];       /* svg is drawable; tif is not */
}
function thumbLeaf(file, w){
  return w + 'px-' + file + (THUMB_SUFFIX[photoExt(file)] || '');
}

function photoVariants(url, w){
  const out = [];

  /* our own copy: pick the smallest width that still covers the box */
  const L = localParse(url);
  if (L){
    const want = w || L.size;
    const best = LOCAL_SIZES.find(s => s >= want) || LOCAL_SIZES[LOCAL_SIZES.length - 1];
    out.push(['local', L.base + '-' + best + '.jpg']);
    /* and if that one was never downloaded, the stored one certainly was */
    if (best !== L.size) out.push(['local', url]);
    return out;
  }

  const f = wmParse(url);

  /* Order matters more than it looks, and getting it wrong is what
     blanked the Italian pages twice.

     The address Wikimedia itself just handed back is the one address
     we KNOW resolves — it came from the API seconds ago. So it goes
     first, with nothing changed but the width, and the host left
     exactly as served. Rebuilding the path from the hash folders is a
     guess about which CDN hostname serves thumbnails this month;
     thumbnails moved from upload.wikimedia.org to thumb.wikimedia.org
     once already, and a rebuilt address on the wrong host answers 400.
     That guess therefore belongs below the known-good one, not above
     it. */
  /* An already-sized address is safe to offer straight; an original in
     a format the browser cannot draw is not, so it is left out rather
     than spent as a request that can only fail. */
  const sized = w && /\/\d+px-/.test(url);
  const drawable = !f || photoDrawable(f.file);
  if (/^https?:\/\//.test(url) && !/wsrv\.nl/.test(url) && (sized || drawable)){
    out.push(['api', sized ? url.replace(/\/\d+px-/, '/' + w + 'px-') : url]);
  }

  if (f && !/\.svg$/i.test(f.file)){
    /* MediaWiki's own canonical address. It is a redirect to wherever
       the file actually lives, so unlike a rebuilt CDN path it keeps
       working across a host move — and for a TIFF it is what hands
       back a JPEG rendering. */
    out.push(['filepath', 'https://' + f.wiki + '/wiki/Special:FilePath/'
      + f.file + (w ? '?width=' + w : '')]);
    /* the rebuilt CDN path, as an alternate rather than the primary */
    if (w) out.push(['thumb', 'https://upload.wikimedia.org/wikipedia/' + f.proj
      + '/thumb/' + f.dir + '/' + f.file + '/' + thumbLeaf(f.file, w)]);
  }

  /* The address exactly as served, unresized. It may be smaller than
     the box wants, but it is real and it is Wikimedia's own, so a
     slightly soft picture beats what comes next. Skipped when the
     browser cannot draw that format at all. */
  if (drawable && !out.some(v => v[1] === url)) out.push(['orig', url]);

  /* Last, and only last: a free third-party resizer. Under load it
     hangs instead of failing, so onerror never fires and the picture
     is never drawn. Nothing above it may depend on it. */
  if (w && /^https?:\/\//.test(url) && !/wsrv\.nl/.test(url)) out.push(['cdn', cdnImg(url, w)]);

  return out;
}

/* Which shape of address worked last time, so the rest of the
   session does not repeat a miss. */
let PHOTO_ROUTE = '';
try { PHOTO_ROUTE = sessionStorage.getItem('meridian.route') || ''; } catch(e){}
function photoRoute(kind){
  if (kind === PHOTO_ROUTE) return;
  PHOTO_ROUTE = kind;
  try { sessionStorage.setItem('meridian.route', kind); } catch(e){}
}

/* Load `url` at about `w` pixels wide into an Image, calling ok(img)
   when it arrives and fail() when no address for it will come. */
function loadImage(url, w, ok, fail){
  if (!url){ if (fail) fail(); return; }

  /* A 400-pixel picture on a 2x screen is a 400-pixel picture
     stretched to 800 — which is exactly what "the photos look worse
     than they did" means. Ask for what the screen actually has. */
  if (w){
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.min(2000, Math.round(w * dpr));
  }

  let list = photoVariants(url, w);
  if (PHOTO_ROUTE){
    const good = list.filter(v => v[0] === PHOTO_ROUTE);
    if (good.length) list = good.concat(list.filter(v => v[0] !== PHOTO_ROUTE));
  }

  /* A source that FAILS is fine: onerror fires and the next address
     is tried. A source that HANGS is the dangerous one — no event
     ever arrives, and the picture is simply never drawn. A free image
     proxy under load does exactly that, so every attempt is given a
     deadline and the ladder moves on when it expires. */
  const img = new Image();
  img.decoding = 'async';
  let i = 0, done = false, timer = null;

  const stop = () => { clearTimeout(timer); timer = null; };
  const next = () => {
    if (done) return;
    stop();
    if (++i < list.length){ arm(); img.src = list[i][1]; return; }
    done = true;
    if (fail) fail();
  };
  const arm = () => { stop(); timer = setTimeout(next, 7000); };

  img.onload = () => {
    if (done) return;
    done = true; stop();
    photoRoute(list[i][0]);
    ok(img);
  };
  img.onerror = next;

  arm();
  img.src = list[0][1];
  return img;
}

function photoFallback(place, cls){
  return '<span class="ph-fall ' + (cls || '') + '" data-kind="' + (place.kind || '') + '">'
       + '<svg viewBox="-12 -12 24 24" aria-hidden="true">' + placeIcon(place.kind, 22) + '</svg>'
       + '</span>';
}

/* Fills an element with the photo once it arrives. Call it when the
   element is on screen, not before — this is one network request per
   place and there is no reason to make them for places nobody looks at. */
function paintPhoto(el, place){
  if (!el || el.dataset.photoDone) return;
  el.dataset.photoDone = '1';
  el.innerHTML = photoFallback(place);

  /* Ask for the size this box actually is, rather than a fixed 480.

     A hardcoded width fetched a 480px image for a full-width hero
     (soft) and the same 480px image for a 150px thumbnail — four
     times the bytes needed, times forty cards on a place page. That
     is most of why these were slow to appear. loadImage multiplies
     by the device pixel ratio, so a retina phone still gets a sharp
     one. */
  const box = el.getBoundingClientRect();
  const want = Math.max(160, Math.min(1600, Math.round(box.width || 480)));

  placePhoto(place).then(p => {
    if (!p || !p.src) return;
    /* No credit chip over the picture: it covered the thing the
       picture is of. Attribution lives in the page footer, and the
       photographer is on the image itself as a tooltip. */
    loadImage(p.thumb || p.src, want, img => {
      img.alt = place.name;
      img.title = [p.by, p.lic].filter(Boolean).join(' · ');
      /* Belt and braces. The container is meant to size this in CSS,
         but any container that forgot to left the image at its
         natural size — which is what overflowed the cards and put
         the captions on top of the pictures. ph-img carries the
         sizing with the image itself, so it cannot happen again. */
      img.className = 'ph-img';
      img.loading = 'lazy';
      img.decoding = 'async';
      el.innerHTML = '';
      el.appendChild(img);
      el.classList.add('has-photo');
    });
  });
}

/* Only ask for pictures the viewer can actually see. */
function watchPhotos(root){
  const nodes = (root || document).querySelectorAll('[data-photo]');
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window)){
    nodes.forEach(el => paintPhoto(el, placeGet(el.dataset.photo)));
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      paintPhoto(e.target, placeGet(e.target.dataset.photo));
      obs.unobserve(e.target);
    });
  }, { rootMargin: '200px' });
  nodes.forEach(el => io.observe(el));
}
