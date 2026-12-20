
// ================================================================ GRAPHISMES : habillage par type, effets par type, éclairage, intros/victoires, météo, caméra cinématique
const TYPE_ICON = { Normal:'⚪', Feu:'🔥', Eau:'💧', Plante:'🌿', Électrik:'⚡', Glace:'❄️', Combat:'🥊', Poison:'☠️', Sol:'⛰️', Vol:'🪽', Psy:'🔮', Insecte:'🐛', Roche:'🪨', Spectre:'👻', Dragon:'🐲', Ténèbres:'🌑', Acier:'⚙️', Fée:'✨' };
const hexRgb = c => { if (!/^#[0-9a-f]{6}$/i.test(c || '')) return [255, 255, 255]; const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mixHex = (a, b, t) => { const A = hexRgb(a), B = hexRgb(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; };
const typeColorOf = ch => TYPE_COL[ultTypeOf(ch)] || '#cccccc';
const typeIconOf = ch => TYPE_ICON[ultTypeOf(ch)] || '⚪';

// ---------------------------------------------------------------- 1. HUD habillé par type
const HUDG = new Map();
function hudFrame(f, x, y, pw) {
  const st = SET.game.hud || 'type';
  if (st === 'minimal') { if (typeof cosmeticFrame === 'function') cosmeticFrame(f, x, y, pw); return; }
  if (st === 'classic') { ctx.strokeStyle = tcol(f); ctx.lineWidth = 3; ctx.stroke(); if (typeof cosmeticFrame === 'function') cosmeticFrame(f, x, y, pw); return; }
  const tc = typeColorOf(f.ch), pc = tcol(f);
  // dégradés du cadre mis en cache (positions et couleurs identiques à chaque image)
  const hk = st + '|' + x + '|' + y + '|' + pw + '|' + pc + '|' + tc; let hc = HUDG.get(hk);
  if (!hc) {
    const g = ctx.createLinearGradient(x, y, x + pw, y + 72);
    g.addColorStop(0, pc); g.addColorStop(.55, tc); g.addColorStop(1, pc);
    const [r, gg, b] = hexRgb(tc), tg = ctx.createLinearGradient(x, y, x + pw, y);
    tg.addColorStop(0, 'rgba(' + r + ',' + gg + ',' + b + ',.9)'); tg.addColorStop(1, 'rgba(' + r + ',' + gg + ',' + b + ',.1)');
    hc = { g, tg }; if (HUDG.size > 48) HUDG.clear(); HUDG.set(hk, hc);
  }
  ctx.save(); if (st === 'neon') { ctx.shadowColor = tc; ctx.shadowBlur = 14; } ctx.strokeStyle = hc.g; ctx.lineWidth = st === 'neon' ? 3.5 : 3; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, pw, 72, 12); ctx.clip();
  ctx.fillStyle = hc.tg; ctx.fillRect(x, y, pw, 4);
  ctx.globalAlpha = .1; ctx.fillStyle = tc; ctx.fillRect(x, y, pw, 72); ctx.restore();
  ctx.font = '13px system-ui,sans-serif'; ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.fillText(typeIconOf(f.ch), x + pw - 8, y + 20);
  if (typeof cosmeticFrame === 'function') cosmeticFrame(f, x, y, pw);
}
function dmgColor(f) {
  const kk = clamp(f.pct / 160, 0, 1), tc = typeColorOf(f.ch);
  return kk < .5 ? mixHex('#ffffff', tc, kk * 1.6) : mixHex(mixHex('#ffffff', tc, .8), '#ff3030', (kk - .5) * 2);
}
function fxDmgNum(px, py, dmg, type) { if (dmg < 3) return; fxText(px + rnd(-14, 14), py - 26, String(Math.round(dmg)), TYPE_COL[type] || '#ffffff', clamp(14 + dmg * .9, 16, 36)); }

// ---------------------------------------------------------------- 2. effets d'attaque par type
const FXT = {
  Feu:      { n:10, cols:['#ff7a2b', '#ffb84a', '#ffe08a'], shape:'ember',  spd:260, g:-260, life:[.35, .8], r:[3, 6], drag:.9 },
  Eau:      { n:10, cols:['#4a90e2', '#8ad0ff', '#ffffff'], shape:'drop',   spd:360, g:1100, life:[.4, .7], r:[3, 5], drag:.97, ring:true },
  Électrik: { n:5,  cols:['#ffe84a', '#ffffff'], shape:'bolt',   spd:0,   g:0,    life:[.14, .26], r:[2, 3], bolts:3 },
  Plante:   { n:9,  cols:['#5bbf5b', '#a8e87a', '#3a8a3a'], shape:'leaf',   spd:300, g:260,  life:[.5, .9], r:[4, 7], drag:.95 },
  Glace:    { n:9,  cols:['#7be3ff', '#d8f8ff', '#ffffff'], shape:'shard',  spd:340, g:500,  life:[.4, .8], r:[4, 8], drag:.95 },
  Combat:   { n:7,  cols:['#ff6a3a', '#ffd0a0'], shape:'star',   spd:300, g:0,    life:[.25, .45], r:[6, 10], ring:true },
  Poison:   { n:8,  cols:['#a550d0', '#d890ff'], shape:'bubble', spd:140, g:-120, life:[.5, .9], r:[3, 7], drag:.96 },
  Sol:      { n:9,  cols:['#c9a35a', '#8a6a3a', '#e8d8a8'], shape:'rect',   spd:380, g:1400, life:[.4, .8], r:[3, 6], drag:.97 },
  Roche:    { n:9,  cols:['#b8a86a', '#7a7260', '#d8d0b0'], shape:'rect',   spd:380, g:1400, life:[.4, .8], r:[3, 6], drag:.97 },
  Vol:      { n:8,  cols:['#ffffff', '#cfe0ff'], shape:'streak', spd:420, g:0,    life:[.2, .4], r:[2, 3] },
  Psy:      { n:4,  cols:['#ff7ad9', '#ffc0f0'], shape:'ring',   spd:0,   g:0,    life:[.35, .6], r:[8, 12], grow:70 },
  Insecte:  { n:8,  cols:['#9ac43a', '#d8f08a'], shape:'rect',   spd:240, g:-40,  life:[.3, .6], r:[2, 4] },
  Spectre:  { n:7,  cols:['#7a5ab0', '#c0a0f0'], shape:'wisp',   spd:120, g:-160, life:[.5, .9], r:[6, 10], drag:.95 },
  Ténèbres: { n:7,  cols:['#40304a', '#8a60c0'], shape:'wisp',   spd:140, g:-120, life:[.5, .9], r:[6, 10], drag:.95 },
  Dragon:   { n:9,  cols:['#6a5ae8', '#b0a0ff', '#ff9a4a'], shape:'ember',  spd:340, g:-60,  life:[.4, .8], r:[3, 7], drag:.93, ring:true },
  Acier:    { n:8,  cols:['#c8d0e0', '#ffffff', '#8090a8'], shape:'streak', spd:480, g:300,  life:[.2, .45], r:[2, 3] },
  Fée:      { n:8,  cols:['#ffb0d8', '#ffffff', '#ffe0f0'], shape:'star',   spd:200, g:-60,  life:[.5, .9], r:[3, 6], drag:.96 },
  Normal:   { n:6,  cols:['#ffffff', '#e8e0d0'], shape:'star',   spd:300, g:0,    life:[.25, .5], r:[4, 8] },
};
function addLight(x, y, r, color, life, k) { if (QUAL < 1) return; if (G.lights.length > 28) G.lights.shift(); G.lights.push({ x, y, r, color, life, max:life, k:k || .5 }); }
function fxTypeLocal(type, x, y, dir, dmg) {
  const d = FXT[type] || FXT.Normal; if (G.sparks.length > 300) return;
  const n = Math.max(2, Math.round(d.n * (QUAL < 1 ? .5 : 1) * clamp(.7 + (dmg || 8) / 30, .7, 1.6)));
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = rnd(.35, 1) * d.spd, col = d.cols[Math.floor(Math.random() * d.cols.length)];
    const sp = { x, y, vx:Math.cos(a) * s + (dir || 0) * d.spd * .35, vy:Math.sin(a) * s, life:rnd(d.life[0], d.life[1]), max:d.life[1], color:col, r:rnd(d.r[0], d.r[1]), shape:d.shape, g:d.g, drag:d.drag === undefined ? .94 : d.drag, rot:Math.random() * 6.28, vr:rnd(-8, 8), grow:d.grow || 0 };
    if (d.shape === 'bolt') { const L = rnd(40, 90), ang = Math.random() * 6.28, pts = [[0, 0]]; for (let k = 1; k <= 5; k++) pts.push([Math.cos(ang) * L * k / 5 + rnd(-9, 9), Math.sin(ang) * L * k / 5 + rnd(-9, 9)]); sp.pts = pts; sp.vx = sp.vy = 0; sp.drag = 1; if (i >= d.bolts) continue; }
    G.sparks.push(sp);
  }
  if (d.ring) G.sparks.push({ x, y, vx:0, vy:0, life:.3, max:.3, color:d.cols[0], r:10, shape:'ring', g:0, drag:1, grow:80 });
  addLight(x, y, 90 + (dmg || 8) * 3, d.cols[0], .22, .55);
  if ((dmg || 0) >= 13) addShock(x, y, 160 + dmg * 5);
  impactDebris(x, y, dmg || 0);
}
function fxTypeHit(type, x, y, dir, dmg) { fxTypeLocal(type, x, y, dir, dmg); if (G.net === 'host') netEvents.push(['te', type, Math.round(x), Math.round(y), dir, Math.round(dmg)]); }
function drawSparks() {
  for (const s of G.sparks) {
    const a = clamp(s.life / s.max, 0, 1); ctx.globalAlpha = a; ctx.fillStyle = s.color; ctx.strokeStyle = s.color;
    switch (s.shape) {
      case 'ember': ctx.beginPath(); ctx.arc(s.x, s.y, s.r * (.4 + a), 0, 7); ctx.fill(); break;
      case 'drop': ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(Math.atan2(s.vy, s.vx) + Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, 0, s.r * .6, s.r * 1.4, 0, 0, 7); ctx.fill(); ctx.restore(); break;
      case 'bolt': ctx.lineWidth = s.r; ctx.beginPath(); s.pts.forEach((p, i) => i ? ctx.lineTo(s.x + p[0], s.y + p[1]) : ctx.moveTo(s.x, s.y)); ctx.stroke(); break;
      case 'leaf': ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.beginPath(); ctx.ellipse(0, 0, s.r * 1.4, s.r * .6, 0, 0, 7); ctx.fill(); ctx.restore(); break;
      case 'shard': ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.beginPath(); ctx.moveTo(0, -s.r); ctx.lineTo(s.r * .6, s.r); ctx.lineTo(-s.r * .6, s.r); ctx.closePath(); ctx.fill(); ctx.restore(); break;
      case 'ring': ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(s.x, s.y, s.r + (1 - a) * (s.grow || 60), 0, 7); ctx.stroke(); break;
      case 'star': ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s.r * .35 : s.r, an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); break;
      case 'puff': ctx.globalAlpha = a * .8; ctx.beginPath(); ctx.arc(s.x, s.y, s.r + (1 - a) * (s.grow || 10), 0, 7); ctx.fill(); break;
      case 'bubble': ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.stroke(); break;
      case 'streak': ctx.lineWidth = s.r; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * .04, s.y - s.vy * .04); ctx.stroke(); break;
      case 'wisp': ctx.globalAlpha = a * .7; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * (1.3 - a * .4), 0, 7); ctx.fill(); break;
      default: ctx.fillRect(s.x, s.y, s.r, s.r);
    }
  }
  ctx.globalAlpha = 1;
}
function projTrail(p) {
  if (G.sparks.length > 240 || Math.random() > (QUAL ? .55 : .2)) return;
  const own = p.owner && p.owner.ch, ty = own ? ultTypeOf(own) : 'Normal', d = FXT[ty] || FXT.Normal, col = d.cols[Math.floor(Math.random() * d.cols.length)];
  G.sparks.push({ x:p.x + rnd(-5, 5), y:p.y + rnd(-5, 5), vx:rnd(-30, 30), vy:rnd(-30, 30) + (d.g < 0 ? -50 : 0), life:rnd(.15, .35), max:.35, color:col, r:rnd(2, 4), shape:d.shape === 'bolt' ? 'streak' : d.shape === 'ring' ? 'star' : d.shape, g:d.g * .3, drag:.9, rot:Math.random() * 6, vr:rnd(-6, 6) });
}

