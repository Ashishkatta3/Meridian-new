/* Builds assets/js/map/world.js: the world map the world page draws.

   Geometry is Natural Earth, public domain, by way of the
   world-atlas package. Nothing is invented here, which is the whole
   point: a hand-drawn world map would be recognisably wrong to
   anyone who lives in the part that got the rough treatment. */
const fs = require('fs');
const topojson = require('topojson-client');
const d3 = require('d3-geo');

const W = 1000, H = 492;

/* Natural Earth files countries by numeric ISO 3166-1. Western
   Sahara is its own feature (732) and the Moroccan section of the
   atlas covers it, so the two are drawn as one shape. */
const WANT = {
  US: ['840'], MX: ['484'], CR: ['188'], PE: ['604'],
  IT: ['380'], ES: ['724'], IS: ['352'], FR: ['250'], PT: ['620'],
  EG: ['818'], MA: ['504', '732'],
  IN: ['356'], JP: ['392'],
  TH: ['764'], VN: ['704'], KR: ['410'],
  /* Wave two. Hong Kong (344) and Macau (446) are separate
     features in Natural Earth and both are in the Chinese section
     of the atlas, so the three are drawn as one shape. */
  ID: ['360'], TR: ['792'], CN: ['156', '344', '446']
};

/* Pieces to leave out: territories that belong to a country
   politically but at this size would put a speck in an ocean and
   drag the label anchor out to sea with them. Each box is [west,
   south, east, north]; a ring whose every point falls inside one is
   dropped. The Azores, Madeira and the Canaries are in the atlas as
   places, so they stay; it is only the far-flung ones that go. */
const DROP = {
  FR: [[-62, 10, -50, 17], [-55, 2, -51, 6], [43, -22, 58, -11],
       [45, -14, 46, -12], [165, -23, 168, -19], [-179, -25, -130, -10]],
  US: [[-180, 15, -154, 75]]
};

/* Two resolutions on purpose. The thirteen countries in the atlas
   are what the reader looks at and clicks, so they get 1:50m. All
   the other land is a backdrop at a tenth of the opacity, and at
   1:50m it was 924 KB of path data nobody would ever look closely
   at; 1:110m is 1/8th of that and indistinguishable behind the
   countries that matter. */
const load = f => {
  const t = JSON.parse(fs.readFileSync('node_modules/world-atlas/' + f, 'utf8'));
  return topojson.feature(t, t.objects.countries);
};
const fc     = load('countries-50m.json');
const fcBack = load('countries-110m.json');

/* Equal Earth: an equal-area projection that does not shear the
   high latitudes the way Mercator does, so Iceland and Peru come
   out at honest relative sizes. */
const proj = d3.geoEqualEarth().fitExtent([[6, 6], [W - 6, H - 6]], { type: 'Sphere' });
const pathOf = d3.geoPath(proj);

/* One decimal place: at this scale that is a tenth of a pixel, and
   it roughly halves the file. */
function round(d){
  return d.replace(/-?\d+\.\d+/g, m => (+(+m).toFixed(1)).toString());
}

const inBox = (ring, b) => ring.every(([x, y]) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]);

function prune(geom, cc){
  const boxes = DROP[cc];
  if (!boxes || !geom) return geom;
  const keep = poly => poly.filter(ring => !boxes.some(b => inBox(ring, b)));
  if (geom.type === 'Polygon'){
    const rings = keep(geom.coordinates);
    return rings.length ? { type: 'Polygon', coordinates: rings } : null;
  }
  if (geom.type === 'MultiPolygon'){
    const polys = geom.coordinates.map(keep).filter(p => p.length);
    return polys.length ? { type: 'MultiPolygon', coordinates: polys } : null;
  }
  return geom;
}

const byId = {};
fc.features.forEach(f => { byId[String(f.id)] = f; });

const wanted = new Set();
Object.values(WANT).forEach(ids => ids.forEach(i => wanted.add(i)));

