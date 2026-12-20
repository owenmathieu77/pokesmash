
// ================================================================ MENU PRINCIPAL ANIMÉ (style Super Smash Bros Brawl)
const MENU = { parade:null, parts:null, t0:0, last:'', lastHover:0 };
function bmWhoosh(big) {
  if (!AC || muted) return;
  mNoiseOnce(big ? .35 : .18, .09, big ? 900 : 1800);
  beep(big ? 180 : 320, big ? 900 : 1100, big ? .3 : .16, 'sawtooth', .04);
}
function bmTick() { const t = performance.now(); if (t - MENU.lastHover > 60) { MENU.lastHover = t; sfx('ui'); } }

// ---------------------------------------------------------------- fond animé dessiné sur le canvas
function menuInit() {
  if (MENU.parts) return;
  const n = QUAL ? 70 : 28; MENU.parts = [];
  for (let i = 0; i < n; i++) MENU.parts.push({ x:Math.random(), y:Math.random(), s:.4 + Math.random() * 1.2, v:.012 + Math.random() * .04, k:Math.floor(Math.random() * 3), ph:Math.random() * 6.28 });
  const pool = Object.keys(TAL_SIG_ID).filter(id => CHAR_BY_ID[id] !== undefined).sort(() => Math.random() - .5).slice(0, QUAL ? 7 : 4);
  MENU.parade = pool.map((id, i) => { const ci = CHAR_BY_ID[id]; void loadSprites(CHARS[ci], false); return { ci, x:Math.random() * 1.2 - .1, dir:Math.random() < .5 ? 1 : -1, v:.035 + Math.random() * .03, ph:Math.random() * 3, lane:i % 3 }; });
}
// fond statique du menu (dégradé + vignette) dessiné une seule fois puis recopié : moins de travail par image
const BGC = { w:0, h:0, base:null, vig:null };
function menuBgCache(w, h) {
  if (BGC.w === w && BGC.h === h) return BGC;
  const base = document.createElement('canvas'); base.width = w; base.height = h; const g = base.getContext('2d');
  const gr = g.createLinearGradient(0, 0, w * .3, h); gr.addColorStop(0, '#0c1646'); gr.addColorStop(.55, '#1c3a9a'); gr.addColorStop(1, '#0a1238');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const vw = Math.ceil(w / 4), vh = Math.ceil(h / 4), vig = document.createElement('canvas'); vig.width = vw; vig.height = vh; const v = vig.getContext('2d');
  const vg = v.createRadialGradient(vw / 2, vh / 2, h * .35 / 4, vw / 2, vh / 2, Math.max(w, h) / 4 * .75); vg.addColorStop(0, 'rgba(0,0,10,0)'); vg.addColorStop(1, 'rgba(0,0,10,.55)');
  v.fillStyle = vg; v.fillRect(0, 0, vw, vh);
  return Object.assign(BGC, { w, h, base, vig });
}
function drawBrawlBg(t, dt) {
  menuInit();
  const md = dt === undefined ? fdt : dt;
  const w = W, h = H, C = menuBgCache(w, h);
  ctx.drawImage(C.base, 0, 0);
  // rayons tournants autour du logo
  const cx = w * .27, cy = h * .42; ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * .06);
  for (let i = 0; i < 18; i++) { ctx.rotate(Math.PI * 2 / 18); ctx.fillStyle = i % 2 ? 'rgba(120,170,255,.07)' : 'rgba(255,255,255,.035)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.max(w, h) * 1.2, -h * .06); ctx.lineTo(Math.max(w, h) * 1.2, h * .06); ctx.fill(); }
  ctx.restore();
  // halo pulsant (texture de halo pré-rendue, aucun dégradé créé par image)
  const pu = .5 + .5 * Math.sin(t * 1.4); glow(cx, cy, h * (.55 + .06 * pu), 'rgba(140,190,255,.38)', 'rgba(60,100,255,0)');
  // bandes diagonales qui défilent
  ctx.save(); ctx.transform(1, 0, -.45, 1, 0, 0);
  for (let i = -2; i < 14; i++) { const x = ((i * w / 9 + t * 38) % (w * 1.6)) - w * .3; ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,.055)' : 'rgba(90,140,255,.05)'; ctx.fillRect(x + h * .45, 0, w / 22 * (1 + (i % 3)), h); }
  ctx.restore();
  // sol à damier en perspective
  const fy = h * .86, fg = ctx.createLinearGradient(0, fy, 0, h); fg.addColorStop(0, 'rgba(10,20,70,.0)'); fg.addColorStop(1, 'rgba(4,8,30,.85)'); ctx.fillStyle = fg; ctx.fillRect(0, fy, w, h - fy);
  ctx.strokeStyle = 'rgba(140,180,255,.12)'; ctx.lineWidth = 1;
  for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(w / 2 + i * w * .02, fy); ctx.lineTo(w / 2 + i * w * .14, h); ctx.stroke(); }
  for (let k = 0; k < 6; k++) { const yy = fy + Math.pow((k + (t * .4) % 1) / 6, 1.7) * (h - fy); ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(w, yy); ctx.stroke(); }
  // particules : étoiles, anneaux, éclats
  for (const p of MENU.parts) {
    p.y -= p.v * md * 2; if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); }
    const x = (p.x + Math.sin(t * .6 + p.ph) * .02) * w, y = p.y * h, a = .25 + .35 * Math.sin(t * 2 + p.ph) ** 2;
    ctx.globalAlpha = a; ctx.fillStyle = '#cfe0ff'; ctx.strokeStyle = '#9fc4ff';
    if (p.k === 0) { ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 2 * p.s : 6 * p.s, an = i * Math.PI / 4 + t * .5; ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); }
    else if (p.k === 1) { ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 5 * p.s, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 5 * p.s, y); ctx.lineTo(x + 5 * p.s, y); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(x, y, 2 * p.s, 0, 7); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  // défilé de Pokémon sur le sol
  const sc = clamp(h / 190, 2.2, 4.4), base = h * .93;
  const lst = MENU.parade.slice().sort((a, b) => a.lane - b.lane);
  for (const m of lst) {
    m.x += m.dir * m.v * md; if (m.x > 1.1) m.dir = -1; else if (m.x < -.1) m.dir = 1;
    const sp = spriteOf(CHARS[m.ci], false), an = sp && pickAnim(sp, ['Walk', 'Hop', 'Idle']); const y = base - m.lane * h * .028, x = m.x * w;
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y, 20 * sc / 2.6, 5, 0, 0, 7); ctx.fill();
    if (!an) continue;
    const n = an.durs.length, total = animTotal(an); let tt = ((t + m.ph) % total) * 60, acc = 0, fi = 0;
    for (let i = 0; i < n; i++) { acc += an.durs[i]; if (tt < acc) { fi = i; break; } }
    const row = m.dir > 0 ? 2 : 6, an2 = an.anch && an.anch[row] && an.anch[row][fi], ok2 = an2 && an2.y > an.fh * .35, ax = ok2 ? an2.x : an.fw / 2, ay = ok2 ? an2.y : an.fh - 6;
    ctx.imageSmoothingEnabled = false; ctx.globalAlpha = .95;
    ctx.drawImage(an.img, fi * an.fw, row * an.fh, an.fw, an.fh, Math.round(x - ax * sc), Math.round(y - ay * sc), an.fw * sc, an.fh * sc); ctx.globalAlpha = 1;
  }
  // vignette (cache basse résolution)
  ctx.drawImage(C.vig, 0, 0, w, h);
}

