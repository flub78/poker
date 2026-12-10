// Synchronisation entre appareils (web/js/fusion.js) : la fusion de deux sauvegardes n'efface
// jamais rien, et le protocole avec le serveur ne perd aucune écriture.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeSaves, syncOnce, emptySave, newCode, CODE_PATTERN } from '../../web/js/fusion.js';

const attempt = (day, seed, passed = true) => ({ date: `2026-12-${String(day).padStart(2, '0')}T10:00:00.000Z`, seed, score: 9, total: 10, passed, seconds: 60 });
const party = (day, seed) => ({ date: `2026-12-${String(day).padStart(2, '0')}T20:00:00.000Z`, seed, hands: 30, level: 2 });

// PC : niveau 1 (deux tentatives), un critère coché, une partie, une suite de Réflexes.
const pc = () => ({
  ...emptySave(), joueur: 'Fred',
  niveaux: { 1: { version: 1, tests: { t1: { attempts: [attempt(1, 11), attempt(4, 12)] } }, manual: { m1: '2026-12-02T08:00:00.000Z' } } },
  simulateur: [party(3, 31)],
  reflexes: { version: 1, suites: { 1: { session: 5, sessions: ['2026-12-01'], items: { q1: { box: 3 } } } } },
  sousNiveaux: { 2: { code: '2.1', date: '2026-12-01T00:00:00.000Z' } },
});
// Téléphone : une tentative commune, une autre à lui, un niveau inconnu, une autre partie.
const phone = () => ({
  ...emptySave(), joueur: '',
  niveaux: {
    1: { version: 1, tests: { t1: { attempts: [attempt(4, 12), attempt(6, 13, false)] }, t2: { attempts: [attempt(6, 21)] } }, manual: { m1: '2026-12-05T08:00:00.000Z', m2: '2026-12-06T08:00:00.000Z' } },
    9: { version: 1, tests: { x: { attempts: [attempt(7, 91)] } }, manual: {} },
  },
  simulateur: [party(3, 31), party(6, 32)],
  reflexes: { version: 1, suites: { 1: { session: 2, sessions: ['2026-12-06'], items: { q2: { box: 1 } } }, 2: { session: 1, sessions: [], items: { r1: { box: 1 } } } } },
  sousNiveaux: { 2: { code: '2.3', date: '2026-12-06T00:00:00.000Z' } },
});

const keys = (save) => [
  ...Object.entries(save.niveaux).flatMap(([n, l]) => Object.entries(l.tests).flatMap(([t, x]) => x.attempts.map((a) => `${n}/${t}/${a.date}/${a.seed}`))),
  ...Object.entries(save.niveaux).flatMap(([n, l]) => Object.keys(l.manual || {}).map((m) => `${n}/manual/${m}`)),
  ...save.simulateur.map((p) => `partie/${p.date}/${p.seed}`),
  ...Object.entries(save.reflexes.suites).flatMap(([n, s]) => Object.keys(s.items).map((q) => `reflexes/${n}/${q}`)),
];

test('la fusion garde tout ce que chaque côté contient', () => {
  for (const [a, b] of [[pc(), phone()], [phone(), pc()]]) {
    const { data } = mergeSaves(a, b);
    const all = new Set(keys(data));
    for (const k of [...keys(a), ...keys(b)]) assert.ok(all.has(k), `${k} perdu`);
    assert.equal(keys(data).length, all.size, 'doublon');
  }
});

test('la fusion compte ce qui arrive, et rien quand tout est déjà là', () => {
  const { data, added } = mergeSaves(pc(), phone());
  // t1 : 1 tentative ; t2 : 1 ; m2 ; niveau 9 : 1 ; une partie ; suites 1 (q2) et 2 ; sous-niveau.
  assert.equal(added, 1 + 1 + 1 + 1 + 1 + 2 + 1);
  assert.equal(mergeSaves(data, phone()).added, 0);
  assert.equal(mergeSaves(data, pc()).added, 0);
  assert.equal(mergeSaves(data, data).added, 0);
});

test('critère : date la plus ancienne ; sous-niveau : le plus récent ; prénom gardé', () => {
  const { data } = mergeSaves(phone(), pc());
  assert.equal(data.niveaux[1].manual.m1, '2026-12-02T08:00:00.000Z');
  assert.equal(data.sousNiveaux[2].code, '2.3');
  assert.equal(data.joueur, 'Fred');
  assert.equal(mergeSaves(pc(), { ...phone(), joueur: 'Autre' }).data.joueur, 'Fred');
});

