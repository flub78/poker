// Reconnaître la règle du cours qui s'applique, avant d'agir : exercice « Quelle règle ? »
// (exercice-regle.js) et réglage « J'annonce » du simulateur (simulateur.js).
//
// La bonne réponse se déduit du conseil du bot (decider, bots.js) : elle est donc toujours d'accord
// avec l'Indice et le mentor. Avant le flop : tous les niveaux. Après le flop : niveaux 1 à 3 (le
// schéma de C2.3, puis outs et cote du pot) ; à partir du niveau 4, les raisons de miser sont trop
// nombreuses pour une liste courte, on n'annonce plus.
// JavaScript pur, testé sous Node (tests/simulateur/annonce.test.js).
import { playLevel } from './bots.js';

// from : premier niveau où la règle s'apprend.
export const RULES = [
  { id: 'liste', phase: 'preflop', from: 2, code: 'C2.2', label: 'Personne n\'a relancé : la liste de ma position' },
  { id: 'relance', phase: 'preflop', from: 2, code: 'C2.2', label: 'Une seule relance : la liste face à une relance' },
  { id: 'surrelance', phase: 'preflop', from: 2, code: 'C2.2', label: 'Deux relances ou plus : la liste face à une sur-relance' },
  { id: 'brelan', phase: 'preflop', from: 3, code: 'C3.4', label: 'Petite paire hors liste, gros tapis : payer pour le brelan' },
  { id: 'valeur', phase: 'postflop', from: 2, code: 'C2.3', label: 'Main forte, ou top paire sans mise adverse : miser ou relancer' },
  { id: 'prudence', phase: 'postflop', from: 2, code: 'C2.3', label: 'Top paire face à une mise : suivre une mise, pas une relance' },
  { id: 'rien', phase: 'postflop', from: 2, code: 'C2.3', label: 'Moins que top paire : ne rien mettre dans le pot « pour voir »' },
  { id: 'tirage', phase: 'postflop', from: 3, code: 'C3.3', label: 'Tirage face à une mise : comparer outs et cote du pot' },
];
export const ruleById = (id) => RULES.find((r) => r.id === id) ?? null;

// Règles proposées au joueur ; liste vide : rien à annoncer ici (après le flop dès le niveau 4).
export function rulesFor(level, street) {
  const lvl = playLevel(level);
  const phase = street === 'preflop' ? 'preflop' : 'postflop';
  if (phase === 'postflop' && lvl >= 4) return [];
  return RULES.filter((r) => r.phase === phase && r.from <= lvl);
}

// Règles acceptées pour une décision, la principale d'abord ; [] si elle ne s'annonce pas.
export function acceptedRules(advice) {
  const f = advice.facts || {};
  if (f.street === 'preflop') {
    if (!f.sit) return [];
    if (advice.raisons.some((x) => x.code === 'C3.4')) return ['brelan'];
    if (f.sit.type === 'open' || f.sit.type === 'bb') return ['liste'];
    return [f.sit.type === 'vsRaise' ? 'relance' : 'surrelance'];
  }
  if (!f.cls || (advice.level ?? 0) >= 4) return [];
  if (f.outs !== undefined) {
    // Tirage trop faible, couché : l'autre lecture mène au même coup, elle est juste aussi.
    if (advice.action.type !== 'fold') return ['tirage'];
    if (f.cls === 'top') return ['tirage', 'prudence'];
    return f.outs < 8 ? ['tirage', 'rien'] : ['tirage'];
  }
  if (f.cls === 'forte') return ['valeur'];
  if (f.cls === 'top') return [f.faced ? 'prudence' : 'valeur'];
  return ['rien'];
}

// Juge une annonce : { ok, regle } (regle : la règle principale), ou null si rien ne s'annonçait.
export function judgeAnnonce(id, advice) {
  const accepted = acceptedRules(advice);
  return accepted.length ? { ok: accepted.includes(id), regle: accepted[0] } : null;
}

// Diagnostic d'un coup annoncé : 'juste', 'mal appliquée' (bonne règle, mauvais coup), 'chance'
// (mauvaise règle, bon coup) ou 'mauvaise règle'.
export const diagnose = (ruleOk, moveOk) => (ruleOk ? (moveOk ? 'juste' : 'mal appliquée') : (moveOk ? 'chance' : 'mauvaise règle'));

// Bilan des annonces d'une partie (décisions de partie.js), ou null s'il n'y en a pas.
// Un coup repris au mentor compte comme mal joué : le coup choisi d'abord était faux.
// missed : règles non reconnues, de la plus fréquente à la moins fréquente.
export function summarizeAnnonces(decisions) {
  const mine = decisions.filter((d) => d.annonce);
  if (!mine.length) return null;
  const counts = { juste: 0, 'mal appliquée': 0, chance: 0, 'mauvaise règle': 0 };
  const missed = new Map();
  for (const d of mine) {
    counts[diagnose(d.annonce.ok, d.verdict !== 'erreur' && d.mentor !== 'repris')]++;
    if (!d.annonce.ok) missed.set(d.annonce.regle, (missed.get(d.annonce.regle) || 0) + 1);
  }
  return {
    total: mine.length, recognized: counts.juste + counts['mal appliquée'], counts,
    missed: [...missed.entries()].sort((a, b) => b[1] - a[1]).map(([id, count]) => ({ id, count })),
  };
}
