// Mains d'une partie terminée, gardées avec son résumé dans l'historique (historique.js) pour être
// revues sur la page Profil. Une main tient en peu de place : sa graine (les cartes), le bouton,
// les tapis de départ et la suite des actions ; le moteur la reconstruit à l'identique, quelles que
// soient les règles des bots au moment où on la revoit. On garde aussi le verdict du mentor sur
// chacun de vos coups et, pour ceux qui ne sont pas conformes, son conseil et ses explications.
// JavaScript pur, testé sous Node (tests/simulateur/archive.test.js).
import { newHand, act } from './moteur/table.js';
import { rng } from '../js/cards.js';

const CODE = { fold: 'f', check: 'x', call: 'c' };
const TYPE = { f: 'fold', x: 'check', c: 'call' };
const VERDICT = { conforme: 'c', défendable: 'd', erreur: 'e' };
export const VERDICT_OF = { c: 'conforme', d: 'défendable', e: 'erreur' };

// Actions d'une main (hors blinds) en texte : « r5 f f c x r12 c ».
export const encodeActions = (history) => history.filter((e) => e.type !== 'sb' && e.type !== 'bb')
  .map((e) => (e.type === 'raise' ? `r${e.to}` : CODE[e.type])).join(' ');
export const decodeActions = (text) => (text ? text.split(' ') : [])
  .map((a) => (a[0] === 'r' ? { type: 'raise', to: Number(a.slice(1)) } : { type: TYPE[a] }));

// Ce qu'on enregistre d'une partie : { bb, joueurs, mains }. Les mains rejouées n'y sont pas.
export function archiveHands(game, human = 0) {
  const stack = game.stack;
  const mains = game.finished.filter((f) => !f.replay).map(({ hand }) => {
    const d = game.deals.find((x) => x.no === hand.no);
    const mine = game.decisions.filter((x) => !x.replay && x.hand === hand.no && x.seat === human);
    const m = { no: hand.no, seed: d.seed, button: d.button, actions: encodeActions(hand.history) };
    if (d.stacks.some((x) => x !== stack)) m.stacks = d.stacks.slice();
    if (d.rebuys?.length) m.rebuys = d.rebuys.slice();
    if (mine.length) m.verdicts = mine.map((x) => VERDICT[x.verdict]).join('');
    const avis = mine.flatMap((x, k) => (x.verdict === 'conforme' ? []
      : [{ k, conseil: x.advised, why: x.why.map((w) => ({ code: w.code, texte: w.texte })) }]));
    if (avis.length) m.avis = avis;
    return m;
  });
  return { bb: game.bb, stack, joueurs: game.players.map((p) => ({ nom: p.name, niveau: p.level })), mains };
}

// Reconstruit une main enregistrée : la main du moteur, terminée (history, result…).
export function rebuildHand(party, m) {
  const stacks = m.stacks ?? party.joueurs.map(() => party.stack);
  const hand = newHand({ stacks: stacks.slice(), button: m.button, sb: party.bb / 2, bb: party.bb, rand: rng(m.seed) });
  hand.no = m.no;
  hand.rebuys = m.rebuys ?? [];
  for (const a of decodeActions(m.actions)) act(hand, a);
  if (!hand.done) throw new Error(`Main ${m.no} incomplète.`);
  return hand;
}

// Vos coups dans une main, dans l'ordre : { verdict, conseil?, why? }.
export function yourMoves(m) {
  return [...(m.verdicts ?? '')].map((v, k) => {
    const a = m.avis?.find((x) => x.k === k);
    return { verdict: VERDICT_OF[v], ...(a ? { conseil: a.conseil, why: a.why } : {}) };
  });
}
