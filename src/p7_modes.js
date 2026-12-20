// ================================================================ STATISTIQUES, SUCCÈS ET PROFIL
const STATS_KEY = 'pokesmash.stats';
let GUEST = false;                    // mode invité : tous les Pokémon, mais aucune stat, Elo ni classement enregistré
function loadStats() {
  const d = { kos:0, deaths:0, matches:0, wins:0, train:0, ults:0, playMs:0, online:0, evos:0, ledges:0, balls:0, fusions:0, hordeBest:0, arcade:0, arcadeHard:0, tour:0, daily:0, team:0, shinyWins:0, techs:0, parries:0, classic:0, bossrush:0, allstar:0, coins:0, medals:0, events:0, eventIdx:0, elo:1000, roster:{}, mastery:{ char:null, streak:0, best:0 }, used:{}, byChar:{}, achv:{} };
  try { Object.assign(d, JSON.parse(localStorage.getItem(STATS_KEY) || '{}')); } catch (e) { /* stockage indisponible */ }
  d.used = d.used || {}; d.achv = d.achv || {}; d.byChar = d.byChar || {}; d.roster = d.roster || {}; d.mastery = Object.assign({ char:null, streak:0, best:0 }, d.mastery || {}); d.coins = d.coins || 0; d.elo = d.elo || 1000; return d;
}
let STATS = loadStats(), statAcc = 0;
function saveStats() { try { localStorage.setItem(STATS_KEY, JSON.stringify(STATS)); } catch (e) { /* ignoré */ } accDirty(); }
const ACHV = [
  { id:'ko1', icon:'💥', name:'Premier K.O.', desc:'Mettre un adversaire K.O.', test:s => s.kos >= 1 },
  { id:'ko50', icon:'🥊', name:'Bagarreur', desc:'50 K.O. au total', test:s => s.kos >= 50 },
  { id:'ko250', icon:'👑', name:'Légende de l\'arène', desc:'250 K.O. au total', test:s => s.kos >= 250 },
  { id:'ult1', icon:'⭐', name:'Smash final !', desc:'Déclencher une attaque ultime', test:s => s.ults >= 1 },
  { id:'ult20', icon:'🌟', name:'Maître des ultimes', desc:'20 attaques ultimes', test:s => s.ults >= 20 },
  { id:'ball1', icon:'🔮', name:'Chasseur de boule', desc:'Briser une Boule Smash', test:s => s.balls >= 1 },
  { id:'evo1', icon:'✨', name:'Évolution !', desc:'Évoluer en plein combat', test:s => s.evos >= 1 },
  { id:'ledge1', icon:'🧗', name:'Accroche-toi', desc:'S\'accrocher à un rebord', test:s => s.ledges >= 1 },
  { id:'arc', icon:'🏆', name:'Arcade terminée', desc:'Gagner les 8 combats d\'Arcade', test:s => s.arcade >= 1 },
  { id:'arch', icon:'🔥', name:'Arcade difficile', desc:'Terminer l\'Arcade en difficulté Difficile', test:s => s.arcadeHard >= 1 },
  { id:'h10', icon:'🧟', name:'Survivant', desc:'Atteindre la vague 10 en Survie', test:s => s.hordeBest >= 10 },
  { id:'h25', icon:'☠️', name:'Inarrêtable', desc:'Atteindre la vague 25 en Survie', test:s => s.hordeBest >= 25 },
  { id:'tour', icon:'🥇', name:'Champion du tournoi', desc:'Gagner un tournoi', test:s => s.tour >= 1 },
  { id:'day1', icon:'📅', name:'Défi relevé', desc:'Réussir un défi du jour', test:s => s.daily >= 1 },
  { id:'day7', icon:'🗓️', name:'Assidu', desc:'Réussir 7 défis du jour', test:s => s.daily >= 7 },
  { id:'fus', icon:'🧬', name:'Savant fou', desc:'Créer un Pokémon fusionné', test:s => s.fusions >= 1 },
  { id:'team', icon:'🤝', name:'Esprit d\'équipe', desc:'Gagner un combat en équipe', test:s => s.team >= 1 },
  { id:'shiny', icon:'💎', name:'Chromatique', desc:'Gagner avec un Pokémon chromatique', test:s => s.shinyWins >= 1 },
  { id:'net', icon:'🌐', name:'En ligne', desc:'Jouer un combat en ligne', test:s => s.online >= 1 },
  { id:'dex', icon:'📖', name:'Collectionneur', desc:'Jouer avec 20 Pokémon différents', test:s => Object.keys(s.used).length >= 20 },
  { id:'train', icon:'🎓', name:'Élève appliqué', desc:'Terminer l\'entraînement guidé', test:s => (s.train || 0) >= 1 },
  { id:'m10', icon:'🎮', name:'Habitué', desc:'Jouer 10 combats', test:s => s.matches >= 10 },
  { id:'h1', icon:'⏱️', name:'Une heure de jeu', desc:'Cumuler 1 h de combat', test:s => s.playMs >= 3600000 },
  { id:'classic', icon:'🎖️', name:'Mode Classic', desc:'Terminer les 6 combats du mode Classic', test:s => (s.classic || 0) >= 1 },
  { id:'boss4', icon:'💀', name:'Tueur de boss', desc:'Terminer le Boss Rush', test:s => (s.bossrush || 0) >= 1 },
  { id:'star1', icon:'🌟', name:'All-Stars', desc:'Terminer le mode All-Stars', test:s => (s.allstar || 0) >= 1 },
  { id:'mstreak5', icon:'🔥', name:'Maîtrise', desc:'Gagner 5 combats d\'affilée avec le même Pokémon', test:s => s.mastery && s.mastery.best >= 5 },
  { id:'rich', icon:'🪙', name:'Acheteur', desc:'Débloquer un Pokémon avec des pièces', test:s => Object.keys(s.roster || {}).length >= 1 },
  { id:'tech10', icon:'💫', name:'Rattrapage', desc:'Faire 10 techs au sol', test:s => (s.techs || 0) >= 10 },
  { id:'parry10', icon:'✨', name:'Parade parfaite', desc:'Réussir 10 parades parfaites', test:s => (s.parries || 0) >= 10 },
  { id:'medal1', icon:'🏅', name:'Première médaille', desc:'Réussir un événement à objectif', test:s => (s.medals || 0) >= 1 },
  { id:'medal10', icon:'🎖️', name:'Décoré', desc:'Gagner 10 médailles d\'événements', test:s => (s.medals || 0) >= 10 },
];
function toast(msg, label, fn) {
  let el = document.getElementById('toast'); if (!el) { el = h('div', { id:'toast' }); document.body.appendChild(el); }
  const t = h('div', { class:'toastmsg' + (fn ? ' act' : '') }, msg, fn ? h('button', { class:'btn', onclick() { t.remove(); fn(); } }, label || 'OK') : null); el.appendChild(t); while (el.children.length > 4) el.firstChild.remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 500); }, fn ? 14000 : 3600);
}
function checkAchv() {
  for (const a of ACHV) if (!STATS.achv[a.id] && a.test(STATS)) { STATS.achv[a.id] = Date.now(); toast('🏆 Succès débloqué : ' + a.icon + ' ' + a.name); sfx('item'); saveStats(); addXp(40); }
  weeklyCheck();
}
function stat(k, n) { if (GUEST) return; STATS[k] = (STATS[k] || 0) + (n === undefined ? 1 : n); seasonXp(k, n === undefined ? 1 : n); checkAchv(); }
const localHuman = f => !!f && f.kind === 'human' && G.net !== 'guest';
function statKo(v) {
  if (GUEST) return;
  if (localHuman(v)) STATS.deaths++;
  const k = G.fighters[v.lastHit]; if (k && k !== v && localHuman(k)) { stat('kos'); charStat(k.ch.id).k++; }
}
const statUlt = f => { if (localHuman(f)) stat('ults'); };
const statEvo = f => { if (localHuman(f)) stat('evos'); };
const statLedge = f => { if (localHuman(f)) stat('ledges'); };
const statBall = f => { if (localHuman(f)) stat('balls'); };
const statTech = (f, k) => { if (localHuman(f)) stat(k || 'techs'); };
const charStat = id => STATS.byChar[id] = STATS.byChar[id] || { m:0, w:0, k:0 };
function statMatchStart(cfg) {
  if (GUEST) return;
  for (const f of G.fighters) if (localHuman(f) && !f.hidden) { STATS.used[f.ch.id] = (STATS.used[f.ch.id] || 0) + 1; charStat(f.ch.id).m++; }
  if (cfg.mode === 'host') stat('online'); else checkAchv();
  saveStats();
}
function statMatchEnd() {
  if (GUEST) return;
  stat('matches'); if (G.horde) { saveStats(); return; }
  const w = G.fighters[G.winner];
  const won = G.teamMode && G.winTeam >= 0 ? G.fighters.some(f => localHuman(f) && f.team === G.winTeam) : localHuman(w);
  if (won) { stat('wins'); if (w && w.shiny && localHuman(w)) stat('shinyWins'); if (G.teamMode) stat('team'); }
  const mch = won && w && localHuman(w) ? w.ch.id : null;
  if (mch) addMastery(mch); else if (!won) breakMastery();
  if (G.cfg.mode === 'host' && ACC.token) { try { accFetch('POST', '/api/profile-stats', { eloDelta: won ? 25 : -20, mastery: mch && STATS.mastery ? { char: mch, best: STATS.mastery.best || 0 } : null }).catch(() => {}); } catch (e) { /* hors ligne */ } }
  if (won) for (const f of G.fighters) if (localHuman(f) && !f.hidden && (!G.teamMode ? f === w : (G.winTeam >= 0 && f.team === G.winTeam))) charStat(f.ch.id).w++;
  saveStats();
}
function statTick(dt) {
  if (G.scene === 'fight' && !G.paused) { STATS.playMs += dt * 1000; statAcc += dt; if (statAcc > 15) { statAcc = 0; saveStats(); checkAchv(); } }
}
function showProfile() {
  const fmt = ms => { const m = Math.floor(ms / 60000); return Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); };
  const fav = Object.entries(STATS.used).sort((a, b) => b[1] - a[1])[0], fch = fav ? CHARS[CHAR_BY_ID[fav[0]]] : null;
  const card = (l, v) => h('div', { class:'stat' }, h('div', { class:'sv' }, String(v)), h('div', { class:'sl' }, l));
  const unlocked = ACHV.filter(a => STATS.achv[a.id]).length;
  show(false, h('div', { class:'title sm' }, '👤 Profil & succès'),
    h('div', { class:'panel' }, h('div', { class:'stats' },
      card('Combats', STATS.matches), card('Victoires', STATS.wins + (STATS.matches ? ' (' + Math.round(100 * STATS.wins / STATS.matches) + ' %)' : '')), card('K.O. infligés', STATS.kos), card('Vies perdues', STATS.deaths),
      card('Ultimes', STATS.ults), card('Évolutions', STATS.evos), card('Temps de jeu', fmt(STATS.playMs)), card('Record Survie', 'vague ' + STATS.hordeBest),
      card('Arcades terminées', STATS.arcade), card('Tournois gagnés', STATS.tour), card('Défis du jour', STATS.daily), card('Pokémon utilisés', Object.keys(STATS.used).length),
      card('Techs au sol', STATS.techs || 0), card('Parades parfaites', STATS.parries || 0), card('Classic terminés', STATS.classic || 0), card('Boss Rush terminés', STATS.bossrush || 0), card('All-Stars terminés', STATS.allstar || 0), card('Pièces 🪙', STATS.coins || 0), card('Elo 🎯', STATS.elo || 1000), card('Médailles 🏅', STATS.medals || 0), card('Événements réussis', STATS.events || 0)),
      h('div', { class:'sub' }, '📊 Statistiques par Pokémon (vos combats)'),
      h('div', { class:'panel txt' }, ...Object.entries(STATS.byChar).filter(([id]) => CHAR_BY_ID[id] !== undefined).sort((a, b) => b[1].m - a[1].m).slice(0, 8).map(([id, b]) => h('div', null, h('b', null, CHARS[CHAR_BY_ID[id]].name), ' — ' + b.m + ' combat' + (b.m > 1 ? 's' : '') + ' · ' + (b.m ? Math.round(100 * b.w / b.m) : 0) + ' % de victoires · ' + b.k + ' K.O.')), Object.keys(STATS.byChar).length ? null : h('div', { class:'hint' }, 'Jouez un combat pour remplir ce tableau.')),
      fch ? h('div', { class:'favrow' }, portraitEl(fch, false, 'sp'), h('div', null, h('b', null, 'Pokémon favori : ' + fch.name), h('div', { class:'hint' }, fav[1] + ' combats'))) : null),
    h('div', { class:'sub' }, '🏆 Succès : ' + unlocked + ' / ' + ACHV.length),
    h('div', { class:'achgrid' }, ACHV.map(a => h('div', { class:'ach' + (STATS.achv[a.id] ? ' on' : '') }, h('div', { class:'ai' }, STATS.achv[a.id] ? a.icon : '🔒'), h('div', null, h('b', null, a.name), h('div', { class:'hint' }, a.desc))))),
    h('div', { class:'row' }, btn('← Menu', showMenu, 'big'), btn('Réinitialiser le profil', () => { if (confirm('Effacer toutes les statistiques et tous les succès ?')) { try { localStorage.removeItem(STATS_KEY); } catch (e) { /* ignoré */ } STATS = loadStats(); showProfile(); } }, 'small')));
}