// ---------------------------------------------------------------- éléments DOM
const bmEmblem = () => {
  const ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'); s.setAttribute('viewBox', '0 0 200 200'); s.setAttribute('class', 'bm-emblem');
  s.innerHTML = '<defs><linearGradient id="bmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe45a"/><stop offset="1" stop-color="#ff8a1a"/></linearGradient><radialGradient id="bmr" cx=".35" cy=".3"><stop offset="0" stop-color="#ff8a8a"/><stop offset="1" stop-color="#c81818"/></radialGradient></defs>' +
    '<g class="bm-ring"><circle cx="100" cy="100" r="92" fill="none" stroke="url(#bmg)" stroke-width="6" stroke-dasharray="30 10 4 10"/><circle cx="100" cy="100" r="80" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/></g>' +
    '<g class="bm-ball"><circle cx="100" cy="100" r="62" fill="#fff" stroke="#10163a" stroke-width="6"/><path d="M38 100a62 62 0 0 1 124 0z" fill="url(#bmr)" stroke="#10163a" stroke-width="6"/><rect x="38" y="96" width="124" height="8" fill="#10163a"/><circle cx="100" cy="100" r="18" fill="#fff" stroke="#10163a" stroke-width="6"/><circle cx="100" cy="100" r="7" fill="#ffe45a"/></g>' +
    '<g class="bm-spark"><path d="M168 30l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#fff"/><path d="M28 150l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#ffe45a"/></g>';
  return s;
};
const bmLogo = () => h('div', { class:'bm-logo' }, h('div', { class:'l1' }, ...'POKE'.split('').map((c, i) => h('span', { style:'--d:' + (i * 60) + 'ms' }, c))), h('div', { class:'l2' }, ...'SMASH'.split('').map((c, i) => h('span', { style:'--d:' + (320 + i * 60) + 'ms' }, c))));
function bmSwipe() { const el = h('div', { class:'bm-swipe' }); document.body.appendChild(el); setTimeout(() => el.remove(), 650); }
function bmGo(fn) {
  const root = ui.querySelector('.bm'); if (root && root.classList.contains('out')) return;   // évite une double validation pendant la sortie
  bmWhoosh(false); bmSwipe();
  if (root) root.classList.add('out');
  setTimeout(fn, 170);
}
function bmTile(i, o) {     // o : { icon, title, sub, color, fn }
  const b = h('button', { class:'bm-tile' + (o.title.indexOf('←') === 0 ? ' back' : ''), style:'--i:' + i + ';--c:' + o.color, onclick() { ensureAudio(); sfx('ui'); o.fn(); }, onmouseenter() { bmTick(); bmDesc(o); }, onfocus() { bmDesc(o); } },
    h('div', { class:'bm-in' }, h('div', { class:'bm-ic' }, o.icon), h('div', { class:'bm-tx' }, h('div', { class:'bm-t' }, o.title), h('div', { class:'bm-s' }, o.sub))), h('i', { class:'bm-shine' }));
  return b;
}
function bmDesc(o) { const d = ui.querySelector('.bm-desc'); if (!d) return; const txt = o.desc || o.sub || ''; if (d._txt === txt) return; d._txt = txt; d.textContent = txt; d.classList.remove('pop'); void d.offsetWidth; d.classList.add('pop'); }
function bmView(title, tiles, opt) {
  G.scene = 'menu';
  const accl = h('div', { class:'accline' }, ACC.token && ACC.user ? '☁️ ' + ACC.user + (ACC.ok ? ' · synchronisé' : ' · synchronisation en attente') : 'Non connecté · progression sur cet appareil');
  const grid = h('div', { class:'bm-grid n' + tiles.length }, tiles.map((o, i) => bmTile(i, o)));
  show(false, h('div', { class:'bm' + (opt && opt.hub ? ' hub' : '') },
    h('div', { class:'bm-left' }, bmEmblem(), bmLogo(), h('div', { class:'bm-tag' }, 'Combat de plateforme · 164 formes · 12 décors'), accl),
    h('div', { class:'bm-right' }, h('div', { class:'bm-title' }, title), grid,
      h('div', { class:'bm-desc' }, (opt && opt.desc) || ''), h('div', { class:'bm-keys' }, '↑ ↓ ← →  naviguer  ·  Entrée / A  valider  ·  Échap / B  retour')),
    h('div', { class:'bm-foot' }, 'Fait par Mathieu Owen · Sprites PMDCollab (CC BY-NC 4.0) · Pokémon © Nintendo / Game Freak / Creatures — fan game non officiel sans but lucratif')));
  ui.classList.add('brawl');
  const first = ui.querySelector('.bm-tile'); if (first && NAV && NAV.last) { /* le focus se prend à la première touche */ }
  if (first) { bmDesc(tiles[0]); }
}
const BM_BACK = (to) => ({ icon:'↩', title:'← Retour', sub:'Menu précédent', color:'#5a6385', desc:'Revenir au menu précédent.', fn:() => bmGo(to) });