// ---------------------------------------------------------------- 3. éclairage dynamique (additif)
function drawLights() {
  if (QUAL < 1) return;
  const rg = (x, y, r, col, a) => { const [R, Gc, B] = hexRgb(col); glow(x, y, r, 'rgba(' + R + ',' + Gc + ',' + B + ',' + a + ')', 'rgba(' + R + ',' + Gc + ',' + B + ',0)'); };
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = G.lights.length - 1; i >= 0; i--) { const l = G.lights[i]; l.life -= fdt; if (l.life <= 0) { G.lights.splice(i, 1); continue; } rg(l.x, l.y, l.r, l.color, l.k * l.life / l.max); }
  for (const p of G.projs) rg(p.x, p.y, 70, p.owner && p.owner.ch ? typeColorOf(p.owner.ch) : '#ffffff', .4);
  const tt = performance.now() / 1000;
  for (const f of G.fighters) {
    if (f.hidden || f.state === 'dead') continue;
    if (f.move && f.move.kind === 'ult') rg(f.x, f.y - f.ch.h / 2, 240 + 30 * Math.sin(tt * 9), typeColorOf(f.ch), .5);
    else if (f.star > 0) rg(f.x, f.y - f.ch.h / 2, 120, '#ffe84a', .35); else if (f.buff > 0 || f.mom > 0) rg(f.x, f.y - f.ch.h / 2, 90, '#ff9a4a', .22);
  }
  for (const h of G.hazards) if (h.delay <= 0 && h.color && /^#[0-9a-f]{6}$/i.test(h.color)) rg(h.x + h.w / 2, h.y + h.h / 2, Math.max(60, Math.min(260, Math.max(h.w, h.h) * .8)), h.color, .33);
  ctx.restore();
}

