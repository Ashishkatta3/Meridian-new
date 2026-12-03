/* ===========================================================
   SEARCH

   One index over everything the atlas knows: every place in every
   country, AND the individual attractions inside the American ones.
   Searching only places meant the 6,000-odd things to do were
   invisible — you could not look for "Space Center" or "Alcatraz",
   only for the city around it.

   It used to be worse than that. Twelve countries were built one
   at a time, each with its own place table in its own namespace,
   and the search box could see only the United States: two
   thousand places existed and could be reached only by walking in
   through their own country's page. The index now comes from the
   atlas registry, which knows all thirteen.

   The index is built once, lazily, the first time anyone searches,
   because spots.js is large and most visits never need it.

   searchAll(query, limit) -> [ { id, name, sub, cc, kind, href, score } ]
   where id is a stop id: "CA-san-francisco", "CA-san-francisco#3"
   or "CDX-centro-historico"
   =========================================================== */

let SEARCH_INDEX = null;

function buildSearchIndex(){
  if (SEARCH_INDEX) return SEARCH_INDEX;
  const idx = [];

  /* The region alone stops being enough to tell places apart once
     there is more than one country in here. There is a Córdoba in
     Spain and a Córdoba in Mexico, a Valencia in both, a Toledo in
     Spain and another in Ohio, a Tripoli that is not in Libya. So
     anything outside the United States carries its country on the
     second line, and the United States keeps the bare state name
     it has always had. */
  if (typeof atlasAllIds === 'function'){
    atlasAllIds().forEach(id => {
      const p = atlasPlaceGet(id);
      if (!p) return;
      const sub = p.cc === 'US' ? p.regionName : p.regionName + ', ' + p.country;
      idx.push({ id: id, name: p.name, lname: p.name.toLowerCase(),
                 sub: sub, lsub: sub.toLowerCase(),
                 cc: p.cc, country: p.country, href: p.href,
                 kind: p.kind, prom: p.prom || 1, isPlace: true });
    });
  } else {
    /* No atlas registry. Rather than show nothing, fall back to the
       United States, which is all this could see before. */
    PLACE_IDS.forEach(id => {
      const p = placeGet(id);
      if (!p) return;
      const sub = stateName(p.abbr);
      idx.push({ id: id, name: p.name, lname: p.name.toLowerCase(),
                 sub: sub, lsub: sub.toLowerCase(), cc: 'US', href: '#/place/' + id,
                 kind: p.kind, prom: p.prom || 1, isPlace: true });
    });
  }

  /* Attractions. SPOTS is keyed by American place ids only, so this
     stays on placeGet: the other twelve countries carry their
     things-to-do inside their guide files, which are loaded one
     country at a time and are not in memory to be indexed. Their
     places are searchable, the attractions within them are not
     yet, which is a gap worth naming rather than papering over. */
  if (typeof SPOTS !== 'undefined'){
    Object.keys(SPOTS).forEach(pid => {
      const p = (typeof placeGet === 'function' && placeGet(pid)) || null;
      if (!p) return;
      const sub = p.name + ', ' + stateName(p.abbr);
      SPOTS[pid].forEach((s, i) => {
        if (!s || !s[0]) return;
        idx.push({ id: spotId(pid, i), name: s[0], lname: s[0].toLowerCase(),
                   sub: sub, lsub: sub.toLowerCase(), cc: 'US', href: '#/place/' + pid,
                   kind: 'spot', prom: (p.prom || 1) - 2, isPlace: false });
      });
    });
  }
  SEARCH_INDEX = idx;
  return idx;
}

/* Rank: a name that starts with the query beats one that merely
   contains it, a whole place beats an attraction at equal footing,
   and better-known places come first among equals. */
function searchAll(query, limit){
  const q = (query || '').trim().toLowerCase();
  if (q.length < 2) return [];
  const idx = buildSearchIndex();
  const out = [];

  for (let i = 0; i < idx.length; i++){
    const r = idx[i];
    const at = r.lname.indexOf(q);
    let score;
    if (at !== -1){
      score = at === 0 ? 1000 : 500 - Math.min(at, 100);
      if (r.lname === q) score += 500;
      if (r.isPlace) score += 120;
    } else {
      /* Fall back to where the place IS, not only what it is
         called. Searching "gyeongju" used to return nothing,
         because none of the dozen places in Gyeongju happens to
         have the city in its name; so did "thailand", "tuscany"
         and every other region and country in the atlas. These
         score far below any name match, so a real name always
         wins and the region matches fill in underneath. */
      if (!r.lsub || r.lsub.indexOf(q) === -1) continue;
      score = 200 - Math.min(r.lsub.indexOf(q), 60);
      if (r.isPlace) score += 40;
    }
    score += (r.prom || 0) * 4;
    out.push({ id: r.id, name: r.name, sub: r.sub, cc: r.cc, country: r.country,
               href: r.href, kind: r.kind, isPlace: r.isPlace, score: score });
  }
  out.sort((a, b) => b.score - a.score);
  return out.slice(0, limit || 10);
}

/* Where a result should take you. Each country keeps its places
   under its own route, so this reads the href the index worked out
   rather than assuming the American one. */
function searchHref(r){
  if (r && r.href) return r.href;
  const base = String((r && r.id) || '').split('#')[0];
  if (typeof atlasPlaceHref === 'function') return atlasPlaceHref(base);
  return '#/place/' + base;
}