// ================================================================ MODE SURVIE (vagues infinies)
const HORDE_BOSSES = ['0150', '0384', '0249', '0250', '0151', '0383', '0382', '0483', '0484', '0487', '0491', '0493'];
function updateHorde() {
  const H = G.horde; if (!H || G.winner >= 0) return;
  for (const f of G.fighters) if (f.boss && f.stocks > 0 && f.state !== 'dead') bossTick(f, DT);
  const alive = G.fighters.filter(f => f.team === 1 && !f.hidden && f.stocks > 0);
  if (H.state === 'prep') { H.t -= DT; if (H.t <= 0) spawnWave(); }
  else if (H.state === 'fight' && alive.length === 0) { H.state = 'prep'; H.t = 3.4; waveClear(); }
}
function spawnWave() {
  const H = G.horde, w = ++H.wave, boss = w % 10 === 0;
  const base = H.diff === 'easy' ? 1 : H.diff === 'hard' ? 4 : 2, lvl = clampN(Math.round(base + w * .55 + (boss ? 1 : 0)), 1, 9);
  const enemies = G.fighters.filter(f => f.team === 1), H0 = G.fighters.filter(f => f.team === 0 && !f.hidden).length;
  const count = Math.min(enemies.length, (boss ? (w >= 20 ? 3 : 1) : Math.min(4, 1 + Math.floor((w - 1) / 2.5))) + Math.floor((H0 - 1) / 2));
  for (let j = 0; j < enemies.length; j++) {
    const old = enemies[j], idx = old.idx;
    if (j >= count) { old.hidden = true; old.stocks = 0; old.state = 'dead'; old.dead = 1e9; if (G.net === 'host') netEvents.push(['wv', idx, 0, 0, 1, 0]); continue; }
    const isBoss = boss && j === 0;
    const ci = isBoss ? CHAR_BY_ID[HORDE_BOSSES[Math.floor(Math.random() * HORDE_BOSSES.length)]] : randomForm();
    const shiny = Math.random() < .06; void loadSprites(CHARS[ci], shiny);
    const sx = (j % 2 ? 1 : -1) * (360 + j * 50);
    const nf = makeFighter(idx, CHARS[ci], 'cpu', isBoss ? 9 : lvl, spriteOf(CHARS[ci], shiny), sx, G.stage.rY, isBoss ? 3 + (H0 > 2 ? 1 : 0) : 1);
    nf.team = 1; nf.shiny = shiny; nf.state = 'spawn'; nf.inv = 1.6; nf.dmgM = (isBoss ? 1.25 : Math.min(1.4, 1 + w * .012)) + .05 * (H0 - 1);
    if (isBoss) { nf.giant = 1e9; nf.maxStocks = 3; nf.boss = true; nf.phase = 1; nf.bt = 6; }
    G.fighters[idx] = nf;
    if (G.net === 'host') netEvents.push(['wv', idx, refOf(ci), shiny ? 1 : 0, 0, isBoss ? 1 : 0]);
  }
  H.state = 'fight';
  G.banner = { t:2.6, text:boss ? '⚠️ BOSS — VAGUE ' + w : 'VAGUE ' + w, sub:boss ? 'Un adversaire légendaire approche…' : count + ' ennemi' + (count > 1 ? 's' : '') + ' · niveau ' + lvl };
  if (G.net === 'host') netEvents.push(['bn', G.banner.text, G.banner.sub]);
  sfx(boss ? 'ult' : 'item');
}
function waveClear() {
  const H = G.horde; H.score += 250 * H.wave;
  for (const f of G.fighters) if (f.team === 0 && f.stocks > 0) { f.pct = Math.max(0, f.pct - 35); chargeBar(f, 25); f.status = null; }
  if (H.wave % 5 === 0) G.items.push({ x:0, y:G.stage.bounds.t + 200, vy:0, type:'heart', life:25, landed:false, plat:null });
  const revived = [];
  for (const f of G.fighters) if (f.team === 0 && !f.hidden && f.stocks <= 0) { f.stocks = 1; f.dead = .5; f.pct = 0; f.state = 'dead'; f.ult = 0; revived.push(f.ch.name); }
  G.banner = { t:2.6, text:'VAGUE ' + H.wave + ' TERMINÉE !', sub:'+' + (250 * H.wave) + ' points · soin de 35 %' + (revived.length ? ' · 🔄 ' + revived.join(', ') + ' revient' : '') }; sfx('item');
  if (G.net === 'host') netEvents.push(['bn', G.banner.text, G.banner.sub]);
}
function hordeKo(f) {
  const H = G.horde;
  if (f.team === 1) { H.kills++; H.score += 100 + (f.lvl || 3) * 20; return; }
  if (!G.fighters.some(x => x.team === 0 && x.stocks > 0) && G.winner < 0) { G.winner = Math.max(0, G.fighters.findIndex(x => x.team === 1)); G.endT = 1.6; }
}
function hordeEnd() {
  const H = G.horde, best = Math.max(STATS.hordeBest || 0, H.wave), record = H.wave > (STATS.hordeBest || 0);
  STATS.hordeBest = best; seasonNote('horde', H.wave); checkAchv(); saveStats();
  const online = G.cfg.mode === 'host';
  if (online) NET.broadcast({ t:'hend', wave:H.wave, score:H.score, kills:H.kills });
  endOverlay('☠️ Fin de la Survie', 'Vague atteinte : ' + H.wave + ' · Score : ' + H.score + ' · K.O. : ' + H.kills + (record ? ' — NOUVEAU RECORD !' : ' · Record : vague ' + best),
    btn('Rejouer', () => launchMatch(G.cfg), 'big'), ...(online ? [btn('Retour au salon', () => { NET.broadcast({ t:'lobbyback' }); lobbySend(); showSelect(); })] : []), btn('Menu principal', showMenu));
}