// ---------------------------------------------------------------- 4. intros et victoires
function drawIntro() {
  if (G.cd <= 0 || G.scene !== 'fight') return;
  const el = 2.4 - G.cd, fs = G.fighters.filter(f => !f.hidden && f.stocks > 0 && !(G.horde && f.team === 1));
  fs.forEach((f, i) => {
    const p = clamp((el - (.12 + i * .22)) / .32, 0, 1); if (p <= 0) return;
    const out = clamp((.6 - G.cd) / .3, 0, 1), e = 1 - Math.pow(1 - p, 3), left = i % 2 === 0, bw = Math.min(W * .6, 500), bh = 56, y = H * .17 + Math.floor(i / 1) * 70 - (fs.length > 3 ? 20 : 0);
    const off = (1 - e) * (bw + 60) + out * (bw + 60), x = left ? -20 - (bw + 40) + (bw + 40) * 0 + (bw + 20) - off + 0 : W + 20 - (bw + 20) + off;
    const bx = left ? 14 - off : W - bw - 14 + off, tc = typeColorOf(f.ch);
    ctx.save(); ctx.translate(bx, y); ctx.transform(1, 0, -.22, 1, 0, 0);
    const g = ctx.createLinearGradient(0, 0, bw, 0); g.addColorStop(0, tc); g.addColorStop(1, 'rgba(8,10,30,.92)'); ctx.fillStyle = g; ctx.fillRect(0, 0, bw, bh);
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(0, 0, 6, bh); ctx.fillRect(0, bh - 3, bw, 3);
    ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = 'bold 13px system-ui,sans-serif'; ctx.fillText((f.kind === 'cpu' ? 'CPU ' + f.lvl : 'JOUEUR ' + (f.idx + 1)) + '  ' + typeIconOf(f.ch) + ' ' + ultTypeOf(f.ch).toUpperCase(), 18, 17);
    ctx.font = 'italic 900 30px "Arial Black",Impact,system-ui,sans-serif'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.55)'; const nm = f.ch.name.toUpperCase(); ctx.strokeText(nm, 18, 46); ctx.fillText(nm, 18, 46);
    ctx.font = '20px system-ui,sans-serif'; ctx.textAlign = 'right'; ctx.fillText(talentIcons(f.ch), bw - 14, 44);
    ctx.restore();
  });
}
const isWinnerF = f => G.winner >= 0 && (f.idx === G.winner || (G.teamMode && G.winTeam >= 0 && f.team === G.winTeam && f.stocks > 0));
function victoryBack(t) {
  if (G.scene !== 'over' || G.winner < 0 || G.horde) return;
  const w = G.fighters[G.winner]; if (!w) return; const sx = W / 2 + (w.x - cam.x) * cam.z, sy = H / 2 + (w.y - w.ch.h / 2 - cam.y) * cam.z, tc = typeColorOf(w.ch);
  ctx.fillStyle = 'rgba(4,6,24,.5)'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * .22);
  for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI * 2 / 16); ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.09)' : 'rgba(255,255,255,.03)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * 1.3, -H * .09); ctx.lineTo(W * 1.3, H * .09); ctx.fill(); }
  ctx.restore();
  const [r, g, b] = hexRgb(tc), rg = ctx.createRadialGradient(sx, sy, 0, sx, sy, H * .7); rg.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',.45)'); rg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
}
function victoryFront(t) {
  if (G.scene !== 'over' || G.winner < 0 || G.horde) return;
  const w = G.fighters[G.winner]; if (!w) return;
  if (QUAL >= 1 && G.confetti.length < 90 && Math.random() < .7) G.confetti.push({ x:Math.random() * W, y:-10, vy:rnd(90, 190), vx:rnd(-40, 40), rot:Math.random() * 6, vr:rnd(-6, 6), c:['#ffd93b', '#ff5a5a', '#4aa8ff', '#6bd36b', '#ff7ad9', '#ffffff'][Math.floor(Math.random() * 6)] });
  for (let i = G.confetti.length - 1; i >= 0; i--) { const c = G.confetti[i]; c.y += c.vy * fdt; c.x += (c.vx + Math.sin(c.y * .03) * 30) * fdt; c.rot += c.vr * fdt; if (c.y > H + 10) { G.confetti.splice(i, 1); continue; } ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.fillStyle = c.c; ctx.fillRect(-4, -2, 8, 4); ctx.restore(); }
  const p = clamp((G.endT === undefined ? 1 : 1) , 0, 1), tc = typeColorOf(w.ch), pop = Math.min(1, (performance.now() - (G.overAt || (G.overAt = performance.now()))) / 450), e = 1 - Math.pow(1 - pop, 3);
  ctx.save(); ctx.translate(W * .5, H * .13); ctx.transform(1, 0, -.18, 1, 0, 0); ctx.scale(.6 + .4 * e, .6 + .4 * e); ctx.globalAlpha = e;
  const bw = Math.min(W * .8, 640), g = ctx.createLinearGradient(-bw / 2, 0, bw / 2, 0); g.addColorStop(0, 'rgba(8,10,30,.9)'); g.addColorStop(.5, tc); g.addColorStop(1, 'rgba(8,10,30,.9)'); ctx.fillStyle = g; ctx.fillRect(-bw / 2, -34, bw, 76);
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = 'bold 14px system-ui,sans-serif'; ctx.fillText((G.teamMode && G.winTeam >= 0 ? 'ÉQUIPE ' + (G.winTeam ? 'ROUGE' : 'BLEUE') + ' · ' : '') + 'VICTOIRE', 0, -14);
  ctx.font = 'italic 900 38px "Arial Black",Impact,system-ui,sans-serif'; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.6)'; const nm = typeIconOf(w.ch) + ' ' + w.ch.name.toUpperCase(); ctx.strokeText(nm, 0, 28); ctx.fillText(nm, 0, 28);
  ctx.restore();
}

