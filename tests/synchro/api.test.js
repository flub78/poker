// API de synchronisation (web/api/synchro.php), lancée avec le serveur intégré de PHP.
// Ignoré si PHP n'est pas installé.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, readFileSync, mkdirSync, copyFileSync, chmodSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { emptySave } from '../../web/js/fusion.js';

const WEB = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'web');
const hasPhp = spawnSync('php', ['-v']).status === 0;
const PORT = 18000 + Math.floor(Math.random() * 1000);
const URL_API = `http://127.0.0.1:${PORT}/api/synchro.php`;
const CODE = 'AbCdEfGhIjKlMnOpQrStUv';
let server;
let dir;

before(async () => {
  if (!hasPhp) return;
  dir = mkdtempSync(join(tmpdir(), 'poker-synchro-'));
  server = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { env: { ...process.env, POKER_SYNCHRO_DIR: dir }, stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    try { await fetch(URL_API); return; } catch { await new Promise((r) => { setTimeout(r, 100); }); }
  }
  throw new Error('le serveur PHP ne démarre pas');
});
after(() => {
  server?.kill();
  if (dir) rmSync(dir, { recursive: true, force: true });
});

const call = async (method, body, code = CODE) => {
  const res = await fetch(URL_API, { method, headers: { 'X-Synchro-Code': code, 'Content-Type': 'application/json' }, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) });
  return { status: res.status, body: await res.json() };
};
const save = (extra = {}) => ({ ...emptySave(), joueur: 'Fred', niveaux: { 1: { version: 1, tests: {}, manual: {} } }, ...extra });

test('code absent ou mal formé : 400', { skip: !hasPhp && 'PHP absent' }, async () => {
  assert.equal((await call('GET', undefined, '')).status, 400);
  assert.equal((await call('GET', undefined, 'trop-court')).status, 400);
  assert.equal((await call('GET', undefined, '../../../../etc/passwdxx')).status, 400);
});

test('création, lecture, versions, conflit', { skip: !hasPhp && 'PHP absent' }, async () => {
  assert.deepEqual(await call('GET'), { status: 404, body: { rev: 0 } });
  assert.deepEqual(await call('POST', { rev: 0, data: save() }), { status: 200, body: { rev: 1 } });
  assert.deepEqual(await call('POST', { rev: 0, data: save() }), { status: 409, body: { rev: 1 } });
  const got = await call('GET');
  assert.equal(got.status, 200);
  assert.equal(got.body.rev, 1);
  assert.deepEqual(got.body.data, save(), 'sauvegarde rendue à l\'identique (objets vides compris)');
  assert.deepEqual(await call('POST', { rev: 1, data: save({ joueur: 'Fred 2' }) }), { status: 200, body: { rev: 2 } });
  assert.equal((await call('GET')).body.data.joueur, 'Fred 2');
});

test('le fichier porte l\'empreinte du code, et garde les versions précédentes', { skip: !hasPhp && 'PHP absent' }, async () => {
  const hash = createHash('sha256').update(CODE).digest('hex');
  const files = readdirSync(dir);
  assert.ok(files.includes(`${hash}.json`));
  assert.ok(!files.some((f) => f.includes(CODE)));
  assert.equal(JSON.parse(readFileSync(join(dir, `${hash}.json.1.json`), 'utf8')).rev, 1);
});

test('contenu refusé : pas une sauvegarde, version absente, mauvaise méthode', { skip: !hasPhp && 'PHP absent' }, async () => {
  const other = 'zzzzzzzzzzzzzzzzzzzzzz';
  assert.equal((await call('POST', 'pas du JSON', other)).status, 400);
  assert.equal((await call('POST', { rev: 0, data: { format: 'autre' } }, other)).status, 400);
  assert.equal((await call('POST', { data: save() }, other)).status, 400);
  assert.equal((await call('PUT', { rev: 0, data: save() }, other)).status, 405);
  assert.equal((await call('GET', undefined, other)).status, 404, 'rien n\'a été écrit');
});

test('Hestia : dossier du domaine non inscriptible, open_basedir ; données dans private/', { skip: !hasPhp && 'PHP absent' }, async () => {
  const domain = mkdtempSync(join(tmpdir(), 'poker-hestia-'));
  const root = join(domain, 'public_html');
  const priv = join(domain, 'private');
  mkdirSync(join(root, 'api'), { recursive: true });
  mkdirSync(priv);
  copyFileSync(join(WEB, 'api', 'synchro.php'), join(root, 'api', 'synchro.php'));
  chmodSync(domain, 0o551);
  const env = { ...process.env };
  delete env.POKER_SYNCHRO_DIR;
  const port = PORT + 1000;
  const url = `http://127.0.0.1:${port}/api/synchro.php`;
  const php = spawn('php', ['-d', `open_basedir=${root}:${priv}`, '-S', `127.0.0.1:${port}`, '-t', root], { env, stdio: 'ignore' });
  try {
    let res;
    for (let i = 0; i < 50 && !res; i++) {
      try {
        res = await fetch(url, { method: 'POST', headers: { 'X-Synchro-Code': CODE }, body: JSON.stringify({ rev: 0, data: save() }) });
      } catch { await new Promise((r) => { setTimeout(r, 100); }); }
    }
    assert.ok(res, 'le serveur PHP démarre');
    assert.deepEqual(await res.json(), { rev: 1 });
    assert.ok(existsSync(join(priv, 'poker-synchro')));
  } finally {
    php.kill();
    chmodSync(domain, 0o755);
    rmSync(domain, { recursive: true, force: true });
  }
});