// ---------------------------------------------------------------- menus
function showMenu() {
  G.scene = 'menu'; netClose();
  bmView('Menu principal', [
    { icon:'🏆', title:'SOLO', sub:'Arcade · Survie · Tournoi · Défi', color:'#e8452e', desc:'Arcade avec parcours et boutique, Survie par vagues, tournois contre le CPU et défi quotidien.', fn:() => bmGo(menuSolo) },
    { icon:'🌐', title:'EN LIGNE', sub:'Classé · Salons · Amis', color:'#22b36a', desc:'Match classé (5 s puis bot ou joueur), hébergez un salon, rejoignez un code, invitez vos amis ou jouez la Survie en coopération.', fn:() => bmGo(() => onlineGate(menuOnline)) },
    { icon:'👤', title:'VESTIAIRE', sub:'Profil · Succès · Fusions', color:'#8a4bd6', desc:'Statistiques, succès, compte et sauvegarde, amis et atelier de fusion de Pokémon.', fn:() => bmGo(menuLocker) },
    { icon:'⚙️', title:'OPTIONS', sub:'Touches · Manette · Son', color:'#d79a1a', desc:'Commandes, manette, tactile, qualité, musique, plein écran et crédits.', fn:() => bmGo(menuOptions) },
    { icon:'🏆', title:'CLASSEMENT', sub:'Maîtrise · Elo en ligne', color:'#e8a41a', desc:'Classement par maîtrise Pokémon (victoires d\'affilée avec un seul Pokémon) et par Elo en ligne.', fn:() => bmGo(() => showLeaderboard()) },
  ], { hub:true, desc:'Choisissez une catégorie.' });
}
function menuSolo() { bmView('Solo', [
  { icon:'🏆', title:'ARCADE', sub:'8 combats · route · boutique', color:'#e8452e', desc:'Enchaînez 8 combats en choisissant votre route (combat, élite, boutique, camp) et gagnez des pièces.', fn:() => bmGo(() => showSelect('arcade')) },
  { icon:'🧟', title:'SURVIE', sub:'Vagues infinies · boss', color:'#c2362a', desc:'Résistez à des vagues d\'ennemis de plus en plus forts, un boss toutes les 10 vagues. En solo (la coopération se joue en ligne).', fn:() => bmGo(() => showSelect('horde')) },
  { icon:'🥇', title:'TOURNOI', sub:'4, 8 ou 16 participants', color:'#d79a1a', desc:'Un tableau à élimination directe contre des combattants CPU.', fn:() => bmGo(() => showSelect('tour')) },
  { icon:'🎓', title:'ENTRAÎNEMENT', sub:'Leçons guidées · hitboxes', color:'#22b36a', desc:'Un coach vous apprend les bases : déplacements, combos, boucliers, talents. Avec hitboxes, données de frames et cible réglable.', fn:() => bmGo(() => showSelect('train')) },
  { icon:'🎖️', title:'CLASSIC', sub:'6 combats · boss final', color:'#c2362a', desc:'Le mode Classic de Smash : enchaînez 6 combats puis un boss final, avec des objets.', fn:() => bmGo(() => showSelect('classic')) },
  { icon:'🎪', title:'ÉVÉNEMENTS', sub:'Objectifs · médailles · à l\'infini', color:'#c24ab8', desc:'Des événements à objectifs qui tournent à l\'infini : K.O., combos, temps, parades… Chaque objectif réussi rapporte des médailles.', fn:() => bmGo(() => showEvents()) },
  { icon:'📅', title:'DÉFI DU JOUR', sub:'Règle spéciale · classement', color:'#2b9be6', desc:'Un défi différent chaque jour avec une règle spéciale et un classement local.', fn:() => bmGo(() => showDaily()) },
  BM_BACK(showMenu)]); }
