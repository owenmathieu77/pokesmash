// ================================================================ DÉCORS SUPPLÉMENTAIRES : 10 ambiances inédites (dojo, festival, bonbons, jungle, épave, lune, aciérie, stade, champignons, tempête)
const NEW_STAGES = [
  { id:'dojo', name:'Dojo céleste', theme:'dojo', bg:['#2a1746','#d85a5a','#ffd9a0'], top:'#f0c88a', body:'#5a3320', soft:'#d8a868', bounds:{ l:-1250, r:1250, t:-900, b:650 }, spawn:[0, 0],
    plats:[ mainP(-560, 1120, 0, 'wood'), softP(-460, -140, 200, null, 'wood'), softP(280, -140, 200, null, 'wood'), softP(-90, -280, 200, null, 'wood') ] },
  { id:'festival', name:'Festival des lanternes', theme:'festival', bg:['#070718','#1a1240','#3a1a4a'], top:'#d84a4a', body:'#3a1a1a', soft:'#b85a3a', bounds:{ l:-1350, r:1350, t:-900, b:650 }, spawn:[0, 0],
    plats:[ mainP(-640, 1280, 0, 'wood'), mainP(-1020, 260, -120, 'roof'), mainP(790, 260, -120, 'roof'), softP(-460, -190, 190), softP(280, -190, 190), softP(-90, -320, 190) ] },
  { id:'bonbon', name:'Royaume des bonbons', theme:'bonbon', bg:['#ffc4e8','#ffe0f4','#d8f0ff'], top:'#ffffff', body:'#ff9ad0', soft:'#ffd0ec', bounds:{ l:-1250, r:1250, t:-900, b:650 }, spawn:[0, 0],
    plats:[ mainP(-560, 1120, 0, 'candy'), softP(-470, -140, 190, null, 'candy'), softP(280, -140, 190, null, 'candy'), softP(-95, -275, 190, null, 'candy'), softP(-880, -250, 160, null, 'candy'), softP(720, -250, 160, null, 'candy') ] },
  { id:'jungle', name:'Jungle oubliée', theme:'jungle', bg:['#041c18','#0e4a34','#2a8a5a'], top:'#4ab85a', body:'#3a2a1a', soft:'#7a9a3a', bounds:{ l:-1350, r:1350, t:-950, b:650 }, spawn:[0, 0],
    plats:[ mainP(-620, 1240, 0, 'grass'), softP(-740, -150, 210, null, 'wood'), softP(530, -150, 210, null, 'wood'), softP(-360, -300, 190, null, 'wood'), softP(160, -300, 190, null, 'wood') ] },
  { id:'bateau', name:'Épave du pirate', theme:'bateau', bg:['#1a1438','#5a2a5a','#f08a4a'], top:'#c89a5a', body:'#4a2c18', soft:'#b88a50', bounds:{ l:-1400, r:1400, t:-900, b:650 }, spawn:[0, 0],
    plats:[ mainP(-720, 1440, 0, 'bridge'), softP(-520, -160, 210, null, 'wood'), softP(320, -160, 210, null, 'wood'), softP(-100, -300, 210, null, 'wood'), softP(-1050, -260, 170, { x0:-1050, ax:70, sp:.7 }, 'wood'), softP(880, -260, 170, { x0:880, ax:-70, sp:.7 }, 'wood') ] },
  { id:'lune', name:'Base lunaire', theme:'lune', bg:['#02030c','#0a1030','#1a2250'], top:'#e8ecf8', body:'#6a7088', soft:'#9aa4c0', bounds:{ l:-1350, r:1350, t:-950, b:650 }, spawn:[0, 0],
    plats:[ mainP(-620, 1240, 0, 'moon'), softP(-500, -150, 200, null, 'metal'), softP(300, -150, 200, null, 'metal'), softP(-100, -300, 200, { x0:-100, ax:200, sp:.6 }, 'metal'), softP(-900, -280, 150, null, 'metal'), softP(750, -280, 150, null, 'metal') ] },
  { id:'usine', name:'Aciérie mécanique', theme:'usine', bg:['#120a08','#3a1c10','#8a3a18'], top:'#c8ccd8', body:'#3a3038', soft:'#8a90a0', bounds:{ l:-1350, r:1350, t:-900, b:650 }, spawn:[0, 0],
    plats:[ mainP(-600, 1200, 0, 'steel'), mainP(-1040, 300, -110, 'steel'), mainP(740, 300, -110, 'steel'), softP(-470, -140, 190, null, 'metal'), softP(280, -140, 190, null, 'metal'), softP(-95, -290, 190, { x0:-95, ax:160, sp:.9 }, 'metal') ] },
  { id:'stade', name:'Stade Pokémon', theme:'stade', bg:['#0a0a20','#1a2a5a','#3a5a2a'], top:'#4ac04a', body:'#7a5a3a', soft:'#c8d0e0', bounds:{ l:-1450, r:1450, t:-950, b:700 }, spawn:[0, 0],
    plats:[ mainP(-680, 1360, 0, 'pitch'), softP(-520, -150, 220, null, 'metal'), softP(300, -150, 220, null, 'metal'), softP(-110, -290, 220, null, 'metal') ] },
  { id:'champignon', name:'Bois des champignons', theme:'champignon', bg:['#061826','#123a4a','#3a8a7a'], top:'#e85a7a', body:'#e8d8c0', soft:'#ff9ab0', bounds:{ l:-1300, r:1300, t:-900, b:650 }, spawn:[0, 0],
    plats:[ mainP(-580, 1160, 0, 'mush'), softP(-480, -140, 190, null, 'mush'), softP(290, -140, 190, null, 'mush'), softP(-95, -275, 190, null, 'mush'), softP(-870, -240, 160, null, 'mush'), softP(710, -240, 160, null, 'mush') ] },
  { id:'tempete', name:'Cime des nuages', theme:'tempete', bg:['#0a1230','#2a3a6a','#6a7aa8'], top:'#ffffff', body:'#b8c8e8', soft:'#f0f4ff', bounds:{ l:-1400, r:1400, t:-950, b:700 }, spawn:[0, 0],
    plats:[ mainP(-640, 1280, 0, 'cloud'), softP(-500, -150, 220, null, 'cloud'), softP(280, -150, 220, null, 'cloud'), softP(-110, -290, 220, null, 'cloud'), softP(-980, -290, 160, { x0:-980, ax:80, sp:.6 }, 'cloud'), softP(820, -290, 160, { x0:820, ax:-80, sp:.6 }, 'cloud') ] },
];
// deux décors changent de plateformes en cours de combat
const MORPH_ALT = {
  dojo: { names:['Aube au dojo', 'Crépuscule au dojo'], plats:[ mainP(-560, 1120, 0, 'wood'), softP(-520, -160, 180, { x0:-520, ax:150, sp:.7 }, 'wood'), softP(340, -160, 180, { x0:340, ax:-150, sp:.7 }, 'wood'), softP(-90, -300, 200, null, 'wood'), softP(-880, -250, 150, null, 'wood'), softP(730, -250, 150, null, 'wood') ] },
  usine: { names:['Ligne A', 'Ligne B'], plats:[ mainP(-600, 1200, 0, 'steel'), mainP(-1040, 300, -120, 'steel'), mainP(740, 300, -120, 'steel'), softP(-480, -150, 190, null, 'metal'), softP(290, -150, 190, null, 'metal'), softP(-95, -300, 190, null, 'metal'), softP(-960, -300, 150, null, 'metal'), softP(810, -300, 150, null, 'metal') ] },
};
for (const st of NEW_STAGES) if (MORPH_ALT[st.id]) { st.morphAlt = MORPH_ALT[st.id].plats; st.morphNames = MORPH_ALT[st.id].names; st.morphT = 15; }
for (const st of NEW_STAGES) STAGES.push(st);

