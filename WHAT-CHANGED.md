# Meridian, v40

The whole site, not a patch. Everything the site needs is in this
folder; push it as it stands.

Service worker version is **v40** and every asset tag in
`index.html` is stamped `?v=40` to match. Do not bump one without
the other.

---

## 0. Wave one of the new countries: Thailand, Vietnam, South Korea

Three countries, 510 places, all written up to the same depth as
Italy rather than summarised. They are in the atlas from the start,
which means they are in the search box, the planner, trips and the
world map on the same footing as the twelve that came before.

**Scale.** Thailand 170 places across 15 regions, Vietnam 170
across 14, South Korea 170 across 14. Every place has three
paragraphs of introduction, six things to see and the four
practical lines, which averages 324, 322 and 308 words a guide.

**New data files.**

- `assets/js/data/th.places.js`, `vn.places.js`, `kr.places.js` —
  the place tables, region tables and the helper predicates each
  country's live panel needs.
- `assets/js/data/th.guide.js`, `vn.guide.js`, `kr.guide.js` — the
  written guides, plus a `TH_WIKI` / `VN_WIKI` / `KR_WIKI` override
  list for the photograph lookup (39, 59 and 53 entries).
- `assets/js/core/th.live.js`, `vn.live.js`, `kr.live.js` — the
  live panels: local time against the sun, season note, weather,
  sea state, air quality, holidays, sunrise and moon.
- `assets/js/pages/th.js`, `vn.js`, `kr.js` — the country, region
  and place views, generated from the shared page template.

**Wired into everything that already existed.**

- `core/atlas.js` carries three more rows, so 114 new region codes
  join the registry. All 391 codes checked for collisions; none.
- `core/season.js` has curated peak, shoulder and low months for
  each, plus the weather and event windows the planner reads when
  you put dates on a trip: Thailand's burning season and the two
  monsoons on opposite coasts, Vietnam's central wet season and the
  two rice harvests, Korea's blossom front and foliage line.
- `core/lazy.js` loads each guide file only when you open a place
  in that country, which keeps the first paint the same size as
  before.
- `tools/gen-world.js` now emits Thailand, Vietnam and Korea on the
  world map, each with a click radius capped at half the distance
  to its nearest neighbour. Thailand and Vietnam sit thirteen
  pixels apart at this projection, so two equal discs would have
  meant clicking one and getting the other.
- `core/photos.js` has a resolver per country, because the
  transliteration differs: Ko against Koh and the generic words
  Wat, Doi, Khao and Ao for Thailand; the accented and plain forms
  plus Chua, Nui and Hang for Vietnam; the fused suffixes -sa,
  -san, -gung and the pre-2000 romanisation of the initial
  consonant for Korea.

**Korea-specific detail.** `kr.places.js` computes a blossom date
and a foliage date per place from its latitude and elevation,
because the cherry front moves north up the peninsula over about
three weeks and the autumn colour line moves south. `kr.live.js`
reads both, so a place page says how many days from blossom or
foliage *that* place is rather than quoting one national date.

**Still to come.** Wave two is Turkey, Indonesia and China at the
same depth, with Indonesia at 260 places and China at 320. Their
region codes are already reserved and checked against the existing
391, so nothing in this release has to move when they land.

---

## 1. The twelve countries are part of the atlas now

They were twelve islands. Each had its own place table in its own
namespace and its own page, and nothing else could see any of them:
2,079 places existed and could be reached only by walking in
through their own country's page. They were not in the search box,
could not go in a trip, and did not exist as far as the planner was
concerned.

**New: `assets/js/core/atlas.js`.** One registry over all thirteen
place tables. A place id always begins with its own region code and
no region code is claimed by two countries (277 codes, checked), so
working out that `CDX-centro-historico` is Mexican is a lookup on
`CDX` rather than a scan of two and a half thousand places.

What that let the rest of the site do:

- **Search** covers the whole atlas, 2,481 places. Anything outside
  the United States carries its country on the second line, because
  the region alone stops being enough once there is a Córdoba in
  Spain and another in Mexico, a Valencia in both, and a Toledo in
  Spain and in Ohio.
- **Trips and the planner** take a foreign place as a stop. The
  planner's own search reaches them too.
- **The bucket list grid** on the Trips page is the whole atlas
  rather than the 402 American places, with a country filter and,
  once a country is chosen, a region filter under it.
- **`placeGet()` falls through to the atlas** when an id is not
  American. That one change is what let about sixty call sites
  written when the United States was the only country (the
  planner's internals, the printable day sheet, the photo painter,
  the offline cache) carry a Kyoto without being rewritten. An
  American id is found first and returns before the fallback, so
  nothing about the American path changed, including its speed.

A link to `#/place/<foreign id>` now redirects to that country's
own page rather than rendering the American layout, which matters
for anything bookmarked or shared before the countries existed.

## 2. The World

**New: `#/world`, `assets/js/pages/world.js`, `assets/css/world.css`.**

