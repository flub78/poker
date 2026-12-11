// L'onglet Aide-mémoire affiche l'annexe du cours telle quelle ; les exercices du niveau 2 suivent
// strategy.js. Ces tests vérifient que l'annexe « Aide-mémoire — Niveau 2 » et strategy.js donnent les
// mêmes mains, et que chaque niveau qui a l'onglet a son annexe dans le cours.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import contenu from '../../web/cours/contenu.js';
import { FAMILIES, RERAISE, CALL_IP, CALL_OOP, CALL_3BET } from '../../web/niveau-2/strategy.js';
import { range } from '../../web/niveau-2/ranges.js';

const annexe = (n) => contenu.pages.find((p) => p.id === `aide-memoire-niveau-${n}`);

// Les tableaux d'une page : lignes du corps, cellules en texte brut.
const tableaux = (html) => [...html.matchAll(/<tbody>(.*?)<\/tbody>/gs)].map(([, body]) =>
  [...body.matchAll(/<tr>(.*?)<\/tr>/gs)].map(([, tr]) =>
    [...tr.matchAll(/<t[dh][^>]*>(.*?)<\/t[dh]>/gs)].map(([, c]) => c.replace(/<[^>]+>/g, '').replace(/&#39;/g, '\'').trim())));

// « JJ à 66, AQ » → les mains de cette liste ; « — » ou « rien » → aucune.
const mains = (texte) => [...range('annexe', /^(—|rien)$/.test(texte) ? '' : texte.replace(/ à /g, '-')).set].sort();
const memes = (r) => [...r.set].sort();

test('annexe du niveau 2 : le tableau des familles est celui de strategy.js', () => {
  const [familles] = tableaux(annexe(2).html);
  assert.equal(familles.length, FAMILIES.length);
  FAMILIES.forEach((f, i) => {
    const [nom, ...cellules] = familles[i];
    assert.equal(nom, f.name);
    cellules.forEach((c, col) => assert.deepEqual(mains(c), memes(range('', f.cells[col].notation)), `${f.name}, colonne ${col + 1}`));
  });
});

test('annexe du niveau 2 : le tableau des relances est celui de strategy.js', () => {
  const [, relances] = tableaux(annexe(2).html);
  const attendu = [[RERAISE, CALL_IP], [RERAISE, CALL_OOP], [RERAISE, CALL_3BET], [RERAISE, null], [RERAISE, null]];
  assert.equal(relances.length, attendu.length);
  relances.forEach(([situation, relancer, suivre], i) => {
    assert.deepEqual(mains(relancer.split(' : ')[0]), memes(attendu[i][0]), `${situation} : relancer`);
    assert.deepEqual(mains(suivre), attendu[i][1] ? memes(attendu[i][1]) : [], `${situation} : suivre`);
  });
});

test('les niveaux qui ont l\'onglet Aide-mémoire ont leur annexe dans le cours', async () => {
  for (const n of [1, 2, 3, 4, 5, 6]) {
    const def = (await import(`../../web/niveau-${n}/niveau.js`)).default;
    if (def.aide) assert.ok(annexe(n), `niveau ${n} : annexe « Aide-mémoire — Niveau ${n} » absente du cours`);
  }
});
