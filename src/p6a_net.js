// ================================================================ EN LIGNE : hôte + jusqu'à 7 invités (PeerJS / WebRTC, topologie en étoile)
const MAXP = 8, HZK = ['beam', 'flame', 'wave', 'vine', 'bolt', 'ring', 'vortex'];
const NET = {
  peer:null, role:null, code:'', conn:null,          // invité : connexion vers l'hôte
  conns:[],                                          // hôte : [{ conn, slot, ready }]
  send(m) { if (this.conn && this.conn.open) { try { this.conn.send(m); } catch (e) { /* canal fermé */ } } },      // invité → hôte
  sendTo(c, m) { if (c.conn && c.conn.open) { try { c.conn.send(m); } catch (e) { /* canal fermé */ } } },         // hôte → un invité
  broadcast(m) { for (const c of this.conns) this.sendTo(c, m); },                                                 // hôte → tous
};
function netClose() {
  pubStop();
  try { if (NET.conn) NET.conn.close(); } catch (e) { /* ignoré */ }
  for (const c of NET.conns) { try { c.conn.close(); } catch (e) { /* ignoré */ } }
  try { if (NET.peer) NET.peer.destroy(); } catch (e) { /* ignoré */ }
  NET.conn = null; NET.conns = []; NET.peer = null; NET.role = null; NET.code = ''; G.net = null;
}
function loadScript(url) {
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = url; s.onload = res; s.onerror = () => rej(new Error('script')); document.head.appendChild(s); });
}
async function loadPeerJS() {
  if (window.Peer) return;
  try { await loadScript('https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js'); }
  catch (e) { await loadScript('https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'); }
}
function netFail(msg) {
  netClose(); G.scene = 'menu';
  show(false, h('div', { class:'title sm' }, 'Connexion impossible'), h('div', { class:'panel txt' }, msg), btn('← Menu', showMenu));
}
const parseMsg = m => (typeof m === 'string' ? JSON.parse(m) : m);
const onlineCount = () => NET.conns.length + 1;