// ---------------------------------------------------------------- 6. caméra cinématique, ralenti, bandes de cinéma
function koCamStart(f) {
  if (G.scene !== 'fight' || G.cd > 0) return;
  const bd = G.stage.bounds, x = clamp(f.x, bd.l, bd.r), y = clamp(f.y, bd.t, bd.b);
  G.koCam = { x, y, t:.85, max:.85, final:false }; G.slow = .3; G.slowK = .55;
  if (G.net === 'host') netEvents.push(['kc', Math.round(x), Math.round(y), 0]);
}
function koFinal() {
  if (!G.koCam) return; G.koCam.t = G.koCam.max = 1.9; G.koCam.final = true; G.slow = 1.2; G.slowK = .25;
  if (G.net === 'host') netEvents.push(['kc', Math.round(G.koCam.x), Math.round(G.koCam.y), 1]);
}
function koCamTarget() {
  const k = G.koCam; if (k && k.t > 0) return { x:k.x, y:k.y, z:k.final ? 1.05 : .9 };
  if (G.scene === 'over' && G.winner >= 0 && !G.horde) { const w = G.fighters[G.winner]; if (w) { const z = 1.25; return { x:w.x + W * .16 / z, y:w.y - w.ch.h / 2 - 10, z }; } }
  return null;
}
const timeScale = () => G.slow > 0 ? G.slowK : 1;
function drawCinema() {
  const k = G.koCam; let bar = 0;
  if (G.cine && G.cine.t > 0) bar = .08;
  if (k && k.t > 0 && k.final) bar = Math.max(bar, .09 * Math.min(1, k.t / .3, (k.max - k.t) / .25 + .2));
  if (bar > 0) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H * bar); ctx.fillRect(0, H * (1 - bar), W, H * bar); }
  if (k && k.t > 0) {
    k.t -= fdt;
    if (k.final) {
      const e = clamp(1 - (k.t - .9) / .5, 0, 1); if (k.t > .5 || e > 0) { ctx.save(); ctx.translate(W / 2, H * .46); ctx.scale(.5 + e * .6, .5 + e * .6); ctx.globalAlpha = clamp(k.t / .4, 0, 1); ctx.textAlign = 'center'; ctx.font = 'italic 900 110px "Arial Black",Impact,system-ui,sans-serif'; ctx.lineWidth = 10; ctx.strokeStyle = '#7a1a00'; ctx.fillStyle = '#ffd93b'; ctx.strokeText('K.O. !', 0, 0); ctx.fillText('K.O. !', 0, 0); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = .18 * clamp(k.t / 1.2, 0, 1); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; for (let i = 0; i < 28; i++) { const a = i * Math.PI * 2 / 28 + .1, r0 = H * .25 + (1 - k.t / k.max) * 40; ctx.beginPath(); ctx.moveTo(W / 2 + Math.cos(a) * r0, H / 2 + Math.sin(a) * r0); ctx.lineTo(W / 2 + Math.cos(a) * W, H / 2 + Math.sin(a) * W); ctx.stroke(); } ctx.restore();
    }
  }
  if (G.slow > 0) G.slow -= fdt;
}

