// ================================================================ MÉGA-ÉVOLUTIONS ET FUSIONS LÉGENDAIRES
// Méga-évolutions : nouvelles formes jouables (plus lourdes, plus fortes, plus rapides selon la pierre).
// En combat, une méga-évolue automatiquement quand sa jauge Smash atteint 100 % (si le stade n'est pas verrouillé).
// Format : [id du Pokémon de base, suffixe, nom, type, réglage { d = dégâts, wt = poids, sp = vitesse }]
const MEGAS = [
  ['0003', '', 'Méga-Florizarre', 'Plante', { d:1.1, wt:1.2 }],
  ['0006', 'x', 'Méga-Dracaufeu X', 'Feu', { d:1.18, wt:1.1, sp:1.02 }],
  ['0006', 'y', 'Méga-Dracaufeu Y', 'Feu', { d:1.06, sp:1.08 }],
  ['0009', '', 'Méga-Tortank', 'Eau', { d:1.12, wt:1.15 }],
  ['0015', '', 'Méga-Dardargnan', 'Insecte', { d:1.15, sp:1.1 }],
  ['0018', '', 'Méga-Roucarnage', 'Normal', { d:1.08, sp:1.06 }],
  ['0065', '', 'Méga-Alakazam', 'Psy', { d:1.15, sp:1.08 }],
  ['0068', '', 'Méga-Mackogneur', 'Combat', { d:1.15, wt:1.1 }],
  ['0080', '', 'Méga-Flagadoss', 'Eau', { d:1.12, wt:1.15 }],
  ['0094', '', 'Méga-Ectoplasma', 'Spectre', { d:1.15, sp:1.08 }],
  ['0099', '', 'Méga-Krabboss', 'Eau', { d:1.15, wt:1.1 }],
  ['0115', '', 'Méga-Kangourex', 'Normal', { d:1.15, wt:1.05 }],
  ['0127', '', 'Méga-Scarabrute', 'Insecte', { d:1.2, wt:1.1 }],
  ['0130', '', 'Méga-Léviator', 'Eau', { d:1.15, wt:1.1 }],
  ['0131', '', 'Méga-Lokhlass', 'Glace', { d:1.12, wt:1.1 }],
  ['0142', '', 'Méga-Ptéra', 'Roche', { d:1.15, sp:1.08 }],
  ['0149', '', 'Méga-Dracolosse', 'Dragon', { d:1.15, wt:1.05 }],
  ['0150', 'x', 'Méga-Mewtwo X', 'Psy', { d:1.2, wt:1.05 }],
  ['0150', 'y', 'Méga-Mewtwo Y', 'Psy', { d:1.12, sp:1.1 }],
  ['0181', '', 'Méga-Pharamp', 'Électrik', { d:1.12, wt:1.05 }],
  ['0208', '', 'Méga-Steelix', 'Acier', { d:1.12, wt:1.25 }],
  ['0212', '', 'Méga-Cizayox', 'Insecte', { d:1.18, wt:1.05, sp:1.03 }],
  ['0214', '', 'Méga-Scarhino', 'Insecte', { d:1.18, wt:1.05 }],
  ['0229', '', 'Méga-Démolosse', 'Ténèbres', { d:1.15, sp:1.05 }],
  ['0248', '', 'Méga-Tyranocif', 'Roche', { d:1.15, wt:1.2 }],
  ['0254', '', 'Méga-Jungko', 'Plante', { d:1.15, sp:1.08 }],
  ['0257', '', 'Méga-Braségali', 'Feu', { d:1.15, sp:1.05 }],
  ['0260', '', 'Méga-Laggron', 'Eau', { d:1.15, wt:1.1 }],
  ['0282', '', 'Méga-Gardevoir', 'Psy', { d:1.15, sp:1.03 }],
  ['0303', '', 'Méga-Mysdibule', 'Acier', { d:1.15, wt:1.05 }],
  ['0306', '', 'Méga-Galeking', 'Acier', { d:1.15, wt:1.2 }],
  ['0308', '', 'Méga-Charmina', 'Combat', { d:1.15, sp:1.06 }],
  ['0310', '', 'Méga-Élecsprint', 'Électrik', { d:1.15, sp:1.1 }],
  ['0319', '', 'Méga-Sharpedo', 'Eau', { d:1.15, sp:1.05 }],
  ['0323', '', 'Méga-Camérupt', 'Feu', { d:1.15, wt:1.15 }],
  ['0334', '', 'Méga-Altaria', 'Dragon', { d:1.1, wt:1.05 }],
  ['0354', '', 'Méga-Branette', 'Spectre', { d:1.08, sp:1.08 }],
  ['0359', '', 'Méga-Absol', 'Ténèbres', { d:1.18, sp:1.05 }],
  ['0362', '', 'Méga-Oniglali', 'Glace', { d:1.12, wt:1.1 }],
  ['0373', '', 'Méga-Drattak', 'Dragon', { d:1.15, sp:1.08 }],
  ['0376', '', 'Méga-Métalosse', 'Acier', { d:1.18, wt:1.15 }],
  ['0380', '', 'Méga-Latias', 'Dragon', { d:1.12, sp:1.05 }],
  ['0381', '', 'Méga-Latios', 'Dragon', { d:1.12, sp:1.05 }],
  ['0384', '', 'Méga-Rayquaza', 'Dragon', { d:1.2, wt:1.1 }],
  ['0428', '', 'Méga-Lockpin', 'Normal', { d:1.12, wt:1.05 }],
  ['0445', '', 'Méga-Carchacrok', 'Dragon', { d:1.15, wt:1.05, sp:1.05 }],
  ['0448', '', 'Méga-Lucario', 'Combat', { d:1.16, sp:1.08 }],
  ['0452', '', 'Méga-Drascore', 'Poison', { d:1.12, wt:1.05 }],
  ['0460', '', 'Méga-Blizzaroi', 'Plante', { d:1.12, wt:1.15 }],
  ['0479', '', 'Méga-Motisma', 'Électrik', { d:1.12, sp:1.08 }],
  ['0485', '', 'Méga-Heatran', 'Feu', { d:1.12, wt:1.15 }],
  ['0530', '', 'Méga-Minotaupe', 'Sol', { d:1.18, sp:1.08 }],
  ['0534', '', 'Méga-Bétochef', 'Combat', { d:1.18, wt:1.1 }],
  ['0553', '', 'Méga-Crocorible', 'Sol', { d:1.18, wt:1.1 }],
  ['0563', '', 'Méga-Tutankafer', 'Spectre', { d:1.12, wt:1.1 }],
  ['0589', '', 'Méga-Lançargot', 'Insecte', { d:1.12, wt:1.05 }],
  ['0609', '', 'Méga-Lugulabre', 'Spectre', { d:1.15, sp:1.05 }],
  ['0623', '', 'Méga-Golemastoc', 'Sol', { d:1.18, wt:1.15 }],
  ['0625', '', 'Méga-Scalproie', 'Ténèbres', { d:1.18, sp:1.05 }],
  ['0635', '', 'Méga-Trioxhydre', 'Ténèbres', { d:1.15, wt:1.1 }],
  ['0637', '', 'Méga-Pyrax', 'Insecte', { d:1.12, wt:1.05 }],
  ['0652', '', 'Méga-Blindépique', 'Plante', { d:1.15, wt:1.2 }],
  ['0655', '', 'Méga-Goupelin', 'Feu', { d:1.12, sp:1.06 }],
  ['0658', '', 'Méga-Amphinobi', 'Eau', { d:1.15, sp:1.08 }],
  ['0671', '', 'Méga-Florges', 'Fée', { d:1.12, wt:1.05 }],
  ['0681', '', 'Méga-Exagide', 'Acier', { d:1.15, wt:1.05 }],
  ['0719', '', 'Méga-Diancie', 'Roche', { d:1.15, sp:1.03 }],
  ['0720', '', 'Méga-Hoopa', 'Psy', { d:1.15, wt:1.1 }],
  ['0740', '', 'Méga-Crabominable', 'Combat', { d:1.18, wt:1.15 }],
  ['0754', '', 'Méga-Floramantis', 'Plante', { d:1.12, sp:1.06 }],
  ['0768', '', 'Méga-Sarmuraï', 'Insecte', { d:1.15, wt:1.05 }],
  ['0778', '', 'Méga-Mimiqui', 'Spectre', { d:1.12, sp:1.06 }],
  ['0800', '', 'Ultra-Necrozma', 'Psy', { d:1.22, wt:1.1, sp:1.05 }],
  ['0801', '', 'Méga-Magearna', 'Acier', { d:1.12, wt:1.05 }],
  ['0870', '', 'Méga-Hoplopop', 'Combat', { d:1.15, wt:1.1 }],
];
const MEGA_OF = {};                 // id de base → [index des formes méga]
const MEGAS_OF_FAM = {};            // famille → [index des formes méga]
(function addMegas() {
  for (const [base, suf, name, type, tune] of MEGAS) {
    const bi = CHAR_BY_ID[base]; if (bi === undefined) continue;
    const baseCh = CHARS[bi], brow = ROSTER[bi];
    const id = 'm' + base + suf;
    if (CHAR_BY_ID[id] !== undefined) continue;
    const col = shade(TYPE_COL[type] || baseCh.color, .08);
    const row = [id, name, col, brow[3], brow[4], brow[5], brow[6], brow[7], brow[8], tune];
    const ch = buildChar(row, CHARS.length);
    ch.mega = base; ch.baseId = base;
    CHARS.push(ch); CHAR_BY_ID[id] = ch.idx;
    TYPE_OF[id] = type;
    (MEGA_OF[base] = MEGA_OF[base] || []).push(ch.idx);
    if (FAM_OF[base] !== undefined) (MEGAS_OF_FAM[FAM_OF[base]] = MEGAS_OF_FAM[FAM_OF[base]] || []).push(ch.idx);
    FAM_OF[id] = FAM_OF[base];
  }
})();

