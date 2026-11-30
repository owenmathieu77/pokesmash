
// ================================================================ SAISONS, DÉFIS HEBDOMADAIRES ET COSMÉTIQUES
const SEASON_KEY = 'pokesmash.season';
const COSM = [
  { id:'t_recrue', cat:'title', name:'Recrue', text:'Recrue' }, { id:'t_combattant', cat:'title', name:'Combattant', text:'Combattant' }, { id:'t_veteran', cat:'title', name:'Vétéran', text:'Vétéran' },
  { id:'t_maitre', cat:'title', name:'Maître', text:'Maître' }, { id:'t_legende', cat:'title', name:'Légende', text:'Légende' },
  { id:'a_gold', cat:'aura', name:'Aura dorée', col:'#ffd93b' }, { id:'a_cyan', cat:'aura', name:'Aura cyan', col:'#4ad8ff' }, { id:'a_pink', cat:'aura', name:'Aura rose', col:'#ff7ad9' }, { id:'a_rainbow', cat:'aura', name:'Aura arc-en-ciel', rainbow:true },
  { id:'tr_spark', cat:'trail', name:'Traînée d\'étincelles', fx:'star' }, { id:'tr_bubble', cat:'trail', name:'Traînée de bulles', fx:'bubble' }, { id:'tr_flame', cat:'trail', name:'Traînée de flammes', fx:'ember' }, { id:'tr_star', cat:'trail', name:'Traînée d\'étoiles', fx:'star2' },
  { id:'f_gold', cat:'frame', name:'Cadre doré', col:'#ffd93b' }, { id:'f_neon', cat:'frame', name:'Cadre néon', col:'#4affd8' }, { id:'f_rainbow', cat:'frame', name:'Cadre arc-en-ciel', rainbow:true },
];
const COSM_BY = {}; COSM.forEach(c => COSM_BY[c.id] = c);
const SEASON_TRACK = { 1:'t_recrue', 2:'tr_spark', 3:'a_gold', 4:'f_gold', 5:'t_combattant', 6:'a_cyan', 7:'tr_bubble', 8:'f_neon', 9:'t_veteran', 10:'a_pink', 11:'tr_flame', 12:'f_rainbow', 13:'t_maitre', 14:'a_rainbow', 15:'tr_star', 20:'t_legende' };
const XP_PER_LEVEL = 150, MAX_LEVEL = 20;
const XP_OF = { kos:3, ults:4, evos:10, wins:25, matches:30, daily:60, tour:90, arcade:120, arcadeHard:60, balls:6, ledges:1, fusions:15, team:20, train:80, online:10 };
const WK_POOL = [
  { id:'kos', t:'Mettre {n} K.O.', k:'kos', n:12, xp:120 }, { id:'wins', t:'Gagner {n} combats', k:'wins', n:3, xp:120 }, { id:'ults', t:'Déclencher {n} ultimes', k:'ults', n:4, xp:120 },
  { id:'ledges', t:'S\'accrocher {n} fois à un rebord', k:'ledges', n:8, xp:100 }, { id:'evos', t:'Évoluer {n} fois en combat', k:'evos', n:2, xp:100 }, { id:'daily', t:'Réussir le défi du jour', k:'daily', n:1, xp:110 },
  { id:'balls', t:'Briser {n} Boules Smash', k:'balls', n:2, xp:100 }, { id:'matches', t:'Jouer {n} combats', k:'matches', n:6, xp:100 }, { id:'team', t:'Gagner un combat en équipe', k:'team', n:1, xp:120 },
  { id:'online', t:'Jouer {n} combats en ligne', k:'online', n:2, xp:120 }, { id:'train', t:'Terminer l\'entraînement guidé', k:'train', n:1, xp:100 }, { id:'fusions', t:'Créer {n} fusion', k:'fusions', n:1, xp:80 },
  { id:'horde', t:'Atteindre la vague {n} en Survie', k:'@horde', n:8, xp:140 },
];
const isoWeek = d => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const dn = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - dn); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return t.getUTCFullYear() + '-S' + String(Math.ceil(((t - y0) / 864e5 + 1) / 7)).padStart(2, '0'); };
const seasonId = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
let SEA = null;
function seasonLoad() {
  let s = null; try { s = JSON.parse(localStorage.getItem(SEASON_KEY) || 'null'); } catch (e) { s = null; }
  s = Object.assign({ season:{ id:seasonId(), xp:0 }, weekly:null, unlocked:[], equipped:{ aura:'', trail:'', frame:'', title:'' } }, s || {});
  s.equipped = Object.assign({ aura:'', trail:'', frame:'', title:'' }, s.equipped); s.unlocked = s.unlocked || [];
  if (s.season.id !== seasonId()) s.season = { id:seasonId(), xp:0, fresh:true };
  const wid = isoWeek(new Date());
  if (!s.weekly || s.weekly.id !== wid) {
    const r = mulberry(hashStr('pokesmash-week' + wid)), pool = WK_POOL.slice(), pick = [];
    while (pick.length < 3) pick.push(pool.splice(Math.floor(r() * pool.length), 1)[0].id);
    const base = {}; for (const c of WK_POOL) if (c.k[0] !== '@') base[c.k] = (STATS[c.k] || 0);
    s.weekly = { id:wid, ids:pick, base, done:[], max:{}, bonus:false };
  }
  return SEA = s;
}
function seasonStore() { try { localStorage.setItem(SEASON_KEY, JSON.stringify(SEA)); } catch (e) { /* ignoré */ } if (typeof accDirty === 'function') accDirty(); }
const seasonLevel = () => Math.min(MAX_LEVEL, Math.floor(SEA.season.xp / XP_PER_LEVEL));
function addXp(n) {
  if (!SEA) seasonLoad(); const before = seasonLevel(); SEA.season.xp += n; const after = seasonLevel();
  for (let l = before + 1; l <= after; l++) { const r = SEASON_TRACK[l]; if (r && !SEA.unlocked.includes(r)) { SEA.unlocked.push(r); toast('🏅 Niveau ' + l + ' ! Récompense : ' + COSM_BY[r].name); sfx('item'); } else toast('🏅 Niveau ' + l + ' !'); }
  seasonStore();
}
function seasonXp(k, n) { const x = XP_OF[k]; if (x) addXp(x * (n || 1)); }
function seasonNote(what, v) { if (!SEA) seasonLoad(); SEA.weekly.max[what] = Math.max(SEA.weekly.max[what] || 0, v); weeklyCheck(); }
function wkProgress(c) { const W = SEA.weekly; return c.k[0] === '@' ? (W.max[c.k.slice(1)] || 0) : Math.max(0, (STATS[c.k] || 0) - (W.base[c.k] || 0)); }
function weeklyCheck() {
  if (!SEA) seasonLoad(); const W = SEA.weekly; let changed = false;
  for (const id of W.ids) { const c = WK_POOL.find(x => x.id === id); if (!W.done.includes(id) && wkProgress(c) >= c.n) { W.done.push(id); changed = true; toast('📅 Défi de la semaine réussi : ' + c.t.replace('{n}', c.n) + ' (+' + c.xp + ' XP)'); addXp(c.xp); } }
  if (!W.bonus && W.done.length >= 3) { W.bonus = true; changed = true; toast('🌟 Les 3 défis de la semaine sont réussis ! +150 XP'); addXp(150); }
  if (changed) seasonStore();
}
const equippedCosm = () => { if (!SEA) seasonLoad(); const e = SEA.equipped, o = {}; for (const k of ['aura', 'trail', 'frame', 'title']) if (e[k] && SEA.unlocked.includes(e[k])) o[k] = COSM_BY[e[k]]; return o; };
function applyCosmetics() {
  const me = (G.me >= 0 && G.fighters[G.me]) ? G.fighters[G.me] : G.fighters.find(f => f.kind === 'human' && f.slot === 0);
  if (me) me.cosm = equippedCosm();
}
const rainbowCol = (t, k) => 'hsl(' + ((t * 120 + (k || 0)) % 360) + ',95%,60%)';
function cosmeticFrame(f, x, y, pw) {
  const c = f.cosm; if (!c) return; const t = performance.now() / 1000;
  if (c.frame) { ctx.save(); ctx.strokeStyle = c.frame.rainbow ? rainbowCol(t) : c.frame.col; ctx.lineWidth = 3; if (c.frame.id === 'f_neon') { ctx.shadowColor = c.frame.col; ctx.shadowBlur = 12; } ctx.beginPath(); ctx.roundRect(x - 3, y - 3, pw + 6, 78, 14); ctx.stroke(); ctx.restore(); }
  if (c.title) { ctx.save(); ctx.font = 'italic bold 10px system-ui,sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#ffd93b'; ctx.fillText('« ' + c.title.text + ' »', x + 72, y + 32); ctx.restore(); }
}
function drawAura(f) {
  const c = f.cosm; if (!c || !c.aura || f.hidden || f.state === 'dead') return; const t = performance.now() / 1000, col = c.aura.rainbow ? rainbowCol(t, f.idx * 40) : c.aura.col;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = f.ch.h * (1.1 + .12 * Math.sin(t * 3)), cy = f.y - f.ch.h / 2;
  if (c.aura.rainbow) { ctx.fillStyle = col; ctx.globalAlpha = .28; ctx.beginPath(); ctx.arc(f.x, cy, r, 0, 7); ctx.fill(); }
  else { const [R, Gc, B] = hexRgb(col), g = ctx.createRadialGradient(f.x, cy, 0, f.x, cy, r); g.addColorStop(0, 'rgba(' + R + ',' + Gc + ',' + B + ',.45)'); g.addColorStop(1, 'rgba(' + R + ',' + Gc + ',' + B + ',0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, cy, r, 0, 7); ctx.fill(); }
  ctx.restore();
}
function cosmTrail(f) {
  const c = f.cosm; if (!c || !c.trail || f.hidden || f.state === 'dead' || G.sparks.length > 280) return;
  if (Math.abs(f.vx) < 120 && f.grounded) return; if (Math.random() > (QUAL ? .6 : .25)) return;
  const fx = c.trail.fx, col = ['#ffd93b', '#ffffff', '#ffb0d8', '#8ad0ff'][Math.floor(Math.random() * 4)];
  G.sparks.push({ x:f.x - f.face * 8 + rnd(-6, 6), y:f.y - rnd(4, f.ch.h * .6), vx:rnd(-20, 20), vy:rnd(-30, 10) + (fx === 'ember' ? -60 : fx === 'bubble' ? -40 : 0), life:rnd(.3, .6), max:.6, color:fx === 'ember' ? ['#ff7a2b', '#ffb84a', '#ffe08a'][Math.floor(Math.random() * 3)] : fx === 'bubble' ? '#bfe6ff' : col, r:rnd(3, 6), shape:fx === 'ember' ? 'ember' : fx === 'bubble' ? 'bubble' : 'star', g:fx === 'ember' ? -80 : 0, drag:.92, rot:Math.random() * 6, vr:rnd(-5, 5) });
}
function showSeason() {
  if (!SEA) seasonLoad(); weeklyCheck(); G.scene = 'menu';
  const lvl = seasonLevel(), xp = SEA.season.xp, into = lvl >= MAX_LEVEL ? XP_PER_LEVEL : xp % XP_PER_LEVEL, W = SEA.weekly;
  const bar = (v, max, col) => h('div', { class:'sbar' }, h('i', { style:'width:' + Math.round(100 * clamp(v / max, 0, 1)) + '%;background:' + col }));
  const track = h('div', { class:'strack' }, Array.from({ length:MAX_LEVEL }, (_, i) => { const l = i + 1, r = SEASON_TRACK[l], got = lvl >= l; return h('div', { class:'scell' + (got ? ' on' : '') }, h('b', null, String(l)), h('span', null, r ? (got ? '🎁' : '🔒') : '·'), r ? h('small', null, COSM_BY[r].name) : null); }));
  const chal = h('div', { class:'sweek' }, W.ids.map(id => { const c = WK_POOL.find(x => x.id === id), p = Math.min(c.n, wkProgress(c)), done = W.done.includes(id);
    return h('div', { class:'sch' + (done ? ' on' : '') }, h('div', null, (done ? '✔ ' : '○ ') + c.t.replace('{n}', c.n), h('small', null, '  +' + c.xp + ' XP')), bar(p, c.n, done ? '#6bd36b' : '#4aa8ff'), h('small', null, p + ' / ' + c.n)); }));
  const sel = (cat, label) => { const opts = COSM.filter(c => c.cat === cat && SEA.unlocked.includes(c.id)); return h('label', { class:'opt' }, label + ' ', h('select', { onchange() { SEA.equipped[cat] = this.value; seasonStore(); } }, h('option', { value:'' }, 'Aucun'), ...opts.map(c => h('option', Object.assign({ value:c.id }, SEA.equipped[cat] === c.id ? { selected:'selected' } : {}), c.name)))); };
  show(false, h('div', { class:'title sm' }, '🏅 Saison ' + SEA.season.id),
    h('div', { class:'panel txt' }, h('div', null, h('b', null, 'Niveau ' + lvl + ' / ' + MAX_LEVEL), '  ·  ' + xp + ' XP'), bar(into, XP_PER_LEVEL, '#ffd93b'), h('small', null, lvl >= MAX_LEVEL ? 'Niveau maximum atteint !' : (XP_PER_LEVEL - into) + ' XP avant le niveau ' + (lvl + 1) + ' · XP gagnée en jouant : combats, K.O., ultimes, défis…')),
    h('div', { class:'sub' }, '📅 Défis de la semaine ' + W.id + (W.bonus ? ' · bonus récupéré ✔' : ' · bonus +150 XP pour les 3')), chal,
    h('div', { class:'sub' }, '🎁 Récompenses de la saison'), track,
    h('div', { class:'panel txt' }, h('b', null, '🎨 Cosmétiques équipés (visibles sur votre combattant et votre HUD)'), sel('title', 'Titre'), sel('aura', 'Aura'), sel('trail', 'Traînée'), sel('frame', 'Cadre du HUD')),
    h('div', { class:'row' }, btn('← Vestiaire', () => menuLocker(), 'big')));
}
seasonLoad();