// ================================================================ ARCADE ENRICHIE : parcours, pièces, boutique
const BOSSES = ['0150', '0384', '0249', '0250', '0151'];
const arcadeLvl = (n, diff, boss) => clampN((diff === 'easy' ? 1 : diff === 'hard' ? 5 : 3) + Math.round((n - 1) * .8) + (boss ? 1 : 0), 1, 9);
const SHOP = [
  { id:'dmg',   icon:'🗡️', name:'Griffes aiguisées', desc:'+8 % de dégâts', price:90,  fn:A => { A.dmgM *= 1.08; } },
  { id:'spd',   icon:'👟', name:'Bottes légères',    desc:'+6 % de vitesse', price:80,  fn:A => { A.spdM *= 1.06; } },
  { id:'life',  icon:'💖', name:'Cœur de combattant',desc:'+1 vie par combat (max 5)', price:140, fn:A => { A.stocks = Math.min(5, A.stocks + 1); } },
  { id:'smash', icon:'🔮', name:'Cristal Smash',     desc:'Départ avec +30 % de jauge Smash', price:100, fn:A => { A.smash = Math.min(100, A.smash + 30); } },
  { id:'bomb',  icon:'💣', name:'Bombe de poche',    desc:'Chaque combat commence avec une bombe', price:70, fn:A => { A.startItem = 'bomb'; } },
  { id:'evo',   icon:'🪨', name:'Pierre d\'évolution',desc:'Évolution en combat plus précoce (−20 %)', price:120, fn:A => { A.evoShift = Math.min(40, A.evoShift + 20); } },
];
function startArcade(ci, diff, shiny) {
  G.arcade = { n:1, total:8, score:0, ci, cs:!!shiny, diff, coins:0, dmgM:1, spdM:1, stocks:3, smash:0, startItem:null, evoShift:0, kos:0, shopDone:false, restDone:false, nextSmash:0, bonusStock:0, elite:false, offers:null, t0:Date.now() };
  arcadeRoute();
}
function arcadeBar() { const A = G.arcade; return h('div', { class:'sub' }, '🪙 ' + A.coins + ' pièces · Score ' + A.score + ' · Vies ' + A.stocks + ' · Dégâts ×' + A.dmgM.toFixed(2)); }
function arcadeRoute() {
  const A = G.arcade, boss = A.n === A.total;
  if (boss) { A.elite = false; arcadeIntro(); return; }
  const card = (icon, t, d, fn) => h('button', { class:'route', onclick() { sfx('ui'); fn(); } }, h('div', { class:'ri' }, icon), h('b', null, t), h('div', { class:'hint' }, d));
  const opts = [card('⚔️', 'Combat', 'Un adversaire de niveau normal.', () => { A.elite = false; A.shopDone = A.restDone = false; arcadeIntro(); }),
    card('🔥', 'Combat élite', 'Niveau +2, objets fréquents, pièces doublées.', () => { A.elite = true; A.shopDone = A.restDone = false; arcadeIntro(); })];
  if (!A.shopDone) opts.push(card('🛒', 'Boutique', 'Améliorations (' + A.coins + ' 🪙).', arcadeShop));
  if (!A.restDone) opts.push(card('⛺', 'Camp', '+1 vie et 50 % de Smash pour le prochain combat.', () => { A.restDone = true; A.bonusStock = 1; A.nextSmash = 50; toast('⛺ Repos : +1 vie et 50 % de Smash au prochain combat'); arcadeRoute(); }));
  show(false, h('div', { class:'title sm' }, 'Étape ' + A.n + ' / ' + A.total + ' — choisissez votre route'), arcadeBar(), h('div', { class:'routes' }, opts), btn('Abandonner', showMenu, 'small'));
}
function arcadeShop() {
  const A = G.arcade, offers = A.offers || (A.offers = SHOP.slice().sort(() => Math.random() - .5).slice(0, 3).map(o => Object.assign({}, o)));
  const buy = o => { if (A.coins < o.price || o.sold) return; A.coins -= o.price; o.fn(A); o.sold = true; sfx('item'); arcadeShop(); };
  show(false, h('div', { class:'title sm' }, '🛒 Boutique'), arcadeBar(),
    h('div', { class:'routes' }, offers.map(o => h('button', { class:'route' + (o.sold ? ' sold' : ''), onclick() { buy(o); } }, h('div', { class:'ri' }, o.icon), h('b', null, o.name), h('div', { class:'hint' }, o.desc), h('div', { class:'price' }, o.sold ? 'Acheté ✔' : o.price + ' 🪙 ' + (A.coins < o.price ? '(trop cher)' : ''))))),
    btn('Quitter la boutique', () => { A.shopDone = true; A.offers = null; arcadeRoute(); }, 'big'));
}
function arcadeIntro() {
  const A = G.arcade, boss = A.n === A.total;
  if (boss) { const bs = BOSSES.map(id => CHAR_BY_ID[id]).filter(i => i !== A.ci); A.opp = bs[Math.floor(Math.random() * bs.length)]; }
  else { do { A.opp = randomForm(); } while (A.opp === A.ci); }
  A.os = Math.random() < .06; A.lvl = clampN(arcadeLvl(A.n, A.diff, boss) + (A.elite ? 2 : 0), 1, 9);
  const oc = CHARS[A.opp];
  show(false, h('div', { class:'title sm' }, boss ? 'COMBAT FINAL' : (A.elite ? '🔥 Combat élite — ' : 'Combat ') + A.n + ' / ' + A.total), arcadeBar(),
    h('div', { class:'versus' }, h('div', null, portraitEl(CHARS[A.ci], A.cs, 'sp'), h('div', null, CHARS[A.ci].name + (A.cs ? ' ✨' : ''))), h('div', { class:'vs' }, 'VS'),
      h('div', null, portraitEl(oc, A.os, 'sp'), h('div', null, oc.name + (A.os ? ' ✨' : '') + ' (CPU ' + A.lvl + ')'))),
    btn('Combattre !', () => {
      const stocks = A.stocks + A.bonusStock;
      launchMatch({ fighters:[{ char:A.ci, shiny:A.cs, kind:'human', slot:0, stocks, dmgM:A.dmgM, spdM:A.spdM, evoShift:A.evoShift, smash:A.smash + A.nextSmash, startItem:A.startItem },
        { char:A.opp, shiny:A.os, kind:'cpu', lvl:A.lvl, slot:1, stocks:boss ? 3 : (A.n < 4 ? 2 : 3), big:boss }], stage:-1, stocks:3, mode:'arcade', itemsOverride:A.elite ? 'frequent' : null });
      A.bonusStock = 0; A.nextSmash = 0;
    }, 'big go'), btn('Abandonner', showMenu));
}
function arcadeEnd(won) {
  const A = G.arcade, p = G.fighters[0], secs = Math.round(G.time);
  if (won) {
    const gain = Math.max(200, 1000 + 400 * p.stocks + Math.max(0, 600 - secs * 5) - Math.round(p.pct)), coins = 40 + (A.elite ? 40 : 0) + p.stocks * 10 + (A.n === A.total ? 150 : 0);
    A.score += gain; A.coins += coins; A.shopDone = A.restDone = false; A.offers = null; addWallet(coins);
    if (A.n >= A.total) {
      stat('arcade'); if (A.diff === 'hard') stat('arcadeHard');
      endOverlay('🏆 Arcade terminée !', 'Score final : ' + A.score + ' — ' + A.total + ' victoires d\'affilée avec ' + CHARS[A.ci].name + ' !', btn('Rejouer', () => startArcade(A.ci, A.diff, A.cs), 'big'), btn('Menu principal', showMenu));
    } else endOverlay('Victoire !', '+' + gain + ' points · +' + coins + ' 🪙 · Score : ' + A.score, btn('Continuer', () => { A.n++; arcadeRoute(); }, 'big'), btn('Abandonner', showMenu));
  } else endOverlay('Défaite…', 'Votre série s\'arrête à l\'étape ' + A.n + '/' + A.total + ' · Score : ' + A.score + ' · ' + A.coins + ' 🪙', btn('Réessayer depuis le début', () => startArcade(A.ci, A.diff, A.cs), 'big'), btn('Menu principal', showMenu));
}

// ================================================================ DÉFI DU JOUR
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const DAILY_RULES = [
  { id:'noshield', text:'🚫 Sans bouclier' }, { id:'nospecial', text:'🚫 Sans attaques spéciales' }, { id:'onelife', text:'💀 Une seule vie chacun' },
  { id:'giantfoe', text:'🍄 Adversaire géant' }, { id:'handicap', text:'🩸 Vous démarrez à 80 % de dégâts' }, { id:'items', text:'🎁 Objets très fréquents' }, { id:'fusion', text:'🧬 Pokémon fusionné imposé' },
];
function dailyConfig(ds) {
  const r = mulberry(hashStr('pokesmash' + ds)), pick = a => a[Math.floor(r() * a.length)];
  const pop = Object.keys(SIG_ULT), finals = FAMILIES.map(f => f[f.length - 1][0]), rule = pick(DAILY_RULES);
  let pc = CHAR_BY_ID[pick(pop)];
  if (rule.id === 'fusion') pc = makeCustom(pick(pop), pick(pop), pick(pop), 'Chimère du jour');
  let oc; do { oc = CHAR_BY_ID[pick(finals)]; } while (oc === pc);
  return { ds, rule, pc, oc, lvl:4 + Math.floor(r() * 5), stage:Math.floor(r() * STAGES.length) };
}
function dailyStore() { try { return JSON.parse(localStorage.getItem('pokesmash.daily') || '{"e":[]}'); } catch (e) { return { e:[] }; } }
function showDaily() {
  const D = dailyConfig(todayStr()), st = dailyStore(), today = st.e.filter(x => x.date === D.ds), best = today.reduce((m, x) => Math.max(m, x.score), 0);
  const top = st.e.filter(x => x.win).sort((a, b) => b.score - a.score).slice(0, 5);
  show(false, h('div', { class:'title sm' }, '📅 Défi du jour — ' + D.ds),
    h('div', { class:'panel txt' }, h('p', null, h('b', null, 'Règle : '), D.rule.text), h('p', null, 'Votre Pokémon : ' + CHARS[D.pc].name + ' · Adversaire : ' + CHARS[D.oc].name + ' (CPU ' + D.lvl + ') · Décor : ' + STAGES[D.stage].name),
      h('div', { class:'versus' }, h('div', null, portraitEl(CHARS[D.pc], false, 'sp')), h('div', { class:'vs' }, 'VS'), h('div', null, portraitEl(CHARS[D.oc], false, 'sp'))),
      h('p', null, 'Meilleur score du jour : ' + (best || '—') + ' · Tentatives : ' + today.length), h('p', null, h('b', null, 'Classement local : '), top.length ? top.map((x, i) => (i + 1) + '. ' + x.score + ' pts (' + x.date + ')').join('  ·  ') : 'aucune victoire enregistrée')),
    h('div', { class:'row' }, btn('← Menu', showMenu), btn('Lancer le défi !', () => startDaily(D), 'big go')));
}
function startDaily(D) {
  const r = D.rule.id, one = r === 'onelife';
  launchMatch({ mode:'daily', daily:D, stage:D.stage, stocks:one ? 1 : 2, itemsOverride:r === 'items' ? 'frequent' : null,
    fighters:[{ char:D.pc, kind:'human', slot:0, noShield:r === 'noshield', noSpecial:r === 'nospecial', pct:r === 'handicap' ? 80 : 0, stocks:one ? 1 : 2 },
              { char:D.oc, kind:'cpu', lvl:D.lvl, slot:1, giant:r === 'giantfoe' ? 1e9 : 0, stocks:one ? 1 : 2 }] });
}
function dailyEnd() {
  const D = G.cfg.daily, win = G.winner === 0, p = G.fighters[0];
  const score = win ? Math.max(0, p.stocks * 300 + Math.max(0, 1200 - Math.round(G.time) * 8) - Math.round(p.pct) + 200) : 0;
  const st = dailyStore(), first = win && !st.e.some(x => x.date === D.ds && x.win);
  st.e.push({ date:D.ds, score, win, time:Math.round(G.time) }); st.e = st.e.slice(-60);
  try { localStorage.setItem('pokesmash.daily', JSON.stringify(st)); } catch (e) { /* ignoré */ }
  accDirty();
  if (first) stat('daily');
  const top = st.e.filter(x => x.win).sort((a, b) => b.score - a.score).slice(0, 5);
  endOverlay(win ? '🏆 Défi réussi !' : 'Défi raté…', (win ? 'Score : ' + score + ' · ' : '') + 'Règle : ' + D.rule.text + (top.length ? ' · Meilleurs : ' + top.map(x => x.score).join(', ') : ''), btn('Réessayer', () => startDaily(D), 'big'), btn('Menu principal', showMenu));
}