// ---------------------------------------------------------------- HÔTE
function lobbySend() {
  if (NET.role !== 'host' || !S) return;
  const sl = S.slots.map(s => ({ k:s.kind === 'human' ? 'remote' : s.kind, c:s.char < 0 ? -1 : refOf(s.char), s:!!s.shiny, l:s.lvl || 5, tm:s.team || 0 }));
  for (const c of NET.conns) NET.sendTo(c, { t:'lobby', you:c.slot, sl, stage:S.stage, stocks:S.stocks, tms:!!S.teams, ff:!!S.ff, hz:!!S.horde, df:S.diff });
}
async function netHostFlow() {
  show(false, h('div', { class:'title sm' }, 'Création du salon…'));
  try { await loadPeerJS(); } catch (e) { return netFail('Impossible de charger la bibliothèque PeerJS : vérifiez votre connexion Internet.'); }
  netClose(); NET.role = 'host'; S = newSelect('host');
  const al = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let code = '';
  for (let i = 0; i < 6; i++) code += al[Math.floor(Math.random() * al.length)];
  let peer;
  try { peer = new Peer('pbrawl-' + code); } catch (e) { return netFail('Impossible de créer la connexion en ligne.'); }
  NET.peer = peer;
  peer.on('open', () => { NET.code = code; showSelect(); pubStart(); });
  peer.on('error', err => { if (err.type === 'unavailable-id') netHostFlow(); else if (!NET.conns.length) netFail('Erreur réseau (' + err.type + '). Le serveur de signalisation PeerJS est peut-être indisponible.'); });
  peer.on('connection', conn => {
    const entry = { conn, slot:-1, ready:false };
    conn.on('open', () => {
      const busy = G.scene === 'fight' || G.scene === 'over' || G.scene === 'loading';
      let slot = S.slots.findIndex((s, i) => i > 0 && s.kind === 'off');
      if (slot < 0) slot = S.slots.findIndex((s, i) => i > 0 && s.kind === 'cpu');            // une CPU cède sa place
      if (busy || slot < 0) { try { conn.send({ t:'full', busy }); } catch (e) { /* ignoré */ } setTimeout(() => { try { conn.close(); } catch (e) { /* ignoré */ } }, 400); return; }
      entry.slot = slot; NET.conns.push(entry);
      S.slots[slot] = { kind:'remote', char:-1, shiny:false, lvl:5, team:slot % 2 };
      lobbySend(); if (G.scene === 'menu') showSelect();
    });
    conn.on('data', m => hostOnData(entry, parseMsg(m)));
    conn.on('close', () => hostConnClosed(entry));
  });
}
function hostConnClosed(c) {
  const i = NET.conns.indexOf(c); if (i < 0) return;
  NET.conns.splice(i, 1);
  if (G.scene === 'fight' || G.scene === 'over') {                      // en plein combat : une CPU reprend le personnage
    const f = G.fighters.find(x => x.conn === c);
    if (f && f.kind === 'remote') { f.kind = 'cpu'; f.lvl = 5; f.conn = null; f.ai = { cool:.6, jc:0, react:.2, shT:0, hold:0 }; fxText(f.x, f.y - f.ch.h - 24, '📴 déconnecté → CPU', '#ffb0b0'); }
    return;
  }
  if (S && S.slots[c.slot]) { S.slots[c.slot] = { kind:'off', char:randomForm(), shiny:false, lvl:SET.game.cpu }; lobbySend(); if (G.scene === 'menu') showSelect(); }
}
function hostOnData(c, m) {
  if (m.t === 'pick') {
    if (S && S.slots[c.slot]) { S.slots[c.slot].char = m.c < 0 ? -1 : idxOf(m.c); S.slots[c.slot].shiny = !!m.s; S.slots[c.slot].lock = !!m.l; lobbySend(); if (G.scene === 'menu') showSelect(); }
    if (typeof RANKED !== 'undefined' && RANKED && RANKED.waitPick && c.slot === 1 && S.slots[1].char >= 0) { RANKED.waitPick = false; RANKED.done = true; launchMatch({ mode:'host', ranked:true, stage:-1, stocks:3, teams:true, rule:'normal', fighters:[{ char:S.slots[0].char, shiny:!!S.slots[0].shiny, kind:'human', slot:0, team:0, stocks:3 }, { char:S.slots[1].char, shiny:!!S.slots[1].shiny, kind:'remote', slot:1, team:1, stocks:3, conn:(NET.conns.find(x => x.slot === 1) || {}).conn }] }); }
  } else if (m.t === 'in') {
    const f = G.fighters.find(x => x.conn === c); if (!f || f.kind !== 'remote') return;
    const i = unpackInput(m.b), n = f.netIn;
    for (const k of HELD) n[k] = i[k]; for (const k of EDGES) n[k] = n[k] || i[k];
  } else if (m.t === 'ready') c.ready = true;
  else if (m.t === 'ping') NET.sendTo(c, { t:'pong', ts:m.ts });
}

