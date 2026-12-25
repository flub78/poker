// Seuils de réussite des tests : une erreur au moins est admise, et les tentatives enregistrées
// avec un seuil plus haut sont rejugées d'après leur score.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowOneMiss, requirements } from '../../web/js/validation.js';
import { createStore } from '../../web/js/storage.js';
import niveau1 from '../../web/niveau-1/niveau.js';
import niveau3 from '../../web/niveau-3/niveau.js';
import niveau4 from '../../web/niveau-4/niveau.js';

const passOf = (def) => Object.fromEntries(def.tests.filter((t) => t.pass).map((t) => [t.id, t.pass]));
const attempt = (day, score, passed, total = 20) => ({ date: `2026-12-${day}T10:00:00.000Z`, seed: Number(day), score, total, passed, seconds: 60 });

function storeWith(id, attempts) {
  const m = new Map();
  globalThis.localStorage = {
    getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k),
  };
  const store = createStore('poker.seuils.test');
  attempts.forEach((a) => store.addAttempt(id, a));
  return store;
}

test('seuils des niveaux 1, 3 et 4', () => {
  assert.deepEqual(passOf(niveau1), { classement: 9, comparaison: 9 });
  assert.deepEqual(passOf(niveau3), { outs: 18, equites: 5, 'call-fold': 18, ev: 4 });
  assert.deepEqual(passOf(niveau4), { raison: 18, textures: 8 });
});

test('une erreur admise, sauf sur l\'élément obligatoire', () => {
  assert.equal(allowOneMiss([true, true, true, true, true], 0), true);
  assert.equal(allowOneMiss([true, false, true, true, true], 0), true);
  assert.equal(allowOneMiss([false, true, true, true, true], 0), false, 'ordre des étapes faux');
  assert.equal(allowOneMiss([true, false, false, true, true], 0), false, 'deux erreurs');
  assert.equal(allowOneMiss([true, true, true, true, false], 4), false, 'répartition du pot fausse');
});

test('anciennes tentatives rejugées au seuil actuel, à 3 jours d\'écart', () => {
  const store = storeWith('outs', [attempt('01', 19, false), attempt('02', 17, false), attempt('04', 18, false)]);
  assert.equal(store.status('outs').state, 'progress', 'sans seuil : jugement enregistré');
  const [req] = requirements([niveau3.tests[0]], (id, t) => store.status(id, t));
  assert.equal(req.status.state, 'validated');
  assert.equal(req.status.second, '2026-12-04T10:00:00.000Z');
});

test('sous le seuil : toujours pas réussi ; une réussite acquise n\'est jamais retirée', () => {
  assert.equal(storeWith('outs', [attempt('01', 17, false)]).status('outs', { pass: 18 }).state, 'progress');
  assert.equal(storeWith('outs', [attempt('01', 15, true)]).status('outs', { pass: 18 }).state, 'once');
});
