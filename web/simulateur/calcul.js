// Calculateur d'équité simplifié du niveau 3 (règle du 2 et du 4), affiché dans l'Indice et dans
// l'évaluation de la partie, à partir du niveau 3 seulement.
//   - outs (C3.1), détaillés par sorte, et outs « sales » : une carte qui complète votre main mais
//     met une troisième carte d'une couleur au tableau (couleur possible pour l'adversaire, quand
//     votre main n'est pas une couleur), ou apparie un tableau déjà apparié (full possible, quand
//     votre main est sous le full) ;
//   - équité par la règle du 2 et du 4 (C3.2), et au flop, la chance sur le turn seul ;
//   - face à une mise : équité requise (C3.3) et comparaison.
// L'équité compte tous les outs, comme les règles des bots ; les outs propres sont donnés à côté.
// JavaScript pur, testé sous Node (tests/simulateur/calcul.test.js).
import { outCards } from './regles/force.js';
import { evaluate, CAT } from '../niveau-1/evaluator.js';
import { ruleOf24 } from '../niveau-3/odds.js';

export const CALCUL_LEVEL = 3;              // niveau à partir duquel le calcul est montré

const RANK = { 10: '10', 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
const SUIT = { S: '♠', H: '♥', D: '♦', C: '♣' };
export const cardText = (c) => `${RANK[c.r] || c.r}${SUIT[c.s]}`;
const pct = (x) => `${String(Math.round(x)).replace('.', ',')} %`;

// Pourquoi l'out « card » est sale, ou null s'il est propre.
export function dirtyReason(hole, board, card) {
  const after = [...board, card];
  const mine = evaluate([...hole, ...after])[0];
  const suited = after.filter((c) => c.s === card.s).length;
  if (mine < CAT.FLUSH && suited >= 3 && board.filter((c) => c.s === card.s).length < 3) return 'couleur';
  const pairedBefore = board.some((c, i) => board.findIndex((d) => d.r === c.r) !== i);
  if (mine < CAT.FULL && pairedBefore && board.some((c) => c.r === card.r)) return 'full';
  return null;
}

// Le calcul pour un joueur : hole, board (3 ou 4 cartes), toCall (à payer, 0 si personne n'a misé),
// pot (total au milieu, mise adverse comprise). Renvoie null hors flop et turn, ou sans out.
export function calcul(hole, board, toCall = 0, pot = 0) {
  if (board.length !== 3 && board.length !== 4) return null;
  const list = outCards(hole, board);
  if (!list.length) return null;
  const street = board.length === 3 ? 'flop' : 'turn';
  const n = list.length;
  const kinds = [];
  for (const { kind } of list) {
    const k = kinds.find((x) => x.kind === kind);
    if (k) k.n++; else kinds.push({ kind, n: 1 });
  }
  const sales = list.map(({ card }) => ({ card, why: dirtyReason(hole, board, card) })).filter((x) => x.why);
  const out = {
    street, outs: n, kinds, sales: sales.map((x) => ({ card: cardText(x.card), why: x.why })),
    propres: n - sales.length,
    equity: ruleOf24(n, street),
    equityPropres: ruleOf24(n - sales.length, street),
    turnOnly: street === 'flop' ? n * 2 : null,
    toCall, pot, needed: null,
  };
  if (toCall > 0) out.needed = (100 * toCall) / (pot + toCall);
  return out;
}

// Le calcul en lignes de texte, pour l'Indice et l'évaluation. money : jetons → texte (« 2 BB »).
export function calculLines(c, money = String) {
  const lines = [];
  const detail = c.kinds.length > 1 ? ` (${c.kinds.map((k) => `${k.kind} ${k.n}`).join(', ')})` : ` (${c.kinds[0].kind})`;
  lines.push({ code: 'C3.1', texte: `Outs : ${c.outs}${detail}.` });
  if (c.sales.length) {
    const why = { couleur: 'troisième carte d\'une couleur au tableau', full: 'tableau apparié une deuxième fois' };
    const list = c.sales.map((s) => `${s.card} (${why[s.why]})`).join(', ');
    lines.push({ code: 'C3.1', texte: `Dont ${c.sales.length} out${c.sales.length > 1 ? 's' : ''} sale${c.sales.length > 1 ? 's' : ''} : ${list}. Outs propres : ${c.propres}, soit environ ${pct(c.equityPropres)}.` });
  }
  const formula = c.street === 'turn' ? `${c.outs} × 2` : c.outs > 8 ? `${c.outs} × 4 − ${c.outs - 8}` : `${c.outs} × 4`;
  lines.push({ code: 'C3.2', texte: `Équité : ${formula} = ${pct(c.equity)} ${c.street === 'flop' ? 'd\'ici la river' : 'à la river'}${c.turnOnly !== null ? ` ; sur le turn seul, environ ${pct(c.turnOnly)}` : ''}.` });
  if (c.needed === null) {
    lines.push({ code: 'C3.3', texte: 'Personne n\'a misé : rien à payer pour voir la carte suivante.' });
  } else {
    lines.push({ code: 'C3.3', texte: `Équité requise : ${money(c.toCall)} à payer pour un pot de ${money(c.pot + c.toCall)}, votre paiement compris, soit ${pct(c.needed)}.` });
    lines.push({ code: 'C3.3', texte: c.equity >= c.needed ? `${pct(c.equity)} ≥ ${pct(c.needed)} : assez d'équité pour suivre.` : `${pct(c.equity)} < ${pct(c.needed)} : pas assez d'équité pour suivre.` });
  }
  return lines;
}
