
// ================================================================ SÉLECTION FAÇON SMASH BROS : mains-curseurs, jetons, forme/chromatique/verrou à la manette
const HS = { hands:[], scroll:0, raf:0, last:0, mouseHand:0, keys:{}, mouseActive:false, tIdx:0 };
const HAND_SVG = '<svg viewBox="0 0 48 48"><g fill="#fff" stroke="#1a1a24" stroke-width="2.5" stroke-linejoin="round"><path d="M14 23V9a3.5 3.5 0 0 1 7 0v12h1v-7a3.5 3.5 0 0 1 7 0v8h1v-5a3.5 3.5 0 0 1 7 0v11c0 9-5 14-13 14-6 0-9-3-12-8l-4-7a3 3 0 0 1 5-3z"/></g><rect x="13" y="38" width="22" height="7" rx="3" fill="var(--c)" stroke="#1a1a24" stroke-width="2.5"/></svg>';
const SEL_PAD = { A:0, B:1, X:2, Y:3, LB:4, RB:5, LT:6, RT:7, BACK:8, START:9, UP:12, DOWN:13, LEFT:14, RIGHT:15 };
const hActive = k => !!(S && S.slots[k] && S.slots[k].kind === 'human' && editable(k));
const famOfCi = ci => CHARS[ci].custom ? -1 : FAM_OF[CHARS[ci].id];
function formsOf(ci) { const ch = CHARS[ci]; if (ch.custom || ch.isCustom) return [ci]; const fid = ch.mega ? ch.baseId : ch.id, fam = FAM_OF[fid]; if (fam === undefined) return [ci]; return [].concat(...FAMILIES[fam]).map(id => CHAR_BY_ID[id]).concat(MEGAS_OF_FAM[fam] || []); }
function slotForm(slot, d) {
  const s = S.slots[slot]; if (!s || s.char < 0 || !editable(slot)) return; const L = formsOf(s.char), i = L.indexOf(s.char);
  S.active = slot; pickChar(L[(i + d + L.length) % L.length], s.shiny, s.lock);
}
function slotToggle(slot, what) {
  const s = S.slots[slot]; if (!s || s.char < 0 || !editable(slot)) { if (s && s.char < 0) toast('Choisissez d\'abord un Pokémon'); return; }
  S.active = slot; pickChar(s.char, what === 'shiny' ? !s.shiny : s.shiny, what === 'lock' ? !s.lock : s.lock);
}
function selectCell(slot, cell) {
  if (!editable(slot) && !(S.slots[slot] && S.slots[slot].kind === 'cpu')) return;
  S.active = slot; const s = S.slots[slot];
  if (cell.classList.contains('rand')) { pickChar(randomForm(), Math.random() < .1); return; }
  const ci = +cell.dataset.ci; if (cell.classList.contains('cust')) { pickChar(ci, false); return; }
  const keep = s.char >= 0 && famOfCi(s.char) === famOfCi(ci);          // même famille : on garde le stade choisi
  pickChar(keep ? s.char : ci, s.shiny, keep ? s.lock : false);
}
function cellClick(e, ci, fi) {                                         // clic souris / toucher sur une case
  if (!document.querySelector('.hand-layer')) { if (fi >= 0) evoMenu(ci); else if (S && editable(S.active)) pickChar(ci, false); return; }
  const h0 = HS.hands[HS.mouseHand]; if (h0) { h0.x = e.clientX; h0.y = e.clientY; h0.src = 'mouse'; } handAct(HS.mouseHand, 'A');
}
function cycleSelect(el) { el.selectedIndex = (el.selectedIndex + 1) % el.options.length; el.dispatchEvent(new Event('change')); }
const tokenCenters = () => Array.from(document.querySelectorAll('.htoken')).map(t => ({ el:t, s:+t.dataset.s, x:parseFloat(t.dataset.x), y:parseFloat(t.dataset.y), vis:t.dataset.vis === '1' }));
function handAct(k, act) {
  const H = HS.hands[k]; if (!H || !S) return;
  const under = () => { const el = document.elementFromPoint(H.x, H.y); return el || document.body; };
  if (act === 'A') {
    const el = under(), cell = el.closest && el.closest('.cell');
    if (H.hold >= 0) { if (cell) { selectCell(H.hold, cell); H.hold = -1; sfx('item'); } else if (el.closest && el.closest('.slot') && S.slots[H.hold]) { H.hold = -1; } else H.hold = -1; return; }
    const tk = tokenCenters().filter(t => t.vis && Math.hypot(t.x - H.x, t.y - H.y) < 24 && (t.s === k || (S.slots[t.s] && S.slots[t.s].kind === 'cpu'))).sort((a, b) => Math.hypot(a.x - H.x, a.y - H.y) - Math.hypot(b.x - H.x, b.y - H.y))[0];
    if (tk) { H.hold = tk.s; sfx('ui'); return; }
    if (cell) { selectCell(k, cell); sfx('item'); return; }
    const slotEl = el.closest && el.closest('.slot'); if (slotEl) { const si = +slotEl.dataset.slot, inner = el.closest('button,select'); if (inner) { if (inner.tagName === 'SELECT') cycleSelect(inner); else inner.click(); } else if (editable(si)) { S.active = si; showSelect(); } return; }
    const ui2 = el.closest && el.closest('button,select,.hint a'); if (ui2) { if (ui2.tagName === 'SELECT') cycleSelect(ui2); else ui2.click(); sfx('ui'); return; }
    const inp = el.closest && el.closest('input[type=search]'); if (inp) inp.focus();
  } else if (act === 'B') {
    if (H.hold >= 0) { H.hold = -1; return; }
    const s = S.slots[k]; if (s && s.char >= 0 && editable(k)) { S.active = k; s.char = -1; s.shiny = false; s.lock = false; if (S.mode === 'host') lobbySend(); if (S.mode === 'guest') guestSendPick(); showSelect(); return; }
    if (k === 0 || k === S.you) { const b = document.querySelector('.sel-foot .btn'); if (b) b.click(); }
  } else if (act === 'Y') slotToggle(H.hold >= 0 ? H.hold : k, 'shiny');
  else if (act === 'X') slotToggle(H.hold >= 0 ? H.hold : k, 'lock');
  else if (act === 'LB') slotForm(H.hold >= 0 ? H.hold : k, -1);
  else if (act === 'RB') slotForm(H.hold >= 0 ? H.hold : k, 1);
  else if (act === 'LT' || act === 'RT') { const T = [''].concat(Object.keys(TYPE_COL)); let i = T.indexOf(S.tf || ''); i = (i + (act === 'RT' ? 1 : -1) + T.length) % T.length; S.tf = T[i]; showSelect(); toast(S.tf ? 'Filtre : ' + TYPE_ICON[S.tf] + ' ' + S.tf : 'Filtre : tous les types'); }
  else if (act === 'BACK') { S.favOnly = !S.favOnly; showSelect(); toast(S.favOnly ? '★ Favoris seulement' : 'Tous les Pokémon'); }
  else if (act === 'START') { const g = document.querySelector('.sel-foot .btn.go'); if (g) g.click(); }
}
function handsBefore(mode) { const g = document.querySelector('.sel-grid'); HS.scroll = (!mode && g) ? g.scrollTop : 0; }
function handsAttach() {
  const sel = document.querySelector('.sel'); if (!sel || !S) return;
  if (S.mode === 'guest' && S.you >= 0) S.active = S.you;                  // l'invité reste actif sur sa propre place
  if (!hActive(HS.mouseHand)) { const n = S.slots.findIndex((s, i) => hActive(i)); if (n >= 0) HS.mouseHand = n; }   // souris/clavier/toucher sur une main valide (place de l'invité en ligne)
  const g = sel.querySelector('.sel-grid'); if (g) g.scrollTop = HS.scroll;
  const layer = h('div', { class:'hand-layer' }); sel.appendChild(layer);
  const gr = g ? g.getBoundingClientRect() : { left:200, top:300, width:600, height:300 };
  for (let k = 0; k < S.slots.length; k++) {
    if (!HS.hands[k]) HS.hands[k] = { x:gr.left + gr.width * (.25 + .15 * k), y:gr.top + gr.height * .4, hold:-1, prev:{}, src:'pad' };
    const col = PCOL[k], s = S.slots[k]; if (!s || s.kind === 'off') continue;
    const tk = h('div', { class:'htoken' + (s.kind === 'cpu' ? ' cpu' : ''), style:'--c:' + col }, h('b', null, s.kind === 'cpu' ? 'CPU' : 'P' + (k + 1))); tk.dataset.s = k; layer.appendChild(tk);
  }
  for (let k = 0; k < S.slots.length; k++) if (hActive(k)) { const hd = h('div', { class:'hhand', style:'--c:' + PCOL[k] }); hd.dataset.k = k; hd.innerHTML = HAND_SVG + '<i>P' + (k + 1) + '</i>'; layer.appendChild(hd); }
  const hint = h('div', { class:'hhints' }, '🖱️ souris : clic = choisir · clic droit = formes · ', '🎮 A choisir/jeton · B annuler · Y ✨ · X 🔒 · LB/RB forme · LT/RT type · ⧉ favoris · ☰ lancer · stick droit : défiler', ' · ⌨️ flèches + Entrée · R ✨ · F 🔒 · Q/E forme · 1-4 : joueur de la souris'); const foot = sel.querySelector('.sel-foot'); if (foot) sel.insertBefore(hint, foot); else sel.appendChild(hint);
  bvAttach(sel, g);
  if (HS.mouseActive) sel.classList.add('hidecur');
  if (!HS.raf) { HS.last = performance.now(); HS.raf = requestAnimationFrame(handLoop); }
}
function tokenAnchors() {                                              // place chaque jeton sur la case de son Pokémon
  // deux passes : toutes les lectures de position d'abord, puis les écritures de style (évite un recalcul de mise en page par jeton)
  const g = document.querySelector('.sel-grid'); if (!g) return; const gr = g.getBoundingClientRect(), seen = {}, rects = new Map(), out = [];
  for (const t of document.querySelectorAll('.htoken')) {
    const k = +t.dataset.s, s = S.slots[k], H = HS.hands[k]; let x = -999, y = -999, vis = false, held = false;
    const hh = HS.hands.find(q => q && q.hold === k);
    if (hh) { x = hh.x + 14; y = hh.y + 22; vis = true; held = true; }
    else if (s && s.kind !== 'off' && s.char >= 0) {
      const ci = s.char, fi = famOfCi(ci), cell = fi >= 0 ? g.querySelector('.cell[data-fi="' + fi + '"]') : g.querySelector('.cell.cust[data-ci="' + ci + '"]');
      if (cell) {
        let r = rects.get(cell); if (!r) { r = cell.getBoundingClientRect(); rects.set(cell, r); }   // une seule lecture de layout par case
        const key = cell.dataset.fi + cell.dataset.ci; seen[key] = (seen[key] || 0) + 1;
        x = r.left + 15 + (seen[key] - 1) * 18; y = r.top + 15; vis = r.top > gr.top - 4 && r.bottom < gr.bottom + 4;
      }
    }
    out.push([t, x, y, vis, held]);
  }
  for (const [t, x, y, vis, held] of out) {
    if (t._held !== held) { t._held = held; t.classList.toggle('held', held); }
    if (t._tx !== x || t._ty !== y || t._vis !== vis) {
      t._tx = x; t._ty = y; t._vis = vis;
      t.style.transform = 'translate(' + (x - 15) + 'px,' + (y - 15) + 'px)'; t.style.opacity = vis ? 1 : 0; t.dataset.x = x; t.dataset.y = y; t.dataset.vis = vis ? '1' : '0';
    }
  }
}
function handLoop(now) {
  const sel = document.querySelector('.sel'), layer = document.querySelector('.hand-layer');
  if (!sel || !layer || !S) { HS.raf = 0; return; }
  const dt = Math.min(.05, (now - HS.last) / 1000); HS.last = now;
  const pads = (navigator.getGamepads ? Array.from(navigator.getGamepads()) : []).filter(p => p && p.connected), g = sel.querySelector('.sel-grid'), gr = g ? g.getBoundingClientRect() : null;
  let hovered = new Set();
  for (let k = 0; k < S.slots.length; k++) {
    const H = HS.hands[k]; if (!H || !hActive(k)) continue; const gp = pads[k], cur = {}; let dx = 0, dy = 0, sy = 0;
    if (gp) {
      const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0, dz = v => Math.abs(v) < .18 ? 0 : v;
      dx = dz(ax) * Math.abs(ax); dy = dz(ay) * Math.abs(ay); const b = i => gp.buttons[i] && gp.buttons[i].pressed;
      if (b(SEL_PAD.LEFT)) dx = -1; if (b(SEL_PAD.RIGHT)) dx = 1; if (b(SEL_PAD.UP)) dy = -1; if (b(SEL_PAD.DOWN)) dy = 1; sy = dz(gp.axes[3] || 0);
      for (const n of ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'BACK', 'START']) cur[n] = b(SEL_PAD[n]);
      if (dx || dy) H.src = 'pad';
    }
    if (k === HS.mouseHand) { const K = HS.keys; if (K.ArrowLeft) dx = -1; if (K.ArrowRight) dx = 1; if (K.ArrowUp) dy = -1; if (K.ArrowDown) dy = 1; if (K.ArrowLeft || K.ArrowRight || K.ArrowUp || K.ArrowDown) H.src = 'key'; }
    const sp = 820; H.x = clamp(H.x + dx * sp * dt, 4, innerWidth - 4); H.y = clamp(H.y + dy * sp * dt, 4, innerHeight - 4);
    if (g && gr) { if (H.src !== 'mouse') { if (H.y < gr.top + 46 && H.y > gr.top - 90 && dy < 0) g.scrollTop -= 640 * dt; else if (H.y > gr.bottom - 46 && H.y < gr.bottom + 90 && dy > 0) g.scrollTop += 640 * dt; } if (sy) g.scrollTop += sy * 900 * dt; }
    for (const n in cur) { if (cur[n] && !H.prev[n]) handAct(k, n); } H.prev = cur;
  }
  tokenAnchors();
  for (const hd of layer.querySelectorAll('.hhand')) { const k = +hd.dataset.k, H = HS.hands[k]; if (!H) continue; const op = H.src === 'touch' ? .55 : 1, tr = 'translate(' + (H.x - 16) + 'px,' + (H.y - 4) + 'px)' + (H.hold >= 0 ? ' scale(.92)' : ''); if (hd._tr !== tr) { hd._tr = tr; hd.style.transform = tr; } if (hd._op !== op) { hd._op = op; hd.style.opacity = op; } const el = document.elementFromPoint(H.x, H.y), c = el && el.closest && el.closest('.cell'); if (c) { hovered.add(c); c.style.setProperty('--hc', PCOL[k]); } }
  for (const c of sel.querySelectorAll('.cell.hov')) if (!hovered.has(c)) c.classList.remove('hov');
  for (const c of hovered) { if (!c.classList.contains('hov')) { c.classList.add('hov'); bmTick(); } }
  bvTick(now);
  HS.raf = requestAnimationFrame(handLoop);
}
addEventListener('pointermove', e => {
  if (!document.querySelector('.hand-layer') || !S) return; const H = HS.hands[HS.mouseHand]; if (!H) return;
  if (e.pointerType === 'touch') { H.src = 'touch'; H.x = e.clientX; H.y = e.clientY; return; }
  H.x = e.clientX; H.y = e.clientY; H.src = 'mouse'; if (!HS.mouseActive) { HS.mouseActive = true; const sel = document.querySelector('.sel'); if (sel) sel.classList.add('hidecur'); }
}, { passive:true });
addEventListener('contextmenu', e => { const c = e.target.closest && e.target.closest('.sel .cell:not(.rand):not(.cust)'); if (c && S) { e.preventDefault(); const H = HS.hands[HS.mouseHand]; if (H) { H.x = e.clientX; H.y = e.clientY; } S.active = HS.mouseHand; evoMenu(+c.dataset.ci); } });
addEventListener('keydown', e => {
  if (!document.querySelector('.hand-layer') || !S || document.querySelector('.modal')) return;
  const tag = e.target && e.target.tagName; if (tag === 'INPUT' || tag === 'SELECT') { if (e.code === 'Escape') e.target.blur(); return; }
  const k = HS.mouseHand, map = { Enter:'A', Space:'A', Escape:'B', Backspace:'B', KeyR:'Y', KeyF:'X', KeyQ:'LB', KeyE:'RB', BracketLeft:'LT', BracketRight:'RT', KeyV:'BACK' };
  if (e.code.startsWith('Arrow')) { HS.keys[e.code] = true; e.preventDefault(); return; }
  if (/^Digit[1-4]$/.test(e.code)) { const n = +e.code.slice(5) - 1; if (hActive(n)) { HS.mouseHand = n; toast('La souris et le clavier contrôlent le joueur ' + (n + 1)); } return; }
  if (map[e.code]) { e.preventDefault(); if (!e.repeat) handAct(k, map[e.code]); }
}, true);
addEventListener('keyup', e => { if (e.code.startsWith('Arrow')) HS.keys[e.code] = false; });
function tagCell(b, fi, ci) { if (fi >= 0) b.dataset.fi = fi; b.dataset.ci = ci; return b; }
function tagSlot(i, el) { el.dataset.slot = i; return el; }
function slotControls(i, s, ch) {
  if (!ch || s.kind === 'off' || !editable(i)) return null;
  const mk = (txt, title, fn, on) => h('button', { class:'sbtn' + (on ? ' on' : ''), title, onclick(e) { e.stopPropagation(); fn(); } }, txt);
  return h('div', { class:'sctl' }, mk('◀', 'Forme précédente (LB / Q)', () => slotForm(i, -1)), mk('▶', 'Forme suivante (RB / E)', () => slotForm(i, 1)), mk('✨', 'Chromatique (Y / R)', () => slotToggle(i, 'shiny'), s.shiny), mk('🔒', 'Verrouiller le stade (X / F)', () => slotToggle(i, 'lock'), s.lock),
    mk('▾', 'Toutes les options de forme', () => { S.active = i; const fi = famOfCi(s.char); evoMenu(fi >= 0 ? BASE_FORMS[fi] : s.char); }));
}