// ---------------------------------------------------------------- INVITÉ
async function netJoinFlow(codeArg) {
  let code = codeArg || prompt('Code du salon (6 caractères) :'); if (!code) return;
  code = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  show(false, h('div', { class:'title sm' }, 'Connexion…'));
  try { await loadPeerJS(); } catch (e) { return netFail('Impossible de charger la bibliothèque PeerJS : vérifiez votre connexion Internet.'); }
  netClose(); NET.role = 'guest';
  let peer; try { peer = new Peer(); } catch (e) { return netFail('Impossible de créer la connexion en ligne.'); }
  NET.peer = peer;
  const timer = setTimeout(() => { if (!NET.conn || !NET.conn.open) netFail('Aucune réponse du salon « ' + code + ' ». Vérifiez le code, ou essayez un autre réseau (certains pare-feu bloquent WebRTC).'); }, 15000);
  peer.on('error', err => { clearTimeout(timer); netFail(err.type === 'peer-unavailable' ? 'Aucun salon avec le code « ' + code + ' ».' : 'Erreur réseau (' + err.type + ').'); });
  peer.on('open', () => {
    const conn = peer.connect('pbrawl-' + code, { reliable:true }); NET.conn = conn;
    conn.on('open', () => {
      clearTimeout(timer); S = newSelect('guest'); showSelect();
      setInterval(() => { if (NET.conn && NET.conn.open) NET.send({ t:'ping', ts:performance.now() }); }, 2000);
    });
    conn.on('data', m => guestOnData(parseMsg(m))); conn.on('close', guestLost);
  });
}
function guestLost() {
  netClose(); G.scene = 'menu';
  show(false, h('div', { class:'title sm' }, 'Connexion perdue'), h('div', { class:'sub' }, 'L\'hôte a quitté le salon.'), btn('← Menu', showMenu));
}
function guestSendPick() {                                                  // invité : envoie son choix à l'hôte et le mémorise en attendant confirmation
  if (!S || S.mode !== 'guest' || S.you < 0 || !S.slots[S.you]) return;
  const sl = S.slots[S.you];
  if (!NET.conn || !NET.conn.open) { if (typeof toast === 'function') toast('Connexion perdue : choix non envoyé'); return; }
  NET.send({ t:'pick', c:sl.char < 0 ? -1 : refOf(sl.char), s:!!sl.shiny, l:!!sl.lock });
  S.pend = { char:sl.char, shiny:!!sl.shiny, lock:!!sl.lock };
}
function guestOnData(m) {
  if (m.t === 'full') { netFail(m.busy ? 'Une partie est déjà en cours dans ce salon : réessayez à la fin du combat.' : 'Ce salon est complet (8 joueurs maximum).'); return; }
  if (m.t === 'lobby') {
    if (!S || S.mode !== 'guest') S = newSelect('guest');
    const pend = S.pend || null;                                            // choix local encore non confirmé par l'hôte
    S.you = m.you; S.stage = m.stage; S.stocks = m.stocks; S.active = m.you; S.teams = !!m.tms; S.ff = !!m.ff; S.horde = !!m.hz; S.diff = m.df || 'normal';
    let hostCh = -1, hostSh = false;
    S.slots = m.sl.map((o, i) => {
      const ch = (typeof o.c === 'number' && o.c < 0) ? -1 : idxOf(o.c);
      if (i === m.you) { hostCh = ch; hostSh = !!o.s; return { kind:'human', char:pend ? pend.char : ch, shiny:pend ? !!pend.shiny : !!o.s, lock:pend ? !!pend.lock : false, lvl:5, team:o.tm || 0 }; }
      return { kind:o.k, char:ch, shiny:!!o.s, lvl:o.l, team:o.tm || 0 };
    });
    const my = S.slots[m.you];
    if (!my) { /* place inconnue */ }
    else if (my.char < 0) { my.char = CHAR_BY_ID['0025']; S.pend = null; guestSendPick(); }   // choix par défaut : envoyé à l'hôte
    else if (pend) { if (hostCh === pend.char && hostSh === !!pend.shiny) S.pend = null; else guestSendPick(); }  // l'hôte n'a pas reçu le choix : on le renvoie
    if (G.scene === 'menu') showSelect();
  } else if (m.t === 'start') guestStart(m);
  else if (m.t === 's') applySnap(m);
  else if (m.t === 'end') {
    G.scene = 'over';
    const w = G.fighters[m.w]; G.winTeam = m.wt === undefined ? -1 : m.wt; G.ms = msUnpack(m.sx); endOverlay(winnerTitle(w), 'En attente de l\'hôte pour la revanche…', btn('Quitter', showMenu));
  } else if (m.t === 'hend') {
    G.scene = 'over'; const rec = m.wave > (STATS.hordeBest || 0); STATS.hordeBest = Math.max(STATS.hordeBest || 0, m.wave); checkAchv(); saveStats();
    endOverlay('☠️ Fin de la Survie', 'Vague atteinte : ' + m.wave + ' · Score : ' + m.score + ' · K.O. : ' + m.kills + (rec ? ' — NOUVEAU RECORD !' : '') + ' · En attente de l\'hôte pour rejouer…', btn('Quitter', showMenu));
  } else if (m.t === 'bracket') showBracketRO(m.d);
  else if (m.t === 'lobbyback') { G.scene = 'menu'; showSelect(); }
  else if (m.t === 'pong') G.ping = Math.round(performance.now() - m.ts);
}
async function guestStart(m) {
  show(false, h('div', { class:'title sm' }, 'Chargement des sprites…')); G.scene = 'loading';
  const ci = m.chars.map(idxOf), sh = m.sh || [];
  const sps = await loadSpritesFast(ci.map((c, i) => ({ ch:CHARS[c], shiny:!!sh[i] })), 7000);
  const fighters = ci.map((c, i) => ({ team:m.tm ? m.tm[i] : 0, char:c, shiny:!!sh[i], kind:i === m.you ? 'human' : (m.kinds[i] === 'c' ? 'cpu' : 'remote'), lvl:(m.lv && m.lv[i]) || 5, slot:i, hidden:!!(m.hd && m.hd[i]) }));
  setupMatch({ fighters, stocks:m.stocks, mode:'guest', teams:!!m.tm, ff:!!m.ff, horde:!!m.hz, diff:m.df, rule:m.ru }, m.stage, sps);
  G.net = 'guest'; G.me = m.you; NET.send({ t:'ready' });
}

