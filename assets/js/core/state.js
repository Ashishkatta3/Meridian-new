/* ===========================================================
   WHAT THE USER HAS MARKED

   Been and want live on individual places — a city, a park, a
   shore — never on a whole state. A state is geography; you do
   not "visit Texas", you visit Big Bend and Austin.

   MARKS   placeId -> 'been' | 'want'

   Storage is wrapped in try/catch throughout: iOS Safari with
   "block all cookies" throws on localStorage rather than
   returning null, and an unguarded read would kill the file.
   =========================================================== */

const MARK_KEY = 'meridian.marks';

let MARKS = (function(){
  try { return JSON.parse(localStorage.getItem(MARK_KEY) || '{}') || {}; }
  catch(e){ return {}; }
})();

function markOf(id){ return MARKS[id] || ''; }

function setMark(id, value){
  if (value) MARKS[id] = value; else delete MARKS[id];
  try { localStorage.setItem(MARK_KEY, JSON.stringify(MARKS)); } catch(e){}
  document.dispatchEvent(new CustomEvent('marks:changed', { detail:{ id:id, value:value } }));
  /* and up to the account, so the map you fill in on a laptop is the
     map you see on a phone */
  if (typeof marksPush === 'function') marksPush(id, value);
}

/* every mark, for syncing */
function allMarks(){ return Object.assign({}, MARKS); }

/* Replace the lot — used when the account's marks come down. */
function marksReplace(next){
  MARKS = next || {};
  try { localStorage.setItem(MARK_KEY, JSON.stringify(MARKS)); } catch(e){}
  document.dispatchEvent(new CustomEvent('marks:changed', { detail:{ id:null, value:null } }));
}

/* been -> want -> unmarked -> been */
function cycleMark(id){
  const now = markOf(id);
  setMark(id, now === 'been' ? 'want' : now === 'want' ? '' : 'been');
  return markOf(id);
}

/* The world page marks whole COUNTRIES been or want, and those live
   in this same store under a key no place can have ("c:MX"), so
   that they ride the same cloud sync and the same offline copy with
   no second table to keep in step. Everything that counts or lists
   places has to step over them, or the atlas counter on the home
   page starts reporting countries as though they were cities. */
function markIsCountry(id){ return String(id || '').slice(0, 2) === 'c:'; }

function markCounts(){
  let been = 0, want = 0;
  for (const k in MARKS){
    if (markIsCountry(k)) continue;
    if (MARKS[k] === 'been') been++; else if (MARKS[k] === 'want') want++;
  }
  return { been: been, want: want, total: been + want };
}

/* Everything marked, as ids. Places only, for the same reason. */
function markedIds(kind){
  return Object.keys(MARKS).filter(id => !markIsCountry(id) && (!kind || MARKS[id] === kind));
}