// ---------------------------------------------------------------- DOJO CÉLESTE (aube sur les montagnes, torii, pétales de cerisier)
THEMES.dojo = {
  bg(def, t) {
    glow(W * .5, 170, 330, 'rgba(255,235,180,.95)', 'rgba(255,140,80,0)'); ctx.fillStyle = '#fff0c0'; ctx.beginPath(); ctx.arc(W * .5, 170, 98, 0, 7); ctx.fill();
    rays(W * .5, 170, 18, 700, .04, t, '255,230,170');
    blit(strip('dojo_m', 320, (g, w, h) => { ridge(g, w, h, 180, 60, 2, 5, 1, '#8a4a6a', '#6a3a5a'); ridge(g, w, h, 230, 40, 3, 7, 3, '#5a3050', '#3a2040'); }), .14, lyY(.14, 120));
    blit(strip('dojo_f', 360, (g, w, h) => { for (let i = 0; i < 2; i++) { const x = i * w / 2 + 220; g.fillStyle = '#c84a5a'; g.fillRect(x - 6, 30, 10, 170); g.fillRect(x + 150, 30, 10, 170); g.fillRect(x - 40, 10, 240, 14); g.fillRect(x - 20, 40, 200, 10); g.fillStyle = '#f0d8b0'; g.beginPath(); g.moveTo(x - 60, 10); g.lineTo(x + 70, -25); g.lineTo(x + 200, 10); g.fill(); } ridge(g, w, h, 300, 26, 3, 8, 2, '#2a5a3a', '#1a3a2a'); }), .34, lyY(.34, 200));
    for (let i = 0; i < 7; i++) cloud((((i * 260 + t * 24 - cam.x * .1) % 1900) + 1900) % 1900 - 250, 40 + (i % 3) * 46, 42 + (i % 4) * 14, .32, '255,220,220');
    particles(46, (i, a, b, c) => { const x = (((a * 1500 + t * (50 + c * 60) + Math.sin(t * 1.2 + i) * 40 - cam.x * .3) % 1500) + 1500) % 1500 - 150, y = (b * 600 + t * (20 + c * 40)) % 560 - 10; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.fillStyle = 'rgba(255,190,215,.85)'; ctx.beginPath(); ctx.ellipse(0, 0, 5 + c * 3, 2.6 + c, 0, 0, 7); ctx.fill(); ctx.restore(); });
  },
  back(def, t) { for (const x of [-760, 760]) { ctx.fillStyle = '#3a2a22'; ctx.fillRect(x - 6, -260, 12, 262); ctx.fillStyle = '#ffd88a'; ctx.beginPath(); ctx.arc(x, -262, 20, 0, 7); ctx.fill(); if (QUAL) glow(x, -262, 70, 'rgba(255,210,130,.35)', 'rgba(255,210,130,0)'); ctx.fillStyle = '#1a1414'; ctx.fillRect(x - 12, -286, 24, 6); ctx.fillRect(x - 9, -294, 18, 5); } ctx.strokeStyle = '#c84a5a'; ctx.lineWidth = 4; for (let x = -150; x <= 150; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, -64); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-150, -58); ctx.lineTo(150, -58); ctx.stroke(); },
  front() {}, vig:.3, tint:'rgba(255,170,120,.05)',
};