test('la fusion ne modifie pas ses entrées et tolère une sauvegarde vide ou abîmée', () => {
  const a = pc();
  const before = JSON.stringify(a);
  mergeSaves(a, phone());
  assert.equal(JSON.stringify(a), before);
  assert.deepEqual(keys(mergeSaves(emptySave(), a).data).sort(), keys(a).sort());
  assert.deepEqual(keys(mergeSaves(a, null).data).sort(), keys(a).sort());
  assert.deepEqual(keys(mergeSaves(a, { niveaux: [], simulateur: {}, reflexes: 3 }).data).sort(), keys(a).sort());
});

// Faux serveur : même contrat que web/api/synchro.php (version, 409 si elle a changé).
function fakeServer() {
  const srv = { rev: 0, data: null, writes: 0 };
  srv.request = async (method, body) => {
    if (method === 'GET') return srv.rev ? { status: 200, body: { rev: srv.rev, data: structuredClone(srv.data) } } : { status: 404, body: { rev: 0 } };
    if (body.rev !== srv.rev) return { status: 409, body: { rev: srv.rev } };
    srv.rev++; srv.writes++; srv.data = structuredClone(body.data);
    return { status: 200, body: { rev: srv.rev } };
  };
  return srv;
}
// Appareil : sa sauvegarde locale, que apply complète (comme resultats.js, applySave).
function device(save) {
  const d = { save };
  d.collect = async () => structuredClone(d.save);
  d.apply = async (incoming) => { const { data, added } = mergeSaves(d.save, incoming); d.save = data; return added; };
  return d;
}

test('deux appareils finissent avec les mêmes résultats, sans rien perdre', async () => {
  const srv = fakeServer();
  const a = device(pc());
  const b = device(phone());
  const first = await syncOnce({ request: srv.request, ...a });
  assert.deepEqual([first.received, srv.rev], [0, 1]);
  const second = await syncOnce({ request: srv.request, ...b });
  assert.ok(second.received > 0 && second.sent > 0);
  await syncOnce({ request: srv.request, ...a });
  const expected = keys(mergeSaves(pc(), phone()).data).sort();
  assert.deepEqual(keys(a.save).sort(), expected);
  assert.deepEqual(keys(b.save).sort(), expected);
  assert.deepEqual(keys(srv.data).sort(), expected);
  const writes = srv.writes;
  assert.equal((await syncOnce({ request: srv.request, ...b })).sent, 0);
  assert.equal(srv.writes, writes, 'rien de nouveau : pas d\'écriture');
});

test('un appareil qui a perdu des données localement ne les efface pas du serveur', async () => {
  const srv = fakeServer();
  await syncOnce({ request: srv.request, ...device(pc()) });
  const forgetful = device(emptySave());
  forgetful.apply = async () => 0;                  // navigateur qui ne garde rien (stockage plein…)
  await syncOnce({ request: srv.request, ...forgetful });
  assert.deepEqual(keys(srv.data).sort(), keys(pc()).sort());
});

test('écriture concurrente : 409, puis nouvelle lecture, et les deux ajouts restent', async () => {
  const srv = fakeServer();
  await syncOnce({ request: srv.request, ...device(pc()) });
  const b = device(phone());
  let raced = false;
  const request = async (method, body) => {
    if (method === 'POST' && !raced) {            // le PC écrit entre la lecture et l'écriture de b
      raced = true;
      const extra = pc();
      extra.niveaux[1].tests.t1.attempts.push(attempt(8, 14));
      await syncOnce({ request: srv.request, ...device(extra) });
    }
    return srv.request(method, body);
  };
  await syncOnce({ request, ...b });
  const all = keys(srv.data);
  assert.ok(all.includes(`1/t1/${attempt(8, 14).date}/14`));
  assert.ok(all.includes(`1/t2/${attempt(6, 21).date}/21`));
});

test('erreur du serveur : message clair', async () => {
  await assert.rejects(syncOnce({ request: async () => ({ status: 0, body: null }), ...device(pc()) }), /injoignable/);
  await assert.rejects(syncOnce({ request: async () => ({ status: 400, body: { erreur: 'code mal formé' } }), ...device(pc()) }), /code mal formé/);
  const busy = async (method) => (method === 'GET' ? { status: 404, body: { rev: 0 } } : { status: 409, body: { rev: 1 } });
  await assert.rejects(syncOnce({ request: busy, ...device(pc()) }), /occupé/);
});

test('code de synchronisation : 22 caractères base64url, aléatoire', () => {
  const a = newCode();
  assert.match(a, CODE_PATTERN);
  assert.notEqual(a, newCode());
  assert.equal(newCode(() => new Uint8Array(16).fill(255)), '_____________________w');
});