The twelve country links are gone from the nav. In their place is
one **The world** dropdown, grouped by continent and built at run
time from the registry, so adding a country no longer means editing
`index.html`. The same list fills the footer.

The world page has a real map: Natural Earth 1:50m outlines,
public domain, on an Equal Earth projection, which draws every
country at its true relative size rather than Mercator's. Countries
are coloured by whether you have been or want to go, and every one
also gets an invisible disc at its centre so that Costa Rica and
Iceland are clickable in practice and not only in theory. Clicking
a country scrolls to its card rather than marking it: a mis-click
on something the size of Costa Rica should not silently change what
the page records about you.

Below the map, the twelve countries grouped by continent, each with
**Been** and **Want** on the card, a count of what is inside, and a
way through to that country's own section.

Marking is at **country** level here, as asked. A country mark is
stored in the same place as a place mark, under a key no place can
have (`c:MX`), so it rides the same cloud sync and the same offline
copy with no second table to keep in step. `markCounts()` and
`markedIds()` step over those keys, so the atlas counters on the
home page still count places.

**New: `assets/js/map/world.js`** holds the geometry, and
**`tools/gen-world.js`** regenerates it when a country is added. It
is 250 KB and is fetched on demand by `core/lazy.js`, exactly like
the guide files, so a visitor who never opens the world page never
downloads it.

## 3. The planner

**Dates now tell you something.** They already existed and all they
did was number the days. **New: `assets/js/core/season.js`.** Given
the dates and wherever the trip actually goes, it answers from
three sources:

- **Curated.** Peak, shoulder and low season per country, what the
  weather does then, and the festivals and closures that matter,
  with region-specific notes where a country is too big for one
  answer. It knows that the Inca Trail closes for the whole of
  February, that Golden Week is the worst week of the year to move
  around Japan, and that Día de Muertos fills Oaxaca and does
  nothing to Baja. Ramadan and Eid are worked out from the Islamic
  calendar and Semana Santa from the date of Easter, rather than
  tabulated, because a table goes stale and then quietly
  misinforms someone a year later.
- **Nager.Date, live.** Public holidays for each country the trip
  touches. A public holiday is the cheapest crowd forecast there
  is and the one people most often forget.
- **Open-Meteo's archive, live.** The real temperature and rainfall
  over the trip's own dates across the last five years, for the
  place rather than the country. "Around 9°C by day, rain about one
  day in three" beats "cold".

Warnings sort to the top. The curated half needs no network and is
on screen before the first request leaves; the two live halves fill
in behind it.

**The duplicate-day bug is fixed.** `tripAddDay` numbered from
`days.length + 1`, so with Day 1, 2 and 3, deleting Day 2 and
adding a day gave you two Day 3s. Numbers are now derived from
position on every change, and an `auto` flag means a day you have
named yourself is never renumbered. Trips already saved with
duplicate names are repaired on load. Deleting a day also returns
its stops to the ideas list rather than dropping them.

## 4. Fixes found while testing

- **Place photos on nine countries were drawn at natural size,
  anchored top left and tiled.** `.it-hero.is-on` had no
  `background-size`. Italy and Costa Rica insert a child `<img>`
  and were fine; every country from Japan onwards paints the
  hero's own background and was not, so on a tall photograph you
  saw a corner of empty sky. This is the one you reported, and it
  was six countries wider than it looked.
- **The photo credit was unstyled on those same nine countries**,
  rendering as bare text dropped on the picture: they emit
  `it-hero-cr` and only `it-hero-credit` was styled.
- **Three colour tokens were used but defined nowhere**: `--line`,
  `--fg` and `--bg`. An undefined `var()` does not fall back to
  anything sensible, it makes the whole declaration invalid and
  the declaration is dropped. So the jump bar on all twelve
  country pages had no border and no "you are here" state, the
  live panel's Show more had no border, the planner's date inputs
  had no border, no background and no focus ring, and the
  "Forgotten your password?" link had no underline. They are
  `--rule`, `--ink` and `--panel` now.
- **`--gold` was used four times with the dark theme's value
  hardcoded as a fallback**, so three of them painted a dark colour
  onto the light theme, and the fourth had no fallback at all and
  silently lost the caution stripe on alerts. `--gold` and `--bad`
  are real theme tokens now.
- **The nav's sideways scroll is gone.** It existed because
  eighteen links did not fit at laptop width. Six do, and the
  overflow it used would have clipped the new dropdown.
- **Tag filters were guessing about foreign places.** `tagsOf()`
  reads American state codes and American place-name patterns.
  The other twelve countries ship curated tags on every record, so
  the data is now the answer there. Running the American rules
  over them had produced real nonsense: every Mexican national
  park came back with no hiking and no camping, because those
  rules key off the American kind codes.

## 5. Section jumps on the American pages

