// Calculateur d'équité simplifié (web/simulateur/calcul.js) : les exemples du cours.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcul, calculLines, dirtyReason } from '../../web/simulateur/calcul.js';
import { outs } from '../../web/simulateur/regles/force.js';
import { cartes } from '../aide.js';

test('tirage couleur au flop (C3.1) : 9 outs propres, 35 % d\'ici la river (9 × 4 − 1), 18 % sur le turn seul', () => {
  const c = calcul(cartes('AH 8H'), cartes('KH 7H 2C'));
  assert.equal(c.outs, 9);
  assert.deepEqual(c.kinds, [{ kind: 'couleur', n: 9 }]);
  assert.equal(c.sales.length, 0);
  assert.equal(c.equity, 35);
  assert.equal(c.turnOnly, 18);
  assert.equal(c.needed, null);
});

test('outs sales (C3.1) : 9♣ 8♣ sur T♥ 7♥ 2♠, J♥ et 6♥ sont sales, 6 outs propres', () => {
  const c = calcul(cartes('9C 8C'), cartes('TH 7H 2S'));
  assert.equal(c.outs, 8);
  assert.deepEqual(c.sales.map((s) => s.card).sort(), ['6♥', 'J♥']);
  assert.ok(c.sales.every((s) => s.why === 'couleur'));
  assert.equal(c.propres, 6);
  assert.equal(c.equityPropres, 24);
});

test('couleur + quinte bilatérale : 15 outs, aucun sale (les outs communs donnent la couleur)', () => {
  const c = calcul(cartes('9H 8H'), cartes('TH 7H 2C'));
  assert.equal(c.outs, 15);
  assert.equal(c.sales.length, 0);
  assert.equal(c.equity, 53);                    // 15 × 4 − 7, comme la règle du cours
});

test('tableau déjà apparié : l\'out qui l\'apparie une deuxième fois est sale (full possible)', () => {
  // Tirage couleur à pique au turn sur 9♦ 4♠ 4♦ 2♠ : le 9♠ donne la couleur, mais 9 9 4 4 au tableau.
  const c = calcul(cartes('AS KS'), cartes('9D 4S 4D 2S'));
  assert.ok(c.sales.some((s) => s.card === '9♠' && s.why === 'full'));
  // A♦ et K♦ (cartes hautes) mettraient un troisième carreau au tableau : sales aussi.
  assert.deepEqual(c.sales.filter((s) => s.why === 'couleur').map((s) => s.card).sort(), ['A♦', 'K♦']);
  assert.equal(dirtyReason(cartes('AS KS'), cartes('9D 4S 4D 2S'), cartes('7S')[0]), null);
});

test('face à une mise : équité requise et comparaison (C3.3)', () => {
  // Pot de 100 avec la mise adverse de 50 déjà dedans : 50 à payer pour un pot final de 200 → 25 %.
  const c = calcul(cartes('AH 8H'), cartes('KH 7H 2C'), 50, 150);
  assert.equal(c.needed, 25);
  const lines = calculLines(c, (x) => `${x}`);
  assert.match(lines.at(-1).texte, /35 % ≥ 25 % : assez d'équité/);
});

test('au turn : règle du 2, pas de « turn seul »', () => {
  const c = calcul(cartes('AH 8H'), cartes('KH 7H 2C 4S'), 10, 30);
  assert.equal(c.equity, 18);
  assert.equal(c.turnOnly, null);
  assert.equal(c.needed, 25);
});

test('sans tirage, avant le flop ou à la river : pas de calcul', () => {
  assert.equal(calcul(cartes('AH 8H'), []), null);
  assert.equal(calcul(cartes('AH 8H'), cartes('KH 7H 2C 4S 9D')), null);
  assert.equal(calcul(cartes('2D 3C'), cartes('KH QS 9C')), null);
});

test('outs() inchangé : même nombre et mêmes sortes que la liste détaillée', () => {
  assert.equal(outs(cartes('9H 8H'), cartes('TH 7H 2C')).n, 15);
  assert.deepEqual(outs(cartes('AH 8H'), cartes('KH 7H 2C')), { n: 9, kinds: ['couleur'] });
  assert.deepEqual(outs(cartes('AS KD'), cartes('7C 4H 2S')), { n: 6, kinds: ['cartes hautes'] });
  assert.deepEqual(outs(cartes('5S 5D'), cartes('KC 9H 2D')), { n: 2, kinds: ['brelan'] });
});
