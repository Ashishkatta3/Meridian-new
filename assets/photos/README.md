# assets/photos

Photographs Meridian hosts itself, written here by
`node tools/photos-hq.js --run`.

Naming is `<place id>-<width>.jpg`, e.g. `CO-denver-1600.jpg` and
`CO-denver-640.jpg`. The width is in the filename because the runtime
picks the right one for the box it is drawing: a card asks for 640 and
a hero asks for 1600, instead of every card downloading a hero.

Credits for everything in here are in `PHOTO-CREDITS.md` at the repo
root, regenerated on every run.

This folder is empty in a fresh checkout — run the tool to fill it.