// ---------------------------------------------------------------- FESTIVAL DES LANTERNES (nuit, lune, pagode, lanternes volantes)
THEMES.festival = {
  bg(def, t) {
    stars(80, t, .8); glow(W * .22, 110, 170, 'rgba(255,250,220,.55)', 'rgba(255,250,220,0)'); ctx.fillStyle = '#fff8e0'; ctx.beginPath(); ctx.arc(W * .22, 110, 46, 0, 7); ctx.fill();
    blit(strip('fes_m', 340, (g, w, h) => { ridge(g, w, h, 200, 60, 2, 5, 2, '#2a1a44', '#1a1030'); for (let i = 0; i < 3; i++) { const x = 180 + i * w / 3, by = 200; g.fillStyle = '#241238'; for (let k = 0; k < 5; k++) { const ww = 130 - k * 22, yy = by - k * 34; g.fillRect(x - ww / 2, yy - 26, ww, 26); g.beginPath(); g.moveTo(x - ww / 2 - 18, yy - 26); g.lineTo(x, yy - 40); g.lineTo(x + ww / 2 + 18, yy - 26); g.fill(); } g.fillStyle = '#ffb84a'; for (let k = 0; k < 4; k++) g.fillRect(x - 14 + (k % 2) * 20, by - 20 - k * 34, 8, 10); } }), .18, lyY(.18, 120));
    blit(strip('fes_t', 380, (g, w, h) => { ridge(g, w, h, 300, 22, 4, 9, 3, '#160c28', '#0c0618'); for (let i = 0; i < 10; i++) wrapX(g, (i + .5) * w / 10, 60, x => { g.strokeStyle = '#0c0618'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 250); g.lineTo(x, 300); g.stroke(); g.fillStyle = '#ff5a3a'; g.beginPath(); g.ellipse(x, 240, 16, 20, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,220,120,.9)'; g.fillRect(x - 6, 232, 12, 16); }); }), .42, lyY(.42, 230));
    particles(30, (i, a, b, c) => { const x = (((a * 1500 + t * (30 + c * 50) + Math.sin(t * .8 + i) * 50 - cam.x * .3) % 1500) + 1500) % 1500 - 150, y = 560 - ((b * 480 + t * (26 + c * 34)) % 560); if (QUAL) glow(x, y, 16 + c * 10, `rgba(255,${140 + Math.round(c * 60)},70,.55)`, 'rgba(255,140,60,0)'); ctx.fillStyle = `rgba(255,${150 + Math.round(c * 50)},80,.9)`; ctx.beginPath(); ctx.moveTo(x - 4 - c * 2, y); ctx.lineTo(x + 4 + c * 2, y); ctx.lineTo(x + 3 + c * 2, y + 8 + c * 4); ctx.lineTo(x - 3 - c * 2, y + 8 + c * 4); ctx.fill(); });
  },
  back(def, t) { for (const [x, s] of [[-780, 1.1], [760, 1.3]]) { ctx.fillStyle = '#1c0e12'; ctx.fillRect(x - 5 * s, -300 * s, 10 * s, 300 * s); ctx.fillStyle = '#ff5a3a'; ctx.beginPath(); ctx.ellipse(x, -300 * s + 24, 24 * s, 32 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,225,130,.92)'; ctx.fillRect(x - 9 * s, -300 * s + 12, 18 * s, 24 * s); if (QUAL) glow(x, -300 * s + 24, 90 * s, 'rgba(255,150,60,.4)', 'rgba(255,150,60,0)'); } ctx.strokeStyle = 'rgba(255,120,80,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-900, -250); ctx.quadraticCurveTo(0, -160, 900, -250); ctx.stroke(); for (let i = 0; i < 9; i++) { const u = i / 8, x = -850 + u * 1700, y = -250 + Math.sin(u * Math.PI) * 62 + 22; ctx.fillStyle = '#ffb84a'; ctx.beginPath(); ctx.ellipse(x, y, 9, 12, 0, 0, 7); ctx.fill(); if (QUAL) glow(x, y, 34, 'rgba(255,170,80,.4)', 'rgba(255,170,80,0)'); } },
  front() {}, vig:.42, tint:'rgba(255,120,90,.05)',
};

// ---------------------------------------------------------------- ROYAUME DES BONBONS (pastel, sucettes, collines en crème)
THEMES.bonbon = {
  bg(def, t) {
    for (let i = 0; i < 6; i++) cloud(((i * 340 + t * 16 - cam.x * .08) % 2000 + 2000) % 2000 - 300, 50 + (i % 3) * 70, 52 + (i % 4) * 16, .85, '255,255,255');
    blit(strip('bon_h', 300, (g, w, h) => { ridge(g, w, h, 190, 50, 2, 5, 1, '#ffb0d8', '#ff90c8'); ridge(g, w, h, 240, 40, 3, 7, 3, '#c8a0ff', '#a880f0'); }), .16, lyY(.16, 110));
    blit(strip('bon_s', 320, (g, w, h) => { ridge(g, w, h, 250, 26, 4, 9, 2, '#ffd8ee', '#ffc0e0'); for (let i = 0; i < 8; i++) wrapX(g, (i + .4) * w / 8, 40, x => { const hh = 150 + rr(i + 2) * 60, c = ['#ff5a9a', '#5ad0ff', '#ffe45a', '#b88aff'][i % 4]; g.fillStyle = '#fff'; g.fillRect(x - 4, 300 - hh + 40, 8, hh - 20); const cy = 300 - hh + 40; g.fillStyle = c; g.beginPath(); g.arc(x, cy, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); for (let a2 = 0; a2 < 12; a2++) { const ang = a2 * .55, r = a2 * 3.2; a2 ? g.lineTo(x + Math.cos(ang) * r, cy + Math.sin(ang) * r) : g.moveTo(x, cy); } g.stroke(); }); }), .4, lyY(.4, 200));
    particles(40, (i, a, b, c) => { const x = ((a * W + t * (14 + c * 20)) % W), y = (b * H + t * (30 + c * 36)) % H; ctx.fillStyle = ['#ff5a9a', '#5ad0ff', '#ffe45a', '#7affb0', '#ffffff'][i % 5]; ctx.fillRect(x, y, 6, 2.4); });
  },
  back(def, t) { for (const [x, hh, c] of [[-800, 300, '#ff8ac0'], [780, 360, '#8ad8ff']]) { ctx.fillStyle = '#fff'; ctx.fillRect(x - 7, -hh, 14, hh); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, -hh, 56, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 9; ctx.beginPath(); for (let i = 0; i < 16; i++) { const ang = i * .5, r = i * 3.9; i ? ctx.lineTo(x + Math.cos(ang) * r, -hh + Math.sin(ang) * r) : ctx.moveTo(x, -hh); } ctx.stroke(); } for (const x of [-380, 360]) { ctx.fillStyle = '#fff3c0'; ctx.beginPath(); ctx.ellipse(x, -4, 90, 18, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#ff7ab0'; ctx.beginPath(); ctx.ellipse(x, -8, 80, 20, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, -26, 10, 0, 7); ctx.fill(); } },
  front() {}, vig:.16, tint:'rgba(255,200,235,.05)',
};

// ---------------------------------------------------------------- JUNGLE OUBLIÉE (cascade, feuilles géantes, lucioles)
THEMES.jungle = {
  bg(def, t) {
    blit(strip('jun_c', 380, (g, w, h) => { for (const [f, col] of [[0, '#0a2e22'], [1, '#103c2a']]) { for (let i = 0; i < 12; i++) wrapX(g, (i + rr(i + f * 9) * .6) * w / 12, 130, x => { const tw = 30 + rr(i + 4) * 26, top = f ? 0 : 40; g.fillStyle = col; g.fillRect(x - tw / 2, top, tw, h); g.beginPath(); g.arc(x, 90 + f * 40 + rr(i) * 50, 78 + rr(i + 2) * 44, 0, 7); g.arc(x - 66, 130 + f * 30, 54, 0, 7); g.arc(x + 66, 136 + f * 30, 56, 0, 7); g.fill(); }); } }), .06, 0);
    blit(strip('jun_t', 400, (g, w, h) => { ridge(g, w, h, 300, 70, 2, 4, 1, '#1a6a46', '#0e3a2a'); wrapX(g, w * .5, 130, x => { g.fillStyle = '#6a6a6a'; g.beginPath(); g.moveTo(x - 80, 300); g.lineTo(x - 60, 170); g.lineTo(x + 60, 170); g.lineTo(x + 80, 300); g.fill(); g.fillStyle = '#8a8a8a'; g.fillRect(x - 46, 200, 92, 30); g.fillStyle = '#0d2233'; g.fillRect(x - 22, 236, 44, 64); g.fillStyle = 'rgba(150,255,200,.35)'; g.beginPath(); g.arc(x, 190, 14, 0, 7); g.fill(); }); }), .24, lyY(.24, 130));
    const wx = W * .5 + Math.sin(t * .3) * 8; const wg = ctx.createLinearGradient(0, 0, 0, H * .7); wg.addColorStop(0, 'rgba(210,250,255,.65)'); wg.addColorStop(1, 'rgba(190,240,255,.05)'); ctx.fillStyle = wg; ctx.fillRect(wx - 46, 0, 92, H * .7); for (let i = 0; i < 10; i++) { ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(wx - 40 + rr(i + Math.floor(t * 6)) * 80, (i / 10) * H * .7 + ((t * 200) % 40), 30, 2); }
    shaft(W * .2 + Math.sin(t * .25) * 24, 80, .1, '210,255,200'); shaft(W * .72 + Math.sin(t * .22) * 24, 70, .09, '210,255,200');
    particles(26, (i, a, b, c) => { const x = (a * W + Math.sin(t * .5 + i * 2) * 50 + W) % W, y = b * H * .8 + Math.cos(t * .6 + i) * 30; if (QUAL) glow(x, y, 10 + c * 6, `rgba(235,255,120,${.35 + .6 * Math.abs(Math.sin(t * 2.5 + i))})`, 'rgba(235,255,120,0)'); });
  },
  back(def, t) { for (const [x, s] of [[-860, 1.2], [820, 1]]) { ctx.fillStyle = '#12261a'; ctx.fillRect(x - 26 * s, -420 * s, 52 * s, 422 * s); ctx.fillStyle = '#1c3a28'; ctx.beginPath(); ctx.arc(x, -430 * s, 150 * s, 0, 7); ctx.fill(); for (let k = 0; k < 5; k++) { ctx.fillStyle = k % 2 ? '#2a8a4a' : '#1f6a3a'; const a = -Math.PI / 2 + (k - 2) * .5 + Math.sin(t * 1.1 + k) * .06; ctx.beginPath(); ctx.moveTo(x, -420 * s); ctx.quadraticCurveTo(x + Math.cos(a) * 120 * s, -420 * s + Math.sin(a) * 100 * s - 30, x + Math.cos(a) * 170 * s, -420 * s + Math.sin(a) * 60 * s + 90 * s); ctx.quadraticCurveTo(x + Math.cos(a) * 90 * s, -420 * s + Math.sin(a) * 70 * s + 20, x, -400 * s); ctx.fill(); } } for (let i = 0; i < 7; i++) { const x = -600 + i * 200 + rr(i) * 60; ctx.fillStyle = '#6a4a2a'; ctx.fillRect(x - 8, -60, 16, 62); ctx.fillStyle = ['#e84a6a', '#e8a03a', '#b07aff'][i % 3]; ctx.beginPath(); ctx.ellipse(x, -64, 40, 20, 0, Math.PI, 0); ctx.fill(); } },
  front(def, t) { ctx.fillStyle = 'rgba(8,40,26,.92)'; for (let i = 0; i < 9; i++) { const x = ((i * 190 + t * 8) % (def.bounds.r - def.bounds.l)) + def.bounds.l, y = 430; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(x + k * 14, y); ctx.quadraticCurveTo(x + k * 40 + Math.sin(t * 1.6 + i + k) * 10, y - 70, x + k * 58 + Math.cos(t * 1.2 + k) * 14, y - 130 - Math.abs(k) * 18); ctx.lineTo(x + k * 14 + 8, y); ctx.fill(); } } },
  vig:.5, tint:'rgba(40,160,90,.05)',
};

// ---------------------------------------------------------------- ÉPAVE DU PIRATE (mer au couchant, galion, pont de bois)
THEMES.bateau = {
  bg(def, t) {
    const hy = lyY(.3, 270);
    rays(W * .62, hy - 4, 16, 800, .06, t, '255,190,120'); glow(W * .62, hy - 4, 240, 'rgba(255,195,120,.95)', 'rgba(255,110,60,0)'); ctx.fillStyle = '#ffd58a'; ctx.beginPath(); ctx.arc(W * .62, hy - 4, 74, 0, 7); ctx.fill();
    for (let i = 0; i < 5; i++) cloud(((i * 380 + t * 26 - cam.x * .1) % 2000 + 2000) % 2000 - 300, 50 + i * 30, 70, .35, '60,30,60');
    blit(strip('bat_s', 340, (g, w, h) => { ridge(g, w, h, 170, 40, 2, 6, 1, '#4a2452', '#30163a'); wrapX(g, w * .25, 250, x => { g.fillStyle = '#1a0e1e'; g.beginPath(); g.moveTo(x - 150, 200); g.quadraticCurveTo(x - 90, 190, x - 80, 150); g.lineTo(x - 76, 60); g.lineTo(x + 76, 60); g.lineTo(x + 80, 150); g.quadraticCurveTo(x + 90, 190, x + 150, 200); g.fill(); g.fillRect(x - 4, -40, 8, 240); g.fillStyle = 'rgba(40,20,44,.9)'; g.beginPath(); g.moveTo(x + 60, 70); g.quadraticCurveTo(x + 130, 110, x + 66, 160); g.fill(); g.fillStyle = '#ffd58a'; for (const dx of [-40, -12, 16, 44]) { g.beginPath(); g.arc(x + dx, 120, 5, 0, 7); g.fill(); } }); }), .2, lyY(.2, 110));
    const sy = lyY(.5, 360); ctx.fillStyle = '#160d2a'; ctx.fillRect(0, sy, W, H);
    for (let k = 0; k < Q3(28); k++) { const wy = sy + 4 + k * 8 * (1 + k / 36), wd = (280 + k * 15) * (1 + Math.sin(t * 2 + k) * .06); ctx.fillStyle = `rgba(255,180,110,${.14 + .12 * Math.sin(t * 2.2 + k * 1.3)})`; ctx.fillRect(W * .62 - wd / 2 + Math.sin(t + k) * 10, wy, wd, 2); }
    particles(5, (i, a, b, c) => { const x = (((a * 1500 + t * (60 + c * 40) - cam.x * .3) % 1500) + 1500) % 1500 - 150, y = 60 + b * 140 + Math.sin(t * 2 + i) * 9; ctx.strokeStyle = 'rgba(30,20,40,.7)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.quadraticCurveTo(x - 3, y - 6 - Math.sin(t * 11 + i) * 4, x, y); ctx.quadraticCurveTo(x + 3, y - 6 - Math.sin(t * 11 + i) * 4, x + 8, y); ctx.stroke(); });
  },
  back(def, t) { for (const x of [-900, 900]) { ctx.fillStyle = '#2a1a14'; ctx.fillRect(x - 12, -360, 24, 362); ctx.fillStyle = '#e8e0d0'; ctx.beginPath(); ctx.moveTo(x + 12, -340); ctx.quadraticCurveTo(x + 70 + Math.sin(t * 1.4) * 8, -250, x + 12, -170); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 12, -330); ctx.quadraticCurveTo(x - 64 + Math.sin(t * 1.2 + 1) * 8, -250, x - 12, -180); ctx.fill(); ctx.fillStyle = '#c83a3a'; ctx.beginPath(); ctx.moveTo(x, -368); ctx.lineTo(x + 34, -360 + Math.sin(t * 3) * 3); ctx.lineTo(x, -350); ctx.fill(); } ctx.strokeStyle = '#3a2a20'; ctx.lineWidth = 4; for (let x = -430; x <= 430; x += 46) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, -42); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-430, -36); ctx.lineTo(430, -36); ctx.stroke(); ctx.strokeStyle = '#c89a5a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-430, -24); ctx.quadraticCurveTo(0, -6, 430, -24); ctx.stroke(); },
  front(def, t) { ctx.fillStyle = 'rgba(24,12,44,.4)'; ctx.beginPath(); ctx.moveTo(-1600, 660); for (let x = -1600; x <= 1600; x += 40) ctx.lineTo(x, 350 + Math.sin(x * .01 + t * 1.2) * 8); ctx.lineTo(1600, 660); ctx.fill(); },
  vig:.4, tint:'rgba(255,130,80,.06)',
};

// ---------------------------------------------------------------- BASE LUNAIRE (Terre dans le ciel, cratères, drapeaux)
THEMES.lune = {
  bg(def, t) {
    stars(120, t, .9);
    const ex = W * .78, ey = 130; glow(ex, ey, 240, 'rgba(90,160,255,.35)', 'rgba(90,160,255,0)');
    const eg = ctx.createRadialGradient(ex - 26, ey - 26, 10, ex, ey, 92); eg.addColorStop(0, '#8ad0ff'); eg.addColorStop(.55, '#3a8ae8'); eg.addColorStop(1, '#123a8a'); ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(ex, ey, 88, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, 88, 0, 7); ctx.clip(); ctx.fillStyle = 'rgba(90,200,120,.7)'; for (const [dx, dy, ww, hh] of [[-40, -30, 50, 30], [-10, 10, 44, 36], [30, -44, 36, 22], [26, 34, 34, 26]]) { ctx.beginPath(); ctx.ellipse(ex + dx, ey + dy, ww, hh, .5, 0, 7); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 4; i++) ctx.fillRect(ex - 80, ey - 40 + i * 22, 160, 6); ctx.restore();
    blit(strip('lun_s', 330, (g, w, h) => { ridge(g, w, h, 190, 46, 2, 5, 2, '#8a90a8', '#4a5070'); ridge(g, w, h, 240, 34, 3, 8, 4, '#a8aec4', '#6a7088'); for (let i = 0; i < 14; i++) { const x = rr(i) * w, y = 210 + rr(i + 3) * 60, r = 8 + rr(i + 7) * 26; g.fillStyle = 'rgba(0,0,0,.16)'; g.beginPath(); g.ellipse(x, y, r, r * .4, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.ellipse(x, y - 2, r * .8, r * .28, 0, 0, 7); g.fill(); } }), .3, lyY(.3, 150));
    const ph = (t % 6); if (ph < 1) { const x = W * (1.1 - ph * .9), y = 30 + ph * 60; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 90, y + 34); ctx.stroke(); }
  },
  back(def, t) { for (const [x, s] of [[-780, 1], [700, 1.2]]) { ctx.fillStyle = '#d8dce8'; ctx.fillRect(x - 4 * s, -170 * s, 6 * s, 172 * s); ctx.fillStyle = '#e84a4a'; ctx.beginPath(); ctx.moveTo(x + 2 * s, -170 * s); ctx.lineTo(x + 70 * s + Math.sin(t * 3 + x) * 6, -152 * s); ctx.lineTo(x + 2 * s, -132 * s); ctx.fill(); } for (const x of [-300, 340]) { ctx.fillStyle = '#c8cede'; ctx.beginPath(); ctx.arc(x, -6, 52, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#8a90a8'; ctx.fillRect(x - 60, -8, 120, 10); ctx.fillStyle = 'rgba(160,220,255,.8)'; ctx.fillRect(x - 22, -38, 44, 16); } },
  front() {}, vig:.5, tint:'rgba(80,110,220,.06)',
};

// ---------------------------------------------------------------- ACIÉRIE MÉCANIQUE (engrenages, cheminées, fournaise)
THEMES.usine = {
  bg(def, t) {
    const pulse = .7 + .3 * Math.sin(t * 2.2);
    glow(W * .5, H * .62, 360, `rgba(255,120,30,${.28 * pulse})`, 'rgba(255,80,0,0)');
    blit(strip('usi_m', 360, (g, w, h) => { ridge(g, w, h, 200, 30, 3, 7, 2, '#1a1014', '#0e080a'); for (let i = 0; i < 7; i++) wrapX(g, (i + .3) * w / 7, 60, x => { const ch = 90 + rr(i + 2) * 110; g.fillStyle = '#20161a'; g.fillRect(x - 28, 240 - ch, 56, ch + 120); g.fillStyle = '#2a1e22'; g.fillRect(x - 34, 226 - ch, 68, 16); g.fillStyle = 'rgba(255,130,40,.85)'; g.fillRect(x - 16, 260 - ch * .5, 32, 8); }); }), .2, lyY(.2, 110));
    for (let i = 0; i < 5; i++) cloud(((i * 320 + t * 20 - cam.x * .1) % 1800 + 1800) % 1800 - 250, 50 + i * 26, 80, .3, '40,34,38');
    particles(50, (i, a, b, c) => { const x = (a * W + Math.sin(t * .6 + i) * 30) % W, y = H - ((t * (25 + c * 70) + b * H) % H); ctx.fillStyle = `rgba(255,${110 + Math.round(c * 120)},40,${.35 + .5 * c})`; ctx.fillRect(x, y, 2 + c * 1.6, 2 + c * 1.6); });
  },
  back(def, t) {
    const gear = (x, y, r, sp, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * sp); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr2 = i % 2 ? r * .82 : r; ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.closePath(); ctx.fill(); ctx.fillStyle = '#120c10'; ctx.beginPath(); ctx.arc(0, 0, r * .42, 0, 7); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, r * .18, 0, 7); ctx.fill(); ctx.restore(); };
    gear(-760, -190, 120, .5, '#4a3a40'); gear(-560, -110, 78, -.8, '#5a4448'); gear(760, -220, 140, -.4, '#4a3a40'); gear(540, -120, 86, .7, '#5a4448');
    ctx.fillStyle = '#3a2e34'; ctx.fillRect(-320, -120, 640, 22); ctx.fillStyle = '#2a2026'; for (let x = -300; x < 320; x += 120) ctx.fillRect(x, -98, 14, 100);
    ctx.fillStyle = '#ff9a3a'; for (let i = 0; i < 4; i++) { const w = 16 + 8 * Math.sin(t * 6 + i); ctx.fillRect(-280 + i * 160, -60, 60, w); }
    if (QUAL) glow(0, -50, 260, 'rgba(255,130,40,.22)', 'rgba(255,130,40,0)');
  },
  front() {}, vig:.52, tint:'rgba(255,110,40,.06)',
};

// ---------------------------------------------------------------- STADE POKÉMON (tribunes, projecteurs, terrain)
THEMES.stade = {
  bg(def, t) {
    const w = W, h = H;
    for (let i = 0; i < 2; i++) { const x = i ? w * .86 : w * .14; glow(x, 40, 260, 'rgba(255,255,230,.75)', 'rgba(255,255,230,0)'); for (let k = 0; k < 3; k++) { ctx.fillStyle = 'rgba(255,252,220,.85)'; ctx.beginPath(); ctx.arc(x - 40 + k * 40, 44, 12, 0, 7); ctx.fill(); } ctx.fillStyle = '#2a2e44'; ctx.fillRect(x - 5, 40, 10, 150); }
    blit(strip('sta_s', 320, (g, w2, h2) => { g.fillStyle = '#1a2040'; g.fillRect(0, 60, w2, 260); for (let r = 0; r < 6; r++) { g.fillStyle = r % 2 ? '#242c56' : '#1e264a'; g.fillRect(0, 70 + r * 34, w2, 30); for (let c = 0; c < w2 / 18; c++) { g.fillStyle = ['#e84a4a', '#4a8ae8', '#ffd93b', '#f0f0f8', '#3a4a8a'][(r * 7 + c * 3) % 5]; g.fillRect(c * 18 + 3, 78 + r * 34 + (c % 3) * 2, 10, 12); } } g.fillStyle = '#10142c'; g.fillRect(0, 274, w2, 46); }), 0, 40);
    particles(30, (i, a, b, c) => { const x = (rr(i) * w + Math.sin(t * .6 + i) * 30 + w) % w, y = (t * (40 + rr(i + 2) * 60) + rr(i + 5) * h) % h; ctx.fillStyle = 'rgba(255,255,255,' + (.25 + .3 * rr(i + 4)) + ')'; ctx.fillRect(x, y, 2, 2); });
  },
  back(def, t) {
    const bx = 0, by = -270;
    ctx.fillStyle = '#141a34'; ctx.fillRect(-560, -262, 1120, 10); ctx.fillStyle = '#222c54'; ctx.fillRect(-540, -252, 1080, 250);
    ctx.save(); ctx.translate(bx, by); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.arc(4, 6, 76, 0, 7); ctx.fill(); ctx.fillStyle = '#e84a4a'; ctx.beginPath(); ctx.arc(0, 0, 72, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#f4f4f8'; ctx.beginPath(); ctx.arc(0, 0, 72, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#1a1a24'; ctx.fillRect(-72, -9, 144, 18); ctx.beginPath(); ctx.arc(0, 0, 24, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 15, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 72, 0, 7); ctx.stroke(); ctx.restore();
    if (QUAL) glow(0, -256, 260, 'rgba(255,230,160,.28)', 'rgba(255,230,160,0)');
    for (const x of [-1040, 1040]) { ctx.fillStyle = '#2a3050'; ctx.fillRect(x - 6, -330, 12, 332); ctx.fillStyle = '#ffe9a0'; for (const dx of [-26, 0, 26]) ctx.fillRect(x + dx - 8, -342, 16, 12); if (QUAL) glow(x, -336, 90, 'rgba(255,235,160,.4)', 'rgba(255,235,160,0)'); }
  },
  front() {}, vig:.24, tint:'rgba(200,230,180,.04)',
};

// ---------------------------------------------------------------- BOIS DES CHAMPIGNONS (gros champignons lumineux, spores)
THEMES.champignon = {
  bg(def, t) {
    stars(50, t, .5);
    blit(strip('cha_f', 340, (g, w, h) => { for (let i = 0; i < 8; i++) wrapX(g, (i + rr(i + 1)) * w / 8, 120, x => { const s = .7 + rr(i + 3) * .8, hh = 130 + rr(i + 5) * 110; g.fillStyle = '#1a4a4a'; g.fillRect(x - 14 * s, 340 - hh, 28 * s, hh); g.fillStyle = i % 2 ? '#2a6a68' : '#357a72'; g.beginPath(); g.ellipse(x, 340 - hh, 74 * s, 40 * s, 0, Math.PI, 0); g.fill(); g.fillStyle = 'rgba(200,255,230,.35)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(x - 40 * s + k * 26 * s + rr(i + k) * 10, 340 - hh - 18 * s, 6 * s, 0, 7); g.fill(); } }); }), .22, lyY(.22, 150));
    blit(strip('cha_t', 380, (g, w, h) => { ridge(g, w, h, 300, 26, 4, 9, 2, '#0e2a3a', '#081a26'); for (let i = 0; i < 6; i++) wrapX(g, (i + .3) * w / 6, 100, x => { const hh = 110 + rr(i + 2) * 90, c = i % 2 ? '#c83a6a' : '#7a4ad0'; g.fillStyle = '#d8d0c0'; g.beginPath(); g.moveTo(x - 22, 320); g.quadraticCurveTo(x - 8, 320 - hh * .6, x - 12, 320 - hh); g.lineTo(x + 12, 320 - hh); g.quadraticCurveTo(x + 8, 320 - hh * .6, x + 22, 320); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(x, 320 - hh, 56, 30, 0, Math.PI, 0); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(x - 30 + k * 20, 320 - hh - 12 - (k % 2) * 6, 5, 0, 7); g.fill(); } }); }), .42, lyY(.42, 240));
    particles(36, (i, a, b, c) => { const x = (a * W + t * (8 + c * 14) + Math.sin(t * .7 + i) * 20) % W, y = H - ((t * (10 + c * 20) + b * H) % H); if (QUAL) glow(x, y, 10 + c * 8, `rgba(160,255,200,${.25 + .45 * Math.abs(Math.sin(t + i))})`, 'rgba(160,255,200,0)'); });
  },
  back(def, t) { for (const [x, s, c] of [[-820, 1.3, '#c83a6a'], [800, 1.1, '#7a4ad0'], [-420, .7, '#c85a9a'], [430, .8, '#4a9ad0']]) { ctx.fillStyle = '#e0d8c8'; ctx.beginPath(); ctx.moveTo(x - 26 * s, 0); ctx.quadraticCurveTo(x - 10 * s, -80 * s, x - 14 * s, -150 * s); ctx.lineTo(x + 14 * s, -150 * s); ctx.quadraticCurveTo(x + 10 * s, -80 * s, x + 26 * s, 0); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, -150 * s, 90 * s, 46 * s, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(x - 56 * s + k * 28 * s, -150 * s - 16 * s - (k % 2) * 8 * s, 7 * s, 0, 7); ctx.fill(); } if (QUAL) glow(x, -150 * s, 120 * s, 'rgba(200,255,220,.16)', 'rgba(200,255,220,0)'); } },
  front() {}, vig:.46, tint:'rgba(60,190,180,.05)',
};

// ---------------------------------------------------------------- CIME DES NUAGES (mer de nuages, orage)
THEMES.tempete = {
  bg(def, t) {
    for (let i = 0; i < 8; i++) cloud(((i * 260 + t * 30 - cam.x * .12) % 2200 + 2200) % 2200 - 300, 30 + (i % 4) * 40, 70 + (i % 3) * 26, .5, '20,26,54');
    const fl = Math.max(0, Math.sin(t * 1.7) * Math.sin(t * 3.1 + 1));
    if (fl > .86) glow(W * .3 + rr(Math.floor(t * 3)) * W * .4, 90, 260, 'rgba(200,220,255,.5)', 'rgba(200,220,255,0)');
    const cy = lyY(.3, 260); for (let k = 0; k < 3; k++) { const g = ctx.createLinearGradient(0, cy + k * 50, 0, cy + k * 50 + 200); g.addColorStop(0, 'rgba(230,238,255,.75)'); g.addColorStop(1, 'rgba(120,140,190,0)'); ctx.fillStyle = g; ctx.fillRect(0, cy + k * 50, W, 200); }
    for (let i = 0; i < 9; i++) cloud(((i * 240 + t * 60 - cam.x * .3) % 2000 + 2000) % 2000 - 250, cy + 10 + (i % 3) * 44, 76 + (i % 4) * 22, .9, '235,242,255');
    particles(60, (i, a, b, c) => { const x = ((a * W + t * 260) % W), y = ((b * H + t * 900 * (.6 + c * .5)) % H); ctx.strokeStyle = 'rgba(190,210,255,.28)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 16); ctx.stroke(); });
  },
  back(def, t) { for (const x of [-900, 860]) { ctx.fillStyle = 'rgba(30,38,72,.8)'; ctx.beginPath(); ctx.moveTo(x - 90, 0); ctx.lineTo(x - 30, -150); ctx.lineTo(x - 6, -96); ctx.lineTo(x + 30, -190); ctx.lineTo(x + 96, 0); ctx.fill(); ctx.fillStyle = 'rgba(220,232,255,.35)'; ctx.beginPath(); ctx.moveTo(x - 30, -150); ctx.lineTo(x - 6, -96); ctx.lineTo(x + 30, -190); ctx.lineTo(x + 14, -120); ctx.lineTo(x - 10, -110); ctx.fill(); } },
  front(def, t) { ctx.fillStyle = 'rgba(240,246,255,.55)'; for (let i = 0; i < 6; i++) { const x = -1200 + i * 480 + Math.sin(t * .4 + i) * 50; ctx.beginPath(); ctx.ellipse(x, 450, 300, 56, 0, 0, 7); ctx.fill(); } },
  vig:.42, tint:'rgba(150,180,255,.05)',
};

// météos propres aux nouveaux décors (appelées en espace écran après la météo commune)
const EXTRA_WEATHER = {
  festival(t) { for (let i = 0; i < 14; i++) { const x = (((rr(i) * W + Math.sin(t * .5 + i) * 40) % W) + W) % W, y = H - ((t * (26 + rr(i + 2) * 30) + rr(i + 4) * H * 1.4) % (H * 1.4)); const a = .35 + .3 * Math.sin(t * 2 + i); if (QUAL) glow(x, y, 14 + rr(i + 3) * 10, 'rgba(255,' + (150 + Math.round(rr(i + 6) * 60)) + ',80,' + a + ')', 'rgba(255,140,60,0)'); ctx.fillStyle = 'rgba(255,150,70,' + a + ')'; ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y); ctx.lineTo(x + 3, y + 7); ctx.lineTo(x - 3, y + 7); ctx.fill(); } },
  bonbon(t) { for (let i = 0; i < 30; i++) { const x = (rr(i) * W + t * (10 + rr(i + 1) * 14)) % W, y = (rr(i + 3) * H + t * (18 + rr(i + 5) * 20)) % H; ctx.fillStyle = ['#ff7ab0', '#7ad8ff', '#ffe45a', '#b88aff', '#7affb0'][i % 5] + 'cc'; ctx.fillRect(x, y, 5, 2.4); } },
  jungle(t) { for (let i = 0; i < 16; i++) { const x = (((rr(i) * W + Math.sin(t * .4 + i) * 60) % W) + W) % W, y = 100 + rr(i + 2) * 330 + Math.cos(t * .5 + i * 2) * 30; const a = .3 + .7 * Math.abs(Math.sin(t * 1.6 + i)); if (QUAL) glow(x, y, 12, 'rgba(220,255,130,' + a + ')', 'rgba(220,255,130,0)'); } },
  lune(t) { if (Math.random() < .02) { const k = Math.floor(t * 50), x = rr(k) * W, y = 30 + rr(k + 3) * 180; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y + 26); ctx.stroke(); } },
  usine(t) { for (let i = 0; i < 24; i++) { const x = rr(i) * W, y = H - ((t * (120 + rr(i + 1) * 160) + rr(i + 4) * H) % H); ctx.fillStyle = 'rgba(255,' + (120 + Math.round(rr(i + 2) * 100)) + ',40,' + (.35 + .5 * rr(i + 5)) + ')'; ctx.fillRect(x, y, 2.5, 2.5); } },
  stade(t) { for (let i = 0; i < 26; i++) { const x = (((rr(i) * W + Math.sin(t * .6 + i) * 30) % W) + W) % W, y = (t * (40 + rr(i + 2) * 60) + rr(i + 5) * H) % H; ctx.fillStyle = 'rgba(255,255,255,' + (.25 + .3 * rr(i + 4)) + ')'; ctx.fillRect(x, y, 2, 2); } },
  champignon(t) { for (let i = 0; i < 18; i++) { const x = (rr(i) * W + t * (12 + rr(i + 1) * 16)) % W, y = H - ((t * (10 + rr(i + 3) * 18) + rr(i + 6) * H) % H); if (QUAL) glow(x, y, 14 + rr(i + 7) * 10, 'rgba(160,255,190,' + (.3 + .4 * Math.abs(Math.sin(t + i))) + ')', 'rgba(160,255,190,0)'); } },
  tempete(t) { if ((t * .5) % 5 < .16) { ctx.fillStyle = 'rgba(230,240,255,' + (.4 * (1 - ((t * .5) % 5) / .16)) + ')'; ctx.fillRect(0, 0, W, H); } ctx.strokeStyle = 'rgba(190,210,255,.35)'; ctx.lineWidth = 1.4; for (let i = 0; i < 40; i++) { const x = (rr(i) * W + t * 240) % W, y = (rr(i + 9) * H + t * 900) % H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 16); ctx.stroke(); } },
};

// matériaux de poussière, éclairage des ombres et premier plan des nouveaux décors
Object.assign(MAT, {
  dojo:{ c:['#f0c88a', '#c89a5a', '#ffd8a0'], p:'rgba(255,220,170,.6)', shape:'rect' },
  festival:{ c:['#ffd93b', '#ff8a3a', '#ff5a8a'], p:'rgba(255,200,140,.5)', shape:'star' },
  bonbon:{ c:['#ff9ad0', '#ffffff', '#7ad8ff'], p:'rgba(255,210,235,.7)', shape:'star' },
  jungle:{ c:['#5a9a3a', '#3a6a2a', '#a8e87a'], p:'rgba(160,220,140,.55)', shape:'leaf' },
  bateau:{ c:['#b88a50', '#7a5a34', '#d8b078'], p:'rgba(200,170,130,.5)', shape:'rect' },
  lune:{ c:['#e8ecf8', '#9aa4c0', '#c8d0e8'], p:'rgba(220,228,248,.6)', shape:'rect' },
  usine:{ c:['#ffb84a', '#c8ccd8', '#ff7a2b'], p:'rgba(120,110,110,.55)', shape:'ember' },
  stade:{ c:['#6bd36b', '#4aa84a', '#e8f0d8'], p:'rgba(190,230,170,.6)', shape:'leaf' },
  champignon:{ c:['#ff9ab0', '#e8d8c0', '#ffffff'], p:'rgba(230,240,235,.6)', shape:'star' },
  tempete:{ c:['#ffffff', '#d8e4ff', '#b8c8e8'], p:'rgba(240,246,255,.8)', shape:'puff' },
});
Object.assign(LIGHT, { dojo:{ k:.4, a:.28 }, festival:{ k:-.3, a:.22 }, bonbon:{ k:.3, a:.2 }, jungle:{ k:0, a:.22 }, bateau:{ k:-.6, a:.3 }, lune:{ k:.15, a:.18 }, usine:{ k:.2, a:.24 }, stade:{ k:0, a:.16 }, champignon:{ k:0, a:.2 }, tempete:{ k:.2, a:.2 } });
