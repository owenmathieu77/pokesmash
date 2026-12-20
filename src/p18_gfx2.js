
// ================================================================ GRAPHISMES 2 : contour, étirement, traînées, poussière, ombres, reflets, ultimes, ondes, jour/nuit, plateformes, évolution
let silUid = 1; const SILC = new Map();
function silOf(an, fi, row, color) {
  if (!an.uid) an.uid = silUid++; const k = an.uid + '|' + fi + '|' + row + '|' + color; let c = SILC.get(k); if (c) { SILC.delete(k); SILC.set(k, c); return c; }
  if (SILC.size > 1400) SILC.delete(SILC.keys().next().value);
  c = document.createElement('canvas'); c.width = an.fw; c.height = an.fh; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(an.img, fi * an.fw, row * an.fh, an.fw, an.fh, 0, 0, an.fw, an.fh); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, an.fw, an.fh); SILC.set(k, c); return c;
}
const silImgC = new Map();
function silOfImg(img, color) {
  const k = (img.src || '') + color; let c = silImgC.get(k); if (c) return c; if (silImgC.size > 80) silImgC.clear();
  c = document.createElement('canvas'); c.width = img.naturalWidth || img.width; c.height = img.naturalHeight || img.height; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); silImgC.set(k, c); return c;
}
// contour pré-composé : frame + 8 silhouettes décalées dans un seul canevas, mis en cache par (animation, frame, ligne, couleur, épaisseur)
const OUTL = new Map(), OUTL_LIMIT = 420;
function outlOf(an, fi, row, color, pad) {
  if (!an.uid) an.uid = silUid++; const k = an.uid + '|' + fi + '|' + row + '|' + color + '|' + pad;
  let e = OUTL.get(k); if (e) { OUTL.delete(k); OUTL.set(k, e); return e; }
  if (OUTL.size >= OUTL_LIMIT) OUTL.delete(OUTL.keys().next().value);
  const cw = an.fw + pad * 2, chh = an.fh + pad * 2, c = document.createElement('canvas'); c.width = cw; c.height = chh;
  const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  const sil = silOf(an, fi, row, color), d = Math.max(1, Math.round(pad * .7));
  for (const [dx, dy] of [[-pad, 0], [pad, 0], [0, -pad], [0, pad], [-d, -d], [d, -d], [-d, d], [d, d]]) x.drawImage(sil, pad + dx, pad + dy);
  x.drawImage(an.img, fi * an.fw, row * an.fh, an.fw, an.fh, pad, pad, an.fw, an.fh);
  e = { cv:c, pad }; OUTL.set(k, e); return e;
}
function spBlit(L, x, y, alpha, color) {            // L : { an, fi, row, ax, ay } ; dessine la frame (ou sa silhouette colorée)
  ctx.globalAlpha = alpha; const an = L.an; ctx.imageSmoothingEnabled = !an.smooth;
  if (color) ctx.drawImage(silOf(an, L.fi, L.row, color), Math.round(x - L.ax * SC), Math.round(y - L.ay * SC), an.fw * SC, an.fh * SC);
  else ctx.drawImage(an.img, L.fi * an.fw, L.row * an.fh, an.fw, an.fh, Math.round(x - L.ax * SC), Math.round(y - L.ay * SC), an.fw * SC, an.fh * SC);
}

