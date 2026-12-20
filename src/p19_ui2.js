
// ================================================================ INTERFACE 2 : HUD personnalisable, jauge Smash stylisée, grand visuel de sélection, podium de résultats
const hudScale = () => clamp((SET.game.hudScale || 100) / 100, .7, 1.5);
function hudXf() {}
function hudRowXf(y) {                                      // met toute la rangée de panneaux à l'échelle autour de son bord d'ancrage
  const s = hudScale(); if (s === 1) return; const a = y < H / 2 ? y : y + 72; ctx.translate(W / 2, a); ctx.scale(s, s); ctx.translate(-W / 2, -a);
}
const hudBg = () => ({ minimal:'rgba(8,10,24,.34)', classic:'rgba(8,10,24,.8)', neon:'rgba(4,6,20,.82)' }[SET.game.hud] || 'rgba(8,10,24,.72)');
function drawPct(f, x, y) {
  const sh = SET.game.pctShake === 'off' ? 0 : (f.pctShk || 0), compact = false;
  ctx.save(); ctx.translate(x, y); if (sh > 0) { ctx.translate((Math.random() - .5) * 10 * sh, (Math.random() - .5) * 7 * sh); ctx.scale(1 + sh * .45, 1 + sh * .45); }
  ctx.font = 'bold 34px system-ui,sans-serif'; ctx.textAlign = 'left'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.55)'; const tx = Math.floor(f.pct) + '%'; ctx.strokeText(tx, 0, 0);
  ctx.fillStyle = sh > .15 ? mixHex(dmgColor(f).startsWith('rgb') ? '#ffffff' : '#ffffff', '#ff5a3a', clamp(sh * 1.6, 0, 1)) : dmgColor(f); ctx.fillText(tx, 0, 0); ctx.restore();
}
function pctTrack(f) {                                       // détecte une hausse de dégâts pour faire vibrer le pourcentage
  if (f.pctP === undefined) f.pctP = f.pct; const d = f.pct - f.pctP; if (d > .8) f.pctShk = clamp(.28 + d / 40, .28, .75); f.pctP = f.pct; f.pctShk = Math.max(0, (f.pctShk || 0) - fdt);
}
function drawSmashBar(f, x, y, pw, ps) {
  if (!(f.ult > 0 || f.ultReady)) return;
  const bx = x + ps + 16, bw = pw - ps - 30, by = y + 63, bh = 7, tc = typeColorOf(f.ch), t = performance.now() / 1000, p = f.ultReady ? 1 : clamp(f.ult / 100, 0, 1), near = p > .8 ? 1 : 0;
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.roundRect(bx - 1, by - 1, bw + 2, bh + 2, 4); ctx.fill();
  const g = ctx.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, mixHex(tc, '#000000', .35)); g.addColorStop(1, tc);
  ctx.beginPath(); ctx.roundRect(bx, by, Math.max(2, bw * p), bh, 3); ctx.fillStyle = f.ultReady ? 'hsl(' + ((t * 220) % 360) + ',100%,62%)' : g; ctx.fill();
  ctx.globalAlpha = .38; ctx.fillStyle = '#ffffff'; ctx.fillRect(bx + 1, by + 1, Math.max(0, bw * p - 2), 2); ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(bx + bw * i / 4, by); ctx.lineTo(bx + bw * i / 4, by + bh); ctx.stroke(); }
  if (near || f.ultReady) { ctx.globalCompositeOperation = 'lighter'; ctx.shadowColor = f.ultReady ? '#ffffff' : tc; ctx.shadowBlur = 8 + 8 * Math.sin(t * 8); ctx.strokeStyle = f.ultReady ? 'hsl(' + ((t * 220 + 90) % 360) + ',100%,70%)' : tc; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(bx - 1, by - 1, bw + 2, bh + 2, 4); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'source-over'; }
  if (f.ultReady) {
    const sw = ((t * 1.2) % 1.6) - .3; ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 3); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.moveTo(bx + bw * sw, by); ctx.lineTo(bx + bw * sw + 12, by); ctx.lineTo(bx + bw * sw, by + bh); ctx.lineTo(bx + bw * sw - 12, by + bh); ctx.fill(); ctx.restore();
    const pu = 1 + .08 * Math.sin(t * 9); ctx.save(); ctx.translate(bx, by - 3); ctx.scale(pu, pu); ctx.font = 'italic 900 11px "Arial Black",Impact,system-ui,sans-serif'; ctx.textAlign = 'left'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.strokeText('SMASH !', 0, 0); ctx.fillStyle = '#ffe45a'; ctx.fillText('SMASH !', 0, 0); ctx.restore();
    if (QUAL >= 1 && Math.random() < .25) G.hudSp.push({ x:bx + Math.random() * bw, y:by, vy:-30 - Math.random() * 30, life:.5, max:.5 });
  }
  ctx.restore();
}
function drawHudSparks() {
  for (let i = G.hudSp.length - 1; i >= 0; i--) { const s = G.hudSp[i]; s.life -= fdt; if (s.life <= 0) { G.hudSp.splice(i, 1); continue; } s.y += s.vy * fdt; ctx.globalAlpha = s.life / s.max; ctx.fillStyle = '#ffe45a'; ctx.fillRect(s.x - 1, s.y - 1, 3, 3); }
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- grand visuel à la sélection
const BV = { el:null, cv:null, cx:null, key:'', t0:0 };
function bvAttach(sel, g) {
  BV.el = null; if (!g) return;
  const mob = innerWidth < 1000;
  const el = h('div', { class:'bigview' + (mob ? ' mview' : '') }, h('canvas', { width: mob ? 140 : 320, height: mob ? 140 : 300 }), h('div', { class:'bv-name' }, ''), h('div', { class:'bv-types' }, ''), h('div', { class:'bv-tal' }, ''));
  if (!mob) g.style.width = 'calc(100% - 340px)';
  sel.appendChild(el); BV.el = el; BV.cv = el.querySelector('canvas'); BV.cx = BV.cv.getContext('2d'); BV.key = ''; BV.mob = mob; if (!mob) bvLayout(g);
}
function bvLayout(g) { if (BV.mob) return; const r = g.getBoundingClientRect(), sr = document.querySelector('.sel-search'), top = sr ? sr.getBoundingClientRect().top : r.top, el = BV.el; if (!el) return; el.style.top = top + 'px'; el.style.left = (r.right + 10) + 'px'; el.style.height = Math.max(240, innerHeight - top - 8) + 'px'; }
function bvTarget() {
  const hov = document.querySelector('.sel .cell.hov:not(.rand)'); if (hov) { const ci = +hov.dataset.ci, k = S.slots.findIndex(s => s.char >= 0 && !CHARS[ci].custom && famOfCi(s.char) === famOfCi(ci)); return { ci:k >= 0 ? S.slots[k].char : ci, shiny:k >= 0 ? !!S.slots[k].shiny : false }; }
  const s = S.slots[S.active] && S.slots[S.active].char >= 0 ? S.slots[S.active] : S.slots.find(q => q.kind !== 'off' && q.char >= 0); return s ? { ci:s.char, shiny:!!s.shiny } : null;
}
function bvTick(now) {
  const el = BV.el; if (!el || !el.isConnected) return; const tg = bvTarget(), cx = BV.cx, w = BV.cv.width, hh = BV.cv.height, t = now / 1000;
  const g = document.querySelector('.sel-grid'); if (g && !BV.mob && now - (BV.layT || 0) > 200) { BV.layT = now; bvLayout(g); }   // position du grand visuel vérifiée 5 fois par seconde
  const key = tg ? tg.ci + '|' + tg.shiny : '';
  if (key !== BV.key) {
    BV.key = key; BV.t0 = t; const nm = el.querySelector('.bv-name'), ty = el.querySelector('.bv-types'), tl = el.querySelector('.bv-tal');
    if (tg) { const ch = CHARS[tg.ci], type = ultTypeOf(ch), a = ARCH[archIdOf(ch)]; void loadSprites(ch, tg.shiny);
      nm.textContent = ch.name + (tg.shiny ? ' ✨' : ''); ty.innerHTML = ''; ty.appendChild(h('span', { class:'chip', style:'background:' + (TYPE_COL[type] || '#888') }, (TYPE_ICON[type] || '') + ' ' + type)); ty.appendChild(h('span', { class:'chip alt' }, a.icon + ' ' + a.name));
      tl.innerHTML = ''; talentsOf(ch).forEach((k2, i) => tl.appendChild(h('div', { class:'bvt', style:'animation-delay:' + (i * 120) + 'ms' }, h('b', null, TAL[k2].icon + ' ' + TAL[k2].name), h('small', null, TAL[k2].desc)))); tl.appendChild(h('div', { class:'bvt', style:'animation-delay:260ms' }, h('b', null, a.icon + ' ' + a.name + ' — ' + a.cmd), h('small', null, a.desc))); }
    else { nm.textContent = 'Survolez un Pokémon'; ty.innerHTML = ''; tl.innerHTML = ''; }
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  }
  cx.clearRect(0, 0, w, hh); if (!tg) return;
  const ch = CHARS[tg.ci], col = TYPE_COL[ultTypeOf(ch)] || '#8899cc', [r, gg, b] = hexRgb(col);
  const bg = cx.createLinearGradient(0, 0, 0, hh); bg.addColorStop(0, 'rgba(' + (r * .25 | 0) + ',' + (gg * .25 | 0) + ',' + (b * .25 | 0) + ',.95)'); bg.addColorStop(1, 'rgba(' + r + ',' + gg + ',' + b + ',.55)'); cx.fillStyle = bg; cx.fillRect(0, 0, w, hh);
  cx.save(); cx.translate(w / 2, hh * .58); cx.rotate(t * .25); for (let i = 0; i < 14; i++) { cx.rotate(Math.PI / 7); cx.fillStyle = 'rgba(255,255,255,' + (i % 2 ? .08 : .03) + ')'; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(w, -26); cx.lineTo(w, 26); cx.fill(); } cx.restore();
  for (let i = 0; i < 16; i++) { const x = rr(i) * w, y = hh - ((rr(i + 30) * hh + t * 36 * (.5 + rr(i + 5))) % hh); cx.fillStyle = 'rgba(255,255,255,' + (.15 + .25 * rr(i + 9)) + ')'; cx.fillRect(x, y, 2 + rr(i + 3) * 3, 2 + rr(i + 3) * 3); }
  const sp = spriteOf(ch, tg.shiny), an = sp && pickAnim(sp, ['Idle', 'Walk', 'Hop']);
  cx.fillStyle = 'rgba(0,0,0,.35)'; cx.beginPath(); cx.ellipse(w / 2, hh * .86, 70, 11, 0, 0, 7); cx.fill();
  if (an) { const n = an.durs.length, total = animTotal(an); let tt = ((t) % total) * 60, acc = 0, fi = 0; for (let i = 0; i < n; i++) { acc += an.durs[i]; if (tt < acc) { fi = i; break; } }
    const sc = Math.min(w * .62 / an.fw, hh * .66 / an.fh), pop = Math.min(1, (t - BV.t0) / .35), e = 1 - Math.pow(1 - pop, 3), bob = Math.sin(t * 2.2) * 3; cx.imageSmoothingEnabled = false;
    cx.save(); cx.translate(w / 2, hh * .86 + bob); cx.scale(.6 + .4 * e, .6 + .4 * e); cx.globalAlpha = e; const dw = an.fw * sc, dh = an.fh * sc;
    const sil = silOf(an, fi, 2, '#ffffff'); for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) cx.drawImage(sil, -dw / 2 + dx, -dh + dh * .08 + dy, dw, dh); cx.drawImage(an.img, fi * an.fw, 2 * an.fh, an.fw, an.fh, -dw / 2, -dh + dh * .08, dw, dh); cx.restore();
    if (tg.shiny) for (let i = 0; i < 5; i++) { const a2 = t * 2 + i * 1.3; cx.fillStyle = 'rgba(255,255,255,' + (.5 + .5 * Math.sin(t * 6 + i)) + ')'; cx.fillRect(w / 2 + Math.cos(a2) * 80, hh * .5 + Math.sin(a2 * 1.3) * 70, 4, 4); } }
  else { cx.fillStyle = 'rgba(255,255,255,.6)'; cx.font = '14px system-ui,sans-serif'; cx.textAlign = 'center'; cx.fillText('Chargement…', w / 2, hh / 2); }
}