function menuGroup() { bmView('Groupe', [
  { icon:'🎮', title:'VERSUS', sub:'2 à 4 joueurs · CPU', color:'#2b7be6', desc:'Combat libre sur le même écran, avec des CPU de niveau 1 à 9.', fn:() => bmGo(() => showSelect('versus')) },
  { icon:'🎲', title:'RÈGLES SPÉCIALES', sub:'Colline · Bombe · Anneaux', color:'#c24ab8', desc:'Roi de la colline, bombe à retardement, course aux anneaux ou stock partagé : choisissez la règle dans l\'écran Versus.', fn:() => bmGo(() => showSelect('versus')) },
  { icon:'🤝', title:'ÉQUIPES', sub:'2v2 · 3v1 · tirs amis', color:'#3a56d8', desc:'Deux équipes (bleue et rouge), avec ou sans tirs amis.', fn:() => bmGo(() => { showSelect('versus'); S.teams = true; showSelect(); }) },
  { icon:'🧟', title:'SURVIE À DEUX', sub:'Coopération locale', color:'#c2362a', desc:'Deux joueurs côte à côte contre les vagues.', fn:() => bmGo(() => showSelect('horde')) },
  { icon:'🥇', title:'TOURNOI', sub:'Entre amis, sur un écran', color:'#d79a1a', desc:'Tournoi à 4 joueurs humains et CPU, chacun son tour au match.', fn:() => bmGo(() => showSelect('tour')) },
  BM_BACK(showMenu)]); }