// ---------------------------------------------------------------- matériaux du sol (poussière, gravats)
const MAT = {
  prairie:{ c:['#8bc34a', '#6d4c2f', '#a5d6a7'], p:'rgba(205,225,165,.6)', shape:'leaf' }, forest:{ c:['#5a8a3a', '#4a3a28', '#9ac43a'], p:'rgba(150,190,120,.5)', shape:'leaf' },
  ice:{ c:['#ffffff', '#bfefff', '#7be3ff'], p:'rgba(235,248,255,.75)', shape:'shard' }, beach:{ c:['#f1d9a0', '#e8c98a', '#fff0c8'], p:'rgba(240,215,160,.65)', shape:'rect' },
  desert:{ c:['#e8c07a', '#c9a35a', '#fff0c8'], p:'rgba(235,200,140,.65)', shape:'rect' }, city:{ c:['#9aa0b4', '#ff9ae0', '#6a6a80'], p:'rgba(175,175,205,.5)', shape:'rect' },
  bridge:{ c:['#8a5a3a', '#b88a5a', '#5a3a28'], p:'rgba(190,160,130,.5)', shape:'rect' }, volcano:{ c:['#ff7a2b', '#3a2a28', '#ffb84a'], p:'rgba(80,60,60,.6)', shape:'ember' },
  crystal:{ c:['#a890ff', '#d8c8ff', '#7a60e8'], p:'rgba(190,170,255,.5)', shape:'shard' }, haunted:{ c:['#6a8a60', '#4a4a5a', '#8a8aa0'], p:'rgba(120,150,120,.45)', shape:'wisp' },
  sky:{ c:['#ffffff', '#e8f0ff'], p:'rgba(255,255,255,.75)', shape:'puff' }, space:{ c:['#8ad0ff', '#ffffff', '#c0a0ff'], p:'rgba(140,170,255,.5)', shape:'star' },
};
const matOf = () => MAT[(G.stage && G.stage.theme)] || MAT.prairie;
function puffAt(x, y, vx, vy, col, r, grow, life) { G.sparks.push({ x, y, vx, vy, life, max:life, color:col, r, shape:'puff', grow, g:-24, drag:.9 }); }
function debrisAt(x, y, M, n, spd) {
  for (let i = 0; i < n; i++) G.sparks.push({ x:x + rnd(-8, 8), y, vx:rnd(-1, 1) * spd, vy:-rnd(.4, 1) * spd, life:rnd(.35, .7), max:.7, color:M.c[Math.floor(Math.random() * M.c.length)], r:rnd(2, 4.5), shape:M.shape === 'puff' ? 'bubble' : M.shape, g:M.shape === 'ember' ? -80 : 1100, drag:.97, rot:Math.random() * 6, vr:rnd(-9, 9) });
}
function dustPuff(f, dir, spd) { if (G.sparks.length > 260) return; const M = matOf(), n = QUAL >= 2 ? 3 : QUAL === 1 ? 2 : 1; for (let i = 0; i < n; i++) puffAt(f.x + dir * rnd(0, 12), f.y - rnd(0, 3), dir * rnd(10, 50) + rnd(-18, 18), rnd(-40, -10), M.p, rnd(3, 6), rnd(8, 15), rnd(.3, .55)); if (Math.random() < .35) debrisAt(f.x, f.y - 2, M, 1, 120 + spd * .1); }
function landFx(f, k) {
  if (G.sparks.length > 260) return; const M = matOf();
  for (const d of [-1, 1]) for (let i = 0; i < 2 + Math.round(k * 2); i++) puffAt(f.x + d * rnd(4, 14), f.y - 1, d * rnd(40, 120) * (.6 + k), rnd(-50, -12), M.p, rnd(4, 8), rnd(10, 20), rnd(.35, .65));
  debrisAt(f.x, f.y - 2, M, 2 + Math.round(k * 5), 160 + k * 240);
  if (k > .55) platReact(f, k);
  if (k > .9) addShock(f.x, f.y - 4, 150);
}
function impactDebris(x, y, dmg) {                                    // gravats quand un coup fort touche près du sol
  if (dmg < 9 || !G.plats || G.sparks.length > 250) return;
  const p = G.plats.find(q => x > q.x && x < q.x + q.w && q.y >= y - 12 && q.y - y < 70); if (!p) return;
  const M = matOf(); debrisAt(x, p.y - 2, M, Math.min(8, Math.round(dmg / 3)), 240); puffAt(x, p.y - 2, rnd(-30, 30), -20, M.p, 6, 18, .5);
}

// ---------------------------------------------------------------- étirement / écrasement (ressort) et poussière à la course
function fxPre(f) {
  if (f.hidden || f.state === 'dead') { f.sqx = f.sqy = 1; return; }
  pctTrack(f);
  if (f.sqx === undefined) { f.sqx = f.sqy = 1; f.sqvx = f.sqvy = 0; f.pg = f.grounded; f.pvy = 0; f.pvx = 0; f.hist = []; f.dT = 0; f.shT = 0; }
  const dt = Math.min(fdt, .05);
  if (f.grounded && !f.pg) { const k = clamp(f.pvy / 1100, 0, 1); if (k > .08) { f.sqx = 1 + .3 * k; f.sqy = 1 - .28 * k; f.sqvx = f.sqvy = 0; landFx(f, k); } }
  else if (!f.grounded && f.pg && f.vy < -250) { f.sqx = .84; f.sqy = 1.22; dustPuff(f, 0, 300); }
  f.pg = f.grounded; f.pvy = f.vy;
  let tx = 1, ty = 1;
  if (!f.grounded) { const s = clamp(Math.abs(f.vy) / 2600, 0, .14); tx = 1 - s * .6; ty = 1 + s; }
  else if (Math.abs(f.vx) > 330) { tx = 1.05; ty = .96; }
  if (f.state === 'attack' && f.move && f.move.hs !== undefined && f.mt < f.move.hs * .6) { tx = 1.07; ty = .92; }
  const k2 = 280, d = Math.pow(.84, dt * 60);
  f.sqvx = (f.sqvx + (tx - f.sqx) * k2 * dt) * d; f.sqvy = (f.sqvy + (ty - f.sqy) * k2 * dt) * d; f.sqx = clamp(f.sqx + f.sqvx * dt, .6, 1.5); f.sqy = clamp(f.sqy + f.sqvy * dt, .6, 1.5);
  f.dT -= dt;
  if (f.grounded) { const sp = Math.abs(f.vx); if (sp > 220 && f.dT <= 0 && f.state !== 'hurt') { f.dT = .08; dustPuff(f, -Math.sign(f.vx), sp); } if (Math.abs(f.pvx) > 320 && sp < Math.abs(f.pvx) * .7 && f.state === 'free' && f.dT <= 0) { f.dT = .12; for (let i = 0; i < 3; i++) dustPuff(f, Math.sign(f.pvx), 200); } }
  f.pvx = f.vx;
  const fast = Math.hypot(f.vx, f.vy) > 520 && f.state !== 'dodge';
  if (fast && f.ld) { f.hist.push({ x:f.x, y:f.y, ld:f.ld }); if (f.hist.length > 6) f.hist.shift(); } else if (f.hist.length) f.hist.shift();
  if (f.shiny && QUAL >= 1 && G.sparks.length < 240 && Math.random() < (G.cd > 0 ? .5 : .06)) G.sparks.push({ x:f.x + rnd(-f.ch.w * .5, f.ch.w * .5), y:f.y - rnd(0, f.ch.h), vx:rnd(-10, 10), vy:rnd(-40, -10), life:rnd(.4, .8), max:.8, color:Math.random() < .5 ? '#ffffff' : '#ffe9a8', r:rnd(3, 6), shape:'star', g:0, drag:.95, rot:Math.random() * 6, vr:rnd(-6, 6) });
}

