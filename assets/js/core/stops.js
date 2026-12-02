/* ===========================================================
   STOPS

   A trip is a list of stop ids. Two kinds of thing can be a stop:

     "CA-san-francisco"      a place — a city, a park, a shore
     "CA-san-francisco#3"    the 4th attraction inside that place

   Keeping both as plain strings means a trip stays a flat array of
   ids, so nothing in the planner, the storage or the eventual
   database has to know the difference. Everything that needs to
   show a stop calls stopInfo() and gets the same shape back.

   An attraction has no coordinates of its own, so it borrows its
   city's — close enough for a drive estimate between stops, and
   honest, since you are driving to the city either way.
   =========================================================== */

function stopIsSpot(sid){ return typeof sid === 'string' && sid.indexOf('#') !== -1 && sid.slice(0, 2) !== 'x:'; }
function stopIsCustom(sid){ return typeof sid === 'string' && sid.slice(0, 2) === 'x:'; }

/* A place found outside the atlas carries its own details INSIDE its
   id, encoded. That keeps a trip a flat list of strings, so a custom
   stop survives storage, export and — importantly — sharing, with no
   extra table and nothing for the other person to be missing. */
function customId(name, lat, lon, sub){
  const json = JSON.stringify({ n: name, la: +(+lat).toFixed(5), lo: +(+lon).toFixed(5), a: sub || '' });
  return 'x:' + btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function customData(sid){
  try {
    let b = sid.slice(2).replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    return JSON.parse(decodeURIComponent(escape(atob(b))));
  } catch(e){ return null; }
}

function spotId(placeId, index){ return placeId + '#' + index; }

/* { kind, id, name, sub, lat, lon, photoId, href } or null */
/* "CA-san-francisco@2" is the same place, visited again. */
function stopBase(sid){
  const i = String(sid || '').indexOf('@');
  return i === -1 ? sid : sid.slice(0, i);
}

function stopInfo(sid){
  if (!sid) return null;
  const inst = String(sid).indexOf('@') !== -1;
  if (inst){
    const info = stopInfo(stopBase(sid));
    return info ? Object.assign({}, info, { id: sid, repeat: true }) : null;
  }

  if (stopIsCustom(sid)){
    const d = customData(sid);
    if (!d) return null;
    return { kind: 'custom', id: sid, name: d.n, sub: d.a || 'Found on the map',
             lat: d.la, lon: d.lo, photoId: null, parent: sid,
             href: 'https://www.google.com/maps/search/?api=1&query=' + d.la + ',' + d.lo };
  }

  /* Any country's place, not just an American one. A trip can hold
     Kyoto and Oaxaca and Reykjavík alongside Moab, so this resolves
     through the atlas registry and keeps the country on the second
     line, where a bare region name would be ambiguous once there is
     more than one Córdoba in the index. */
  if (!stopIsSpot(sid)){
    const p = atStop(sid);
    if (!p) return null;
    return { kind: 'place', id: sid, name: p.name, sub: atStopSub(p),
             cc: p.cc || 'US', lat: p.lat, lon: p.lon, photoId: sid,
             href: atStopHref(sid), parent: sid };
  }

  const bits = sid.split('#');
  const p = atStop(bits[0]);
  const list = (typeof SPOTS !== 'undefined' && SPOTS[bits[0]]) || [];
  const s = list[+bits[1]];
  if (!p || !s) return null;
  return { kind: 'spot', id: sid, name: s[0], sub: p.name + ', ' + atStopSub(p),
           cc: p.cc || 'US', lat: p.lat, lon: p.lon,
           /* no picture of its own yet, so it shows its city's */
           photoId: bits[0], href: atStopHref(bits[0]), parent: bits[0], note: s[1] || '' };
}

/* The three lookups above, each with the pre-atlas behaviour as a
   fallback so this file still works on its own. */
function atStop(id){
  if (typeof atlasPlaceGet === 'function'){
    const p = atlasPlaceGet(id);
    if (p) return p;
  }
  return (typeof placeGet === 'function') ? placeGet(id) : null;
}
function atStopSub(p){
  if (!p) return '';
  const region = p.regionName || (typeof stateName === 'function' ? stateName(p.abbr) : p.abbr);
  return (p.cc && p.cc !== 'US') ? region + ', ' + p.country : region;
}
function atStopHref(id){
  return (typeof atlasPlaceHref === 'function') ? atlasPlaceHref(id) : '#/place/' + id;
}

/* what to paint a photo from — a spot falls back to its city */
function stopPhotoPlace(sid){
  const i = stopInfo(sid);
  return i ? placeGet(i.photoId) : null;
}