// ================================================================ TOURNOI (4 / 8 / 16 participants, local ou en ligne)
let TOUR = null;
const shuffleArr = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cpuPart = lvl => ({ name:'CPU', kind:'cpu', char:randomForm(), shiny:Math.random() < .08, lvl:clampN((lvl || SET.game.cpu) + Math.floor(Math.random() * 3) - 1, 1, 9) });
function tourStart(parts, size, stage, stocks, online) {
  const P = shuffleArr(parts.slice()); while (P.length < size) P.push(cpuPart());
  const rounds = [Array.from({ length:size / 2 }, (_, i) => ({ a:P[2 * i], b:P[2 * i + 1], w:null }))];
  for (let n = size / 4; n >= 1; n /= 2) rounds.push(Array.from({ length:n }, () => ({ a:null, b:null, w:null })));
  TOUR = { size, rounds, stage, stocks:stocks || 2, online:!!online, cur:null, champion:null, statDone:false };
  tourAfter();
}
function tourFill() {
  for (let r = 0; r < TOUR.rounds.length - 1; r++) TOUR.rounds[r].forEach((M, i) => { if (M.w) { const nx = TOUR.rounds[r + 1][i >> 1]; if (i % 2 === 0) nx.a = M.w; else nx.b = M.w; } });
  const fin = TOUR.rounds[TOUR.rounds.length - 1][0]; if (fin.w) TOUR.champion = fin.w;
}
function tourNext() { for (let r = 0; r < TOUR.rounds.length; r++) for (let m = 0; m < TOUR.rounds[r].length; m++) { const M = TOUR.rounds[r][m]; if (M.a && M.b && !M.w) return [r, m]; } return null; }
const partAlive = p => p.kind !== 'remote' || NET.conns.some(c => c === p.conn);
const partHuman = p => p && (p.kind === 'human' || (p.kind === 'remote' && partAlive(p)));
function fcOf(p, forceCpu) {
  const human = !forceCpu && p.kind === 'human', remote = !forceCpu && p.kind === 'remote' && partAlive(p);
  return { char:p.char, shiny:!!p.shiny, kind:human ? 'human' : remote ? 'remote' : 'cpu', lvl:p.lvl || 5, slot:p.slot, conn:remote ? p.conn : null, team:0 };
}
function simMatch(M) {                                   // CPU contre CPU : combat simulé instantanément
  const saved = { i:SET.game.items, e:SET.game.evo, s:SET.game.smash }; SET.game.items = 'off'; SET.game.evo = 'off'; SET.game.smash = 'bar';
  const si = TOUR.stage >= 0 ? TOUR.stage : Math.floor(Math.random() * STAGES.length), wasNet = G.net;
  setupMatch({ fighters:[fcOf(M.a, true), fcOf(M.b, true)], stocks:TOUR.stocks, mode:'versus' }, si, [{ anims:{}, ok:false }, { anims:{}, ok:false }]);
  G.onEnd = null; G.cd = 0; G.net = null; let n = 0; while (G.winner < 0 && n < 22000) { stepGame(); n++; }
  const idx = G.winner >= 0 ? G.winner : (G.fighters[0].stocks >= G.fighters[1].stocks ? 0 : 1);
  M.w = idx === 1 ? M.b : M.a; Object.assign(SET.game, { items:saved.i, evo:saved.e, smash:saved.s }); G.scene = 'menu'; G.net = wasNet; G.winner = -1;
}
function tourPlay(pos) {
  const M = TOUR.rounds[pos[0]][pos[1]]; TOUR.cur = pos;
  launchMatch({ fighters:[fcOf(M.a), fcOf(M.b)], stage:TOUR.stage, stocks:TOUR.stocks, mode:TOUR.online ? 'host' : 'versus', tour:true });
}
function tourMatchDone() { const M = TOUR.rounds[TOUR.cur[0]][TOUR.cur[1]]; M.w = G.winner === 1 ? M.b : M.a; tourAfter(); }
function tourAfter() {
  tourFill();
  if (TOUR.champion && !TOUR.statDone) { TOUR.statDone = true; if (TOUR.champion.kind === 'human') stat('tour'); }
  if (TOUR.online) NET.broadcast({ t:'bracket', d:tourPublic() });
  showBracket();
}
function tourPublic() {
  const pp = p => p ? { n:p.name, c:refOf(p.char), s:!!p.shiny, k:p.kind } : null;
  return { size:TOUR.size, cur:TOUR.champion ? null : tourNext(), champ:TOUR.champion ? pp(TOUR.champion) : null,
    rounds:TOUR.rounds.map(R => R.map(M => ({ a:pp(M.a), b:pp(M.b), w:M.w ? (M.w === M.a ? 0 : 1) : null }))) };
}
function bracketView(rounds, cur, champ, getP) {
  const cols = rounds.map((R, ri) => h('div', { class:'bcol' }, h('div', { class:'bt' }, ri === rounds.length - 1 ? 'Finale' : ri === rounds.length - 2 && rounds.length > 2 ? 'Demi-finales' : 'Tour ' + (ri + 1)),
    R.map((M, mi) => h('div', { class:'bmatch' + (cur && cur[0] === ri && cur[1] === mi ? ' cur' : '') }, [0, 1].map(side => {
      const p = getP(M, side), win = M.w === side || (M.w && typeof M.w === 'object' && M.w === (side === 0 ? M.a : M.b));
      return h('div', { class:'bside' + (win ? ' win' : (M.w !== null && M.w !== undefined ? ' lose' : '')) }, p ? [portraitEl(CHARS[p.char], p.shiny, 'bp'), h('span', null, p.name + ' · ' + CHARS[p.char].name)] : h('span', { class:'hint' }, 'à venir'));
    })))));
  return h('div', { class:'bracket' }, cols, champ ? h('div', { class:'bcol' }, h('div', { class:'bt' }, '🏆 Champion'), h('div', { class:'bmatch cur' }, h('div', { class:'bside win' }, portraitEl(CHARS[champ.char], champ.shiny, 'bp'), h('span', null, champ.name + ' · ' + CHARS[champ.char].name)))) : null);
}
function showBracket() {
  G.scene = 'menu';
  const nx = TOUR.champion ? null : tourNext(), view = bracketView(TOUR.rounds, nx, TOUR.champion, (M, s) => s === 0 ? M.a : M.b), btns = [];
  const quit = () => { if (TOUR.online) { NET.broadcast({ t:'lobbyback' }); lobbySend(); } TOUR = null; showMenu(); };
  if (TOUR.champion) btns.push(btn('Menu principal', quit, 'big go'));
  else {
    const M = TOUR.rounds[nx[0]][nx[1]];
    if (partHuman(M.a) || partHuman(M.b)) btns.push(btn('▶ Jouer : ' + M.a.name + ' contre ' + M.b.name, () => tourPlay(nx), 'big go'));
    else btns.push(btn('⏩ Simuler les matchs de CPU', () => { let n; while ((n = tourNext()) && !(partHuman(TOUR.rounds[n[0]][n[1]].a) || partHuman(TOUR.rounds[n[0]][n[1]].b))) { simMatch(TOUR.rounds[n[0]][n[1]]); tourFill(); } tourAfter(); }, 'big go'));
    btns.push(btn('Abandonner le tournoi', quit, 'small'));
  }
  show(false, h('div', { class:'title sm' }, TOUR.champion ? '🏆 ' + TOUR.champion.name + ' remporte le tournoi !' : 'Tournoi à ' + TOUR.size), view, h('div', { class:'row' }, btns));
}
function showBracketRO(d) {
  G.scene = 'menu';
  const getP = (M, s) => { const p = s === 0 ? M.a : M.b; return p ? { name:p.n, char:idxOf(p.c), shiny:p.s } : null; };
  const champ = d.champ ? { name:d.champ.n, char:idxOf(d.champ.c), shiny:d.champ.s } : null;
  show(false, h('div', { class:'title sm' }, champ ? '🏆 ' + champ.name + ' remporte le tournoi !' : 'Tournoi à ' + d.size), bracketView(d.rounds, d.cur, champ, getP), h('div', { class:'sub' }, 'L\'hôte lance le prochain match…'), btn('Quitter', showMenu, 'small'));
}