function menuOnline() { bmView('En ligne', [
  ...(GUEST ? [{ icon:'🎮', title:'MODE INVITÉ', sub:'Tous les Pokémon · pas de stats ni classement', color:'#8a5a2a', desc:'Vous jouez en invité : tous les Pokémon sont jouables, mais aucune statistique, aucun Elo et aucun classement ne sont enregistrés. Cliquez ici pour vous connecter ou créer un compte.', fn:() => { GUEST = false; showAccount(); } }] : []),
  { icon:'🎯', title:'MATCH CLASSÉ', sub:'Choisissez votre Pokémon · recherche 5 s', color:'#e8a41a', desc:'Choisissez d\'abord votre combattant, puis cherchez un adversaire en ligne pendant 5 secondes. Sinon un bot de niveau 5 à 9 vous affronte : l\'Elo gagné ou perdu dépend de sa difficulté.', fn:() => onlineGate(netRankedFlow) },
  { icon:'🌐', title:'HÉBERGER', sub:'Créer un salon', color:'#22b36a', desc:'Créez un salon (code à 6 caractères) pour jusqu\'à 8 joueurs : combat, équipes, tournoi ou Survie.', fn:() => netHostFlow() },
  { icon:'🔑', title:'REJOINDRE', sub:'Saisir un code', color:'#1c9ac0', desc:'Entrez le code d\'un salon pour rejoindre vos amis.', fn:() => netJoinFlow() },
  { icon:'🌍', title:'SALONS PUBLICS', sub:'Parties ouvertes', color:'#2b7be6', desc:'Liste des salons publics (nécessite le serveur du jeu).', fn:() => bmGo(() => showPublicRooms()) },
  { icon:'🧟', title:'SURVIE COOP', sub:'Vagues à plusieurs', color:'#c2362a', desc:'Jouez la Survie en coopération avec vos amis, les ennemis s\'adaptent au nombre de joueurs.', fn:() => { window.__presetHorde = true; netHostFlow(); } },
  { icon:'👥', title:'AMIS', sub:'Inviter · rejoindre', color:'#8a4bd6', desc:'Ajoutez des amis, voyez qui est en ligne et envoyez des invitations.', fn:() => bmGo(() => showFriends()) },
  BM_BACK(showMenu)]); }