// Fusions légendaires officielles (Kyurem, Necrozma, Calyrex…) : jouables directement, avec leur vraie illustration officielle
// (PokeAPI/sprites, n° art). head/body/tail servent seulement pour la famille et les talents.
// Format : id, nom, tête, corps, queue, type, taille, style, [spéciaux], ultime signature, art
const FUSION_DEFS = [
  { id:'fu646b', art:10023, name:'Kyurem Blanc', head:'0646', body:'0643', tail:'0643', type:'Dragon', size:'XL', style:'heavy', kit:['beam','dash','burst','boost'],
    sig:{ name:'Fureur Glaciale', color:'#bfe8ff', dur:3.6, parts:[{ e:'rain', at:0, rock:false }, { e:'blast', at:1.2, len:1400, hh:210 }] } },
  { id:'fu646n', art:10022, name:'Kyurem Noir', head:'0646', body:'0644', tail:'0644', type:'Dragon', size:'XL', style:'heavy', kit:['beam','tackle','burst','quake'],
    sig:{ name:'Éclair Croisé', color:'#ffe84a', dur:3.6, parts:[{ e:'strike', at:0 }, { e:'blast', at:1.1, len:1500, hh:200 }] } },
  { id:'fu800s', art:10155, name:'Necrozma Crinière du Soleil', head:'0800', body:'0791', tail:'0791', type:'Psy', size:'XL', style:'reach', kit:['orb','slash','burst','reflect'],
    sig:{ name:'Éclipse Solaire', color:'#ffd05a', dur:3.7, parts:[{ e:'nova', at:0, n:3, gap:.5, r1:620 }, { e:'blast', at:1.5, len:1400, hh:200 }] } },
  { id:'fu800l', art:10156, name:'Necrozma Ailes de la Lune', head:'0800', body:'0792', tail:'0792', type:'Psy', size:'XL', style:'reach', kit:['homing','slash','warp','reflect'],
    sig:{ name:'Éclipse Lunaire', color:'#b0a0ff', dur:3.7, parts:[{ e:'swarm', at:0 }, { e:'rain', at:1.1, rock:false }] } },
  { id:'fu898f', art:10194, name:"Calyrex Cavalier d'Effroi", head:'0898', body:'0897', tail:'0897', type:'Spectre', size:'XL', style:'fast', kit:['homing','dash','teleport','boost'],
    sig:{ name:'Cavalcade des Ombres', color:'#9a5ae0', dur:3.5, dark:true, parts:[{ e:'swarm', at:0 }, { e:'sweep', at:1.2 }] } },
  { id:'fu898i', art:10193, name:'Calyrex Cavalier Glaciaire', head:'0898', body:'0896', tail:'0896', type:'Glace', size:'XL', style:'heavy', kit:['spread','tackle','rocket','quake'],
    sig:{ name:'Cavalcade de Givre', color:'#9fe8ff', dur:3.5, parts:[{ e:'rain', at:0, rock:false }, { e:'quake', at:1.2 }] } },
];
const CANON_FORMS = [];
(function addFusions() {
  for (const f of FUSION_DEFS) {
    if (CHAR_BY_ID[f.id] !== undefined) continue;
    if (CHAR_BY_ID[f.head] === undefined || CHAR_BY_ID[f.body] === undefined || CHAR_BY_ID[f.tail] === undefined) continue;
    const col = shade(TYPE_COL[f.type] || '#cccccc', .05);
    const row = [f.id, f.name, col, f.size, f.style].concat(f.kit);
    const ch = buildChar(row, CHARS.length);
    ch.custom = { head:f.head, body:f.body, tail:f.tail }; ch.canon = true; ch.art = f.art;
    CHARS.push(ch); CHAR_BY_ID[f.id] = ch.idx; CANON_FORMS.push(ch.idx);
    TYPE_OF[f.id] = f.type; SIG_ULT[f.id] = f.sig;
  }
})();
const SPECIAL_FORMS = () => CANON_FORMS.concat(Object.keys(MEGA_OF).flatMap(k => MEGA_OF[k]));
const megaCount = () => Object.keys(MEGA_OF).reduce((n, k) => n + MEGA_OF[k].length, 0);
