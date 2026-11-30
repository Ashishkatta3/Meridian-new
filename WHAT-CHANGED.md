# Meridian — Mexico, Peru, France, Portugal, Morocco

Twenty-eight files. Drop them into the repo over the existing ones,
keeping the paths, and push. Nothing else in the project changes.

Service worker version is **v38**, and every asset tag in `index.html`
is stamped `?v=38` to match. Do not bump one without the other.

## What is new

| Country  | Places | Regions | Guides | Photo overrides |
|----------|-------:|--------:|-------:|----------------:|
| Mexico   |    232 |      21 |    232 |             209 |
| Peru     |    133 |      14 |    133 |             129 |
| France   |    189 |      15 |    189 |             189 |
| Portugal |    128 |      12 |    128 |             128 |
| Morocco  |    126 |      15 |    126 |             115 |
| **Total**|  **808**| **77** | **808**|         **770** |

The atlas now carries twelve countries and 2,104 places with written
guides.

Guide depth, measured the same way the test suite measures it:

```
MX   322 words   6.0 things to see   3.0 intro paragraphs
PE   312         6.0                 3.0
FR   320         6.0                 3.0
PT   315         6.0                 3.0
MA   307         6.0                 3.0
```

That sits in the same band as Spain (377), Egypt (336) and Iceland
(318), which is the depth you accepted for those three.

## New files

**Place data** — `assets/js/data/{mx,pe,fr,pt,ma}.places.js`
Packed-array records in the existing format. Each file also carries the
helpers its own country needs and nothing else: Mexico has four
distinct sea bodies and a hurricane-season test, Peru carries a
per-place elevation table because the packed record has no elevation
field, France has a tide and a mistral test, Portugal has three time
zones and a nortada test, Morocco has an elevation table and a chergui
test.

**Guides** — `assets/js/data/{mx,pe,fr,pt,ma}.guide.js`
Loaded lazily, one file per country, only when a place page in that
country is opened.

**Live panels** — `assets/js/core/{mx,pe,fr,pt,ma}.live.js`
The country-specific part of the right-hand panel. These are the files
that carry the local knowledge:

- Mexico: four time zones decided by region code, best hour at an open
  archaeological site, Atlantic and Pacific hurricane seasons as
  separate windows, monarch and grey whale seasons.
- Peru: altitude leads the panel because it is what actually affects
  the visitor, soroche severity by metres, Inca Trail permit state
  including the February closure, the Colca condor window.
- France: lunch and dinner service with Sunday and Monday closures,
  the Mont-Saint-Michel tide, mistral when the wind is northerly in the
  Rhône corridor, lavender flowering split between Valensole and Sault.
- Portugal: three time zones with the Azores an hour behind, the
  afternoon nortada, why the Atlantic here is cold (upwelling), the
  Nazaré canyon, levada walking conditions.
- Morocco: the Hijri date and what Ramadan and Eid actually mean for
  opening, Friday prayer hours for the souks, chergui, desert night
  temperatures, snow on the Atlas passes.

**Page modules** — `assets/js/pages/{mx,pe,fr,pt,ma}.js`
Index, region and place views per country, on the shared placeview
layout.

## Changed files

- `index.html` — five nav links, five footer links, the five data,
  live and page script tags, the counts in the footer prose and the
  meta description. All asset tags at `?v=38`.
- `sw.js` — `VERSION` to `v38`; the fifteen new files added to
  `SHELL_FILES`.
- `assets/js/core/router.js` — route blocks for `#/mexico`, `#/peru`,
  `#/france`, `#/portugal` and `#/morocco`, each with place, region and
  index forms.
- `assets/js/core/lazy.js` — `GUIDE_SRC` extended with the five new
  countries.
- `assets/js/core/photos.js` — a title resolver per country. Peru's
  handles the Quechua hua/wa and q/k spelling pairs; Morocco's handles
  the French transliterations (ou/u, ch/sh, El/Al); France's and
  Portugal's strip the leading `Château de`, `Mosteiro`, `Serra` and
  similar so the lookup is on the name rather than the building type.
- `assets/js/data/photos.js` — nine entries removed that were not
  photographs. Among them Moab, Utah was showing a map of the Iron Age
  kingdoms around Israel, and several US places were showing census
  locator maps. With the entries gone those places resolve live to real
  pictures.
- `assets/css/pages.css` — the nav bar now scrolls sideways on desktop
  with a gradient fade at the edge. Eighteen links do not fit at laptop
  width and were pushing the page into horizontal overflow on **every**
  route, the older ones included. The phone block undoes it and keeps
  the wrapped layout.
- `tools/validate-photos.js` — extended to all twelve countries. Run it
  locally, where the network is open; see below.

## One bug worth knowing about

Every one of the five generated page modules was calling
`guideReady('ES')` rather than its own country code. The effect was
that opening a Mexican, Peruvian, French, Portuguese or Moroccan place
fetched **Spain's** guide file and rendered no written content at all.
The pages looked finished — title, photo, tags, live panel, nearby —
with the entire written half silently missing.

It is fixed in all five files, and the generator that produced them is
fixed too so a regeneration cannot bring it back. There is now a test,
`guideprobe.js`, that loads one place per country and checks for a
phrase that exists only in that country's own guide file, so this
particular failure cannot return unnoticed.

## Photos

Everything here resolves live against Wikimedia; no images are bundled.
770 curated title overrides are included for the places where a plain
name lookup finds the wrong article, and there are no title collisions
across the twelve countries.

The container this was built in cannot reach Wikimedia, so the image
URLs themselves have not been checked against the live service. Run

```
node tools/validate-photos.js
```

from the repo root on your machine. It uses the site's own
`photoTitles()` so it tests the real resolution path rather than a
reimplementation of it. `--titles` runs the offline structural checks
only, which is useful in CI.

## Still outstanding

The twelve country sections remain separate from the main atlas: their
places are not in the global search, cannot be marked been or want, and
do not appear in trips, the planner or the cloud sync. Wiring them in
is a single piece of work across all twelve rather than five, which is
why it has not been done piecemeal. Say the word and it is next.

Costa Rica's 113 guides and India's 305 still contain em dashes,
because both predate that rule. Stripping them is mechanical and I can
do it whenever you want.
