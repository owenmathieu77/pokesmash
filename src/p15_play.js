
// ================================================================ GAMEPLAY : talent actif, archétypes, types, règles alternatives, boss, entraînement
const nearFoes = (f, r) => foesOf(f).filter(o => o.state !== 'spawn' && Math.abs(o.x - f.x) < r && Math.abs((o.y - o.ch.h / 2) - (f.y - f.ch.h / 2)) < r * .8);
const sgn = v => v < 0 ? -1 : 1;
function pushFoes(f, r, dmg, base, gr, ang, status) {
  for (const o of nearFoes(f, r)) { launch(o, f, dmg, base, gr, ang, sgn(o.x - f.x), o.x, o.y - o.ch.h / 2, true); if (status) applyStatus(o, status); }
  fxTypeHit(ultTypeOf(f.ch), f.x, f.y - f.ch.h / 2, 0, 18); fxSparks(f.x, f.y - f.ch.h / 2, typeColorOf(f.ch), 18, 380); addLight(f.x, f.y - f.ch.h / 2, r * 1.2, typeColorOf(f.ch), .4, .6);
}
function healGroup(f, r, selfPct, allyPct) {
  for (const o of G.fighters) {
    if (o.state === 'dead' || o.stocks <= 0 || o.hidden) continue;
    const me = o === f, ally = !me && G.teamMode && o.team === f.team && o.team >= 0;
    if ((me || ally) && Math.abs(o.x - f.x) < r) { o.pct = Math.max(0, o.pct - (me ? selfPct : allyPct)); o.status = null; fxSparks(o.x, o.y - o.ch.h / 2, '#8affc0', 10, 200); }
  }
}
const TAL_ACT = {
  adapt:     { name:'Réinvention',    cd:12, fn:f => { const r = Math.floor(Math.random() * 3); if (r === 0) f.haste = 6; else if (r === 1) f.buff = 6; else f.barrier = 4; } },
  rage:      { name:'Embrasement',    cd:13, fn:f => { f.buff = 6; pushFoes(f, 150, 6, 260, 2, 55, 'burn'); } },
  hydrate:   { name:'Vague de soin',  cd:14, fn:f => healGroup(f, 260, 18, 10) },
  photo:     { name:'Racines',        cd:14, fn:f => { f.barrier = 4; f.armorT = 4; healGroup(f, 40, 12, 0); } },
  static:    { name:'Décharge',       cd:12, fn:f => { for (const o of nearFoes(f, 230)) { stunFoe(o, .9, false); applyStatus(o, 'para'); } pushFoes(f, 0, 0, 0, 0, 0); } },
  chill:     { name:'Souffle glacé',  cd:13, fn:f => { for (const o of nearFoes(f, 280)) { if ((o.x - f.x) * f.face > -40) stunFoe(o, 1.1, true); } pushFoes(f, 0, 0, 0, 0, 0); } },
  combo:     { name:'Sprint',         cd:10, fn:f => { f.vx = f.face * 900; f.inv = Math.max(f.inv, .3); f.comboN = Math.max(f.comboN, 3); f.comboT = 3; f.charging = .25; f.chargeHit = false; } },
  toxic:     { name:'Nuage toxique',  cd:13, fn:f => { for (const o of nearFoes(f, 250)) applyStatus(o, 'poison'); pushFoes(f, 0, 0, 0, 0, 0); } },
  heavy:     { name:'Piétinement',    cd:12, fn:f => { f.armorT = 1; fxShake(10); for (const o of nearFoes(f, 280)) if (o.grounded) launch(o, f, 8, 420, 2.2, 80, sgn(o.x - f.x), o.x, o.y - 20, true); pushFoes(f, 0, 0, 0, 0, 0); } },
  glide:     { name:'Saut du vent',   cd:10, fn:f => { f.vy = -f.ch.jump * 1.15; f.grounded = false; f.airJumps = Math.max(f.airJumps, 1); for (const o of nearFoes(f, 160)) launch(o, f, 3, 300, 1.5, 30, sgn(o.x - f.x), o.x, o.y - 20, true); } },
  focus:     { name:'Pensée rapide',  cd:11, fn:f => { f.focusT = 5; f.inv = Math.max(f.inv, .35); f.x += f.face * 170; fxSparks(f.x, f.y - 30, '#ffc0f0', 14, 260); } },
  frenzy:    { name:'Rage de vitesse', cd:12, fn:f => { f.haste = 5; f.frenzyT = 5; } },
  armor:     { name:'Forteresse',     cd:14, fn:f => { f.barrier = 4; f.armorT = 4; } },
  phantom:   { name:'Voile spectral', cd:13, fn:f => { f.inv = Math.max(f.inv, 1.4); f.ghostT = 1.4; } },
  momentum:  { name:'Bond du dragon', cd:11, fn:f => { f.vx = f.face * 850; f.vy = -520; f.grounded = false; f.mom = 6; } },
  lifesteal: { name:'Drain',          cd:12, fn:f => { let n = 0; for (const o of nearFoes(f, 210)) { launch(o, f, 6, 200, 1.5, 40, sgn(o.x - f.x), o.x, o.y - 20, true); n++; } f.pct = Math.max(0, f.pct - (8 + 5 * n)); pushFoes(f, 0, 0, 0, 0, 0); } },
  aura:      { name:'Bénédiction',    cd:14, fn:f => { healGroup(f, 300, 14, 14); for (const o of G.fighters) if (o !== f && G.teamMode && o.team === f.team && o.team >= 0 && Math.abs(o.x - f.x) < 300) o.buff = 5; } },
  slowfield: { name:'Bulle temporelle', cd:14, fn:f => { for (const o of nearFoes(f, 320)) { o.slowT = 4; o.slowK = .55; } pushFoes(f, 0, 0, 0, 0, 0); } },
};
// --- archétypes
const ARCH = {
  zoner:    { icon:'🎯', name:'Zoneur',     cmd:'Barrage',      cd:9,  desc:'Projectiles +15 % de dégâts.' },
  grappler: { icon:'💪', name:'Lutteur',    cmd:'Charge brute', cd:8,  desc:'Éjecte +10 % plus fort, recul subi −8 %.' },
  assassin: { icon:'🗡️', name:'Assassin',   cmd:'Pas furtif',   cd:9,  desc:'+30 % de dégâts dans le dos, +6 % de vitesse.' },
  tank:     { icon:'🛡️', name:'Tank',       cmd:'Muraille',     cd:14, desc:'Recul subi −10 %, mais dégâts −5 % et vitesse −6 %.' },
  ctrl:     { icon:'🧠', name:'Contrôleur', cmd:'Pièges',       cd:11, desc:'Statuts 1,5× plus fréquents.' },
  rush:     { icon:'⚡', name:'Pressing',   cmd:'Rafale',       cd:10, desc:'Attaques +8 % plus rapides, +4 % de vitesse.' },
};
const archCache = {};
function archIdOf(ch) {
  if (archCache[ch.id]) return archCache[ch.id];
  const hid = ch.custom ? ch.custom.head : ch.id, fam = FAM_OF[hid], r = hashStr('arch' + (fam !== undefined ? fam : hid));
  const id = ch.style === 'fast' ? (r % 2 ? 'assassin' : 'rush') : ch.style === 'heavy' ? (r % 2 ? 'grappler' : 'tank') : ch.style === 'reach' ? (r % 2 ? 'zoner' : 'ctrl') : ['rush', 'zoner', 'ctrl', 'assassin'][r % 4];
  return archCache[ch.id] = id;
}
const archSpd = f => f.arch === 'assassin' ? 1.06 : f.arch === 'tank' ? .94 : f.arch === 'rush' ? 1.04 : 1;
const atkSpeed = f => (hasT(f, 'frenzy') ? 1.15 : 1) * (f.arch === 'rush' ? 1.08 : 1) * (f.frenzyT > 0 ? 1.3 : 1);
function archBlock(ch) { const a = ARCH[archIdOf(ch)]; return h('div', { class:'tal', title:a.desc }, h('b', null, a.icon + ' ' + a.name + ' : '), a.desc + ' · Commande : ↓ + Talent = ' + a.cmd); }
function archCmd(f) {
  const a = ARCH[f.arch]; if (!a || f.archCd > 0) return false;
  f.archCd = a.cd; fxText(f.x, f.y - f.ch.h - 30, a.icon + ' ' + a.cmd + ' !', typeColorOf(f.ch), 17); fxSfx('item');
  const col = typeColorOf(f.ch), mid = f.y - f.ch.h * .55;
  switch (f.arch) {
    case 'zoner': for (let i = -2; i <= 2; i++) { const an = i * .15; ultProj(f, f.x + f.face * 30, mid, f.face * Math.cos(an) * 640, Math.sin(an) * 640, { color:col, dmg:6, base:170, gr:1.6, ang:25, life:1.1, speed:640, r:10 }); } break;
    case 'grappler': f.charging = .3; f.chargeHit = true; f.vx = f.face * 980; f.inv = Math.max(f.inv, .3); f.armorT = .4; break;
    case 'assassin': { const t = nearFoes(f, 460).sort((p, q) => Math.abs(p.x - f.x) - Math.abs(q.x - f.x))[0]; fxSparks(f.x, f.y - 30, '#9a70ff', 14, 260); if (t) { f.x = t.x - t.face * 64; f.y = t.y; f.face = t.face; f.vy = 0; } else f.x += f.face * 200; f.inv = Math.max(f.inv, .4); f.assT = 1.6; fxSparks(f.x, f.y - 30, '#9a70ff', 14, 260); break; }
    case 'tank': f.barrier = 4; f.armorT = 4; f.vx = 0; break;
    case 'ctrl': for (const s of [-1, 1]) ultProj(f, f.x + s * 70, f.y - 14, 0, 0, { color:col, dmg:11, base:260, gr:2.4, ang:70, life:9, speed:0, r:16 }); break;
    case 'rush': f.haste = 3.5; f.frenzyT = 3.5; f.comboT = 3; break;
  }
  return true;
}
function talentKey(f, inp) {
  if (f.noSpecial || f.hidden) return;
  if (inp.down) { archCmd(f); return; }
  if (f.talCd > 0) return;
  const id = f.tal && f.tal[0], a = TAL_ACT[id]; if (!a) return;
  f.talCd = a.cd; f.talUsed = (f.talUsed || 0) + 1; fxText(f.x, f.y - f.ch.h - 30, TAL[id].icon + ' ' + a.name + ' !', typeColorOf(f.ch), 17); fxSfx('item'); a.fn(f);
  fxTypeHit(ultTypeOf(f.ch), f.x, f.y - f.ch.h / 2, 0, 14);
}
function talentTick(f, dt) {
  f.talCd = Math.max(0, f.talCd - dt); f.archCd = Math.max(0, f.archCd - dt); f.efT = Math.max(0, f.efT - dt); f.assT = Math.max(0, f.assT - dt); f.armorT = Math.max(0, f.armorT - dt); f.frenzyT = Math.max(0, f.frenzyT - dt); f.ghostT = Math.max(0, (f.ghostT || 0) - dt);
}
function arcLocked(f, dt) {                                    // charge / sprint : mouvement imposé et contact avec les adversaires
  if (f.charging <= 0 || f.state === 'dead') return false;
  f.charging -= dt; f.vx = f.face * 980; f.inv = Math.max(f.inv, .05);
  for (const o of foesOf(f)) if (o.state !== 'spawn' && o.inv <= .04 && overlap(bodyRect(f), bodyRect(o))) { launch(o, f, f.chargeHit ? 10 : 5, f.chargeHit ? 460 : 250, f.chargeHit ? 2.6 : 1.6, 35, f.face, o.x, o.y - o.ch.h / 2); f.charging = 0; f.vx = 0; break; }
  return f.charging > 0;
}