// ---------------------------------------------------------------- 5. décors plus vivants : météo, avant-plans, foule
const WEA = { list:null, theme:null, flash:0 };
function weatherInit(theme) { const n = QUAL >= 2 ? 80 : QUAL === 1 ? 44 : 18; WEA.theme = theme; WEA.list = Array.from({ length:n }, () => ({ x:Math.random(), y:Math.random(), s:.5 + Math.random(), v:.05 + Math.random() * .12, ph:Math.random() * 6.28 })); }
const wrap1 = v => ((v % 1) + 1) % 1;
function drawWeather(def, t) {
  const th = def.theme; if (WEA.theme !== th) weatherInit(th);
  const L = WEA.list, w = W, h = H; ctx.save();
  switch (th) {
    case 'prairie': for (const p of L) { p.y = wrap1(p.y + p.v * .45 * fdt); p.x = wrap1(p.x + (.03 + Math.sin(t + p.ph) * .02) * fdt); ctx.fillStyle = 'rgba(255,200,225,.75)'; ctx.save(); ctx.translate(p.x * w, p.y * h); ctx.rotate(t * 2 + p.ph); ctx.beginPath(); ctx.ellipse(0, 0, 5 * p.s, 2.5 * p.s, 0, 0, 7); ctx.fill(); ctx.restore(); } break;
    case 'sky': ctx.fillStyle = 'rgba(255,255,255,.2)'; for (let i = 0; i < 4; i++) { const x = ((i * w / 3 + t * (50 + i * 22)) % (w * 1.5)) - w * .25, y = h * (.2 + i * .22); ctx.beginPath(); ctx.ellipse(x, y, 160 + i * 30, 26 + i * 6, 0, 0, 7); ctx.ellipse(x + 90, y - 12, 100, 24, 0, 0, 7); ctx.fill(); } break;
    case 'volcano': for (const p of L) { const up = p.s > 1; p.y = wrap1(p.y + (up ? -1 : .6) * p.v * .4 * fdt); p.x = wrap1(p.x + Math.sin(t * .8 + p.ph) * .01 * fdt); ctx.fillStyle = up ? 'rgba(255,' + Math.round(110 + 80 * p.s) + ',40,.8)' : 'rgba(70,60,60,.6)'; ctx.fillRect(p.x * w, p.y * h, 2.5 * p.s, 2.5 * p.s); } ctx.fillStyle = 'rgba(255,90,0,' + (.035 + .025 * Math.sin(t * 2)) + ')'; ctx.fillRect(0, h * .62, w, h * .38); break;
    case 'forest': for (const p of L) { if (p.s > 1.15) { p.y = wrap1(p.y + p.v * .25 * fdt); ctx.fillStyle = 'rgba(120,190,70,.7)'; ctx.save(); ctx.translate(p.x * w + Math.sin(t + p.ph) * 18, p.y * h); ctx.rotate(t + p.ph); ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.5, 0, 0, 7); ctx.fill(); ctx.restore(); } else { const a = .3 + .7 * Math.max(0, Math.sin(t * 1.6 + p.ph)); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(220,255,120,' + a * .85 + ')'; ctx.beginPath(); ctx.arc(p.x * w + Math.sin(t * .5 + p.ph) * 22, p.y * h * .7 + h * .2, 2.4 * p.s, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; } } break;
    case 'ice': for (const p of L) { p.y = wrap1(p.y + p.v * .55 * fdt); p.x = wrap1(p.x + Math.sin(t * .7 + p.ph) * .012 * fdt); ctx.fillStyle = 'rgba(255,255,255,' + (.45 + p.s * .25) + ')'; ctx.beginPath(); ctx.arc(p.x * w, p.y * h, 1.6 * p.s, 0, 7); ctx.fill(); } break;
    case 'city': ctx.strokeStyle = 'rgba(160,190,255,.35)'; ctx.lineWidth = 1.2; for (const p of L) { p.y = wrap1(p.y + (.9 + p.v * 3) * fdt); p.x = wrap1(p.x - .08 * fdt); ctx.beginPath(); ctx.moveTo(p.x * w, p.y * h); ctx.lineTo(p.x * w - 5, p.y * h + 16 * p.s); ctx.stroke(); } ctx.fillStyle = 'rgba(255,60,200,' + (.03 + .02 * Math.sin(t * 7) * Math.sin(t * 1.3)) + ')'; ctx.fillRect(0, h * .55, w, h * .45); break;
    case 'beach': { const g = ctx.createRadialGradient(w * .85, h * .08, 0, w * .85, h * .08, h * .8); g.addColorStop(0, 'rgba(255,245,200,.35)'); g.addColorStop(1, 'rgba(255,245,200,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = 'rgba(40,40,60,.7)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { const x = ((t * (45 + i * 14) + i * 300) % (w + 200)) - 100, y = h * (.14 + i * .07) + Math.sin(t * 2 + i) * 8; ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.quadraticCurveTo(x - 6, y - 8, x, y); ctx.quadraticCurveTo(x + 6, y - 8, x + 14, y); ctx.stroke(); } } break;
    case 'crystal': ctx.globalCompositeOperation = 'lighter'; for (const p of L) { p.y = wrap1(p.y - p.v * .2 * fdt); const a = .25 + .5 * Math.max(0, Math.sin(t * 2 + p.ph)); ctx.fillStyle = 'rgba(170,150,255,' + a + ')'; ctx.save(); ctx.translate(p.x * w, p.y * h); ctx.rotate(t * .8 + p.ph); ctx.fillRect(-2 * p.s, -4 * p.s, 4 * p.s, 8 * p.s); ctx.restore(); } ctx.globalCompositeOperation = 'source-over'; break;
    case 'desert': ctx.strokeStyle = 'rgba(240,200,140,.35)'; ctx.lineWidth = 1.4; for (const p of L) { p.x = wrap1(p.x - (.35 + p.v * 2) * fdt); p.y = wrap1(p.y + .005 * fdt); ctx.beginPath(); ctx.moveTo(p.x * w, p.y * h); ctx.lineTo(p.x * w + 22 * p.s, p.y * h + 2); ctx.stroke(); } ctx.fillStyle = 'rgba(255,170,80,.05)'; ctx.fillRect(0, h * .5, w, h * .5); break;
    case 'haunted': for (let i = 0; i < 3; i++) { const x = ((t * (12 + i * 7) + i * w * .5) % (w * 1.6)) - w * .3, y = h * (.62 + i * .1); const g = ctx.createRadialGradient(x, y, 0, x, y, w * .35); g.addColorStop(0, 'rgba(150,150,190,.14)'); g.addColorStop(1, 'rgba(150,150,190,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - h * .2, w, h * .4); }
      ctx.fillStyle = 'rgba(10,6,20,.9)'; for (let i = 0; i < 3; i++) { const x = ((t * (70 + i * 25) + i * 400) % (w + 160)) - 80, y = h * (.2 + i * .12) + Math.sin(t * 3 + i) * 14, fl = Math.sin(t * 18 + i) * 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 14, y - 10 + fl, x - 24, y + 2); ctx.quadraticCurveTo(x - 12, y - 2, x, y + 5); ctx.quadraticCurveTo(x + 12, y - 2, x + 24, y + 2); ctx.quadraticCurveTo(x + 14, y - 10 + fl, x, y); ctx.fill(); }
      { const ph = (t % 9); if (ph < .14) { ctx.fillStyle = 'rgba(220,230,255,' + (.35 * (1 - ph / .14)) + ')'; ctx.fillRect(0, 0, w, h); } } break;
    case 'space': ctx.strokeStyle = 'rgba(200,220,255,.8)'; ctx.lineWidth = 1.6; for (let i = 0; i < 2; i++) { const ph = ((t + i * 3.1) % 5) / 5; if (ph < .25) { const k = ph / .25, x = w * (.2 + .5 * i) + k * w * .4, y = h * (.1 + .2 * i) + k * h * .3; ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 70, y - 28); ctx.stroke(); ctx.globalAlpha = 1; } } break;
    case 'bridge': ctx.globalCompositeOperation = 'lighter'; for (const p of L) { p.y = wrap1(p.y - p.v * .12 * fdt); const a = .25 + .5 * Math.max(0, Math.sin(t * 1.4 + p.ph)); ctx.fillStyle = 'rgba(255,190,90,' + a * .7 + ')'; ctx.beginPath(); ctx.arc(p.x * w + Math.sin(t * .4 + p.ph) * 20, p.y * h, 2 * p.s, 0, 7); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; break;
  }
  if (typeof EXTRA_WEATHER !== 'undefined' && EXTRA_WEATHER[th]) EXTRA_WEATHER[th](t, L);
  ctx.restore();
}
const FG_COL = { prairie:'rgba(24,60,24,.92)', forest:'rgba(6,24,14,.94)', volcano:'rgba(18,6,4,.94)', ice:'rgba(190,230,255,.9)', city:'rgba(8,4,20,.95)', beach:'rgba(10,30,20,.9)', crystal:'rgba(70,40,150,.9)', desert:'rgba(70,32,12,.92)', haunted:'rgba(6,4,12,.95)', bridge:'rgba(12,6,10,.9)' };
function drawForeground(def, t) {
  const th = def.theme, col = FG_COL[th]; if (!col || QUAL < 1) return;
  const w = W, h = H, step = th === 'city' ? 520 : th === 'desert' ? 640 : 90, span = w + step * 2, off = -cam.x * 1.6 * cam.z;
  ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = col;
  const n = Math.ceil(span / step) + 1;
  for (let i = 0; i < n; i++) {
    const x = (((i * step + off) % span) + span) % span - step, hv = 28 + (rr(i * 7 + 3) * 44), sw = Math.sin(t * 1.5 + i) * 3;
    switch (th) {
      case 'prairie': for (let b = -1; b <= 1; b++) { ctx.beginPath(); ctx.moveTo(x + b * 9 - 5, h); ctx.quadraticCurveTo(x + b * 9 + sw, h - hv * .6, x + b * 15 + sw * 1.5, h - hv * (1 - Math.abs(b) * .25)); ctx.lineTo(x + b * 9 + 5, h); ctx.fill(); } break;
      case 'forest': ctx.lineWidth = 3; for (let b = -2; b <= 2; b++) { ctx.beginPath(); ctx.moveTo(x, h); ctx.quadraticCurveTo(x + b * 22, h - hv * 1.3, x + b * 32 + sw, h - hv * .7); ctx.stroke(); } break;
      case 'volcano': ctx.beginPath(); ctx.moveTo(x - 30, h); ctx.lineTo(x - 14, h - hv * .9); ctx.lineTo(x + 4, h - hv * 1.2); ctx.lineTo(x + 26, h - hv * .6); ctx.lineTo(x + 40, h); ctx.fill(); break;
      case 'ice': ctx.beginPath(); ctx.moveTo(x - 12, 0); ctx.lineTo(x + 12, 0); ctx.lineTo(x, hv * 1.6); ctx.fill(); break;
      case 'city': ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x, h - 190 - hv); ctx.stroke(); ctx.fillStyle = 'rgba(255,70,210,.9)'; ctx.fillRect(x - 24, h - 196 - hv, 48, 6); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,70,210,.18)'; ctx.beginPath(); ctx.arc(x, h - 190 - hv, 46, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = col; break;
      case 'beach': if (i % 9 === 0) { ctx.lineWidth = 3; for (let b = -2; b <= 2; b++) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + b * 26, 22 + hv * .5, x + b * 44 + sw * 2, 62 + hv * .6 + Math.abs(b) * 10); ctx.stroke(); } } break;
      case 'crystal': ctx.beginPath(); ctx.moveTo(x - 14, h); ctx.lineTo(x - 4, h - hv * 1.5); ctx.lineTo(x + 6, h - hv * .9); ctx.lineTo(x + 16, h - hv * 1.8); ctx.lineTo(x + 26, h); ctx.fill(); break;
      case 'desert': ctx.fillRect(x - 7, h - 130 - hv, 14, 130 + hv); ctx.fillRect(x - 30, h - 100 - hv * .6, 24, 10); ctx.fillRect(x - 30, h - 100 - hv * .6 - 36, 10, 46); ctx.fillRect(x + 6, h - 80 - hv * .4, 24, 10); ctx.fillRect(x + 20, h - 80 - hv * .4 - 30, 10, 40); break;
      case 'haunted': ctx.fillRect(x - 4, h - 60 - hv * .4, 8, 60 + hv * .4); ctx.beginPath(); ctx.moveTo(x - 6, h - 60 - hv * .4); ctx.lineTo(x, h - 76 - hv * .4); ctx.lineTo(x + 6, h - 60 - hv * .4); ctx.fill(); break;
      case 'bridge': ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + step / 2, 40 + hv * .8 + Math.sin(t + i) * 4, x + step, 0); ctx.stroke(); break;
    }
  }
  ctx.restore();
}
function drawCrowd(def, t) {
  if (QUAL < 1 || !['city', 'beach', 'prairie', 'stade'].includes(def.theme)) return;
  const w = W, h = H, step = 26, off = -cam.x * .55 * cam.z, span = w + step * 2, n = Math.ceil(span / step) + 1, hype = G.koCam && G.koCam.t > 0 ? 1 : 0;
  const pal = def.theme === 'city' ? ['#14102a', '#1c1438'] : def.theme === 'beach' ? ['#e8905a', '#4a90e2', '#ffd93b', '#e85a8a'] : def.theme === 'stade' ? ['#e84a4a', '#4a8ae8', '#ffd93b', '#f0f0f8', '#3a4a8a'] : ['#c85a5a', '#5a8ac8', '#e8d85a', '#6ab86a'];
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = (((i * step + off) % span) + span) % span - step, bob = Math.abs(Math.sin(t * (2 + rr(i) * 1.5) + i)) * (hype ? 16 : 5), y = h * .9 - bob - rr(i + 11) * 10;
    ctx.fillStyle = pal[i % pal.length]; ctx.beginPath(); ctx.arc(x, y - 22, 7, 0, 7); ctx.fill(); ctx.fillRect(x - 8, y - 15, 16, 30);
    if (def.theme === 'city' && i % 3 === 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = ['rgba(255,60,200,.8)', 'rgba(60,220,255,.8)', 'rgba(255,230,60,.8)'][i % 3 + (i % 2)] || 'rgba(255,60,200,.8)'; ctx.fillRect(x + 8, y - 40 - bob, 3, 22); ctx.globalCompositeOperation = 'source-over'; }
    else if (hype && i % 4 === 0) { ctx.strokeStyle = pal[i % pal.length]; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 6, y - 14); ctx.lineTo(x + 14, y - 34 - bob); ctx.stroke(); }
  }
  ctx.fillStyle = def.theme === 'city' ? 'rgba(6,2,16,.85)' : 'rgba(0,0,0,.35)'; ctx.fillRect(0, h * .9 + 12, w, h);
  ctx.restore();
}