// ---------------------------------------------------------------- ombres projetées selon la lumière du décor
const LIGHT = { prairie:{ k:.55, a:.3 }, sky:{ k:.3, a:.22 }, beach:{ k:.7, a:.3 }, bridge:{ k:-.8, a:.34 }, desert:{ k:.2, a:.36 }, forest:{ k:.15, a:.2 }, ice:{ k:-.35, a:.22 }, haunted:{ k:-.5, a:.3 }, volcano:{ k:0, a:.2 }, city:{ k:0, a:0, neon:['#ff3bd0', '#3bd0ff'] }, crystal:{ k:0, a:.18 }, space:{ k:0, a:.14 } };
function groundBelow(f) {
  let best = null; for (const p of G.plats) if (f.x > p.x - 4 && f.x < p.x + p.w + 4 && p.y >= f.y - 8 && (!best || p.y < best.y)) best = p; return best;
}
function drawShadow(f) {
  const p = groundBelow(f); if (!p) return; const ch = f.ch, L = LIGHT[G.stage.theme] || LIGHT.prairie, hgt = clamp((p.y - f.y) / 520, 0, 1), sc = 1 - hgt * .5;
  ctx.fillStyle = 'rgba(0,0,0,' + (.3 * (1 - hgt * .7)) + ')'; ctx.beginPath(); ctx.ellipse(f.x, p.y + 2, ch.w * .6 * sc, 5 * sc, 0, 0, 7); ctx.fill();
  if (QUAL < 1 || LOWFX || !f.ld || SET.game.shadows === 'off') return;
  const shadows = L.neon ? [[L.neon[0], -.6, .26], [L.neon[1], .6, .26]] : [['#000000', L.k, L.a]];
  for (const [col, k, a] of shadows) { if (a <= 0) continue;
    ctx.save(); ctx.beginPath(); ctx.rect(p.x, p.y, p.w, 70); ctx.clip(); ctx.translate(f.x, p.y + 1); ctx.transform(1, 0, -k, -.32 * (1 - hgt * .4), 0, 0); spBlit(f.ld, 0, 0, a * (1 - hgt * .6), col); ctx.restore(); }
  ctx.globalAlpha = 1;
}
function drawReflection(f) {
  const REF = { ice:.3, beach:.22, city:.28, crystal:.26 }, a0 = REF[G.stage.theme]; if (!a0 || QUAL < 1 || LOWFX || !f.ld || !f.grounded || !f.plat || f.plat.soft || SET.game.shadows === 'off') return;
  const ch = f.ch, t = performance.now() / 1000;
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.beginPath(); ctx.rect(f.x - ch.w * 1.5, f.y + 1 + i * ch.h * .2, ch.w * 3, ch.h * .2); ctx.clip(); ctx.translate(f.x + (G.stage.theme === 'beach' ? Math.sin(t * 4 + i) * 2 * (i + 1) : 0), f.y + 2); ctx.scale(1, -1); spBlit(f.ld, 0, 0, a0 * (1 - i * .3)); ctx.restore(); }
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- sprite : contour, étirement, traînées, éclat chromatique, évolution
function drawSprite(f, af, an, key, alpha) {
  const ch = f.ch;
  if (key !== f.akey) { f.akey = key; f.at = 0; } f.at += fdt;
  if (!an) { ctx.fillStyle = ch.color; ctx.beginPath(); ctx.roundRect(f.x - ch.w / 2, f.y - ch.h, ch.w, ch.h, 8); ctx.fill(); ctx.fillStyle = '#000'; ctx.fillRect(f.x + f.face * 6 - 3, f.y - ch.h + 12, 6, 6); return; }
  const n = an.durs.length; let fi = 0;
  if (af.mode === 'prog') fi = Math.min(n - 1, Math.floor(clamp(af.p, 0, .999) * n));
  else { const total = an.durs.reduce((a, b) => a + b, 0) / 60 || 1; let t = (f.at % total) * 60, acc = 0; for (let i = 0; i < n; i++) { acc += an.durs[i]; if (t < acc) { fi = i; break; } } }
  const row = f.face > 0 ? 2 : 6, an2 = an.anch && an.anch[row] && an.anch[row][fi], ok2 = an2 && an2.y > an.fh * .35, ax = ok2 ? an2.x : an.fw / 2, ay = ok2 ? an2.y : an.fh - 6;
  const L = f.ld = { an, fi, row, ax, ay };
  ctx.imageSmoothingEnabled = false;
  const tt = performance.now() / 1000, ev = G.evo && G.evo.t > 0 && G.evo.idx === f.idx ? G.evo : null;
  if (ev) {                                                       // évolution : silhouette qui pulse, se transforme, puis révélation
    const p = 1 - ev.t / ev.max;
    if (p < .78) {
      const oan = ev.oldSp && p < .6 ? pickAnim(ev.oldSp, af.n) : null, S2 = oan ? { an:oan, fi:Math.min(fi, oan.durs.length - 1), row, ax:oan.fw / 2, ay:oan.fh - 6 } : L;
      const pul = p < .6 ? 1 + .06 * Math.sin(p * 60) : 1.3 - (p - .6) / .18 * .3;
      ctx.save(); ctx.translate(f.x, f.y); ctx.scale(pul, pul); ctx.translate(-f.x, -f.y); spBlit(S2, f.x, f.y, 1, '#ffffff'); ctx.restore(); ctx.globalAlpha = 1; return;
    }
  }
  drawReflection(f);
  ctx.save();
  if (SET.game.squash !== 'off' && (Math.abs(f.sqx - 1) > .004 || Math.abs(f.sqy - 1) > .004)) { ctx.translate(f.x, f.y); ctx.scale(f.sqx, f.sqy); ctx.translate(-f.x, -f.y); }
  if (f.hist && f.hist.length > 1 && SET.game.smear !== 'off') { const col = f.state === 'hurt' ? '#ffffff' : typeColorOf(ch); f.hist.forEach((hh, i) => { if (hh.x !== f.x || hh.y !== f.y) spBlit(hh.ld, hh.x, hh.y, .3 * (i + 1) / f.hist.length, col); }); }
  if (SET.game.outline !== 'off' && !f.hidden) {
    const oc = tcol(f), th = Math.max(1.4, 2.1 / Math.max(.6, cam.z)), pe = outlOf(an, fi, row, oc, th > 3 ? 2 : 1);
    ctx.globalAlpha = alpha * .95;
    ctx.drawImage(pe.cv, Math.round(f.x - ax * SC - pe.pad * SC), Math.round(f.y - ay * SC - pe.pad * SC), pe.cv.width * SC, pe.cv.height * SC);
    ctx.globalAlpha = alpha;
  }
  spBlit(L, f.x, f.y, alpha);
  if (f.shiny && QUAL >= 1) { const ph = (tt * .6 + f.idx * .3) % 2.6; if (ph < 1) { ctx.save(); ctx.beginPath(); const x0 = f.x - ch.w + ph * ch.w * 2.4; ctx.moveTo(x0, f.y - ch.h * 1.4); ctx.lineTo(x0 + ch.w * .35, f.y - ch.h * 1.4); ctx.lineTo(x0 - ch.w * .5 + ch.w * .35, f.y + 4); ctx.lineTo(x0 - ch.w * .5, f.y + 4); ctx.closePath(); ctx.clip(); spBlit(L, f.x, f.y, .75 * alpha, '#ffffff'); ctx.restore(); } }
  if (ev) { const p = 1 - ev.t / ev.max; if (p < .95) spBlit(L, f.x, f.y, (1 - (p - .78) / .17) * .9, '#ffffff'); }
  ctx.restore(); ctx.globalAlpha = alpha;
}
function drawSwoosh(f) {                                               // croissant lumineux sur les coups en cours
  if (SET.game.smear === 'off' || QUAL < 1 || f.state !== 'attack' || !f.move || f.move.hs === undefined || f.mt < f.move.hs || f.mt > f.move.he || f.move.kind === 'beam' || !f.move.box) return;
  const m = f.move, b = m.box, bx = f.face > 0 ? f.x + b.x : f.x - b.x - b.w, cx = bx + b.w / 2, cy = f.y + b.y + b.h / 2, p = clamp((f.mt - m.hs) / Math.max(.02, m.he - m.hs), 0, 1), col = typeColorOf(f.ch);
  ctx.save(); ctx.translate(cx, cy); if (f.face < 0) ctx.scale(-1, 1);
  const a0 = -1.1 + p * .9, a1 = a0 + 1.5, rx = Math.max(24, b.w * .8), ry = Math.max(20, b.h * .85);
  const g = ctx.createLinearGradient(-rx, 0, rx, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.7, col); g.addColorStop(1, '#ffffff');
  ctx.globalAlpha = .75 * (1 - p * .5); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, a0, a1); ctx.ellipse(0, 0, rx * .72, ry * .72, 0, a1, a0, true); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.globalAlpha = 1;
}
function drawGhosts(def) {                                              // silhouette de repli : visible à travers l'avant-plan
  if (QUAL < 1 || !FG_COL[def.theme]) return;
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(cam.z, cam.z); ctx.translate(-cam.x, -cam.y);
  for (const f of G.fighters) if (f.ld && !f.hidden && f.state !== 'dead' && f.stocks > 0) { spBlit(f.ld, f.x, f.y, .34); spBlit(f.ld, f.x, f.y, .22, tcol(f)); }
  ctx.restore(); ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- indicateurs hors écran
function drawOffscreen() {
  if (G.scene !== 'fight' || G.cd > 0) return; const bd = G.stage.bounds, m = 52, t = performance.now() / 1000;
  for (const f of G.fighters) {
    if (f.hidden || f.state === 'dead' || f.stocks <= 0) continue;
    const sx = W / 2 + (f.x - cam.x) * cam.z, sy = H / 2 + (f.y - f.ch.h / 2 - cam.y) * cam.z; if (sx > m * .4 && sx < W - m * .4 && sy > m * .4 && sy < H - m * .4) continue;
    const cx = clamp(sx, m, W - m), cy = clamp(sy, m, H - m), ang = Math.atan2(sy - cy, sx - cx), dmin = Math.min(f.x - bd.l, bd.r - f.x, f.y - bd.t, bd.b - f.y), danger = clamp(1 - dmin / 700, 0, 1);
    const R = (19 + danger * 17) * (danger > .55 ? 1 + .1 * Math.sin(t * 14) : 1), col = danger > .65 ? '#ff4a4a' : tcol(f);
    ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = col; ctx.beginPath(); ctx.save(); ctx.rotate(ang); ctx.moveTo(R + 14, 0); ctx.lineTo(R + 1, -9); ctx.lineTo(R + 1, 9); ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(8,10,28,.85)'; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R - 3, 0, 7); ctx.clip(); const pt = getPortrait(f.ch, f.shiny); if (pt) drawPortrait(pt, -R, -R, R * 2); else { ctx.fillStyle = f.ch.color; ctx.fillRect(-R, -R, R * 2, R * 2); } ctx.restore();
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke();
    ctx.font = 'bold 11px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.8)'; const tx = Math.floor(f.pct) + '%'; ctx.strokeText(tx, 0, R + 14); ctx.fillStyle = danger > .6 ? '#ff9a9a' : '#fff'; ctx.fillText(tx, 0, R + 14);
    ctx.restore();
  }
}

// ---------------------------------------------------------------- ondes de choc (distorsion locale)
function addShock(x, y, r) { if (QUAL < 2 || LOWFX || SET.game.shock === 'off') return; if (G.shocks.length > 1) G.shocks.shift(); G.shocks.push({ x, y, r, t:0, max:.5 }); }   // qualité haute seulement, 2 ondes maximum
function drawShocks() {
  if (!G.shocks.length) return; const cv = ctx.canvas, dpr = cv.width / W;
  for (let i = G.shocks.length - 1; i >= 0; i--) {
    const s = G.shocks[i]; s.t += fdt; if (s.t >= s.max) { G.shocks.splice(i, 1); continue; }
    const k = s.t / s.max, R = (30 + s.r * k) * cam.z, sx = W / 2 + (s.x - cam.x) * cam.z, sy = H / 2 + (s.y - cam.y) * cam.z, amp = 1 - k, wd = 28 * cam.z;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(sx * dpr, sy * dpr, (R + wd) * dpr, 0, 7); ctx.arc(sx * dpr, sy * dpr, Math.max(1, (R - wd) * dpr), 0, 7, true); ctx.clip('evenodd');
    // ne recopier que la zone de l'anneau (au lieu du canevas entier)
    const sc = 1 + .05 * amp;
    const bx0 = sx * dpr - (R + wd) * dpr, by0 = sy * dpr - (R + wd) * dpr, bx1 = sx * dpr + (R + wd) * dpr, by1 = sy * dpr + (R + wd) * dpr;
    const x0 = Math.max(0, Math.floor(bx0)), y0 = Math.max(0, Math.floor(by0)), x1 = Math.min(cv.width, Math.ceil(bx1)), y1 = Math.min(cv.height, Math.ceil(by1));
    if (x1 > x0 && y1 > y0) {
      const cx = sx * dpr, cy = sy * dpr;
      ctx.drawImage(cv, x0, y0, x1 - x0, y1 - y0, cx * (1 - sc) + x0 * sc, cy * (1 - sc) + y0 * sc, (x1 - x0) * sc, (y1 - y0) * sc);
    }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,' + (.4 * amp) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sx, sy, R, 0, 7); ctx.stroke(); ctx.restore();
  }
}

// ---------------------------------------------------------------- jour/nuit et orage de K.O. final
const TOD_THEMES = ['prairie', 'sky', 'beach', 'desert', 'bridge', 'forest'];
const mixRGB = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
function drawTimeOfDay(def) {
  if (SET.game.tod === 'off' || QUAL < 1 || LOWFX || !TOD_THEMES.includes(def.theme) || (G.scene !== 'fight' && G.scene !== 'over')) return;
  const m = (G.time || 0) / 60; let col, a;
  if (m < 1) return; else if (m < 2) { col = [255, 190, 120]; a = .16 * (m - 1); } else if (m < 3.5) { const k = (m - 2) / 1.5; col = mixRGB([255, 170, 110], [150, 100, 190], k); a = .16 + .12 * k; } else { const k = clamp((m - 3.5) / 1.5, 0, 1); col = mixRGB([150, 100, 190], [50, 64, 140], k); a = .28 + .1 * k; }
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(' + col.join(',') + ',' + Math.min(1, a * 2.2) + ')'; ctx.fillRect(0, 0, W, H); ctx.restore();
}
function drawStorm() {
  const k = G.koCam; if (!k || !k.final || k.t <= 0 || QUAL < 1 || SET.game.tod === 'off') return; const p = 1 - k.t / k.max, now = performance.now();
  ctx.save(); ctx.fillStyle = 'rgba(8,12,30,' + (.4 * Math.min(1, p * 4, k.t / .5)) + ')'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(190,210,255,.45)'; ctx.lineWidth = 1.4; for (let i = 0; i < 90; i++) { const x = (rr(i) * W + now * .05) % W, y = (rr(i + 99) * H + now * .9) % H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 22); ctx.stroke(); }
  if (p < .08 || (p > .34 && p < .39)) { ctx.fillStyle = 'rgba(255,255,255,' + (p < .08 ? .55 * (1 - p / .08) : .4) + ')'; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}

// ---------------------------------------------------------------- plateformes qui réagissent
function platReact(f, k) {
  const th = G.stage.theme, p = f.plat || groundBelow(f); if (!p || p.soft) return; const kind = th === 'ice' ? 'ice' : th === 'bridge' ? 'wood' : ['desert', 'volcano', 'haunted', 'crystal', 'city', 'space'].includes(th) ? 'crack' : null; if (!kind) return;
  if (kind === 'wood') G.wob = { p, x:f.x, a:3 + k * 5, t:0 }; else { if (G.plFx.length > 40) G.plFx.shift(); G.plFx.push({ p, x:f.x, kind, t:0, life:22, k, seed:Math.random() * 100 }); }
  if (typeof beep === 'function' && AC && !muted) { if (kind === 'ice') { mNoiseOnce(.18, .06, 3500); beep(1800, 900, .12, 'triangle', .04); } else if (kind === 'wood') { beep(160, 110, .25, 'sawtooth', .03); beep(90, 70, .3, 'sine', .05); } else { mNoiseOnce(.12, .08, 300); beep(90, 40, .2, 'sine', .1); } }
}
function drawPlatFx(def, t) {
  for (let i = G.plFx.length - 1; i >= 0; i--) {
    const d = G.plFx[i]; d.t += fdt; if (d.t > d.life) { G.plFx.splice(i, 1); continue; }
    const al = Math.min(1, (d.life - d.t) / 3), y = d.p.y; ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = d.kind === 'ice' ? 'rgba(225,248,255,' + al * .9 + ')' : 'rgba(0,0,0,' + al * .55 + ')'; ctx.lineWidth = d.kind === 'ice' ? 1.6 : 2.2;
    for (let j = 0; j < 6; j++) { const a = -Math.PI + j * Math.PI / 5 + (rr(d.seed + j) - .5) * .5, len = (14 + d.k * 30) * (.5 + rr(d.seed + j * 3)); let x = d.x, yy = y + 1; ctx.beginPath(); ctx.moveTo(x, yy); for (let s = 1; s <= 3; s++) { x += Math.cos(a) * len / 3 + (rr(d.seed + j * 7 + s) - .5) * 6; yy += Math.abs(Math.sin(a)) * len / 5 + 1; ctx.lineTo(x, yy); } ctx.stroke(); }
    if (d.kind === 'ice' && d.t < .8) { ctx.fillStyle = 'rgba(255,255,255,' + (.6 * (1 - d.t / .8)) + ')'; ctx.beginPath(); ctx.arc(d.x, y, 10 + d.t * 40, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  const w = G.wob; if (w) { w.t += fdt; if (w.t > 1.1) G.wob = null; else { const p = w.p, dec = Math.exp(-w.t * 4); ctx.save(); ctx.strokeStyle = 'rgba(255,225,170,' + (.5 * dec) + ')'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = p.x; x <= p.x + p.w; x += 8) { const yy = p.y + 1 + w.a * dec * Math.sin(Math.abs(x - w.x) * .045 - w.t * 28); x === p.x ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.restore(); } }
}

// ---------------------------------------------------------------- préchauffage des caches pendant le compte à rebours (évite les à-coups)
let prewarmI = 0;
function prewarmFight() {
  if (QUAL < 1 || !G.fighters.length || !G.stage) return;
  const f = G.fighters[prewarmI % G.fighters.length]; prewarmI++;
  if (!f || !f.sp || f.hidden || f.state === 'dead') return;
  const an = pickAnim(f.sp, ['Idle', 'Pose', 'Hop', 'Walk', 'Hurt', 'Pain']); if (!an) return;
  const row = f.face > 0 ? 2 : 6, n = Math.min(an.durs.length, 16);
  const oc = tcol(f), th = Math.max(1.4, 2.1 / Math.max(.6, cam.z)), pad = th > 3 ? 2 : 1;
  for (let fi = 0; fi < n; fi++) { silOf(an, fi, row, oc); outlOf(an, fi, row, oc, pad); }
}

// ---------------------------------------------------------------- ultimes plein écran
function cineBackground(ty, col, p, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); const [r, gg, b] = hexRgb(col); g.addColorStop(0, 'rgba(' + (r * .25 | 0) + ',' + (gg * .25 | 0) + ',' + (b * .25 | 0) + ',.94)'); g.addColorStop(1, 'rgba(' + (r * .7 | 0) + ',' + (gg * .7 | 0) + ',' + (b * .7 | 0) + ',.94)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const N = QUAL >= 2 ? 34 : 18;
  switch (ty) {
    case 'Feu': case 'Dragon': for (let i = 0; i < N; i++) { const x = rr(i) * W, y = H - ((rr(i + 40) * H + t * (260 + rr(i + 9) * 240)) % (H * 1.2)) + H * .1, s = 18 + rr(i + 5) * 38; ctx.fillStyle = 'rgba(255,' + (90 + rr(i + 2) * 120 | 0) + ',30,.35)'; ctx.beginPath(); ctx.ellipse(x, y, s * .5, s, 0, 0, 7); ctx.fill(); } break;
    case 'Eau': for (let i = 0; i < 7; i++) { ctx.strokeStyle = 'rgba(140,210,255,.28)'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = 0; x <= W; x += 24) { const y = H * (.15 + i * .13) + Math.sin(x * .012 + t * 3 + i) * 22; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } break;
    case 'Électrik': for (let i = 0; i < 4; i++) { if (Math.sin(t * 40 + i * 3) > -.2) { ctx.strokeStyle = 'rgba(255,240,120,.8)'; ctx.lineWidth = 3; ctx.beginPath(); let x = rr(i + Math.floor(t * 12)) * W, y = 0; ctx.moveTo(x, y); while (y < H) { y += 60; x += (Math.random() - .5) * 120; ctx.lineTo(x, y); } ctx.stroke(); } } break;
    case 'Plante': for (let i = 0; i < 14; i++) { ctx.strokeStyle = 'rgba(120,220,100,.3)'; ctx.lineWidth = 4; ctx.beginPath(); const x0 = rr(i) * W; ctx.moveTo(x0, H); for (let k = 1; k <= 8; k++) ctx.lineTo(x0 + Math.sin(t * 2 + i + k) * 40 * k / 3, H - k * H / 8); ctx.stroke(); } break;
    case 'Glace': for (let i = 0; i < N; i++) { const x = (rr(i) * W + t * 40 * (rr(i + 3) - .5)) % W, y = ((rr(i + 40) * H + t * 120) % H); ctx.fillStyle = 'rgba(230,250,255,.5)'; ctx.beginPath(); ctx.arc(x, y, 2 + rr(i + 8) * 4, 0, 7); ctx.fill(); } break;
    case 'Psy': case 'Fée': for (let i = 0; i < 8; i++) { ctx.strokeStyle = 'rgba(255,170,240,' + (.35 - i * .03) + ')'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(W * .3, H * .5, 60 + i * 70 + (t * 80 % 70), 0, 7); ctx.stroke(); } break;
    case 'Spectre': case 'Ténèbres': ctx.save(); ctx.translate(W * .5, H * .5); ctx.rotate(t * 1.2); for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.fillStyle = 'rgba(150,100,230,.14)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, -60); ctx.lineTo(W, 60); ctx.fill(); } ctx.restore(); break;
    case 'Sol': case 'Roche': for (let i = 0; i < N / 2; i++) { const x = rr(i) * W, y = ((rr(i + 40) * H + t * 520) % (H + 80)) - 40, s = 18 + rr(i + 7) * 40; ctx.fillStyle = 'rgba(200,160,90,.4)'; ctx.fillRect(x, y, s, s * .8); } break;
    case 'Combat': ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 3; for (let i = 0; i < 40; i++) { const a = i * Math.PI / 20 + t * .4; ctx.beginPath(); ctx.moveTo(W * .5 + Math.cos(a) * 160, H * .5 + Math.sin(a) * 160); ctx.lineTo(W * .5 + Math.cos(a) * W, H * .5 + Math.sin(a) * W); ctx.stroke(); } break;
    case 'Poison': case 'Insecte': for (let i = 0; i < N; i++) { const x = rr(i) * W, y = H - ((rr(i + 40) * H + t * 140) % H), s = 6 + rr(i + 5) * 22; ctx.strokeStyle = 'rgba(210,140,255,.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + Math.sin(t * 2 + i) * 12, y, s, 0, 7); ctx.stroke(); } break;
    case 'Acier': for (let i = 0; i < 10; i++) { ctx.fillStyle = 'rgba(210,220,240,' + (.12 + (i % 2) * .08) + ')'; ctx.fillRect(((t * 300 * (i % 2 ? 1 : -1)) % W + W) % W - W, i * H / 10, W, H / 10 - 6); } break;
    case 'Vol': ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 2; for (let i = 0; i < 28; i++) { const y = rr(i) * H, x = ((rr(i + 9) * W + t * 900) % (W + 200)) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 120, y); ctx.stroke(); } break;
    default: ctx.save(); ctx.translate(W * .3, H * .5); ctx.rotate(t * .5); for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI / 8); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, -50); ctx.lineTo(W, 50); ctx.fill(); } ctx.restore();
  }
  ctx.restore();
}
function drawCine() {
  const c = G.cine; if (!c || c.t <= 0) return;
  c.t -= fdt; const f = G.fighters[c.idx], p = 1 - c.t / c.max, a = clamp(Math.min(c.t / .25, (c.max - c.t) / .12), 0, 1), t = performance.now() / 1000;
  if (!c.shock && f) { c.shock = 1; addShock(f.x, f.y - f.ch.h / 2, 560); }
  const ty = f ? ultTypeOf(f.ch) : 'Normal', col = TYPE_COL[ty] || c.color || '#ffffff', ease = 1 - Math.pow(1 - Math.min(1, p * 5), 3);
  ctx.save(); ctx.globalAlpha = a * .96; cineBackground(ty, col, p, t); ctx.globalAlpha = a;
  // bandes d'action diagonales
  ctx.save(); ctx.transform(1, 0, -.35, 1, 0, 0); for (const [y0, hh, k] of [[H * .08, 26, 1], [H * .1 + 34, 8, -1], [H * .82, 8, 1], [H * .84, 26, -1]]) { const x = ((t * 500 * k) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2; ctx.fillStyle = col; ctx.globalAlpha = a * .85; ctx.fillRect(-W * .3 + x * .15, y0, W * 1.6, hh); ctx.fillStyle = '#ffffff'; ctx.globalAlpha = a * .5; ctx.fillRect(-W * .3 + x * .3, y0 + hh * .35, W * 1.6, hh * .2); } ctx.restore();
  // portrait en gros plan
  const pt = f ? getPortrait(f.ch, f.shiny) : null;
  if (pt) { const sz = Math.min(H * .66, W * .42), px = W * .06 - (1 - ease) * sz * 1.3, py = H * .5 - sz * .5; ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a; const sil = silOfImg(pt, '#000000'); ctx.drawImage(sil, px + 10, py + 10, sz, sz); const so = silOfImg(pt, '#ffffff'); for (const [dx, dy] of [[-4, 0], [4, 0], [0, -4], [0, 4]]) ctx.drawImage(so, px + dx, py + dy, sz, sz); drawPortrait(pt, px, py, sz); }
  // texte
  ctx.textAlign = 'right'; const tx = W * .94 + (1 - ease) * 260;
  ctx.font = 'italic 900 22px "Arial Black",Impact,system-ui,sans-serif'; ctx.fillStyle = '#ffe45a'; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.7)'; const who = (typeIconOf(f ? f.ch : { id:'0' })) + ' ' + (c.who || ''); ctx.strokeText('ATTAQUE ULTIME · ' + who, tx, H * .45); ctx.fillText('ATTAQUE ULTIME · ' + who, tx, H * .45);
  ctx.font = 'italic 900 ' + Math.min(70, W / Math.max(10, c.name.length) * 1.6 | 0) + 'px "Arial Black",Impact,system-ui,sans-serif'; ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.strokeText(c.name, tx, H * .45 + 74); ctx.fillStyle = '#ffffff'; ctx.fillText(c.name, tx, H * .45 + 74);
  ctx.globalAlpha = a * .8; ctx.fillStyle = col; ctx.fillRect(W * .94 - Math.min(W * .5, 520) * ease, H * .45 + 88, Math.min(W * .5, 520) * ease, 5);
  ctx.restore();
}

// ---------------------------------------------------------------- évolution en plusieurs temps
function drawEvo() {
  const e = G.evo; if (!e || e.t <= 0) return; e.t -= fdt; const f = G.fighters[e.idx], p = 1 - e.t / e.max;
  const sx = f ? W / 2 + (f.x - cam.x) * cam.z : W / 2, sy = f ? H / 2 + (f.y - f.ch.h / 2 - cam.y) * cam.z : H / 2, tc = f ? typeColorOf(f.ch) : '#ffffff';
  ctx.save(); ctx.fillStyle = 'rgba(6,8,24,' + (.6 * Math.min(1, p * 6, (1 - p) * 6)) + ')'; ctx.fillRect(0, 0, W, H);
  if (p < .62) for (let i = 0; i < 4; i++) { const k = ((p * 2.2 + i * .25) % 1), R = 320 * (1 - k) + 30; ctx.strokeStyle = i % 2 ? '#ffffff' : tc; ctx.globalAlpha = k * .9; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sx, sy, R * cam.z, 0, 7); ctx.stroke(); }
  if (p >= .55 && !e.flash) { e.flash = 1; fxShake(10); addShock(f ? f.x : 0, f ? f.y - 30 : 0, 520); }
  if (p > .55) { const k = clamp((p - .55) / .4, 0, 1), fl = Math.sin(Math.min(1, k * 1.4) * Math.PI); ctx.globalAlpha = fl * .85; ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = tc; ctx.lineWidth = 5; ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(sx, sy, 40 + k * 520, 0, 7); ctx.stroke(); ctx.save(); ctx.translate(sx, sy); for (let i = 0; i < 18; i++) { ctx.rotate(Math.PI / 9); ctx.fillStyle = 'rgba(255,255,255,' + (.3 * (1 - k)) + ')'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, -14); ctx.lineTo(W, 14); ctx.fill(); } ctx.restore(); ctx.globalCompositeOperation = 'source-over'; }
  ctx.globalAlpha = 1; ctx.textAlign = 'center'; ctx.font = 'bold 16px system-ui,sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText(e.mega ? '⚡ MÉGA-ÉVOLUTION ! ⚡' : '✨ ÉVOLUTION ! ✨', W / 2, H * .2 - 30);
  if (p > .7) { const k = clamp((p - .7) / .2, 0, 1); ctx.globalAlpha = k; ctx.font = 'italic 900 40px "Arial Black",Impact,system-ui,sans-serif'; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,.7)'; const t1 = e.from + '  ➜  ' + e.to; ctx.strokeText(t1, W / 2, H * .2 + 14); ctx.fillStyle = '#ffd93b'; ctx.fillText(t1, W / 2, H * .2 + 14); }
  ctx.restore();
}
