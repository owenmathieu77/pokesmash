
// ================================================================ FAVORIS (avec chromatique mémorisé et stade verrouillé)
const FAV_KEY = 'pokesmash.favs';
let FAVS = [];
try { FAVS = JSON.parse(localStorage.getItem(FAV_KEY) || '[]').filter(f => f && CHAR_BY_ID[f.id] !== undefined); } catch (e) { FAVS = []; }
function favStore() { try { localStorage.setItem(FAV_KEY, JSON.stringify(FAVS)); } catch (e) { /* ignoré */ } if (typeof accDirty === 'function') accDirty(); }
const favFind = id => FAVS.find(f => f.id === id);
function favSet(id, shiny, lock) { const f = favFind(id); if (f) { f.shiny = !!shiny; f.lock = !!lock; } else FAVS.push({ id, shiny:!!shiny, lock:!!lock }); favStore(); }
function favDel(id) { FAVS = FAVS.filter(f => f.id !== id); favStore(); }
const famHasFav = fi => FAVS.some(f => FAM_OF[f.id] === fi);
function favMark(ch, shiny) {
  const on = !!favFind(ch.id);
  return h('span', { class:'favmark' + (on ? ' on' : ''), title:on ? 'Retirer des favoris' : 'Ajouter aux favoris', onclick(e) { e.stopPropagation(); e.preventDefault(); if (on) favDel(ch.id); else favSet(ch.id, shiny, false); showSelect(); } }, on ? '★' : '☆');
}
function favBarEl() {
  if (!FAVS.length) return h('div', { class:'favbar' }, h('span', { class:'hint' }, '★ Favoris : touchez ☆ sur un Pokémon, ou « Ajouter aux favoris » dans la fenêtre de forme (chromatique et verrou de stade sont mémorisés).'));
  return h('div', { class:'favbar' }, h('b', { class:'favt' }, '★'), FAVS.map(f => {
    const ch = CHARS[CHAR_BY_ID[f.id]];
    return h('button', { class:'favchip', title:ch.name + (f.shiny ? ' chromatique' : '') + (f.lock ? ' · stade verrouillé' : ''), onclick() { pickChar(CHAR_BY_ID[f.id], f.shiny, f.lock); } },
      portraitEl(ch, f.shiny, 'favimg'), h('span', null, ch.name + (f.shiny ? ' ✨' : '') + (f.lock ? ' 🔒' : '')),
      h('i', { class:'x', title:'Retirer', onclick(e) { e.stopPropagation(); favDel(f.id); showSelect(); } }, '✕'));
  }));
}