// ---------------------------------------------------------------- SNAPSHOTS (hôte → tous les invités, texte JSON fabriqué une seule fois)
function makeSnap() {
  const r = (v, d) => +v.toFixed(d);
  return { t:'s',
    f:G.fighters.map(f => [r(f.x, 1), r(f.y, 1), Math.round(f.vx), Math.round(f.vy), f.face, r(f.pct, 1), f.stocks, f.state, f.mname, r(f.mt, 3), f.grounded ? 1 : 0, r(f.inv, 2), Math.round(f.shield), r(f.buff, 1), f.ghost,
            f.held || 0, (f.buff > 0 ? 1 : 0) | (f.haste > 0 ? 2 : 0) | (f.barrier > 0 ? 4 : 0) | (f.star > 0 ? 8 : 0) | (f.giant > 0 ? 16 : 0) | (f.frozen > 0 ? 32 : 0) | (f.regen > 0 ? 64 : 0) | (f.jumpB > 0 ? 128 : 0), f.uses | 0, f.ultReady ? 101 : Math.round(f.ult), f.status === 'burn' ? 1 : f.status === 'para' ? 2 : f.status === 'poison' ? 3 : 0, Math.round(f.charge * 100), Math.round((f.talCd || 0) * 10), Math.round((f.archCd || 0) * 10)]),
    p:G.projs.map(p => [Math.round(p.x), Math.round(p.y), p.r, p.p.color || p.owner.ch.color, p.mine ? 1 : p.item ? 2 + ITEM_KEYS.indexOf(p.item) : 0, r(p.life / p.max, 2)]),
    i:G.items.map(it => [Math.round(it.x), Math.round(it.y), ITEM_KEYS.indexOf(it.type), r(it.life, 1)]),
    z:G.hazards.map(h => [HZK.indexOf(h.kind), Math.round(h.x), Math.round(h.y), Math.round(h.w), Math.round(h.h), h.ring ? Math.round(h.r0 + (h.r1 - h.r0) * Math.min(1, h.t / h.life)) : 0, r(h.t, 2), r(h.life, 2), r(Math.max(0, h.delay), 2), h.color, h.face || 1, r(h.age, 2)]),
    b:G.ball ? [Math.round(G.ball.x), Math.round(G.ball.y), G.ball.hp, r(G.ball.flash, 2)] : 0,
    v:[G.env.lavaY === null ? null : Math.round(G.env.lavaY), G.env.wind || 0], ru:G.rule !== 'normal' ? ruleSnap() : 0, hd:G.horde ? [G.horde.wave, G.horde.score, G.horde.kills, G.horde.state === 'prep' ? 1 : 0, Math.ceil(G.horde.t)] : 0, e:[], tm:r(G.time, 2), cd:r(G.cd, 2) };
}
function sendSnap() {
  const snap = makeSnap(); snap.e = netEvents; netEvents = [];
  if (NET.conns.length) NET.broadcast(JSON.stringify(snap));
}
function applySnap(m) {
  if (G.scene !== 'fight' && G.scene !== 'over' && G.scene !== 'replay') return;
  m.f.forEach((a, i) => {
    const f = G.fighters[i]; if (!f) return;
    f.tx = a[0]; f.ty = a[1]; f.vx = a[2]; f.vy = a[3]; f.face = a[4]; f.pct = a[5]; f.stocks = a[6]; f.state = a[7]; f.mname = a[8]; f.mt = a[9];
    f.grounded = !!a[10]; f.inv = a[11]; f.shield = a[12]; f.ghost = a[14]; f.held = a[15] || null;
    f.buff = (a[16] & 1) ? 1 : 0; f.haste = (a[16] & 2) ? 1 : 0; f.barrier = (a[16] & 4) ? 1 : 0; f.star = (a[16] & 8) ? 1 : 0;
    f.giant = (a[16] & 16) ? 1 : 0; f.frozen = (a[16] & 32) ? 1 : 0; f.regen = (a[16] & 64) ? 1 : 0; f.jumpB = (a[16] & 128) ? 1 : 0; f.uses = a[17] || 0; f.ultReady = (a[18] || 0) > 100; f.ult = Math.min(100, a[18] || 0); f.status = [null, 'burn', 'para', 'poison'][a[19] || 0]; f.charge = (a[20] || 0) / 100; f.talCd = (a[21] || 0) / 10; f.archCd = (a[22] || 0) / 10;
    f.move = (f.state === 'attack' && f.ch.moves[f.mname]) ? f.ch.moves[f.mname] : null;
    if (f.x === undefined || Math.abs(f.tx - f.x) > 90 || Math.abs(f.ty - f.y) > 90) { f.x = f.tx; f.y = f.ty; }
  });
  G.projs = m.p.map(a => ({ x:a[0], y:a[1], r:a[2], p:{ color:a[3], dmg:0 }, owner:{ ch:{ color:a[3] } }, mine:a[4] === 1, item:a[4] >= 2 ? ITEM_KEYS[a[4] - 2] : undefined, still:false, fuse:1, life:a[5], max:1 }));
  G.hazards = (m.z || []).map(a => ({ kind:HZK[a[0]], x:a[1], y:a[2], w:a[3], h:a[4], rc:a[5], ring:a[0] === 5, t:a[6], life:a[7], delay:a[8], color:a[9], face:a[10], age:a[11] }));
  G.ball = m.b ? { x:m.b[0], y:m.b[1], hp:m.b[2], hpMax:5, flash:m.b[3] } : null;
  G.items = (m.i || []).map(a => ({ x:a[0], y:a[1], type:ITEM_KEYS[a[2]] || 'heal', life:a[3], landed:true }));
  for (const e of m.e) {
    if (e[0] === 'sp') fxSparks(e[1], e[2], e[3], e[4], e[5]); else if (e[0] === 'sf') sfx(e[1]); else if (e[0] === 'sk') G.shake = Math.max(G.shake, e[1]); else if (e[0] === 'tx') fxText(e[1], e[2], e[3], e[4]); else if (e[0] === 'dk') G.darkT = e[1]; else if (e[0] === 'bp') { const f = G.fighters[e[1]]; if (f) f.phase = e[2]; } else if (e[0] === 'te') fxTypeLocal(e[1], e[2], e[3], e[4], e[5]); else if (e[0] === 'kc') G.koCam = { x:e[1], y:e[2], t:e[3] ? 1.9 : .85, max:e[3] ? 1.9 : .85, final:!!e[3] }; else if (e[0] === 'wv') { const f = G.fighters[e[1]]; if (f) { if (e[4]) { f.hidden = true; f.stocks = 0; f.state = 'dead'; } else { f.shiny = !!e[3]; f.hidden = false; f.team = 1; f.giant = e[5] ? 1e9 : 0; f.boss = !!e[5]; swapChar(f, idxOf(e[2])); } } } else if (e[0] === 'bn') G.banner = { t:2.6, text:e[1], sub:e[2] || '' }; else if (e[0] === 'ev') { const f = G.fighters[e[1]]; if (f) { const old = f.ch.name, oldSp = f.sp; swapChar(f, e[2]); if (e[3] !== 0 && f.ch.name !== old) { G.hitstop = 0; G.evo = { t:e[3] === 2 ? 1.7 : 1.5, max:e[3] === 2 ? 1.7 : 1.5, idx:e[1], from:old, to:f.ch.name, oldSp, mega:e[3] === 2 }; sfx('evo'); } } } else if (e[0] === 'ci') { G.cine = { t:.9, max:.9, name:e[1], color:e[2], idx:e[3], who:e[4] }; sfx('ult'); }
  }
  if (m.v) { G.env.lavaY = m.v[0]; G.env.wind = m.v[1]; }
  if (m.ru) ruleApply(m.ru);
  if (m.hd && G.horde) Object.assign(G.horde, { wave:m.hd[0], score:m.hd[1], kills:m.hd[2], state:m.hd[3] ? 'prep' : 'fight', t:m.hd[4] });
  G.time = m.tm;
  if (G.cd > 0 && m.cd <= 0) G.go = .7;
  G.cd = m.cd;
}
