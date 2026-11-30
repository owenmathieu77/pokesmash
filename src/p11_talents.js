
// ================================================================ TALENTS : chaque Pokémon a son identité de jeu
const TAL = {
  adapt:     { icon:'🔄', name:'Adaptabilité',   desc:'Un saut aérien supplémentaire.' },
  rage:      { icon:'🔥', name:'Cœur ardent',    desc:'Plus vous êtes blessé, plus vous frappez fort (jusqu\'à +35 %).' },
  hydrate:   { icon:'💧', name:'Hydratation',    desc:'Régénère des dégâts après 3 s sans être touché.' },
  photo:     { icon:'🌿', name:'Photosynthèse',  desc:'Immobile au sol, vous régénérez lentement.' },
  static:    { icon:'⚡', name:'Statik',         desc:'Qui vous frappe risque la paralysie (20 %).' },
  chill:     { icon:'❄️', name:'Gel persistant', desc:'Vos coups ralentissent l\'adversaire pendant 2 s.' },
  combo:     { icon:'🥊', name:'Enchaînement',   desc:'Chaque coup d\'une série (1,2 s) augmente vos dégâts, jusqu\'à +50 %.' },
  toxic:     { icon:'☠️', name:'Toxine',         desc:'Vos coups empoisonnent souvent (25 %).' },
  heavy:     { icon:'⛰️', name:'Poids lourd',    desc:'Vous êtes éjecté 15 % moins loin.' },
  glide:     { icon:'🪽', name:'Plané',          desc:'Maintenez saut en chute pour planer.' },
  focus:     { icon:'🎯', name:'Concentration',  desc:'4 s sans être touché : le prochain coup fait +35 % de dégâts.' },
  frenzy:    { icon:'💢', name:'Frénésie',       desc:'Attaques 15 % plus rapides.' },
  armor:     { icon:'🛡️', name:'Carapace',       desc:'En attaque, les coups faibles (< 9) ne vous interrompent pas.' },
  phantom:   { icon:'👻', name:'Intangible',     desc:'18 % de chances d\'esquiver un coup.' },
  momentum:  { icon:'🐲', name:'Fureur',         desc:'Après un K.O., +25 % de dégâts pendant 12 s.' },
  lifesteal: { icon:'🩸', name:'Vol de vie',     desc:'Vous soigne de 18 % des dégâts infligés.' },
  aura:      { icon:'✨', name:'Aura féerique',  desc:'Soigne lentement vous et vos alliés proches.' },
  slowfield: { icon:'⏳', name:'Distorsion',     desc:'Les adversaires proches sont ralentis de 20 %.' },
};
const TAL_BY_TYPE = { Normal:'adapt', Feu:'rage', Eau:'hydrate', Plante:'photo', Électrik:'static', Glace:'chill', Combat:'combo', Poison:'toxic', Sol:'heavy', Vol:'glide', Psy:'focus', Insecte:'frenzy', Roche:'armor', Spectre:'phantom', Dragon:'momentum', Ténèbres:'lifesteal', Acier:'armor', Fée:'aura' };
const TAL_SIG_ID = {   // talents signature des Pokémon populaires (valables pour toute leur famille d'évolution)
  '0025':['static', 'frenzy'], '0448':['combo', 'rage'], '0150':['focus', 'slowfield'], '0094':['phantom', 'lifesteal'], '0658':['frenzy', 'chill'], '0249':['glide', 'hydrate'],
  '0384':['momentum', 'glide'], '0493':['adapt', 'aura'], '0151':['adapt', 'focus'], '0571':['phantom', 'focus'], '0383':['rage', 'heavy'], '0382':['hydrate', 'slowfield'],
  '0257':['combo', 'rage'], '0445':['momentum', 'heavy'], '0282':['aura', 'focus'], '0133':['adapt', 'frenzy'], '0143':['armor', 'heavy'], '0197':['lifesteal', 'phantom'],
  '0700':['aura', 'frenzy'], '0807':['static', 'combo'], '0487':['phantom', 'momentum'], '0483':['slowfield', 'armor'], '0484':['slowfield', 'focus'], '0130':['hydrate', 'momentum'],
  '0149':['momentum', 'glide'], '0248':['armor', 'rage'], '0003':['photo', 'toxic'], '0009':['armor', 'hydrate'], '0212':['combo', 'armor'], '0359':['focus', 'lifesteal'],
  '0373':['momentum', 'glide'], '0006':['rage', 'glide'], '0250':['rage', 'aura'], '0491':['phantom', 'lifesteal'],
};
const TAL_SIG_FAM = {}; Object.keys(TAL_SIG_ID).forEach(id => { if (FAM_OF[id] !== undefined) TAL_SIG_FAM[FAM_OF[id]] = TAL_SIG_ID[id]; });
const talCache = {};
function talentsOf(ch) {
  if (talCache[ch.id]) return talCache[ch.id];
  const hid = ch.custom ? ch.custom.head : ch.id, fam = FAM_OF[hid];
  let out = fam !== undefined && TAL_SIG_FAM[fam] ? TAL_SIG_FAM[fam].slice() : null;
  if (!out) {
    const t1 = TAL_BY_TYPE[ultTypeOf(ch)] || 'adapt', pool = Object.keys(TAL).filter(k => k !== t1);
    out = [t1, pool[hashStr('talent' + (fam !== undefined ? fam : hid)) % pool.length]];   // le 2e talent est propre à la famille
  }
  if (ch.custom) { const bt = TAL_BY_TYPE[TYPE_OF[ch.custom.body]]; if (bt && !out.includes(bt)) out = [out[0], bt]; }   // fusion : tête + corps
  return talCache[ch.id] = out;
}
const hasT = (f, id) => !!f.tal && f.tal.indexOf(id) >= 0;
const talentIcons = ch => talentsOf(ch).map(k => TAL[k].icon).join('');
const talentLine = ch => talentsOf(ch).map(k => TAL[k].icon + ' ' + TAL[k].name).join(' · ');
function talentBlock(ch) { return h('div', { class:'talents' }, talentsOf(ch).concat(['@arch']).map(k => k === '@arch' ? archBlock(ch) : h('div', { class:'tal', title:TAL[k].desc }, h('b', null, TAL[k].icon + ' ' + TAL[k].name + ' : '), TAL[k].desc))); }
