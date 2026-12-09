// Revue d'une partie enregistrée (page Profil) : la liste de ses mains, puis le journal de chacune,
// avec le verdict du mentor sur chacun de vos coups et ses explications quand le coup n'était pas
// conforme. Les mains sont reconstruites par le moteur (archive.js) à l'ouverture.
import { h } from '../js/dom.js';
import { cardImg } from '../js/cards.js';
import { competenceHref } from '../js/cours.js';
import { rebuildHand, yourMoves } from './archive.js';
import { handLog } from './journal.js';
import { journalList } from './journal-vue.js';
import { positions, bbText } from './positions.js';
import { VERDICTS } from './mentor.js';

const HUMAN = 0;
const signed = (chips, bb) => `${chips > 0 ? '+' : chips < 0 ? '−' : ''}${bbText(Math.abs(chips), bb)}`;
const low = (t) => t.charAt(0).toLowerCase() + t.slice(1);

function reasons(list) {
  return h('ul', { class: 'sim-reasons' }, list.map((x) => {
    const href = x.code ? competenceHref(x.code) : null;
    const code = x.code ? (href ? h('a', { href, class: 'comp-code' }, x.code) : h('span', { class: 'comp-code' }, x.code)) : null;
    return h('li', {}, code, x.code ? ' ' : '', x.texte);
  }));
}

// Le journal d'une main, vos coups annotés.
function handDetail(party, m, hand) {
  const moves = yourMoves(m);
  const names = party.joueurs.map((j) => j.nom);
  const lines = handLog(hand, names, HUMAN);
  let k = 0;
  const after = (l) => {
    if (l.kind !== 'action' || l.seat !== HUMAN || !l.type || l.type === 'sb' || l.type === 'bb') return null;
    const mv = moves[k++];
    if (!mv) return null;
    return [' ', h('span', { class: `sim-verdict ${mv.verdict}` }, VERDICTS[mv.verdict]),
      mv.conseil ? h('div', { class: 'sim-revue-avis' }, h('p', {}, `Le mentor : ${low(mv.conseil)}.`), mv.why?.length ? reasons(mv.why) : null) : null];
  };
  return h('div', { class: 'sim-journal' }, journalList(lines, HUMAN, after));
}

// Les mains d'une partie : une ligne repliable par main, le journal construit à l'ouverture.
export function partyHands(party) {
  const levels = party.joueurs.map((j) => `${j.nom} ${j.niveau}`).join(', ');
  const items = party.mains.map((m) => {
    let hand;
    try { hand = rebuildHand(party, m); } catch (err) {
      return h('li', {}, `Main n° ${m.no} : illisible (${err.message}).`);
    }
    const moves = yourMoves(m);
    const count = (v) => moves.filter((x) => x.verdict === v).length;
    const marks = ['erreur', 'défendable'].filter(count).map((v) => h('span', { class: `sim-verdict ${v}` }, `${count(v)} ${low(VERDICTS[v])}${count(v) > 1 ? 's' : ''}`));
    const box = h('details', { class: 'sim-revue-main' },
      h('summary', {},
        h('strong', {}, `Main n° ${m.no}`), ` · ${positions(hand)[HUMAN]} · `,
        h('span', { class: 'sim-log-row' }, hand.seats[HUMAN].hole.map((c) => cardImg(c, 'xs'))),
        ` · ${signed(hand.result.net[HUMAN], party.bb)}`, marks.length ? ' · ' : '', ...marks));
    box.addEventListener('toggle', () => { if (box.open && box.children.length === 1) box.append(handDetail(party, m, hand)); });
    return h('li', {}, box);
  });
  return h('div', { class: 'sim-revue' },
    h('p', { class: 'meta' }, `Joueurs : ${levels}. Ouvrez une main pour voir son journal et l'avis du mentor sur vos coups.`),
    h('ol', { class: 'sim-revue-list' }, items));
}
