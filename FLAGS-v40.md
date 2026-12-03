# Meridian v40 — flags after wave one

## Delivered
Thailand, Vietnam and South Korea: 510 places, 510 written guides,
all three wired into the atlas, search, planner, trips, world map
and the season advice. Service worker at v40, `?v=40` throughout.

## Test results

| suite | checks | result |
|---|---|---|
| route sweep, 145 routes x 2 viewports | 290 page loads | pass |
| atlas registry | 73 | pass |
| data integrity | 281 | pass |
| UI | 36 | pass |
| planner | 24 | pass |
| season advice | 33 | pass |
| wave-one smoke | 28 | pass |
| wave-one world page and search | 19 | pass |
| wave-one planner season advice | 14 | pass |
| wave-one trips | 13 | pass |
| guide rendering, 44 sampled pages | 44 | pass |
| day numbering | 9 | pass |
| section jumps | 13 | pass |
| lazy loading | 18 | pass |
| service worker | 17 | pass |
| timezones | 31 | pass |
| photo resolvers, 510 places | 510 | pass |
| repetition across the 510 new guides | 510 | pass |

The route sweep reports 16 notes, all of them the eight
deliberately invalid region codes across two viewports. Each one
renders "No such region." with a link back to its country, which
is what it is supposed to do. No unstubbed hosts, no console
errors, no sideways scroll at phone width on any route.

## Open items, for a decision

1. **Em dashes in the three oldest countries.** Costa Rica (220),
   India (567) and Italy (451) were written before the no-em-dash
   rule. Every country from Japan onwards is clean. A verified fix
   exists and is not applied.

2. **Attractions inside the non-US countries are not searchable.**
   The US places carry a `SPOTS` table that puts roughly 6,000
   individual attractions in the search index. The other fifteen
   countries carry their things-to-see inside their guide files,
   which load one country at a time, so the places are searchable
   and the attractions within them are not. Fixing it means either
   a separate index file or building the index as guides load.

3. **Wave two** is Turkey (170), Indonesia (260) and China (320).
   Region codes are reserved and checked against the existing 391.

4. **Photograph lookup needs the live site.** This container cannot
   reach Wikimedia, so the resolvers are verified by their output
   rather than against live articles. The first load on Vercel is
   what will show any title that misses; the `TH_WIKI`, `VN_WIKI`
   and `KR_WIKI` override lists are where a miss gets corrected.

5. **`data-esphoto`** is still the attribute name in the generated
   page modules for every country, because the generator was first
   written for Spain. Cosmetic, and a rename touches 15 files.
