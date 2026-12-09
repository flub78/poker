// Dessin du journal d'une main (journal.js) : à la table (simulateur.js) et dans l'historique des
// parties (revue.js, page Profil).
import { h } from '../js/dom.js';
import { cardImg } from '../js/cards.js';

// Une ligne avec cartes : son libellé (avant « : »), puis les cartes en miniature ; sur le tableau,
// les cartes de la rue en cours sont mises en avant. Le texte complet reste pour les lecteurs
// d'écran (aria-label). after(l, i) : contenu ajouté sous la ligne i (facultatif).
export function journalList(lines, human, after = () => null) {
  const item = (l, i) => {
    const cls = `sim-log-${l.kind}${l.seat === human ? ' you' : ''}${l.type === 'raise' ? ' raise' : ''}`;
    if (!l.cards) return h('li', { class: cls }, l.text, after(l, i));
    const label = l.text.slice(0, l.text.indexOf(' : '));
    const note = /\(([^)]*)\)$/.exec(l.text);
    const old = l.kind === 'street' ? l.cards.length - l.newCards : 0;
    return h('li', { class: `${cls} sim-log-cards`, 'aria-label': l.text },
      h('span', { 'aria-hidden': 'true' }, `${label} :`),
      h('span', { class: 'sim-log-row', 'aria-hidden': 'true' },
        l.cards.map((c, k) => { const img = cardImg(c, 'xs'); if (k < old) img.classList.add('dim'); return img; })),
      l.kind === 'hand' && note ? h('span', { class: 'sim-log-note', 'aria-hidden': 'true' }, note[1]) : null);
  };
  return h('ol', {}, lines.map(item));
}
