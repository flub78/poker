// Une situation complète, tirée d'une vraie main du simulateur : on joue des mains entre bots
// jusqu'à une décision qui relève de la règle voulue (annonce.js), et on s'arrête là.
// JavaScript pur, testé sous Node (tests/simulateur/annonce.test.js).
import { newHand, act, legalActions } from './moteur/table.js';
import { decider } from './bots.js';
import { acceptedRules, rulesFor } from './annonce.js';
import { judgeMove } from './mentor.js';
import { pick, rng } from '../js/cards.js';

const BB = 2;
// Adversaires variés : ceux du cours, et deux profils qui suivent ou relancent trop (C5.4).
const PLAYERS = [2, 3, 3, 'station', 'maniaque'];

// Main sans intérêt pour l'exercice : à jeter d'évidence. On en garde une partie seulement.
function dull(advice, rand) {
  const f = advice.facts;
  if (f.street === 'preflop') return ['fold', 'check'].includes(advice.action.type) && rand() < 0.7;
  return f.cls === 'rien' && f.outs === undefined && rand() < 0.6;
}

// { hand, seat, level, step, rule } : la main arrêtée au moment où seat doit parler.
export function drawSituation(rand, { level, step = null }) {
  const choices = [...rulesFor(level, 'preflop'), ...rulesFor(level, 'flop')];
  const wanted = pick(choices, rand).id;
  for (let i = 0; i < 400; i++) {
    const players = Array.from({ length: 6 }, () => pick(PLAYERS, rand));
    const hand = newHand({ stacks: Array(6).fill(100 * BB), button: Math.floor(rand() * 6), sb: BB / 2, bb: BB, rand: rng(Math.floor(rand() * 2 ** 31)) });
    while (!hand.done) {
      const seat = hand.toAct;
      const advice = decider(hand, seat, level, step);
      const [rule] = acceptedRules(advice);
      if (rule === wanted && !dull(advice, rand)) return { hand, seat, level, step, rule };
      act(hand, decider(hand, seat, players[seat]).action);
    }
  }
  // Règle introuvable (très improbable) : la première décision d'une main neuve convient toujours.
  const hand = newHand({ stacks: Array(6).fill(100 * BB), button: 0, sb: BB / 2, bb: BB, rand });
  return { hand, seat: hand.toAct, level, step, rule: acceptedRules(decider(hand, hand.toAct, level, step))[0] };
}

// Juge une réponse { regle, action } (action : type seulement ; la taille n'est pas demandée).
// Renvoie { advice, legal, ruleOk, moveOk, j } ; un coup défendable compte juste.
export function judgeSituation(q, { regle, action }) {
  const legal = legalActions(q.hand);
  const advice = decider(q.hand, q.seat, q.level, q.step);
  const played = action !== 'raise' ? { type: action }
    : advice.action.type === 'raise' ? advice.action : { type: 'raise', to: legal.raise.min };
  const { j } = judgeMove(q.hand, played, q.level, q.step);
  return { advice, legal, j, ruleOk: acceptedRules(advice).includes(regle), moveOk: j.verdict !== 'erreur' };
}