// ================================================================ ÉVÉNEMENTS À OBJECTIFS ET MÉDAILLES (rotation infinie)
const EV_TPL = [
  { id:'kos', icon:'💥', name:'Broyeur', make(t, r) { const n = 2 + Math.min(4, t), lvl = clampN(3 + t + Math.floor(r * 2), 1, 9);
    return { desc:'Mettre ' + n + ' K.O. en un combat.', cfg:{ stocks:3, fighters:[{ kind:'human', slot:0, stocks:3 }, { kind:'cpu', slot:1, lvl, stocks:3 }] },
      check:(e, i) => ({ ok:e.kos >= n, txt:e.kos + ' / ' + n + ' K.O.' }) }; } },
  { id:'time', icon:'⏱️', name:'Éclair', make(t, r) { const s = Math.max(14, 32 - t * 3 - Math.floor(r * 4)), lvl = clampN(2 + t, 1, 9);
    return { desc:'Gagner en moins de ' + s + ' s.', cfg:{ stocks:2, fighters:[{ kind:'human', slot:0, stocks:2 }, { kind:'cpu', slot:1, lvl, stocks:2 }] },
      check:(e, i) => ({ ok:i.won && i.time <= s, txt:Math.round(i.time) + ' s / ' + s + ' s' + (i.won ? '' : ' · il faut gagner') }) }; } },
  { id:'flawless', icon:'🛡️', name:'Sans faute', make(t, r) { const lvl = clampN(3 + t + Math.floor(r * 2), 1, 9);
    return { desc:'Gagner sans perdre une seule vie.', cfg:{ stocks:2, fighters:[{ kind:'human', slot:0, stocks:2 }, { kind:'cpu', slot:1, lvl, stocks:2 }] },
      check:(e, i) => ({ ok:i.won && e.deaths === 0, txt:i.won ? (e.deaths === 0 ? '0 vie perdue' : e.deaths + ' vie(s) perdue(s)') : 'il faut gagner' }) }; } },
  { id:'dmg', icon:'💢', name:'Gros dégâts', make(t, r) { const d = 120 + 50 * t + Math.floor(r * 30), lvl = clampN(3 + Math.floor(t / 2), 1, 9);
    return { desc:'Infliger ' + d + ' % de dégâts en un combat.', cfg:{ stocks:3, fighters:[{ kind:'human', slot:0, stocks:3 }, { kind:'cpu', slot:1, lvl, stocks:3 }] },
      check:(e, i) => ({ ok:e.dmg >= d, txt:Math.round(e.dmg) + ' / ' + d + ' % infligés' }) }; } },
  { id:'combo', icon:'🥊', name:'Enchaînement', make(t, r) { const c = 2 + Math.min(4, Math.floor(t / 2)), lvl = clampN(3 + Math.floor(t / 2), 1, 9);
    return { desc:'Réussir un combo de ' + c + ' coups de suite.', cfg:{ stocks:3, fighters:[{ kind:'human', slot:0, stocks:3 }, { kind:'cpu', slot:1, lvl, stocks:3 }] },
      check:(e, i) => ({ ok:e.comboBest >= c, txt:'meilleur combo : x' + (e.comboBest || 0) + ' / x' + c }) }; } },
  { id:'airs', icon:'🕊️', name:'Roi du ciel', make(t, r) { const n = 4 + 2 * t;
    return { desc:'Placer ' + n + ' attaques aériennes.', cfg:{ stocks:3, fighters:[{ kind:'human', slot:0, stocks:3 }, { kind:'cpu', slot:1, lvl:4, stocks:3 }] },
      check:(e, i) => ({ ok:e.airs >= n, txt:e.airs + ' / ' + n + ' attaques aériennes' }) }; } },
  { id:'specs', icon:'✨', name:'As des spéciaux', make(t, r) { const n = 4 + 2 * t;
    return { desc:'Placer ' + n + ' attaques spéciales.', cfg:{ stocks:3, fighters:[{ kind:'human', slot:0, stocks:3 }, { kind:'cpu', slot:1, lvl:4, stocks:3 }] },
      check:(e, i) => ({ ok:e.specs >= n, txt:e.specs + ' / ' + n + ' attaques spéciales' }) }; } },
  { id:'parry', icon:'🪞', name:'Parade parfaite', make(t, r) { const n = 1 + Math.min(3, Math.floor(t / 2));
    return { desc:'Réussir ' + n + ' parade' + (n > 1 ? 's' : '') + ' parfaite' + (n > 1 ? 's' : '') + ' (bouclier ouvert juste avant le coup).', cfg:{ stocks:3, fighters:[{ kind:'human', slot:0, stocks:3 }, { kind:'cpu', slot:1, lvl:4, stocks:3 }] },
      check:(e, i) => ({ ok:e.parries >= n, txt:e.parries + ' / ' + n + ' parade' + (n > 1 ? 's' : '') }) }; } },
  { id:'charged', icon:'🔮', name:'Chargeur', make(t, r) { const n = 2 + t;
    return { desc:'Placer ' + n + ' attaque' + (n > 1 ? 's' : '') + ' chargée' + (n > 1 ? 's' : '') + ' (maintenir Attaque).', cfg:{ stocks:3, fighters:[{ kind:'human', slot:0, stocks:3 }, { kind:'cpu', slot:1, lvl:4, stocks:3 }] },
      check:(e, i) => ({ ok:e.smashes >= n, txt:e.smashes + ' / ' + n + ' attaque' + (n > 1 ? 's' : '') + ' chargée' + (n > 1 ? 's' : '') }) }; } },
  { id:'lowpct', icon:'🪶', name:'Plume légère', make(t, r) { const p = Math.max(30, 80 - t * 10);
    return { desc:'Gagner en terminant à moins de ' + p + ' % de dégâts.', cfg:{ stocks:2, fighters:[{ kind:'human', slot:0, stocks:2 }, { kind:'cpu', slot:1, lvl:3, stocks:2 }] },
      check:(e, i) => ({ ok:i.won && i.pct <= p, txt:i.won ? Math.round(i.pct) + ' % / ' + p + ' %' : 'il faut gagner' }) }; } },
  { id:'giant', icon:'🍄', name:'Chasseur de géant', make(t, r) { const lvl = clampN(2 + t + Math.floor(r * 2), 1, 9);
    return { desc:'Vaincre un adversaire géant.', cfg:{ stocks:2, fighters:[{ kind:'human', slot:0, stocks:2 }, { kind:'cpu', slot:1, lvl, stocks:2, giant:1e9 }] },
      check:(e, i) => ({ ok:i.won, txt:i.won ? 'géant vaincu' : 'il faut gagner' }) }; } },
  { id:'nospecial', icon:'🚫', name:'Sans spécial', make(t, r) { const lvl = clampN(3 + t, 1, 9);
    return { desc:'Gagner sans utiliser d\'attaque spéciale.', cfg:{ stocks:2, fighters:[{ kind:'human', slot:0, stocks:2, noSpecial:true }, { kind:'cpu', slot:1, lvl, stocks:2 }] },
      check:(e, i) => ({ ok:i.won && e.specs === 0, txt:i.won ? (e.specs === 0 ? '0 spécial utilisé' : e.specs + ' spécial(aux) utilisé(s)') : 'il faut gagner' }) }; } },
  { id:'onelife', icon:'💀', name:'Une seule vie', make(t, r) {
    return { desc:'Gagner avec une seule vie chacun.', cfg:{ stocks:1, fighters:[{ kind:'human', slot:0, stocks:1 }, { kind:'cpu', slot:1, lvl:clampN(2 + t, 1, 9), stocks:1 }] },
      check:(e, i) => ({ ok:i.won, txt:i.won ? 'victoire en 1 vie' : 'il faut gagner' }) }; } },
  { id:'items', icon:'🎁', name:'Pluie d\'objets', make(t, r) { const lvl = clampN(3 + t, 1, 9);
    return { desc:'Gagner avec des objets très fréquents.', cfg:{ stocks:2, itemsOverride:'frequent', fighters:[{ kind:'human', slot:0, stocks:2 }, { kind:'cpu', slot:1, lvl, stocks:2 }] },
      check:(e, i) => ({ ok:i.won, txt:i.won ? 'victoire' : 'il faut gagner' }) }; } },
];
const EVENTS = EV_TPL;
function eventAt(n) {
  n = Math.max(0, n | 0);
  const N = EV_TPL.length, block = Math.floor(n / N), pos = n % N;
  const order = EV_TPL.map((_, k) => k).sort((a, b) => (hashStr('evb' + block + ':' + a) % 997) - (hashStr('evb' + block + ':' + b) % 997));
  const tpl = EV_TPL[order[pos]], tier = Math.floor(n / 4), r = mulberry(hashStr('pokesmash-event-' + n))();
  const e = tpl.make(tier, r);
  return Object.assign({ n, tier, icon:tpl.icon, name:tpl.name, medals:1 + (tier >= 2 ? 1 : 0) + (tier >= 6 ? 1 : 0) }, e);
}
function startEvent(ev) {
  const c = ev.cfg, chars = c.fighters.map(() => randomForm());
  const cfg = { mode:'eventobj', eventN:ev.n, stage:-1, stocks:c.stocks, itemsOverride:c.itemsOverride || null,
    fighters:c.fighters.map((f, i) => Object.assign({ char:chars[i], shiny:Math.random() < .05 }, f)) };
  launchMatch(cfg);
}
function eventEnd() {
  const cfg = G.cfg, ev = eventAt(cfg.eventN || 0), e = G.ev || {}, p = G.fighters[0];
  const info = { won:G.winner === 0, time:G.time || 0, pct:p ? p.pct : 0, stocks:p ? Math.max(0, p.stocks) : 0 };
  const res = ev.check(e, info);
  const advance = () => { STATS.eventIdx = ev.n + 1; if (!GUEST) saveStats(); showEvents(); };
  if (res.ok) {
    const gain = ev.medals;
    if (!GUEST) { STATS.medals = (STATS.medals || 0) + gain; STATS.events = (STATS.events || 0) + 1; STATS.eventIdx = ev.n + 1; checkAchv(); saveStats(); }
    sfx('item');
    endOverlay('🏅 Objectif réussi !', ev.icon + ' ' + ev.name + ' — ' + res.txt + ' · +' + gain + ' médaille' + (gain > 1 ? 's' : '') + ' 🏅' + (GUEST ? ' (non enregistrées en invité)' : ' · total : ' + (STATS.medals || 0) + ' 🏅'),
      btn('Événement suivant ▶', advance, 'big go'), btn('Menu principal', showMenu));
  } else {
    endOverlay('🎯 Objectif manqué…', ev.icon + ' ' + ev.name + ' — ' + res.txt + (GUEST ? ' · mode invité : rien n\'est enregistré' : ''),
      btn('Réessayer', () => startEvent(ev), 'big'), btn('⏭ Passer au suivant', advance), btn('Menu principal', showMenu));
  }
}
function showEvents() {
  G.scene = 'menu';
  const cur = eventAt(STATS.eventIdx || 0), nxt = [1, 2, 3].map(k => eventAt(cur.n + k));
  show(false, h('div', { class:'title sm' }, '🎪 Événements à objectifs'),
    h('div', { class:'sub' }, '🏅 Médailles : ' + (STATS.medals || 0) + ' · Événements réussis : ' + (STATS.events || 0) + (GUEST ? ' · mode invité : rien n\'est enregistré' : '')),
    h('div', { class:'panel txt' }, h('b', null, cur.icon + ' Événement n°' + (cur.n + 1) + ' — ' + cur.name), h('div', null, cur.desc),
      h('div', { class:'hint' }, 'Difficulté : ' + '★'.repeat(Math.min(5, 1 + Math.floor(cur.tier / 2))) + ' · Récompense : ' + cur.medals + ' 🏅')),
    h('div', { class:'hint' }, 'Un objectif différent à chaque événement, à l\'infini : réussissez-le pour gagner des médailles, puis l\'événement suivant arrive.'),
    h('div', { class:'hint' }, 'À venir : ' + nxt.map(x => x.icon + ' ' + x.name).join(' · ')),
    h('div', { class:'row' }, btn('← Menu', showMenu), btn('⏭ Passer au suivant', () => { STATS.eventIdx = cur.n + 1; if (!GUEST) saveStats(); showEvents(); }),
      btn('Combattre !', () => startEvent(cur), 'big go')));
}

