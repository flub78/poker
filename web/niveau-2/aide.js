// Onglet Aide-mémoire du niveau 2 : l'annexe « Aide-mémoire — Niveau 2 » du cours (js/cours.js,
// renderLevelAide), complétée par la grille coloriée, que l'annexe ne peut pas dessiner. La grille se
// place à la fin de la règle 1 (tableau des familles, puis la ligne sur les blinds), avant la règle 2.
import { h } from '../js/dom.js';
import { UTG, CO, BTN, minPosition } from './strategy.js';
import { percent } from './ranges.js';
import { grid, legend } from './grid.js';

export function completerAide(body) {
  const section = h('section', { class: 'block aide-grille' },
    h('h3', {}, 'La même règle en grille'),
    h('p', { class: 'hint' }, 'Couleur de la case : première position où l\'on relance la main.'),
    legend([['pos-UTG', `UTG et MP (${percent(UTG)})`], ['pos-CO', `+ CO, SB et BB (${percent(CO)})`], ['pos-BTN', `+ BTN (${percent(BTN)})`], ['', 'Se coucher']]),
    grid({ classFor: (code) => `pos-${minPosition(code)}`, label: 'Grille des mains relancées selon la position' }));
  const regle2 = [...body.querySelectorAll('p')].find((p) => /^\s*2\./.test(p.textContent));
  if (regle2) regle2.before(section); else body.append(section);
}