// --- table des types (légère : ×1,25 / ×0,8 / ×0,6)
const TYPE_CHART = {
  Normal:{ r:['Roche', 'Acier'], i:['Spectre'] }, Feu:{ s:['Plante', 'Glace', 'Insecte', 'Acier'], r:['Feu', 'Eau', 'Roche', 'Dragon'] }, Eau:{ s:['Feu', 'Sol', 'Roche'], r:['Eau', 'Plante', 'Dragon'] },
  Plante:{ s:['Eau', 'Sol', 'Roche'], r:['Feu', 'Plante', 'Poison', 'Vol', 'Insecte', 'Dragon', 'Acier'] }, Électrik:{ s:['Eau', 'Vol'], r:['Électrik', 'Plante', 'Dragon'], i:['Sol'] },
  Glace:{ s:['Plante', 'Sol', 'Vol', 'Dragon'], r:['Feu', 'Eau', 'Glace', 'Acier'] }, Combat:{ s:['Normal', 'Glace', 'Roche', 'Ténèbres', 'Acier'], r:['Poison', 'Vol', 'Psy', 'Insecte', 'Fée'], i:['Spectre'] },
  Poison:{ s:['Plante', 'Fée'], r:['Poison', 'Sol', 'Roche', 'Spectre'], i:['Acier'] }, Sol:{ s:['Feu', 'Électrik', 'Poison', 'Roche', 'Acier'], r:['Plante', 'Insecte'], i:['Vol'] },
  Vol:{ s:['Plante', 'Combat', 'Insecte'], r:['Électrik', 'Roche', 'Acier'] }, Psy:{ s:['Combat', 'Poison'], r:['Psy', 'Acier'], i:['Ténèbres'] },
  Insecte:{ s:['Plante', 'Psy', 'Ténèbres'], r:['Feu', 'Combat', 'Poison', 'Vol', 'Spectre', 'Acier', 'Fée'] }, Roche:{ s:['Feu', 'Glace', 'Vol', 'Insecte'], r:['Combat', 'Sol', 'Acier'] },
  Spectre:{ s:['Psy', 'Spectre'], r:['Ténèbres'], i:['Normal'] }, Dragon:{ s:['Dragon'], r:['Acier'], i:['Fée'] }, Ténèbres:{ s:['Psy', 'Spectre'], r:['Combat', 'Ténèbres', 'Fée'] },
  Acier:{ s:['Glace', 'Roche', 'Fée'], r:['Feu', 'Eau', 'Électrik', 'Acier'] }, Fée:{ s:['Combat', 'Dragon', 'Ténèbres'], r:['Feu', 'Poison', 'Acier'] },
};
function typeMult(a, d) { const c = TYPE_CHART[a]; if (!c) return 1; if (c.i && c.i.includes(d)) return .6; if (c.s && c.s.includes(d)) return 1.25; if (c.r && c.r.includes(d)) return .8; return 1; }
function hitMods(att, v, dmg, spec) {
  const bk = att.idx >= 0 && (att.x - v.x) * v.face < 0;
  if (att.arch === 'zoner' && spec) dmg *= 1.15;
  if (att.arch === 'assassin' && bk) dmg *= 1.3;
  if (att.arch === 'tank') dmg *= .95;
  if (att.assT > 0) { dmg *= 1.4; att.assT = 0; fxText(att.x, att.y - att.ch.h - 24, '🗡️ Coup de dos !', '#c0a0ff', 16); }
  if (v.boss && bk) { dmg *= 1.5; if (v.efT <= 0) { v.efT = .6; fxText(v.x, v.y - v.ch.h - 36, '💥 Point faible !', '#ffd93b', 18); } }
  if (SET.game.types !== 'off' && att.idx >= 0 && att.ch && v.ch) {
    const m = typeMult(ultTypeOf(att.ch), ultTypeOf(v.ch));
    if (m !== 1) { dmg *= m; if (v.efT <= 0) { v.efT = 1.4; fxText(v.x, v.y - v.ch.h - 30, m > 1 ? 'Super efficace !' : m < .7 ? 'Aucun effet…' : 'Peu efficace…', m > 1 ? '#7aff9a' : '#a0a8c8', 14); } }
  }
  return dmg;
}
function postHit(att, v, dmg) {
  msHit(att, v, dmg);
  if (G.rule === 'bomb' && G.R.holder === att.idx && v.idx !== att.idx && G.R.cool <= 0 && v.state !== 'dead') { G.R.holder = v.idx; G.R.cool = .8; fxText(v.x, v.y - v.ch.h - 30, '💣 Tag !', '#ff6a3a', 20); fxSfx('boom'); }
  if (G.train && att === G.fighters[0]) trainHit(dmg);
}