// ================================================================ MODE CLASSIC (6 combats puis un boss)
// un Pokémon possédé : lui-même ou un membre de sa famille débloqué (les fusions légendaires payantes restent bloquées tant qu'elles ne sont pas achetées)
const charOwned = ci => { const ch = CHARS[ci]; if (!ch) return false; if (ch.canon) return famUnlocked(ch.id); if (ch.custom) return true; const id = ch.mega ? ch.baseId : ch.id; if (famUnlocked(id)) return true; const fam = FAM_OF[id]; return fam !== undefined && FAMILIES[fam].some(st => st.some(x => famUnlocked(x))); };
const BEST_CHAR = () => { const e = Object.entries(STATS.used).sort((a, b) => b[1] - a[1]).find(([id]) => CHAR_BY_ID[id] !== undefined && charOwned(CHAR_BY_ID[id])); return e ? CHAR_BY_ID[e[0]] : CHAR_BY_ID['0001']; };
function startClassic(ci, shiny) {
  G.classic = { n:1, total:6, ci, cs:!!shiny, opp:null, os:false, lvl:3, stage:0, items:'normal' };
  classicIntro();
}
function classicIntro() {
  const K = G.classic, boss = K.n >= K.total;
  K.opp = boss ? CHAR_BY_ID[BOSSES[Math.floor(Math.random() * BOSSES.length)]] : randomForm();
  while (K.opp === K.ci) K.opp = randomForm();
  K.os = Math.random() < .05; K.lvl = clampN(1 + K.n + (boss ? 1 : 0), 1, 9); K.stage = Math.floor(Math.random() * STAGES.length);
  K.items = boss ? 'rare' : K.n % 2 ? 'normal' : 'frequent';
  const oc = CHARS[K.opp];
  show(false, h('div', { class:'title sm' }, boss ? '🎖️ Classic — COMBAT FINAL' : '🎖️ Classic — Combat ' + K.n + ' / ' + K.total),
    h('div', { class:'versus' }, h('div', null, portraitEl(CHARS[K.ci], K.cs, 'sp'), h('div', null, CHARS[K.ci].name + (K.cs ? ' ✨' : ''))), h('div', { class:'vs' }, 'VS'),
      h('div', null, portraitEl(oc, K.os, 'sp'), h('div', null, oc.name + (K.os ? ' ✨' : '') + ' (CPU ' + K.lvl + ')'))),
    h('div', { class:'hint' }, 'Décor : ' + STAGES[K.stage].name + ' · Objets : ' + ({ off:'aucun', rare:'rares', normal:'normaux', frequent:'fréquents' }[K.items]) + ' · 2 vies (le boss en a 3)'),
    h('div', { class:'row' }, btn('← Abandonner', showMenu), btn('Combattre !', () => {
      launchMatch({ mode:'classic', stage:K.stage, stocks:2, itemsOverride:K.items || null,
        fighters:[{ char:K.ci, shiny:K.cs, kind:'human', slot:0, stocks:2 }, { char:K.opp, shiny:K.os, kind:'cpu', lvl:K.lvl, slot:1, stocks:boss ? 3 : 2, big:boss }] });
    }, 'big go')));
}
function classicEnd(won) {
  const K = G.classic;
  if (won) {
    if (K.n >= K.total) { stat('classic'); endOverlay('🎖️ Mode Classic terminé !', 'Vous avez remporté les ' + K.total + ' combats avec ' + CHARS[K.ci].name + ' !', btn('Rejouer', () => startClassic(K.ci, K.cs), 'big'), btn('Menu principal', showMenu)); }
    else endOverlay('Victoire !', 'Combat ' + K.n + ' / ' + K.total + ' remporté', btn('Continuer', () => { K.n++; classicIntro(); }, 'big go'), btn('Abandonner', showMenu));
  } else endOverlay('Défaite…', 'Vous vous arrêtez au combat ' + K.n + ' / ' + K.total, btn('Réessayer ce combat', classicIntro, 'big'), btn('Menu principal', showMenu));
}

// ================================================================ BOUTIQUE : démarre avec les 3 starters, achète les autres avec les pièces de l'Arcade
const STARTER_IDS = ['0001', '0004', '0007'];
const charPrice = ch => ch.pmd ? 1500 : 200 + (parseInt(ch.id, 10) % 5) * 150 + (ch.weight >= 120 ? 100 : 0);
function famUnlocked(chId) { return GUEST || STARTER_IDS.includes(chId) || !!(STATS.roster && STATS.roster[chId]); }
function addWallet(n) { if (GUEST) return; if (n > 0) { STATS.coins = (STATS.coins || 0) + Math.round(n); saveStats(); } }
function addMastery(chId) { if (GUEST) return; const M = STATS.mastery || (STATS.mastery = { char:null, streak:0, best:0 }); if (M.char === chId) M.streak++; else { M.char = chId; M.streak = 1; } M.best = Math.max(M.best || 0, M.streak); }
function breakMastery() { if (GUEST) return; const M = STATS.mastery || (STATS.mastery = { char:null, streak:0, best:0 }); M.streak = 0; }
function showBuyChar(idx, fi) {
  const ch = CHARS[idx], price = charPrice(ch), coins = STATS.coins || 0, ok = coins >= price;
  show(false, h('div', { class:'box' }, h('div', { class:'title sm' }, '🔒 ' + ch.name),
    h('div', { class:'favrow' }, portraitEl(ch, false, 'sp'), h('div', null, h('b', null, 'Prix : ' + price + ' 🪙'), h('div', { class:'hint' }, 'Vos pièces : ' + coins + ' 🪙 — gagnez-en en finissant des combats d\'Arcade.'))),
    h('div', { class:'row' }, btn('← Retour', () => showSelect(), 'big'), btn(ok ? 'Acheter et choisir' : 'Pas assez de pièces', () => {
      if (STATS.coins < price) return; STATS.coins -= price; STATS.roster[ch.id] = 1; checkAchv(); saveStats(); sfx('item'); toast('✅ ' + ch.name + ' débloqué !');
      if (editable(S.active)) { S.slots[S.active].char = idx; S.slots[S.active].shiny = false; if (S.mode === 'host') lobbySend(); }
      showSelect();
    }, 'big go'))));
}