The country pages had them and the American ones did not, which was
backwards: the American pages are the long ones. Each section
registers itself as it is built, because which sections exist
depends on the place (a park has park information and no
restaurants, a city the other way round), so the bar can never
offer a link to a section that is not there. Fewer than two
sections and there is no bar. Same component and same handlers as
the country pages.

## 6. Password reset

Already built and working: **Forgotten your password?** on the
account page sends a Supabase recovery link to `#/recover`, which
is a separate route from `#/reset` (that one clears a stuck service
worker cache and would wipe the recovery session out). Covered by
the UI test.

---

## Tests

Everything below runs against this folder.

| Suite | Checks | What it covers |
|---|---:|---|
| `dataintegrity.js` | 281 | place data, region codes, routes, registry |
| `run.js` | 120 routes × 2 | every route at two widths, console errors, unstubbed hosts |
| `atlastest.js` | 63 | the registry, the `placeGet` fallthrough, search, stops |
| `seasontest.js` | 33 | season advice: region codes, windows, movable feasts |
| `worldshot.js` | 33 | the world page, the dropdown, trips filters, phone |
| `uitest.js` | 36 | general UI, including password reset |
| `plannertest.js` | 24 | day numbering, the date advice, planner search |
| `guideprobe.js` | 24 | each country's guides reach the DOM |
| `tztest.js` | 31 | local time, from five timezones |
| `lazytest.js` | 18 | lazy guide loading |
| `sw-test.js` | 17 | the service worker |
| `jumptest.js` | 13 | section jumps, and that every token resolves |
| `daytest.js` | 9 | the day model, including healing old trips |

## Adding the next country

Eleven places to touch. The registry removed two of them (the nav
and the footer build themselves now) and added two of its own.

1. `assets/js/data/<cc>.places.js` — packed records, a region table,
   `<cc>PlaceGet`, `<cc>RegionName`, `<cc>KindLabel`. Region codes
   must be three letters and must not collide with the 277 already
   in use; `dataintegrity.js` checks this.
2. `assets/js/data/<cc>.guide.js` — the written guides.
3. `assets/js/core/<cc>.live.js` — the live panel.
4. `assets/js/pages/<cc>.js` — index, region and place views. Check
   it calls `guideWarm('<CC>')` with **its own** code; getting this
   wrong renders every place page with no writing at all and looks
   completely fine otherwise. `guideprobe.js` catches it.
5. `assets/js/core/atlas.js` — one row in `ATLAS_COUNTRIES`. This is
   what puts the country in search, trips, the planner, the nav
   dropdown, the footer and the world page's list, all at once.
6. `assets/js/core/lazy.js` — one line in `GUIDE_SRC`.
7. `assets/js/core/router.js` — the three route forms.
8. `assets/js/core/photos.js` — a title resolver, if the country's
   names need one.
9. `tools/gen-world.js` — the ISO numeric code in `WANT`, then
   rerun it to regenerate `assets/js/map/world.js`.
10. `assets/js/core/season.js` — a `SEASON` entry. **Without one the
    country silently gets no date advice in the planner.** Every
    month must fall in exactly one of peak, shoulder and low;
    `seasontest.js` checks that, and that every region code named in
    an event actually exists.
11. `index.html` and `sw.js` — the four script tags and the same four
    in `SHELL_FILES`, and bump `?v=` and `VERSION` together.

## Flags

Things worth knowing, none of them breaking:

- **Attractions inside the twelve countries are not searchable, only
  the places are.** The 6,000-odd American things to do live in
  `spots.js`, which is always loaded, so they can be indexed. The
  other countries carry theirs inside their guide files, which are
  loaded one country at a time on demand. Indexing them would mean
  loading all twelve guides, several megabytes, on every visit. A
  real fix would be a small separate index file per country; worth
  doing, not worth doing by accident.
- **Costa Rica's 113 guides and India's 305 still contain em
  dashes.** Both predate that rule. Stripping them is mechanical
  and I can do it whenever you want.
- **The photo URLs have not been checked against Wikimedia**, because
  this container cannot reach it. Run `node tools/validate-photos.js`
  locally before you push.
- **Public holidays for Morocco and Egypt may not appear.** Nager.Date
  does not cover every country and I could not reach it from here to
  check. If they are not covered, that one row is simply absent for
  those two; nothing else changes and nothing errors.
- **The world map is 250 KB** and grows with each country added. It
  is fetched only by the world page, so it costs nothing elsewhere,
  but if it gets much past 400 KB it is worth dropping the backdrop
  to a coarser dataset again in `tools/gen-world.js`.
- **The nine generated page modules still name their photo
  placeholders `data-esphoto`**, after the Spain template they were
  generated from. Each module only ever reads inside its own mounted
  view and one view is mounted at a time, so it is a readability
  wart rather than a collision. Say the word and I will rename them.

## Photos

Everything resolves live against Wikimedia; no images are bundled.
The container this was built in cannot reach Wikimedia, so run

```
node tools/validate-photos.js
```

from the repo root on your machine, where the network is open.
`--titles` runs the offline structural checks only.