// ---------------------------------------------------------------- statistiques de combat et podium de résultats
const msNew = () => ({ dmg:0, taken:0, kos:0, deaths:0, ults:0, combo:0, maxCombo:0, comboT:-9, outAt:0 });
function msHit(att, v, dmg) {
  if (!G.ms) return; const a = G.ms[att.idx], b = G.ms[v.idx]; if (b) b.taken += dmg;
  if (a && att !== v) { a.dmg += dmg; a.combo = (G.time - a.comboT < 1.2) ? a.combo + 1 : 1; a.comboT = G.time; a.maxCombo = Math.max(a.maxCombo, a.combo); }
}
function msKo(f) { if (!G.ms) return; const m = G.ms[f.idx]; if (m) { m.deaths++; if (f.stocks <= 1) m.outAt = G.time; } const k = G.ms[f.lastHit]; if (k && f.lastHit !== f.idx) k.kos++; }
const msUlt = f => { if (G.ms && G.ms[f.idx]) G.ms[f.idx].ults++; };
const msPack = () => G.ms ? G.ms.map(m => [Math.round(m.dmg), Math.round(m.taken), m.kos, m.deaths, m.ults, m.maxCombo, Math.round(m.outAt)]) : null;
const msUnpack = a => a ? a.map(r => ({ dmg:r[0], taken:r[1], kos:r[2], deaths:r[3], ults:r[4], maxCombo:r[5], outAt:r[6] })) : null;
function rankList() {
  const fs = G.fighters.filter(f => !f.hidden), win = f => G.winner >= 0 && (f.idx === G.winner || (G.teamMode && G.winTeam >= 0 && f.team === G.winTeam));
  return fs.slice().sort((a, b) => (win(b) - win(a)) || ((G.ms[b.idx].outAt || 1e9) - (G.ms[a.idx].outAt || 1e9)) || (G.ms[b.idx].kos - G.ms[a.idx].kos) || (G.ms[b.idx].dmg - G.ms[a.idx].dmg));
}
function podiumEl() {
  if (!G.ms || G.horde || G.winner < 0 || G.fighters.filter(f => !f.hidden).length < 2 || !['versus', 'host', 'guest', 'daily'].includes(G.mode) && !G.cfg.tour) return null;
  const R = rankList(), medals = ['🥇', '🥈', '🥉', '4'], hts = [128, 98, 76, 58], order = R.length >= 3 ? [1, 0, 2, 3] : R.length === 2 ? [1, 0] : [0];
  const col = (f, i) => { const m = G.ms[f.idx], cv = h('canvas', { class:'pdcv', width:96, height:96 }); cv.dataset.ci = G.fighters.indexOf(f); cv.dataset.rank = i;
    const stats = [['K.O.', m.kos], ['Dégâts', Math.round(m.dmg)], ['Subis', Math.round(m.taken)], ['Ultimes', m.ults], ['Combo max', m.maxCombo]];
    const c = h('div', { class:'pdcol r' + i, style:'--c:' + tcol(f) + ';--d:' + ((R.length - 1 - i) * .35 + .1) + 's' }, h('div', { class:'pdmed' }, i === 0 ? '👑' : medals[i] || String(i + 1)), cv, h('div', { class:'pdnm' }, (f.kind === 'cpu' ? 'CPU ' : 'P' + (f.idx + 1) + ' · ') + f.ch.name),
      h('div', { class:'pdst' }, stats.map(([l, v]) => h('div', null, h('span', null, l), h('b', { 'data-v':String(v) }, '0')))), h('div', { class:'pdbase', style:'height:' + (hts[i] || 50) + 'px' }, String(i + 1)));
    return c; };
  const wrap = h('div', { class:'podium' }, order.filter(i => i < R.length && i < 4).map(i => col(R[i], i)), R.length > 4 ? h('div', { class:'pdmore' }, R.slice(4).map((f, i) => (i + 5) + '. ' + f.ch.name).join(' · ')) : null);
  setTimeout(() => { wrap.querySelectorAll('b[data-v]').forEach(b => { const v = +b.dataset.v, t0 = performance.now(); const tick = () => { const k = clamp((performance.now() - t0) / 900, 0, 1); b.textContent = Math.round(v * (1 - Math.pow(1 - k, 3))); if (k < 1 && b.isConnected) requestAnimationFrame(tick); }; tick(); }); }, 700);
  requestAnimationFrame(podiumLoop); return wrap;
}
function podiumLoop(now) {
  const cvs = document.querySelectorAll('canvas.pdcv'); if (!cvs.length) return; const t = now / 1000;
  cvs.forEach(cv => { const f = G.fighters[+cv.dataset.ci]; if (!f) return; const c = cv.getContext('2d'), w = cv.width; c.clearRect(0, 0, w, w); const rank = +cv.dataset.rank, names = rank === 0 ? ['Pose', 'Hop', 'Idle'] : rank >= 2 ? ['Pain', 'Hurt', 'Idle'] : ['Idle', 'Walk'];
    const sp = spriteOf(f.ch, f.shiny) || f.sp, an = sp && pickAnim(sp, names); if (!an) return; const n = an.durs.length, total = animTotal(an); let tt = (t % total) * 60, acc = 0, fi = 0; for (let i = 0; i < n; i++) { acc += an.durs[i]; if (tt < acc) { fi = i; break; } }
    const sc = Math.min(w * .9 / an.fw, w * .9 / an.fh), dw = an.fw * sc, dh = an.fh * sc, jump = rank === 0 ? Math.abs(Math.sin(t * 4 + 1)) * 10 : 0; c.imageSmoothingEnabled = false; c.drawImage(an.img, fi * an.fw, 2 * an.fh, an.fw, an.fh, w / 2 - dw / 2, w - dh - 2 - jump, dw, dh); });
  requestAnimationFrame(podiumLoop);
}