// ---------------------------------------------------------------- règles alternatives
const RULES = { normal:'Combat classique', koth:'👑 Roi de la colline', bomb:'💣 Bombe à retardement', rings:'◎ Course aux anneaux', shared:'🤝 Stock partagé (équipes)' };
const aliveF = () => G.fighters.filter(f => f.state !== 'dead' && f.stocks > 0 && !f.hidden);
const grpOf = f => G.teamMode && f.team >= 0 ? 't' + f.team : 'p' + f.idx;
function platList() { const l = G.plats.filter(p => !p.soft || p.w > 160); return l.length ? l : G.plats; }
function hillAt(k) { const p = platList()[k % platList().length]; return { p, k }; }
function ringPick() { const l = platList(), p = l[Math.floor(Math.random() * l.length)]; return { x:p.x + 40 + Math.random() * Math.max(10, p.w - 80), y:p.y - 70 - Math.random() * 90, p }; }
function ruleInit(rule, cfg) {
  G.rule = rule || 'normal'; G.R = { score:{}, cool:0, t:0, label:'' };
  if (G.rule === 'koth') { G.R.hill = hillAt(0); G.R.goal = 45; G.R.mv = 22; }
  else if (G.rule === 'bomb') { G.R.holder = -1; G.R.t = 10; G.R.max = 10; }
  else if (G.rule === 'rings') { G.R.goal = 8; G.R.ring = ringPick(); }
  else if (G.rule === 'shared') { const per = (cfg && cfg.stocks || 3) * 2; G.R.pool = { 0:per, 1:per }; G.fighters.forEach(f => { f.stocks = 99; f.maxStocks = 3; }); }
  if (G.rule === 'koth' || G.rule === 'rings') G.fighters.forEach(f => { f.stocks = 3; f.maxStocks = 3; });
}
function ruleWin(f) {
  if (G.winner >= 0) return; G.winner = f.idx; G.winTeam = G.teamMode ? f.team : -1; G.endT = 1.6;
  const bd = G.stage.bounds; G.koCam = { x:clamp(f.x, bd.l, bd.r), y:f.y - 40, t:1.9, max:1.9, final:true }; G.slow = 1.2; G.slowK = .3;
}
function ruleKoPost(f) {
  if (G.rule === 'koth' || G.rule === 'rings') f.stocks = 3;
  else if (G.rule === 'shared' && G.R.pool) {
    const t = f.team >= 0 ? f.team : 0; G.R.pool[t] = Math.max(0, G.R.pool[t] - 1);
    if (G.R.pool[t] <= 0) G.fighters.forEach(o => { if ((o.team >= 0 ? o.team : 0) === t) o.stocks = 0; }); else f.stocks = 99;
  } else if (G.rule === 'bomb' && G.R.holder === f.idx) { const o = aliveF().filter(x => x !== f); G.R.holder = o.length ? o[Math.floor(Math.random() * o.length)].idx : -1; G.R.t = G.R.max; }
}
function ruleTick(dt) {
  if (G.rule === 'normal' || G.winner >= 0 || G.cd > 0) return; const R = G.R; R.cool = Math.max(0, R.cool - dt);
  const al = aliveF();
  if (G.rule === 'koth') {
    R.t += dt; if (R.t > R.mv) { R.t = 0; R.hill = hillAt(R.hill.k + 1); G.banner = { t:2.2, text:'👑 La colline se déplace !', sub:'' }; if (G.net === 'host') netEvents.push(['bn', '👑 La colline se déplace !', '']); }
    const p = R.hill.p, cx = p.x + p.w / 2, hw = Math.min(130, p.w * .4), inside = al.filter(f => f.grounded && Math.abs(f.x - cx) < hw && Math.abs(f.y - p.y) < 30);
    const groups = new Set(inside.map(grpOf)); R.contested = groups.size > 1;
    if (groups.size === 1) { const g = [...groups][0]; R.score[g] = (R.score[g] || 0) + dt; if (R.score[g] >= R.goal) ruleWin(inside[0]); }
  } else if (G.rule === 'bomb') {
    if (R.holder < 0 || !G.fighters[R.holder] || G.fighters[R.holder].stocks <= 0) { if (al.length) { R.holder = al[Math.floor(Math.random() * al.length)].idx; R.t = R.max; } return; }
    R.t -= dt;
    if (R.t <= 0) {
      const f = G.fighters[R.holder]; launch(f, ENV_FIRE, 32, 760, 3.2, 80, f.x > 0 ? -1 : 1, f.x, f.y - 30); fxShake(16); addShock(f.x, f.y - 30, 420); fxSparks(f.x, f.y - 30, '#ff7a2b', 40, 520); fxSfx('boom'); addLight(f.x, f.y - 30, 280, '#ff9a4a', .5, .8);
      R.max = Math.max(5, R.max - .7); const o = al.filter(x => x !== f); R.holder = o.length ? o[Math.floor(Math.random() * o.length)].idx : -1; R.t = R.max;
    }
  } else if (G.rule === 'rings') {
    const r = R.ring; if (!r) return;
    for (const f of al) if (Math.hypot(f.x - r.x, (f.y - f.ch.h / 2) - r.y) < 46 + f.ch.w * .4) {
      R.score[f.idx] = (R.score[f.idx] || 0) + 1; fxText(r.x, r.y - 20, '+1', '#ffd93b', 24); fxSfx('item'); fxSparks(r.x, r.y, '#ffd93b', 18, 300); R.ring = ringPick(); if (R.score[f.idx] >= R.goal) ruleWin(f); break;
    }
  }
}
function ruleSnap() { const R = G.R; return { s:R.score, h:R.hill ? [R.hill.k] : 0, b:R.holder, t:Math.round(R.t * 10) / 10, c:R.contested ? 1 : 0, r:R.ring ? [Math.round(R.ring.x), Math.round(R.ring.y)] : 0, p:R.pool || 0, g:R.goal }; }
function ruleApply(o) { const R = G.R; if (!R) return; R.score = o.s || {}; if (o.h && R.hill) { R.hill = hillAt(o.h[0]); } R.holder = o.b; R.t = o.t; R.contested = !!o.c; if (o.r) R.ring = { x:o.r[0], y:o.r[1] }; if (o.p) R.pool = o.p; if (o.g) R.goal = o.g; }
function drawRuleWorld(t) {
  if (!G.R || G.rule === 'normal') return; const R = G.R;
  if (G.rule === 'koth' && R.hill) {
    const p = R.hill.p, cx = p.x + p.w / 2, hw = Math.min(130, p.w * .4), c = R.contested ? '#ff5a5a' : '#ffd93b', pu = .6 + .4 * Math.sin(t * 4);
    const g = ctx.createLinearGradient(0, p.y - 180, 0, p.y); g.addColorStop(0, 'rgba(255,217,59,0)'); g.addColorStop(1, R.contested ? 'rgba(255,90,90,.35)' : 'rgba(255,217,59,.38)');
    ctx.fillStyle = g; ctx.fillRect(cx - hw, p.y - 180, hw * 2, 180); ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.globalAlpha = pu; ctx.beginPath(); ctx.moveTo(cx - hw, p.y - 3); ctx.lineTo(cx + hw, p.y - 3); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.font = '26px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('👑', cx, p.y - 150 + Math.sin(t * 3) * 5);
  } else if (G.rule === 'rings' && R.ring) {
    const r = R.ring; ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(t * 1.4); ctx.strokeStyle = '#ffd93b'; ctx.lineWidth = 6; ctx.setLineDash([14, 8]); ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, 80); gg.addColorStop(0, 'rgba(255,217,59,.4)'); gg.addColorStop(1, 'rgba(255,217,59,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(r.x, r.y, 80, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
  } else if (G.rule === 'bomb') {
    const f = G.fighters[R.holder]; if (f && f.state !== 'dead') { const x = f.x, y = f.y - f.ch.h - 44, pu = 1 + .12 * Math.sin(t * (4 + (10 - R.t) * 1.4));
      ctx.save(); ctx.translate(x, y); ctx.scale(pu, pu); ctx.fillStyle = '#16161e'; ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.fill(); ctx.strokeStyle = '#ffb84a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(8, -14); ctx.quadraticCurveTo(16, -26, 24, -22); ctx.stroke(); ctx.fillStyle = '#ff6a3a'; ctx.beginPath(); ctx.arc(24, -22, 4 + Math.random() * 2, 0, 7); ctx.fill();
      ctx.fillStyle = R.t < 3 ? '#ff5a5a' : '#fff'; ctx.font = 'bold 15px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText(R.t.toFixed(1), 0, 5); ctx.restore(); }
  }
}
function drawRuleHud() {
  if (!G.R || G.rule === 'normal') return; const R = G.R, x = W / 2; let txt = '';
  const nm = f => (f.kind === 'cpu' ? 'CPU' : 'P' + (f.idx + 1));
  if (G.rule === 'koth') txt = '👑 Colline : ' + G.fighters.filter(f => !f.hidden).map(f => nm(f) + ' ' + Math.floor(R.score[grpOf(f)] || 0)).filter((v, i, a) => !G.teamMode || a.indexOf(v) === i).join(' · ') + ' / ' + R.goal + ' s';
  else if (G.rule === 'bomb') { const f = G.fighters[R.holder]; txt = '💣 Bombe : ' + (f ? nm(f) : '—') + ' · ' + Math.max(0, R.t).toFixed(1) + ' s'; }
  else if (G.rule === 'rings') txt = '◎ Anneaux : ' + G.fighters.filter(f => !f.hidden).map(f => nm(f) + ' ' + (R.score[f.idx] || 0)).join(' · ') + ' / ' + R.goal;
  else if (G.rule === 'shared' && R.pool) txt = '🤝 Stock partagé : Bleu ' + R.pool[0] + ' · Rouge ' + R.pool[1];
  ctx.save(); ctx.font = 'bold 14px system-ui,sans-serif'; ctx.textAlign = 'center'; const w = Math.min(W - 20, ctx.measureText(txt).width + 30);
  ctx.fillStyle = 'rgba(8,10,28,.78)'; ctx.fillRect(x - w / 2, 30, w, 24); ctx.fillStyle = G.rule === 'bomb' && R.t < 3 ? '#ff7a7a' : '#ffe9a0'; ctx.fillText(txt, x, 47); ctx.restore();
}

// ---------------------------------------------------------------- boss de Survie à phases, point faible dans le dos, attaques annoncées
function minionSpawn() {
  const hid = G.fighters.filter(f => f.team === 1 && f.hidden); if (!hid.length) return;
  const old = hid[0], ci = randomForm(), nf = makeFighter(old.idx, CHARS[ci], 'cpu', Math.max(2, (G.horde.wave || 1) / 2), spriteOf(CHARS[ci], false), (Math.random() < .5 ? -1 : 1) * 380, G.stage.rY, 1);
  void loadSprites(CHARS[ci], false); nf.team = 1; nf.state = 'spawn'; nf.inv = 1.2; G.fighters[old.idx] = nf; if (G.net === 'host') netEvents.push(['wv', old.idx, refOf(ci), 0, 0, 0]);
}
function bossTick(b, dt) {
  b.bt = (b.bt || 6) - dt; const ph = b.pct >= 110 ? 3 : b.pct >= 55 ? 2 : 1;
  if (ph !== b.phase) {
    b.phase = ph; if (G.net === 'host') netEvents.push(['bp', b.idx, ph]);
    if (ph > 1) { b.spdM = (b.spdM || 1) * 1.1; b.dmgM = (b.dmgM || 1) + .1; b.ult = 100; b.ultReady = true; minionSpawn(); G.banner = { t:2.6, text:'⚠️ PHASE ' + ph, sub:'Le boss s\'enrage — frappez-le dans le dos !' }; if (G.net === 'host') netEvents.push(['bn', G.banner.text, G.banner.sub]); fxShake(14); sfx('ult'); }
  }
  if (ph >= 2 && b.bt <= 0 && b.state !== 'dead') {
    b.bt = ph === 3 ? 6 : 9; const hs = G.fighters.filter(f => f.team === 0 && !f.hidden && f.stocks > 0 && f.state !== 'dead'), n = ph === 3 ? 2 : 1;
    for (let i = 0; i < n && hs.length; i++) { const t = hs[Math.floor(Math.random() * hs.length)]; addHaz({ kind:'bolt', owner:b, delay:1.1, x:t.x - 42, w:84, y:G.stage.bounds.t, h:(t.y + 60) - G.stage.bounds.t, life:.4, dmg:13, base:420, gr:2.6, ang:80, color:'#ff3b3b' }); }
  }
}
function drawBossMark(f) {
  const t = performance.now() / 1000, bx = f.x - f.face * f.ch.w * .5, by = f.y - f.ch.h * .55, pu = .6 + .4 * Math.sin(t * 6);
  ctx.save(); ctx.globalAlpha = .55 + .35 * pu; ctx.strokeStyle = '#ff3b3b'; ctx.fillStyle = 'rgba(255,60,60,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, 13 + 3 * pu, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx - 20, by); ctx.lineTo(bx + 20, by); ctx.moveTo(bx, by - 20); ctx.lineTo(bx, by + 20); ctx.stroke();
  if ((f.phase || 1) >= 2) { ctx.globalAlpha = .3 + .25 * pu; ctx.strokeStyle = '#ff5a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(f.x, f.y - f.ch.h / 2, f.ch.w * .9, f.ch.h * .75, 0, 0, 7); ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- entraînement guidé
const DUMMY_MODES = [['stand', 'Immobile'], ['shield', 'Bouclier'], ['jump', 'Saute'], ['attack', 'Attaque'], ['cpu', 'CPU niveau 3']];
const kn = a => { const c = (SET.keys[0][a] || [])[0] || ''; return c.replace('Key', '').replace('Arrow', '').replace('Left', '←').replace('Right', '→').replace('Up', '↑').replace('Down', '↓').replace('Semicolon', ';') || '?'; };
function trainLessons() {
  return [
    { t:'Se déplacer', hint:() => kn('left') + ' / ' + kn('right'), ok:(p, T) => T.mv >= .5 },
    { t:'Sauter puis double saut', hint:() => kn('jump') + ' deux fois', ok:(p, T) => T.dj },
    { t:'Attaque normale (jab)', hint:() => kn('attack'), ok:(p, T) => T.moves.jab },
    { t:'Coup chargé : maintenir Attaque en marchant', hint:() => 'maintenir ' + kn('attack'), ok:(p, T) => T.charged },
    { t:'Attaque spéciale', hint:() => kn('special') + ' (+ direction)', ok:(p, T) => T.moves.nb || T.moves.sb || T.moves.ub || T.moves.db },
    { t:'Bouclier', hint:() => 'maintenir ' + kn('shield'), ok:(p, T) => T.shield },
    { t:'Esquive', hint:() => kn('shield') + ' puis ← / →', ok:(p, T) => T.dodge },
    { t:'Saisir l\'adversaire', hint:() => kn('grab') + ' au contact', ok:(p, T) => T.grab },
    { t:'Combo de 3 coups', hint:() => 'enchaîner ' + kn('attack'), ok:(p, T) => T.maxCombo >= 3 },
    { t:'Talent actif', hint:() => kn('talent'), ok:(p, T) => (p.talUsed || 0) > 0 },
    { t:'Commande d\'archétype', hint:() => '↓ + ' + kn('talent'), ok:(p, T) => T.arch },
    { t:'Attaque ultime (jauge Smash)', hint:() => 'remplir la jauge, puis ' + kn('special'), ok:(p, T) => T.ult },
  ];
}
function trainInit() { return { boxes:true, dummy:'stand', lessons:trainLessons(), done:[], mv:0, dj:false, moves:{}, charged:false, shield:false, dodge:false, grab:false, arch:false, ult:false, combo:0, comboT:0, maxCombo:0, dmgSum:0, last:null, t:0, finished:false, lastDmg:0 }; }
function trainHit(dmg) { const T = G.train; T.combo = T.comboT > 0 ? T.combo + 1 : 1; T.comboT = 1.1; T.maxCombo = Math.max(T.maxCombo, T.combo); T.dmgSum = (T.comboT > 0 ? T.dmgSum : 0) + dmg; T.lastDmg = dmg; }
function trainReset() { const [p, d] = G.fighters; if (!p || !d) return; for (const f of [p, d]) { f.pct = 0; f.vx = f.vy = 0; f.state = 'free'; f.move = null; f.status = null; f.stocks = 99; f.inv = .3; f.y = G.stage.rY; f.grounded = true; f.talCd = f.archCd = 0; f.ult = Math.max(f.ult, 0); } p.x = -150; d.x = 150; p.face = 1; d.face = -1; }
function trainTick(dt) {
  const T = G.train, p = G.fighters[0], d = G.fighters[1]; if (!T || !p || !d) return;
  T.t += dt; T.comboT = Math.max(0, T.comboT - dt); if (T.comboT <= 0) { T.combo = 0; T.dmgSum = 0; }
  if (Math.abs(p.vx) > 150 && p.grounded) T.mv += dt; if (!p.grounded && p.airJumps < p.ch.air) T.dj = true;
  if (p.state === 'attack' && p.mname) { T.moves[p.mname] = true; if (!T.last || T.last.name !== p.mname || T.last.t !== p.st && p.mt < .03) { const m = p.move; if (m && p.mt < .04) T.last = { name:p.mname, startup:Math.round((m.hs || 0) * 60), active:Math.round(((m.he || 0) - (m.hs || 0)) * 60), recov:Math.round(((m.dur || m.he || 0) - (m.he || 0)) * 60), dmg:m.dmg || 0 }; } if (p.move && p.move.kind === 'ult') T.ult = true; }
  if (p.charge > .25) T.charged = true; if (p.state === 'shield') T.shield = true; if (p.state === 'dodge') T.dodge = true; if (p.state === 'grab' || p.holdTarget || p.mname === 'grab' && p.state === 'attack') T.grab = true; if (p.archCd > 0 && p.archCd > ARCH[p.arch].cd - .2) T.arch = true;
  if (d.pct > 150) d.pct = 0; d.stocks = 99; p.stocks = 99;
  p.ult = Math.min(100, p.ult + 4 * dt); if (p.ult >= 100) p.ultReady = true;
  T.lessons.forEach((l, i) => { if (!T.done[i] && l.ok(p, T)) { T.done[i] = true; toast('✔ Leçon réussie : ' + l.t); sfx('item'); } });
  if (!T.finished && T.lessons.every((l, i) => T.done[i])) { T.finished = true; toast('🎓 Entraînement terminé !'); G.banner = { t:3, text:'🎓 ENTRAÎNEMENT TERMINÉ', sub:'Vous maîtrisez les bases — place aux vrais combats !' }; stat('train'); }
}
function dummyInput(f) {
  const i = blank(), m = G.train ? G.train.dummy : 'stand', p = G.fighters[0];
  if (m === 'shield') i.shield = true;
  else if (m === 'jump') { if (f.grounded && Math.random() < .02) i.pJump = true; }
  else if (m === 'attack') { const dd = p.x - f.x; i.left = dd < -90; i.right = dd > 90; if (Math.abs(dd) < 130 && Math.random() < .03) i.pAttack = true; }
  return i;
}
function aiInput(f, dt) {
  if (f.dummy && G.train && G.train.dummy !== 'cpu') return dummyInput(f);
  const inp = aiInputCore(f, dt);
  if (f.talCd <= 0 && f.state === 'free' && f.tal && Math.random() < .004 + .0015 * (f.lvl || 3)) inp.pTalent = true;
  return inp;
}
function trainBar() {
  let el = document.getElementById('trainbar');
  if (!G.train || G.scene !== 'fight') { if (el) el.remove(); return; }
  if (el) return;
  el = h('div', { id:'trainbar' }, h('button', { class:'btn small', onclick() { trainReset(); } }, '↺ Reset (R)'),
    h('button', { class:'btn small', id:'tb-d', onclick() { const T = G.train, i = DUMMY_MODES.findIndex(m => m[0] === T.dummy); T.dummy = DUMMY_MODES[(i + 1) % DUMMY_MODES.length][0]; this.textContent = '🎯 Cible : ' + DUMMY_MODES[(i + 1) % DUMMY_MODES.length][1]; } }, '🎯 Cible : Immobile'),
    h('button', { class:'btn small', onclick() { G.train.boxes = !G.train.boxes; } }, '▦ Hitboxes (V)'));
  document.body.appendChild(el);
}
addEventListener('keydown', e => { if (!G.train || G.scene !== 'fight' || e.repeat) return; if (e.code === 'KeyR') trainReset(); else if (e.code === 'KeyV') G.train.boxes = !G.train.boxes; else if (e.code === 'KeyB') { const b = document.getElementById('tb-d'); if (b) b.click(); } });
function drawTrainHud() {
  if (!G.train || G.scene !== 'fight') return; trainBar(); const T = G.train, p = G.fighters[0];
  const L = T.lessons, nxt = L.findIndex((l, i) => !T.done[i]), x = 10, y = H * .24, w = 250;
  ctx.save(); ctx.fillStyle = 'rgba(8,10,28,.78)'; ctx.fillRect(x, y, w, 30 + L.length * 19 + 8); ctx.textAlign = 'left'; ctx.fillStyle = '#ffd93b'; ctx.font = 'bold 14px system-ui,sans-serif'; ctx.fillText('🎓 Entraînement guidé  ' + T.done.filter(Boolean).length + '/' + L.length, x + 10, y + 20);
  ctx.font = '12px system-ui,sans-serif'; L.forEach((l, i) => { const yy = y + 42 + i * 19; ctx.fillStyle = T.done[i] ? '#7aff9a' : i === nxt ? '#ffffff' : '#9aa3c0'; ctx.fillText((T.done[i] ? '✔ ' : i === nxt ? '▶ ' : '○ ') + l.t, x + 10, yy); if (i === nxt) { ctx.fillStyle = '#ffd93b'; ctx.textAlign = 'right'; ctx.fillText(l.hint(), x + w - 8, yy); ctx.textAlign = 'left'; } });
  ctx.restore();
  // données de frames et combo
  ctx.save(); ctx.textAlign = 'center'; if (T.combo >= 2) { ctx.font = 'italic 900 40px "Arial Black",Impact,system-ui,sans-serif'; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.fillStyle = '#ffd93b'; const s = T.combo + ' HITS · ' + Math.round(T.dmgSum) + '%'; ctx.strokeText(s, W / 2, H * .3); ctx.fillText(s, W / 2, H * .3); }
  const lm = T.last; ctx.font = '12px system-ui,sans-serif'; ctx.fillStyle = 'rgba(8,10,28,.78)'; ctx.fillRect(W - 270, H * .24, 260, 70); ctx.fillStyle = '#e6eeff'; ctx.textAlign = 'left'; ctx.fillText('Dernier coup : ' + (lm ? lm.name : '—'), W - 260, H * .24 + 18);
  if (lm) { ctx.fillText('Départ ' + lm.startup + ' f · Actif ' + lm.active + ' f · Récup. ' + lm.recov + ' f', W - 260, H * .24 + 36); ctx.fillText('Dégâts ' + lm.dmg + ' · Combo max ' + T.maxCombo + ' coups', W - 260, H * .24 + 54); }
  ctx.restore();
}

// --- pastilles de recharge (talent actif et commande d'archétype) dans le HUD
function drawTalentRings(f, x, y, pw) {
  const tid = f.tal && f.tal[0]; if (!tid || f.hidden) return;
  const ring = (cx, cy, icon, cd, max) => {
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, 7); ctx.fill();
    ctx.strokeStyle = cd > 0 ? '#8a90b8' : '#ffd93b'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, 8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - clamp(cd / max, 0, 1))); ctx.stroke();
    ctx.font = '9px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(icon, cx, cy + 3.5);
  };
  const a = TAL_ACT[tid], ar = ARCH[f.arch];
  if (a) ring(x + pw - 62, y + 24, TAL[tid].icon, f.talCd, a.cd);
  if (ar) ring(x + pw - 40, y + 24, ar.icon, f.archCd, ar.cd);
  ctx.textAlign = 'left';
}
setInterval(trainBar, 500);