// ================================================================ BOSS ORIGINAUX (Boss Rush) — pas des Pokémon, à la Smash Bros
const OBOSS_DEFS = [
  { id:'OB01', name:'Golem de lave', color:'#ff6a2a', color2:'#7a2410', art:'golem', icon:'🌋', from:'0143', w:92, h:116, weight:185, speed:235, jump:590 },
  { id:'OB02', name:'Reine des glaces', color:'#7fd8ff', color2:'#2a6a9a', art:'glace', icon:'❄️', from:'0131', w:82, h:112, weight:145, speed:265, jump:640 },
  { id:'OB03', name:'Chevalier d\'ombre', color:'#8a5ad8', color2:'#2a1848', art:'ombre', icon:'🗡️', from:'0094', w:78, h:108, weight:150, speed:290, jump:650 },
  { id:'OB04', name:'Titan du tonnerre', color:'#ffd93b', color2:'#7a5410', art:'tonnerre', icon:'⚡', from:'0149', w:96, h:120, weight:195, speed:245, jump:610 },
];
const OBOSS = {}, BOSSRUSH_IDS = [];
for (const d of OBOSS_DEFS) {
  const b = CHAR_BY_ID[d.from], ch = Object.assign({}, b, { id:d.id, name:d.name, color:d.color, color2:d.color2, oboss:d.art, icon:d.icon, w:d.w, h:d.h, weight:d.weight, speed:d.speed, jump:d.jump, size:'XL', mega:false, custom:null, baseId:null, pmd:null });
  OBOSS[d.id] = CHARS.length; BOSSRUSH_IDS.push(d.id); CHARS.push(ch);
}
function startBossrush(ci, shiny) { G.bossrush = { n:1, total:BOSSRUSH_IDS.length, ci, cs:!!shiny, t0:Date.now() }; bossrushIntro(); }
function bossrushIntro() {
  const B = G.bossrush, bi = OBOSS[BOSSRUSH_IDS[B.n - 1]], ch = CHARS[bi], lvl = Math.min(9, 5 + B.n);
  show(false, h('div', { class:'title sm' }, '💀 Boss Rush — ' + B.n + ' / ' + B.total),
    h('div', { class:'versus' }, h('div', null, portraitEl(CHARS[B.ci], B.cs, 'sp'), h('div', null, CHARS[B.ci].name + (B.cs ? ' ✨' : ''))), h('div', { class:'vs' }, 'VS'),
      h('div', null, h('div', { style:'font-size:64px;line-height:1' }, ch.icon), h('div', null, ch.name + ' (CPU ' + lvl + ')'))),
    h('div', { class:'hint' }, 'Un boss original, géant et à 3 vies. À 55 % et 110 % de dégâts, il s\'enrage : frappez-le dans le dos et esquivez ses éclairs annoncés.'),
    h('div', { class:'row' }, btn('← Abandonner', showMenu), btn('Combattre !', () => {
      launchMatch({ mode:'bossrush', stage:-1, stocks:3, teams:true, itemsOverride:'rare',
        fighters:[{ char:B.ci, shiny:B.cs, kind:'human', slot:0, team:0, stocks:3, noEvo:true }, { char:bi, kind:'cpu', lvl, slot:1, team:1, stocks:3, big:true, boss:true, noEvo:true }] });
    }, 'big go')));
}
function bossrushEnd(won) {
  const B = G.bossrush, ch = CHARS[OBOSS[BOSSRUSH_IDS[B.n - 1]]];
  if (won) {
    if (B.n >= B.total) {
      const secs = Math.round((Date.now() - B.t0) / 1000); stat('bossrush'); addWallet(150);
      endOverlay('💀 Boss Rush terminé !', 'Les 4 boss vaincus en ' + secs + ' s — +150 🪙', btn('Rejouer', () => startBossrush(B.ci, B.cs), 'big'), btn('Menu principal', showMenu));
    } else endOverlay('Boss vaincu !', ch.icon + ' ' + ch.name + ' est tombé · +40 🪙', btn('Continuer', () => { addWallet(40); B.n++; bossrushIntro(); }, 'big go'), btn('Abandonner', showMenu));
  } else endOverlay('Défaite…', 'Vous tombez devant ' + ch.icon + ' ' + ch.name + ' (' + B.n + ' / ' + B.total + ')', btn('Réessayer ce boss', bossrushIntro, 'big'), btn('Menu principal', showMenu));
}

// ================================================================ MODE ALL-STARS : un combat par type
const ALLSTAR_TYPES = [...new Set(CHARS.filter(c => TYPE_OF[c.id] !== undefined && !c.oboss).map(c => TYPE_OF[c.id]))];
function startAllStars(ci, shiny) {
  const order = ALLSTAR_TYPES.slice().sort(() => Math.random() - .5);
  G.allstar = { n:1, total:order.length, ci, cs:!!shiny, order, opp:null, lvl:5, t0:Date.now() };
  allstarIntro();
}
function allstarIntro() {
  const A = G.allstar, type = A.order[A.n - 1];
  const pool = CHARS.filter(c => TYPE_OF[c.id] === type && !c.oboss && !c.pmd && !c.mega && !c.custom);
  A.opp = pool[Math.floor(Math.random() * pool.length)]; A.lvl = clampN(3 + Math.floor(A.n / 2.5), 3, 8);
  const oc = A.opp;
  show(false, h('div', { class:'title sm' }, '🌟 All-Stars — ' + A.n + ' / ' + A.total + ' · type ' + type),
    h('div', { class:'versus' }, h('div', null, portraitEl(CHARS[A.ci], A.cs, 'sp'), h('div', null, CHARS[A.ci].name + (A.cs ? ' ✨' : ''))), h('div', { class:'vs' }, 'VS'),
      h('div', null, portraitEl(oc, false, 'sp'), h('div', null, oc.name + ' (CPU ' + A.lvl + ')'))),
    h('div', { class:'hint' }, 'Une seule vie chacun. Enchaînez les types sans perdre : le prochain adversaire est tiré au hasard dans le type suivant.'),
    h('div', { class:'row' }, btn('← Abandonner', showMenu), btn('Combattre !', () => {
      launchMatch({ mode:'allstar', stage:-1, stocks:1, itemsOverride:A.n % 3 === 0 ? 'frequent' : 'rare',
        fighters:[{ char:A.ci, shiny:A.cs, kind:'human', slot:0, stocks:1, noEvo:true }, { char:oc.idx, kind:'cpu', lvl:A.lvl, slot:1, stocks:1, noEvo:true }] });
    }, 'big go')));
}
function allstarEnd(won) {
  const A = G.allstar;
  if (won) {
    if (A.n >= A.total) { const secs = Math.round((Date.now() - A.t0) / 1000); stat('allstar'); addWallet(200); endOverlay('🌟 All-Stars terminé !', 'Les ' + A.total + ' types vaincus en ' + secs + ' s — +200 🪙', btn('Rejouer', () => startAllStars(A.ci, A.cs), 'big'), btn('Menu principal', showMenu)); }
    else endOverlay('Type ' + A.order[A.n - 1] + ' vaincu !', A.n + ' / ' + A.total + ' · +20 🪙', btn('Continuer', () => { addWallet(20); A.n++; allstarIntro(); }, 'big go'), btn('Abandonner', showMenu));
  } else endOverlay('Défaite…', 'Vous vous arrêtez au type ' + A.order[A.n - 1] + ' (' + A.n + ' / ' + A.total + ')', btn('Réessayer ce type', allstarIntro, 'big'), btn('Menu principal', showMenu));
}

