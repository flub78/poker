// Exercice « Quelle règle ? » (niveaux 2 et 3) : une situation complète, tous thèmes mélangés, comme
// à la table. On choisit d'abord la règle du cours qui s'applique, puis l'action. La correction
// sépare « règle non reconnue » et « règle mal appliquée ». Logique : situations.js, annonce.js.
import { h } from '../js/dom.js';
import { cardRow, short } from '../js/cards.js';
import { makePractice, multiAsk } from '../js/serie.js';
import { legalActions } from './moteur/table.js';
import { positions, bbText, potTotal } from './positions.js';
import { actionText } from './journal.js';
import { actionLabel } from './mentor.js';
import { rulesFor, ruleById, diagnose } from './annonce.js';
import { drawSituation, judgeSituation } from './situations.js';

const STREETS = { preflop: 'Avant le flop', flop: 'Flop', turn: 'Turn', river: 'River' };
const VERDICT = {
  juste: 'Bonne règle, bon coup.',
  'mal appliquée': 'Bonne règle, mais mal appliquée.',
  chance: 'Bon coup, mais pour une autre raison : la règle n\'est pas la bonne.',
  'mauvaise règle': 'La règle n\'est pas la bonne, et le coup non plus.',
};

// Le récit de la main, une ligne par tour d'enchères ; les joueurs sont nommés par leur position.
function story(q) {
  const { hand, seat } = q;
  const pos = positions(hand);
  const lines = [];
  for (const [street, name] of Object.entries(STREETS)) {
    const acts = hand.history.filter((e) => e.street === street && e.type !== 'sb' && e.type !== 'bb');
    if (!acts.length) continue;
    lines.push(h('li', {}, `${name} : ${acts.map((e) => (e.seat === seat ? e.type === 'fold' ? 'vous vous couchez' : `vous ${actionText(e, hand.bb, true)}` : `${pos[e.seat]} ${actionText(e, hand.bb)}`)).join(', ')}.`));
  }
  return lines.length ? h('ul', { class: 'table-story' }, lines) : h('p', { class: 'meta' }, 'Vous êtes le premier à parler.');
}

function scene(q) {
  const { hand, seat } = q;
  const s = hand.seats[seat];
  const legal = legalActions(hand);
  return h('div', {},
    h('div', { class: 'split-hand' },
      h('div', {}, h('div', { class: 'board-label quiet' }, 'Vos cartes'), cardRow(s.hole, 'sm')),
      hand.board.length ? h('div', { class: 'board' }, h('div', { class: 'board-label' }, `Tableau (${hand.street})`), cardRow(hand.board, 'sm')) : null),
    h('p', { class: 'question' }, `Position : ${positions(hand)[seat]} · Pot : ${bbText(potTotal(hand), hand.bb)} · À payer : ${legal.toCall ? bbText(legal.toCall, hand.bb) : 'rien'} · Votre tapis : ${bbText(s.stack, hand.bb)}`),
    story(q));
}

const ask = multiAsk((q) => {
  const { hand } = q;
  const legal = legalActions(hand);
  return [
    { name: 'regle', label: '1. Quelle règle s\'applique ?', stack: true, options: rulesFor(q.level, hand.street).map((r) => ({ value: r.id, label: r.label })) },
    { name: 'action', label: '2. Que faites-vous ?', options: [
      legal.check ? { value: 'check', label: 'Checker' } : { value: 'fold', label: 'Se coucher' },
      legal.call ? { value: 'call', label: `Suivre ${bbText(legal.toCall, hand.bb)}` } : null,
      legal.raise ? { value: 'raise', label: hand.currentBet > 0 ? 'Relancer' : 'Miser' } : null,
    ].filter(Boolean) },
  ];
});

function check(q, v) {
  const r = judgeSituation(q, v);
  const rule = ruleById(q.rule);
  return {
    ok: r.ruleOk && r.moveOk,
    body: h('div', {},
      h('p', {}, h('strong', {}, VERDICT[diagnose(r.ruleOk, r.moveOk)])),
      h('p', {}, r.ruleOk ? '✓ ' : '✗ ', 'Règle : ', h('strong', {}, rule.label), ` (${rule.code}).`),
      h('p', {}, r.moveOk ? '✓ ' : '✗ ', 'Coup du cours : ', h('strong', {}, actionLabel(r.advice.action, q.hand, r.legal)),
        r.moveOk && r.j.avance ? `. Le vôtre est juste, en avance (règles du niveau ${r.j.avance.rules}).`
          : r.moveOk && r.j.verdict !== 'conforme' ? '. Le vôtre est défendable.' : '.'),
      h('ul', {}, r.advice.raisons.map((x) => h('li', {}, x.texte)))),
  };
}

export function regleExercice({ level, competences }) {
  return makePractice({
    id: 'regle', title: 'Quelle règle ?', competences,
    summary: 'Une situation de table complète, tous thèmes mélangés : reconnaissez la règle qui s\'applique, puis choisissez votre coup.',
    count: 10,
    goal: 'À la table, personne ne vous dit quelle règle utiliser : visez 8 sur 10, puis passez au simulateur avec « J\'annonce ».',
    question: (s) => ({
      make: (rand) => drawSituation(rand, { level, step: s.step ?? null }),
      scene, ask, check,
      title: (q) => `${q.hand.seats[q.seat].hole.map(short).join(' ')} · ${ruleById(q.rule).label}`,
    }),
  });
}