const out = {};
for (const [cc, ids] of Object.entries(WANT)){
  const parts = ids.map(i => byId[i]);
  if (parts.some(p => !p)){
    console.error('missing Natural Earth feature for ' + cc + ': '
      + ids.filter(i => !byId[i]).join(', '));
    process.exit(1);
  }
  const polys = [];
  parts.forEach(f => {
    const g = prune(f.geometry, cc);
    if (!g) return;
    if (g.type === 'Polygon') polys.push(g.coordinates);
    else g.coordinates.forEach(p => polys.push(p));
  });
  const geom = { type: 'MultiPolygon', coordinates: polys };
  /* The anchor is the centre of the LARGEST piece, not of the whole
     country. Centre of area over everything put the United States'
     anchor out towards Alaska and Portugal's into the Atlantic
     between Lisbon and the Azores. The biggest landmass is where a
     reader looks for the name. */
  const biggest = polys
    .map(rings => ({ rings: rings, a: Math.abs(pathOf.area({ type: 'Polygon', coordinates: rings })) }))
    .sort((a, b) => b.a - a.a)[0];
  const c = pathOf.centroid({ type: 'Polygon', coordinates: biggest.rings });
  out[cc] = { d: round(pathOf(geom)), cx: +c[0].toFixed(1), cy: +c[1].toFixed(1) };
}

/* Everywhere else, as one faint shape behind them. */
const rest = {
  type: 'MultiPolygon',
  coordinates: fcBack.features
    .filter(f => !wanted.has(String(f.id)) && f.geometry)
    .flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates)
};
const restD = round(pathOf(rest));
const grat = round(pathOf(d3.geoGraticule().step([20, 20])()))
  .replace(/(-?\d+)\.\d+/g, '$1');
const sphere = round(pathOf({ type: 'Sphere' }));

const head = `/* ===========================================================
   THE WORLD MAP

   Generated, not written by hand. Country outlines are Natural
   Earth 1:50m, public domain, by way of the world-atlas package,
   projected with Equal Earth so that Iceland and Peru are drawn at
   honest relative sizes rather than Mercator's.

   WORLD_VIEW        the viewBox, [width, height]
   WORLD_SPHERE      the outline of the projected globe
   WORLD_GRATICULE   meridians and parallels every twenty degrees
   WORLD_REST        all the land not yet in the atlas, as one path
   WORLD_SHAPES      cc -> { d, cx, cy }, the countries that are,
                     cx and cy being the centre of the country's
                     largest landmass, and r a click radius capped
                     so that neighbouring countries never overlap

   Regenerate with tools/gen-world.js when a country is added.
   =========================================================== */

const WORLD_VIEW = [${W}, ${H}];
const WORLD_SPHERE = '${sphere}';
const WORLD_GRATICULE = '${grat}';
const WORLD_REST = '${restD}';
const WORLD_SHAPES = {
`;

/* A click target for each country, because Costa Rica is about
   twenty pixels across at this size and Iceland not much better.
   The radius is capped at half the distance to the nearest other
   country's anchor, so that neighbours never overlap: Thailand and
   Vietnam sit thirteen pixels apart and two thirteen-pixel discs
   over them would mean clicking one and getting the other. */
const keys = Object.keys(out);
keys.forEach(cc => {
  const a = out[cc];
  let nearest = Infinity;
  keys.forEach(other => {
    if (other === cc) return;
    const b = out[other];
    nearest = Math.min(nearest, Math.hypot(a.cx - b.cx, a.cy - b.cy));
  });
  a.r = Math.max(4, Math.min(13, Math.floor(nearest / 2)));
});

const body = Object.entries(out)
  .map(([cc, v]) => `  ${cc}: { d: '${v.d}', cx: ${v.cx}, cy: ${v.cy}, r: ${v.r} }`)
  .join(',\n');

/* Resolved against this file, not the shell's cwd. A bare
   'world.js' here wrote into whatever directory the generator
   happened to be run from and left the real map untouched. */
const OUT = require('path').join(__dirname, '..', 'assets', 'js', 'map', 'world.js');
fs.writeFileSync(OUT, head + body + '\n};\n');
console.log('wrote ' + OUT);

const kb = n => (n / 1024).toFixed(1) + ' KB';
console.log('world.js   ' + kb(fs.statSync(OUT).size));
console.log('  rest     ' + kb(restD.length));
console.log('  graticule' + kb(grat.length));
Object.entries(out).sort((a, b) => b[1].d.length - a[1].d.length)
  .forEach(([cc, v]) => console.log('  ' + cc + '  ' + kb(v.d.length).padStart(9)
    + '   anchor ' + v.cx + ',' + v.cy + '  r' + v.r));