// ================================================================ CLASSEMENT (accueil) : maîtrise Pokémon locale + Elo en ligne
async function showLeaderboard() {
  const M = STATS.mastery || { char:null, streak:0, best:0 };
  const mch = M.char && CHAR_BY_ID[M.char] !== undefined ? CHARS[CHAR_BY_ID[M.char]] : null;
  const local = h('div', { class:'panel txt' }, mch && M.best > 0
    ? h('div', { class:'favrow' }, portraitEl(mch, false, 'sp'), h('div', null, h('b', null, 'Meilleure série : ' + M.best + ' victoire' + (M.best > 1 ? 's' : '') + ' d\'affilée'), h('div', { class:'hint' }, 'Pokémon : ' + mch.name + ' · série actuelle : ' + (M.streak || 0) + ' — gagnez des combats d\'affilée avec le même Pokémon pour monter.')))
    : h('div', { class:'hint' }, 'Aucune série en cours : gagnez des combats d\'affilée avec un seul et même Pokémon. Votre Pokémon et votre série s\'afficheront ici.'));
  const flt = { q:'', cat:'all', char:'' };
  let data = null, fail = false;
  const eBox = h('div', null), mBox = h('div', null), count = h('div', { class:'hint' });
  const eWrap = h('div', { class:'panel txt' }, h('b', null, 'Classement Elo'), eBox);
  const mWrap = h('div', { class:'panel txt' }, h('b', null, 'Classement maîtrise'), mBox);
  const curEv = eventAt(STATS.eventIdx || 0);
  const medWrap = h('div', { class:'panel txt' }, h('b', null, '🏅 Médailles d\'événements : ' + (STATS.medals || 0)),
    h('div', { class:'hint' }, 'Événements réussis : ' + (STATS.events || 0) + ' · Prochain objectif : ' + curEv.icon + ' ' + curEv.name + ' — ' + curEv.desc),
    GUEST ? h('div', { class:'hint' }, 'Mode invité : les médailles ne sont pas enregistrées.') : null);
  const chSel = h('select', { style:'padding:6px 10px;border-radius:8px', onchange() { flt.char = this.value; draw(); } }, h('option', { value:'' }, 'Tous les Pokémon'));
  const qInp = h('input', { type:'search', class:'search', placeholder:'🔎 Filtrer par pseudo…', oninput() { flt.q = this.value; draw(); } });
  const catSel = h('select', { style:'padding:6px 10px;border-radius:8px', onchange() { flt.cat = this.value; draw(); } },
    h('option', { value:'all' }, 'Tous les classements'), h('option', { value:'elo' }, 'Elo en ligne'), h('option', { value:'mastery' }, 'Maîtrise Pokémon'), h('option', { value:'medals' }, 'Médailles (local)'));
  const fill = (el, arr, fmt) => {
    el.innerHTML = '';
    if (!arr || !arr.length) { el.appendChild(h('div', { class:'hint' }, data ? 'Aucun joueur ne correspond à ce filtre.' : 'Aucun joueur classé pour l\'instant.')); return; }
    arr.forEach((e, i) => el.appendChild(h('div', null, h('b', null, (i + 1) + '. ' + e.user), ' — ' + fmt(e))));
  };
  const draw = () => {
    eWrap.style.display = flt.cat === 'mastery' || flt.cat === 'medals' ? 'none' : '';
    mWrap.style.display = flt.cat === 'elo' || flt.cat === 'medals' ? 'none' : '';
    medWrap.style.display = flt.cat === 'medals' ? '' : 'none';
    chSel.style.display = flt.cat === 'elo' || flt.cat === 'medals' ? 'none' : '';
    if (fail) {
      eBox.innerHTML = ''; mBox.innerHTML = '';
      eBox.appendChild(h('div', { class:'hint' }, 'Serveur indisponible ou hors ligne : le classement Elo s\'affiche dès que le serveur du jeu répond. Connectez-vous pour y figurer.'));
      mBox.appendChild(h('div', { class:'hint' }, 'Classement en ligne indisponible hors ligne.')); count.textContent = ''; return;
    }
    if (!data) { count.textContent = 'Chargement du classement en ligne…'; eBox.innerHTML = ''; mBox.innerHTML = ''; eBox.appendChild(h('div', { class:'hint' }, 'Chargement…')); mBox.appendChild(h('div', { class:'hint' }, 'Chargement…')); return; }
    const q = flt.q.trim().toLowerCase(), match = e => !q || String(e.user || '').toLowerCase().includes(q);
    const elo = (data.elo || []).filter(match), mas = (data.mastery || []).filter(e => match(e) && (!flt.char || e.char === flt.char));
    fill(eBox, elo, e => (e.elo || 1000) + ' Elo');
    fill(mBox, mas, e => { const c = e.char && CHAR_BY_ID[e.char] !== undefined ? CHARS[CHAR_BY_ID[e.char]] : null; return (c ? c.name : (e.char || '?')) + ' · ' + e.best + ' victoire' + (e.best > 1 ? 's' : '') + ' d\'affilée'; });
    count.textContent = 'Résultat du filtre : ' + (flt.cat === 'elo' ? elo.length + ' joueur(s) Elo' : flt.cat === 'mastery' ? mas.length + ' joueur(s) maîtrise' : flt.cat === 'medals' ? 'médailles locales' : elo.length + ' joueur(s) Elo · ' + mas.length + ' joueur(s) maîtrise') + (flt.q.trim() ? ' pour « ' + flt.q.trim() + ' »' : '');
  };
  show(false, h('div', { class:'title sm' }, '🏆 Classement'),
    h('div', { class:'sub' }, '👑 Maîtrise Pokémon (votre meilleure série de victoires avec un seul Pokémon)'), local,
    h('div', { class:'panel txt' }, h('b', null, '🎯 Votre Elo local : ' + (STATS.elo || 1000)), h('div', { class:'hint' }, 'Le match classé se lance depuis le menu En ligne : choisissez votre Pokémon, la recherche dure 5 s, puis un bot de niveau 5 à 9 prend le relais. Plus le bot est fort, plus la victoire rapporte d\'Elo et moins la défaite en coûte.')),
    h('div', { class:'sub' }, '🌐 Classement en ligne (compte requis) — filtres'),
    h('div', { class:'row', style:'flex-wrap:wrap;justify-content:center' }, qInp, catSel, chSel), count,
    eWrap, mWrap, medWrap,
    h('div', { class:'row' }, btn('← Menu', showMenu, 'big')));
  draw();
  try {
    const r = await pubFetch('/api/leaderboard'), j = await r.json(); data = j; fail = false;
    const ids = [...new Set((data.mastery || []).map(e => e.char).filter(id => id && CHAR_BY_ID[id] !== undefined))];
    for (const id of ids) chSel.appendChild(h('option', { value:id }, CHARS[CHAR_BY_ID[id]].name));
  } catch (e) { fail = true; }
  draw();
}

// ================================================================ MATCH CLASSÉ : 5 s de recherche, puis bot niveau 5 à 9 (Elo selon la difficulté)
const RANKED_WAIT = 5000;
let RANKED = null;
const rankedDelta = (won, lvl) => won ? 8 + 4 * (lvl - 5) : -(8 + 4 * (9 - lvl));
function rankedEnd(cfg, won) {
  const lvl = cfg.botLvl || 5, d = rankedDelta(won, lvl), before = STATS.elo || 1000;
  if (GUEST) { endOverlay(won ? '🎯 Match classé gagné !' : '🎯 Match classé perdu…', 'Bot niveau ' + lvl + ' · mode invité : Elo, statistiques et classement ne sont pas enregistrés. Connectez-vous pour y figurer.', btn('Rejouer un match classé', netRankedFlow, 'big'), btn('Menu principal', showMenu)); return; }
  STATS.elo = Math.max(100, before + d);
  const mch = won && G.fighters[0] ? G.fighters[0].ch.id : null;
  if (mch) addMastery(mch); else breakMastery();
  checkAchv(); saveStats();
  if (ACC.token) { try { accFetch('POST', '/api/profile-stats', { eloDelta: d, mastery: mch && STATS.mastery ? { char: mch, best: STATS.mastery.best || 0 } : null }).catch(() => {}); } catch (e) { /* hors ligne */ } }
  endOverlay(won ? '🎯 Match classé gagné !' : '🎯 Match classé perdu…', 'Bot niveau ' + lvl + ' · Elo : ' + before + ' → ' + STATS.elo + ' (' + (d > 0 ? '+' : '') + d + ')', btn('Rejouer un match classé', netRankedFlow, 'big'), btn('Menu principal', showMenu));
}
async function netRankedFlow(pick) {
  if (!pick) { showSelect('ranked'); return; }        // d'abord le choix du Pokémon, la recherche vient après
  const me = { char:pick.char, shiny:!!pick.shiny, noEvo:!!pick.lock };
  show(false, h('div', { class:'title sm' }, '🎯 Match classé'), h('div', { class:'sub' }, 'Recherche d\'un adversaire…'), h('div', { class:'hint' }, 'Votre Pokémon : ' + CHARS[me.char].name + (me.shiny ? ' ✨' : '') + '. Si personne ne répond en 5 secondes, un bot prend le relais.'));
  const al = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let code = ''; for (let i = 0; i < 6; i++) code += al[Math.floor(Math.random() * al.length)];
  const token = RANKED = { code, waitPick:false, done:false };
  let peer = null;
  setTimeout(() => {                                     // 5 s : aucun adversaire → bot niveau 5 à 9
    if (token.done || RANKED !== token) return;
    token.done = true; RANKED = null;
    try { pubFetch('/api/ranked/' + code, { method:'DELETE' }).catch(() => {}); } catch (e) { /* ignoré */ }
    const lvl = 5 + Math.floor(Math.random() * 5);
    show(false, h('div', { class:'box' }, h('div', { class:'title sm' }, '🤖 Aucun adversaire trouvé'),
      h('div', { class:'sub' }, 'Un bot de niveau ' + lvl + ' vous affronte.'),
      h('div', { class:'hint' }, 'Victoire : +' + rankedDelta(true, lvl) + ' Elo · Défaite : ' + rankedDelta(false, lvl) + ' Elo. Votre Elo : ' + (STATS.elo || 1000) + '.'),
      h('div', { class:'row' }, btn('← Annuler', () => { netClose(); showMenu(); }), btn('Combattre !', () => {
        launchMatch({ mode:'ranked', ranked:true, botLvl:lvl, stage:-1, stocks:3, teams:true,
          fighters:[{ char:me.char, shiny:me.shiny, noEvo:me.noEvo, kind:'human', slot:0, team:0, stocks:3 }, { char:randomForm(), kind:'cpu', lvl, slot:1, team:1, stocks:3 }] });
      }, 'big go'))));
  }, RANKED_WAIT);
  try {                                                  // rejoindre un joueur déjà en attente (salon PeerJS)
    const r = await pubFetch('/api/ranked', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ code }) }), j = await r.json();
    if (token.done) return;
    if (j.peer) { token.done = true; RANKED = null; netClose(); netJoinFlow(j.peer); return; }
  } catch (e) { /* serveur absent : on attendra le bot */ }
  try { await loadPeerJS(); peer = new Peer('pbrawl-' + code); } catch (e) { peer = null; }
  if (!peer || token.done) return;
  netClose(); NET.peer = peer; NET.role = 'host'; NET.code = code; S = newSelect('host');
  peer.on('error', () => {});
  peer.on('connection', conn => {
    conn.on('open', () => {
      if (token.done) { try { conn.close(); } catch (e) { /* ignoré */ } return; }
      token.done = true;
      const entry = { conn, slot:1, ready:false }; NET.conns.push(entry);
      S.slots = [{ kind:'human', char:me.char, shiny:me.shiny, lock:me.noEvo, team:0 }, { kind:'remote', char:-1, shiny:false, lvl:5, team:1 }, { kind:'off', char:STARTER_IDS[0], shiny:false, lvl:5, team:0 }, { kind:'off', char:STARTER_IDS[0], shiny:false, lvl:5, team:0 }];
      S.stocks = 3; S.stage = -1; token.waitPick = true; lobbySend();
    });
    conn.on('data', m => hostOnData(entry, parseMsg(m)));
    conn.on('close', () => hostConnClosed(entry));
  });
}

// ================================================================ ACCÈS EN LIGNE : se connecter, ou jouer en invité (tous les Pokémon, sans stats ni classement)
function onlineGate(next) {
  if (typeof ACC !== 'undefined' && ACC.token) { GUEST = false; next(); return; }
  show(false, h('div', { class:'box' }, h('div', { class:'title sm' }, '🌐 Jouer en ligne'),
    h('div', { class:'hint' }, 'Connectez-vous pour enregistrer vos statistiques, votre Elo et figurer au classement en ligne (matchs classés, salons, amis).'),
    h('div', { class:'hint' }, 'Sans compte, vous pouvez jouer en invité : tous les Pokémon sont jouables, mais aucune statistique, aucun Elo et aucun classement ne seront enregistrés.'),
    h('div', { class:'row' }, btn('← Retour', showMenu),
      btn('🎮 Jouer en invité', () => { GUEST = true; toast('🎮 Mode invité : tous les Pokémon, sans stats ni classement'); next(); }, 'big'),
      btn('☁️ Se connecter / créer un compte', () => showAccount(), 'big go'))));
}
