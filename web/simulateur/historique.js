// Historique des parties du simulateur, gardé dans ce navigateur (localStorage) et affiché sur la
// page Profil. Une partie n'est jamais modifiée : fusionner deux historiques (import d'un fichier)
// revient à les réunir sans doublon (même date à la seconde près et même graine).
const KEY = 'poker.simulateur.parties';
const MAX = 200;
// Les mains de chaque partie (archive.js) ne sont gardées que pour les MAX_DETAIL dernières :
// le stockage du navigateur est limité (environ 5 Mo pour toute l'application).
export const MAX_DETAIL = 50;

const keyOf = (p) => `${Math.floor(Date.parse(p.date) / 1000)}|${p.seed}`;

// Résumé enregistré d'une évaluation (evaluation.js) : nombres simples, montants en BB.
export function summarize(ev, game, date = new Date().toISOString()) {
  const you = ev.players.find((p) => p.human);
  const af = you.stats.af;
  return {
    date, seed: ev.seed, hands: ev.hands, level: you.level, judgedAt: you.judgedAt, judgedRules: you.judgedRules,
    decisions: you.decisions, ...you.counts,
    vpip: Math.round(you.stats.vpip), pfr: Math.round(you.stats.pfr),
    af: af === null ? null : af === Infinity ? 'inf' : Math.round(af * 10) / 10,
    gains: you.gains / game.bb, rules: you.byRule.slice(0, 3).map((r) => r.code),
  };
}

export function loadParties() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch { return []; }
}

// Garde les MAX parties les plus récentes, les mains des detail plus récentes seulement.
export function trim(list, detail = MAX_DETAIL) {
  const kept = list.slice().sort((a, b) => a.date.localeCompare(b.date)).slice(-MAX);
  return kept.map((p, i) => {
    if (i >= kept.length - detail || !p.mains) return p;
    const { mains, joueurs, stack, bb, ...rest } = p;
    return rest;
  });
}

// Stockage plein : on retire les mains des parties les plus anciennes, puis on réessaie.
function write(list) {
  for (const detail of [MAX_DETAIL, 20, 5, 0]) {
    try {
      localStorage.setItem(KEY, JSON.stringify(trim(list, detail)));
      return true;
    } catch { /* stockage plein ou bloqué */ }
  }
  return false;
}

export const saveParty = (party) => write([...loadParties(), party]);

// Réunit deux listes de parties sans doublon, sans rien retirer (fonction pure).
// Renvoie { list, added } : added compte les parties de incoming absentes de base.
export function mergePartyLists(base, incoming) {
  const list = Array.isArray(base) ? base.slice() : [];
  const seen = new Set(list.map(keyOf));
  const fresh = (Array.isArray(incoming) ? incoming : []).filter((p) => p && p.date && !seen.has(keyOf(p)) && seen.add(keyOf(p)));
  return { list: [...list, ...fresh].sort((a, b) => a.date.localeCompare(b.date)), added: fresh.length };
}

// Ajoute les parties absentes ; renvoie leur nombre (false si l'écriture échoue).
export function mergeParties(incoming) {
  const { list, added } = mergePartyLists(loadParties(), incoming);
  if (!added) return 0;
  return write(list) ? added : false;
}

export function clearParties() {
  try { localStorage.removeItem(KEY); } catch { /* stockage bloqué */ }
}
