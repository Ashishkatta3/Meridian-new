# Meridian, v42

The whole site, not a patch. Everything the site needs is in this
folder; push it as it stands.

Service worker version is **v42** and all 115 asset tags in
`index.html` are stamped `?v=42` to match. Do not bump one without
the other.

---

## 0. Wave two: Turkey, Indonesia, China

Three countries, 750 places, written to the same depth as wave one
rather than summarised. They are in the atlas from the start, which
means they are in the search box, the planner, trips, the world map
and the season advice on the same footing as the fifteen before
them.

**Scale.**

| country | places | regions | average guide |
|---|---|---|---|
| Turkey | 170 | 16 provinces and coasts | 377 words |
| Indonesia | 260 | 22 provinces | 365 words |
| China | 320 | 33 provinces | 354 words |

Every place has three paragraphs of introduction, six things to see
and the four practical lines. The atlas now holds **3,741 places
across 19 countries**, 3,339 of them outside the United States.

**New data files.**

- `assets/js/data/tr.places.js`, `id.places.js`, `cn.places.js` —
  the place tables, region tables and the helper predicates each
  country's live panel needs.
- `assets/js/data/tr.guide.js`, `id.guide.js`, `cn.guide.js` — the
  written guides, plus a `TR_WIKI` / `ID_WIKI` / `CN_WIKI` override
  map so the photo resolver asks for the right article title.
- `assets/js/core/tr.live.js`, `id.live.js`, `cn.live.js` — the
  live panels.
- `assets/js/pages/tr.js`, `id.js`, `cn.js` — generated from
  `pages/es.js` by `tools/genpages.js`, byte-identical on
  regeneration.

**What each country's live panel knows that a generic one would
not.**

- *Turkey.* The Anatolian plateau snow line against the coast, the
  meltem wind on the Aegean, Saharan dust, the earthquake belt, and
  the clock-against-sun gap from a country one zone wide.
- *Indonesia.* Three time zones, and the national dry-season rule
  being wrong for Sumatra and backwards in Maluku, so the monsoon
  note is per-province rather than per-country. Also the four-level
  volcano alert system, the Jul–Oct haze, Indonesian Throughflow
  currents for divers, and seismicity everywhere.
- *China.* The Qinling–Huai heating line, which decides whether a
  building has heating at all in January. One clock across five
  thousand kilometres, with Xinjiang's unofficial second time.
  Altitude bands for the plateau, Gobi spring sand against winter
  particulates, typhoons by coastal province, permit requirements
  for Tibet, and Golden Week and Spring Festival overriding the
  weather in the season advice.

---

## 1. Four real bugs found by the regression suite

These were live defects, not harness noise.

**The world map was missing the three new countries.**
`tools/gen-world.js` wrote its output to a bare relative path
`world.js`, so it dropped a file into whatever directory it was run
from and left `assets/js/map/world.js` untouched. The map had been
stuck at 16 countries. The generator now resolves its output
against its own location, and the map is regenerated at 19
countries.

**Every seismic row on a Turkey, Indonesia or China place page
threw.** All three live files called `lkSeismic()`, which does not
exist; the helper is `lkQuakes()`. Fixed in all three, and there is
now a check that every `lk*` call in the codebase resolves to a
real function.

**The automatic day/night theme was stuck on dark.**
`core/is.live.js` defined `isDaylight(p)` for Iceland, which
clobbered `core/sun.js`'s `isDaylight(when)` because it loads
later, so `app.js` was calling the Iceland version with no
argument. The Iceland helper is now `isDaylightFor` and carries a
comment saying why.

**The trips page would have thrown on load once Turkey landed.**
`pages/trips.js` declared `const TR_FLAG` for trip flags and
`data/tr.places.js` declares `TR_FLAG` for Turkey's flag labels; a
duplicate top-level `const` is a hard error that kills every
script after it. The trips one is now `TRIP_FLAG`. There is a new
sweep that walks every script in `index.html` in load order and
reports any identifier declared twice.

---

## 2. House style applied to the three older countries

Costa Rica, India and Italy were written before the no-em-dash
rule and carried 1,238 of them between them. All rewritten as
commas, colons, semicolons or separate sentences, depending on what
the sentence was doing; nothing was deleted and every file still
parses to the same guide count. Zero em dashes remain in any of the
18 guide files.

The style sweep itself was wrong: it counted the file header
comments, several of which document the house style by listing the
words they avoid. It now strips comments before checking.

---

## 3. Harness fixes

Three suites asserted hardcoded totals that go stale every time a
country lands, and were reporting false failures: the atlas country
and place counts, and the world page's card count. All three now
derive the expected number from the atlas and check internal
consistency instead, so they will not need touching again.

---

## 4. Test results

| suite | checks | result |
|---|---|---|
| route sweep, 169 routes x 2 viewports | 338 page loads | pass |
| data integrity | 409 | pass |
| atlas registry | 74 | pass |
| season advice | 33 | pass |
| identifier collisions across all scripts | 1 | pass |
| style sweep, 18 guide files | 0 violations | pass |
| guide depth floor | all 3,741 | pass |
| repetition across the 750 new guides | 0 problems | pass |
| photo resolver, 750 new places | 0 malformed | pass |
| lazy loading | 18 | pass |
| service worker upgrade | 17 | pass |
| planner | 24 | pass |
| section jumps | 13 | pass |
| trip dates | 9 | pass |
| wave-two smoke | 28 | pass |
| wave-two world page and search | 22 | pass |
| wave-two planner season advice | 15 | pass |
| wave-two trips | 13 | pass |
| wave-one suites, re-run | 76 | pass |

`tools/genpages.js` regenerates all 14 generated page modules
byte-identically, confirmed by running it twice and comparing
checksums.

---

## 5. Still open

- **Attractions inside non-US countries are not searchable.** Only
  the places are. A place's attractions are in its guide but the
  search index does not reach into them, so searching for a named
  thing inside a city will not find it unless the city matches.
  Fixing this means extending the index to guide `see` entries
  across all 18 countries.
- **`data-esphoto` is still the attribute name** in every
  generated page module, including the ones for countries that are
  not Spain. It works, it is just misleadingly named, and renaming
  it means touching the template and regenerating.

## 6. Keys

`assets/js/core/config.js` holds browser keys only. The Supabase
`service_role` key and the Resend API key are not in this folder
and must not be; both belong as Edge Function secrets, as
`supabase/functions/README.md` says. Swept the whole folder before
packaging to confirm.