function menuLocker() { bmView('Vestiaire', [
  { icon:'👤', title:'PROFIL', sub:'Stats · succès · collection', color:'#8a4bd6', desc:'Vos statistiques, votre Pokémon favori, vos pièces, les Pokémon débloqués et les succès.', fn:() => bmGo(() => showProfile()) },
  { icon:'🏆', title:'CLASSEMENT', sub:'Maîtrise · Elo en ligne', color:'#e8a41a', desc:'Classement par maîtrise Pokémon et par Elo en ligne.', fn:() => bmGo(() => showLeaderboard()) },
  { icon:'🏅', title:'SAISON', sub:'Défis · récompenses · cosmétiques', color:'#d79a1a', desc:'Gagnez de l\'XP, relevez les 3 défis de la semaine et débloquez auras, traînées, cadres et titres.', fn:() => bmGo(() => showSeason()) },
  { icon:'☁️', title:'COMPTE', sub:'Sauvegarde · synchro', color:'#2b7be6', desc:'Créez un compte pour synchroniser votre progression, ou exportez un fichier de sauvegarde.', fn:() => bmGo(() => showAccount()) },
  { icon:'🧬', title:'FUSIONS', sub:'Atelier de fusion', color:'#c24ab8', desc:'Combinez la tête, le corps et la queue de trois Pokémon pour créer le vôtre.', fn:() => bmGo(() => showFusion(showMenu)) },
  { icon:'📖', title:'TALENTS', sub:'Les 18 talents', color:'#d79a1a', desc:'Chaque Pokémon a deux talents qui changent sa façon de jouer.', fn:() => bmGo(() => showHelp()) },
  BM_BACK(showMenu)]); }
function menuOptions() { bmView('Options', [
  { icon:'⚙️', title:'PARAMÈTRES', sub:'Touches · manette · son', color:'#d79a1a', desc:'Clavier, manette, tactile, jeu et audio.', fn:() => bmGo(() => showSettings('keys', showMenu)) },
  { icon:'❔', title:'COMMANDES', sub:'Aide · crédits', color:'#2b9be6', desc:'Les commandes, les objets, les talents et les crédits.', fn:() => bmGo(() => showHelp()) },
  { icon:'⛶', title:'PLEIN ÉCRAN', sub:'Activer / quitter', color:'#22b36a', desc:'Basculer en plein écran.', fn:() => toggleFullscreen() },
  { icon:'🔊', title:'SON', sub:'Musique et effets', color:'#8a4bd6', desc:'Réglez le volume de la musique et des effets.', fn:() => bmGo(() => showSettings('audio', showMenu)) },
  BM_BACK(showMenu)]); }

// ---------------------------------------------------------------- écran titre
let titleShown = false;
function showTitle() {
  if (titleShown) { showMenu(); return; }
  titleShown = true; G.scene = 'menu';
  show(false, h('div', { class:'bm title-screen' }, h('div', { class:'ts-center' }, bmEmblem(), bmLogo(), h('div', { class:'ts-press' }, 'APPUYEZ SUR UNE TOUCHE'), h('div', { class:'ts-sub' }, 'Touchez l\'écran · clavier · manette')),
    h('div', { class:'bm-foot' }, 'Fait par Mathieu Owen · Sprites PMDCollab (CC BY-NC 4.0) · Pokémon © Nintendo / Game Freak / Creatures — fan game non officiel')));
  ui.classList.add('brawl');
  let done = false;
  const go = () => { if (done) return; done = true; removeEventListener('keydown', go); removeEventListener('pointerdown', go); clearInterval(pad); ensureAudio(); bmWhoosh(true); bmSwipe(); const r = ui.querySelector('.bm'); if (r) r.classList.add('out'); setTimeout(showMenu, 320); };
  setTimeout(() => { addEventListener('keydown', go); addEventListener('pointerdown', go); }, 350);
  const pad = setInterval(() => { if (padInfo.pads.length && padInfo.pads[0].buttons.some(b => b.pressed)) go(); }, 100);
}
