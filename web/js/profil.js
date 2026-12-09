// Page Profil (#profil), ouverte par le bouton à droite des niveaux : tout ce qui concerne le joueur,
// pour tous les niveaux à la fois.
//   - le prénom, commun à tout le site ;
//   - le résumé des résultats par niveau ;
//   - le code de transfert vers un autre appareil (envoyer, recevoir) ;
//   - les parties jouées au simulateur (simulateur/historique.js) ;
//   - la sauvegarde dans un fichier (exporter, importer), parties du simulateur et Réflexes compris ;
//   - l'effacement des résultats.
//
// Adresses : #profil                 la page
//            #transfert/<code>       lien de transfert reçu : la page, avec le résumé de ce qui arrive
//
// Code de transfert : placé après le « # », le navigateur ne l'envoie jamais au serveur.
// Format : « 1. » + base64url( deflate-raw( JSON ) ),
// JSON = { v: 1, p: prénom, n: { niveau: { test: [tentatives] } }, m: { niveau: { critère: secondes } } },
// chaque tentative en tableau compact [secondes depuis 1970, graine, score, total, réussi 0/1, durée en s,
// chronomètre en s (facultatif)] : voir compactAttempt dans storage.js ;
// m : critères vérifiés à la table, cochés (date en secondes) ;
// s : sous-niveaux choisis, { niveau: [code, secondes] } (facultatif : un ancien code n'en a pas, une
//     ancienne version de l'application l'ignore).
// Transfert et import de fichier passent par la fusion (storage.js, mergeData) : on ajoute les
// tentatives manquantes, rien n'est jamais remplacé ; pour le sous-niveau choisi, le plus récent l'emporte.
import { levelBadge, levelDot } from './niveau-couleur.js';
import { h, clear } from './dom.js';
import { LEVELS } from './config.js';
import { createStore, mergeData, getPlayerName, setPlayerName, compactAttempt, expandAttempt } from './storage.js';
import { requirements, levelProgress } from './validation.js';
import { loadParties, mergeParties, clearParties } from '../simulateur/historique.js';
import { loadAll as loadReflexes, mergeAll as mergeReflexes, resetAll as resetReflexes } from '../reflexes/stockage.js';
import { loadChoices, mergeStoredChoices, resetChoices } from './sous-niveaux.js';

const VERSION = '1';
const FILE_FORMAT = 'poker-resultats';
const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

// Niveaux prêts : numéro, titre, définition (niveau-N/niveau.js) et magasin de résultats.
async function levels() {
  const out = [];
  for (const l of LEVELS.filter((x) => x.ready)) {
    try {
      const def = (await import(`../niveau-${l.n}/niveau.js`)).default;
      out.push({ n: l.n, title: l.title, def, store: createStore(def.storageKey) });
    } catch { /* niveau illisible : ignoré */ }
  }
  return out;
}

// Fusionne { niveau: données } dans les résultats locaux ; apply = false : simple simulation.
// Renvoie { rows: [{ n, received, added }], ignored: [niveaux inconnus ici] }.
async function mergeLevels(byLevel, apply) {
  const known = await levels();
  const ignored = Object.keys(byLevel).filter((n) => !known.some((l) => String(l.n) === String(n)));
  const rows = [];
  for (const lvl of known) {
    const incoming = byLevel[lvl.n];
    if (!incoming) continue;
    const received = Object.values(incoming.tests || {}).reduce((s, t) => s + (t.attempts?.length || 0), 0)
      + Object.keys(incoming.manual || {}).length;
    let added;
    if (apply) {
      added = lvl.store.merge(incoming);
      if (added === false) throw new Error('le navigateur bloque l\'enregistrement (navigation privée ?)');
    } else {
      added = mergeData(lvl.store.exportData(), incoming).added;
    }
    rows.push({ n: lvl.n, received, added });
  }
  return { rows, ignored };
}

// ---------- code de transfert ----------


async function pipe(bytes, stream) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
}
function toBase64url(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
const fromBase64url = (text) => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

export async function createCode() {
  const payload = { v: 1, p: getPlayerName(), n: {}, m: {} };
  let attempts = 0;
  for (const lvl of await levels()) {
    const data = lvl.store.exportData();
    const tests = {};
    for (const [id, t] of Object.entries(data.tests)) {
      if (t.attempts?.length) { tests[id] = t.attempts.map(compactAttempt); attempts += t.attempts.length; }
    }
    if (Object.keys(tests).length) payload.n[lvl.n] = tests;
    const manual = Object.entries(data.manual || {});
    if (manual.length) payload.m[lvl.n] = Object.fromEntries(manual.map(([id, d]) => [id, Math.floor(Date.parse(d) / 1000)]));
    attempts += manual.length;
  }
  const subs = Object.entries(loadChoices());
  if (subs.length) payload.s = Object.fromEntries(subs.map(([n, c]) => [n, [c.code, Math.floor(Date.parse(c.date) / 1000)]]));
  const bytes = await pipe(new TextEncoder().encode(JSON.stringify(payload)), new CompressionStream('deflate-raw'));
  return { code: `${VERSION}.${toBase64url(bytes)}`, attempts };
}

// Lit un code (ou un lien entier qui le contient) ; renvoie { player, byLevel }.
export async function readCode(text) {
  const m = /(?:#transfert\/)?(\d+)\.([A-Za-z0-9_-]+)\s*$/.exec(text.trim());
  if (!m) throw new Error('ce n\'est pas un code de transfert');
  if (m[1] !== VERSION) throw new Error('code créé par une autre version de l\'application');
  let payload;
  try {
    const bytes = await pipe(fromBase64url(m[2]), new DecompressionStream('deflate-raw'));
    payload = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Error('code incomplet ou abîmé (vérifiez qu\'il a été copié en entier)');
  }
  if (payload?.v !== 1 || typeof payload.n !== 'object') throw new Error('contenu non reconnu');
  const byLevel = {};
  for (const [n, tests] of Object.entries(payload.n)) {
    byLevel[n] = { tests: Object.fromEntries(Object.entries(tests).map(([id, list]) => [id, { attempts: list.map(expandAttempt) }])) };
  }
  for (const [n, manual] of Object.entries(payload.m || {})) {
    byLevel[n] = { tests: {}, ...byLevel[n], manual: Object.fromEntries(Object.entries(manual).map(([id, s]) => [id, new Date(s * 1000).toISOString()])) };
  }
  const subLevels = Object.fromEntries(Object.entries(payload.s || {})
    .filter(([, c]) => Array.isArray(c) && typeof c[0] === 'string')
    .map(([n, [code, t]]) => [n, { code, date: new Date(t * 1000).toISOString() }]));
  return { player: payload.p || '', byLevel, subLevels, code: `${m[1]}.${m[2]}` };
}

export const transferLink = (code) => `${location.origin}${location.pathname}#transfert/${code}`;

// ---------- fichier de sauvegarde ----------

async function exportFile() {
  const niveaux = {};
  for (const lvl of await levels()) niveaux[lvl.n] = lvl.store.exportData();
  const json = JSON.stringify({ format: FILE_FORMAT, version: 1, joueur: getPlayerName(), date: new Date().toISOString(), niveaux, simulateur: loadParties(), reflexes: loadReflexes(), sousNiveaux: loadChoices() }, null, 2);
  const a = h('a', {
    href: URL.createObjectURL(new Blob([json], { type: 'application/json' })),
    download: `poker-resultats-${new Date().toISOString().slice(0, 10)}.json`,
  });
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
}

// Fichier complet (tous les niveaux) ou ancien export d'un seul niveau (reconnu à ses tests).
async function readFile(text) {
  let data;
  try { data = JSON.parse(text); } catch { throw new Error('ce n\'est pas un fichier JSON'); }
  if (data?.format === FILE_FORMAT && typeof data.niveaux === 'object') return { player: data.joueur || '', byLevel: data.niveaux, parties: data.simulateur || [], reflexes: data.reflexes || null, subLevels: data.sousNiveaux || null };
  if (data && typeof data.tests === 'object') {
    const ids = Object.keys(data.tests);
    const lvl = (await levels()).find((l) => ids.length && ids.every((id) => l.def.tests.some((t) => t.id === id)));
    if (!lvl) throw new Error('fichier d\'un niveau non reconnu');
    return { player: data.player || '', byLevel: { [lvl.n]: data } };
  }
  throw new Error('fichier non reconnu');
}

// ---------- la page ----------

export async function renderProfil(main, code) {
  clear(main);
  window.scrollTo(0, 0);
  main.append(...[
    code ? receiveBlock(code) : null,
    nameBlock(),
    await summaryBlock(),
    partiesBlock(),
    sendBlock(),
    receiveFormBlock(),
    fileBlock(),
    resetBlock(),
  ].filter(Boolean));
}

// Après une modification : le bouton Profil de l'en-tête affiche le prénom.
const notify = () => window.dispatchEvent(new Event('profil-change'));

function nameBlock() {
  const status = h('span', { class: 'meta', 'aria-live': 'polite' });
  const input = h('input', {
    type: 'text', id: 'player', value: getPlayerName(), placeholder: 'Votre prénom', autocomplete: 'given-name', maxlength: 40,
    onchange: (e) => {
      status.textContent = setPlayerName(e.target.value) ? 'Enregistré.' : 'Le navigateur bloque l\'enregistrement.';
      notify();
    },
  });
  return h('section', { class: 'block' },
    h('h2', {}, 'Joueur'),
    h('label', { class: 'player', for: 'player' }, 'Prénom ', input), ' ', status,
    h('p', { class: 'meta' }, 'Commun à tout le site ; il accompagne vos résultats quand vous les transférez ou les sauvegardez.'));
}

async function summaryBlock() {
  const STATES = { validated: 'validé', once: 'validé une fois', progress: 'en cours', none: 'non tenté' };
  const rows = (await levels()).map((lvl) => {
    const data = lvl.store.exportData();
    const attempts = Object.values(data.tests).reduce((s, t) => s + (t.attempts?.length || 0), 0);
    const reqs = requirements(lvl.def.tests, (id) => lvl.store.status(id));
    const states = reqs.map((r) => r.status.state);
    const { done, total } = levelProgress(reqs);
    const manual = lvl.def.manual || [];
    const checked = manual.filter((m) => lvl.store.manualDate(m.id)).length;
    return h('tr', {},
      h('td', {}, levelDot(lvl.n), ' ', h('a', { href: `#niveau-${lvl.n}` }, `Niveau ${lvl.n}`), ` · ${lvl.title} `, levelBadge(lvl.n, { short: true })),
      h('td', {}, `${done} / ${total}${manual.length ? ` · critères ${checked} / ${manual.length}` : ''}`),
      h('td', {}, String(attempts)),
      h('td', {}, reqs.map((r, i) => `${r.test.code} : ${STATES[states[i]]}${r.required ? '' : ' (facultatif)'}`).join(' ; ')));
  });
  return h('section', { class: 'block' },
    h('h2', {}, 'Mes résultats'),
    h('div', { class: 'table-wrap' }, h('table', { class: 'summary' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Niveau'), h('th', {}, 'Validés'), h('th', {}, 'Tentatives'), h('th', {}, 'Détail'))),
      h('tbody', {}, rows))),
    h('p', { class: 'meta' }, 'Ils restent dans ce navigateur. Transférez-les ou sauvegardez-les ci-dessous pour ne pas les perdre.'));
}

// Les dernières parties du simulateur (simulateur/historique.js), les plus récentes en tête.
function partiesBlock() {
  const list = loadParties().slice().reverse();
  const num = (x) => String(x).replace('.', ',');
  const dateText = (p) => new Date(p.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  // Les mains d'une partie (simulateur/revue.js, chargé à la demande), sous le tableau.
  const detail = h('div', { class: 'sim-revue-box', 'aria-live': 'polite' });
  let shown = null;
  const showHands = async (p, btn) => {
    if (shown === p) { clear(detail); shown = null; btn.textContent = 'Voir'; return; }
    for (const b of detail.closest('section')?.querySelectorAll('.sim-voir') ?? []) b.textContent = 'Voir';
    shown = p;
    btn.textContent = 'Masquer';
    try {
      const { partyHands } = await import('../simulateur/revue.js');
      clear(detail).append(h('h3', {}, `Partie du ${dateText(p)} : ${p.mains.length} main${p.mains.length > 1 ? 's' : ''}`), partyHands(p));
    } catch (err) {
      console.error(err);
      clear(detail).append(h('p', { class: 'form-message' }, `Impossible d'afficher les mains : ${err.message}`));
    }
  };
  const rows = list.slice(0, 15).map((p) => h('tr', {},
    h('td', {}, dateText(p)),
    h('td', {}, String(p.hands)),
    h('td', {}, levelDot(p.level), ' ', String(p.level)),
    h('td', {}, p.decisions ? `${Math.round((100 * p.conforme) / p.decisions)} %` : '—'),
    h('td', {}, String(p.erreur)),
    h('td', {}, `${p.vpip} % / ${p.pfr} %`),
    h('td', {}, `${p.gains > 0 ? '+' : p.gains < 0 ? '−' : ''}${num(Math.abs(p.gains))} BB`),
    h('td', {}, p.rules.join(', ') || '—'),
    h('td', {}, p.mains?.length ? h('button', { type: 'button', class: 'link-btn sim-voir', onclick: (e) => showHands(p, e.currentTarget) }, 'Voir') : '—')));
  return h('section', { class: 'block sim-parties' },
    h('h2', {}, 'Mes parties au simulateur'),
    list.length
      ? h('div', { class: 'table-wrap' }, h('table', { class: 'summary' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Date'), h('th', {}, 'Mains'), h('th', {}, 'Niveau'), h('th', {}, 'Conformes'),
          h('th', {}, 'Erreurs'), h('th', {}, 'VPIP / PFR'), h('th', {}, 'Gains'), h('th', {}, 'Règles à revoir'), h('th', {}, 'Mains'))),
        h('tbody', {}, rows)))
      : h('p', {}, 'Aucune partie terminée pour l\'instant. ', h('a', { href: '#simulateur' }, 'Jouer à la table'), '.'),
    list.length > 15 ? h('p', { class: 'meta' }, `Les 15 dernières sur ${list.length}.`) : null,
    detail,
    h('p', { class: 'meta' }, 'Une partie est enregistrée quand sa dernière main est jouée, avec ses mains (les 50 dernières parties) : « Voir » les reprend une par une, avec l\'avis du mentor sur vos coups. Le code de transfert ne les emporte pas encore ; le fichier de sauvegarde, si.'));
}

// Résumé d'un lien reçu, puis ajout sur confirmation.
function receiveBlock(code) {
  const box = h('section', { class: 'block transfer-receive', 'aria-live': 'polite' });
  (async () => {
    let got;
    try {
      got = await readCode(code);
    } catch (err) {
      box.classList.add('ko');
      box.append(h('h2', {}, 'Lien illisible'), h('p', {}, `Ce lien ne peut pas être lu : ${err.message}.`));
      history.replaceState(null, '', '#profil');
      return;
    }
    const { rows, ignored } = await mergeLevels(got.byLevel, false);
    const total = rows.reduce((s, r) => s + r.added, 0);
    box.append(...[
      h('h2', {}, 'Résultats reçus'),
      h('p', {}, got.player ? `Joueur : ${got.player}.` : 'Joueur sans prénom.'),
      h('ul', {}, rows.map((r) => h('li', {}, `Niveau ${r.n} : ${plural(r.received, 'résultat')}, dont `,
        h('strong', {}, `${r.added} nouveau${r.added > 1 ? 'x' : ''}`), '.'))),
      ignored.length ? h('p', { class: 'meta' }, `Niveau${ignored.length > 1 ? 'x' : ''} ${ignored.join(', ')} : pas encore dans cette version de l'application, ignoré${ignored.length > 1 ? 's' : ''}.`) : null,
    ].filter(Boolean));
    history.replaceState(null, '', '#profil');   // le code quitte la barre d'adresse
    if (!total) {
      mergeStoredChoices(got.subLevels);            // le sous-niveau choisi suit quand même
      box.append(h('p', {}, h('strong', {}, 'Rien de nouveau : '), 'ces résultats sont déjà tous dans ce navigateur.'));
      return;
    }
    const message = h('p', { class: 'form-message', role: 'alert' });
    box.append(h('div', { class: 'practice-actions' },
      h('button', {
        type: 'button', class: 'btn',
        onclick: async () => {
          try {
            const done = await mergeLevels(got.byLevel, true);
            if (!getPlayerName() && got.player) { setPlayerName(got.player); notify(); }
            mergeStoredChoices(got.subLevels);
            const added = done.rows.reduce((s, r) => s + r.added, 0);
            box.classList.add('ok');
            clear(box).append(h('h2', {}, 'Résultats ajoutés'),
              h('p', {}, `${plural(added, 'résultat')} ajouté${added > 1 ? 's' : ''} à ce navigateur.`));
            const summary = main().querySelector('.summary')?.closest('.block');
            if (summary) summary.replaceWith(await summaryBlock());
            const nameField = main().querySelector('#player');
            if (nameField && !nameField.value) nameField.value = getPlayerName();
          } catch (err) {
            message.textContent = `Échec : ${err.message}.`;
          }
        },
      }, `Ajouter ${plural(total, 'résultat')}`),
      h('button', { type: 'button', class: 'btn secondary', onclick: () => box.remove() }, 'Ignorer')),
    message);
  })();
  return box;
}

const main = () => document.getElementById('app');

function sendBlock() {
  const out = h('div', {});
  const make = h('button', {
    type: 'button', class: 'btn',
    onclick: async () => {
      make.disabled = true;
      try {
        const { code, attempts } = await createCode();
        const link = transferLink(code);
        const field = h('textarea', { class: 'transfer-link', readonly: true, rows: 3, 'aria-label': 'Lien de transfert' });
        field.value = link;
        const status = h('p', { class: 'meta', 'aria-live': 'polite' },
          `${plural(attempts, 'résultat')} (tentatives et critères cochés), lien de ${(link.length / 1024).toFixed(1)} Ko.`);
        const copy = h('button', {
          type: 'button', class: 'btn secondary',
          onclick: async () => {
            try { await navigator.clipboard.writeText(link); status.textContent = 'Lien copié.'; } catch {
              field.select(); status.textContent = 'Lien sélectionné : copiez-le (Ctrl+C).';
            }
          },
        }, 'Copier le lien');
        const share = navigator.share ? h('button', {
          type: 'button', class: 'btn secondary',
          onclick: () => navigator.share({ title: 'Mes résultats de poker', url: link }).catch(() => {}),
        }, 'Partager…') : null;
        clear(out).append(field, h('div', { class: 'practice-actions' }, copy, share), status);
      } finally {
        make.disabled = false;
      }
    },
  }, 'Créer le lien');
  return h('section', { class: 'block' },
    h('h2', {}, 'Changer d\'appareil'),
    h('p', {}, 'Le lien contient votre prénom et tous vos résultats. Envoyez-le-vous (e-mail, message), ',
      'puis ouvrez-le sur l\'autre appareil : ses résultats s\'ajoutent à ceux qui s\'y trouvent déjà.'),
    h('p', { class: 'meta' }, 'Rien ne passe par le serveur. Le lien sert aussi de sauvegarde, à la date où il est créé. ',
      'Ne le publiez pas.'),
    make, out);
}

function receiveFormBlock() {
  const field = h('textarea', { rows: 2, placeholder: 'https://…#transfert/1.…', 'aria-label': 'Lien ou code reçu' });
  const message = h('p', { class: 'form-message', role: 'alert' });
  return h('section', { class: 'block' },
    h('h2', {}, 'Recevoir des résultats'),
    h('p', {}, 'Ouvrez le lien reçu sur cet appareil, ou collez-le ici.'),
    field,
    h('div', { class: 'practice-actions' }, h('button', {
      type: 'button', class: 'btn secondary',
      onclick: async () => {
        try {
          const { code } = await readCode(field.value);
          location.hash = `#transfert/${code}`;
        } catch (err) {
          message.textContent = `Lien illisible : ${err.message}.`;
        }
      },
    }, 'Lire ce lien')),
    message);
}

function fileBlock() {
  const status = h('p', { class: 'meta', role: 'status' });
  const onFile = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const got = await readFile(await file.text());
      const done = await mergeLevels(got.byLevel, true);
      if (!getPlayerName() && got.player) { setPlayerName(got.player); notify(); }
      const added = done.rows.reduce((s, r) => s + r.added, 0) + (mergeParties(got.parties || []) || 0);
      const suites = got.reflexes ? mergeReflexes(got.reflexes) : 0;
      mergeStoredChoices(got.subLevels);
      if (suites === false) throw new Error('le navigateur bloque l\'enregistrement (navigation privée ?)');
      status.textContent = `${file.name} : ${plural(added, 'résultat')} ajouté${added > 1 ? 's' : ''} (ceux déjà présents sont conservés)`
        + (suites ? ` ; Réflexes : ${plural(suites, 'niveau')} repris (la progression la plus avancée est gardée).` : '.');
      const summary = main().querySelector('.summary')?.closest('.block');
      if (summary) summary.replaceWith(await summaryBlock());
      main().querySelector('.sim-parties')?.replaceWith(partiesBlock());
    } catch (err) {
      status.textContent = `Import impossible : ${err.message}.`;
    }
  };
  return h('section', { class: 'block' },
    h('h2', {}, 'Sauvegarde dans un fichier'),
    h('p', {}, 'Un fichier JSON avec tous les niveaux, les parties du simulateur et la progression des Réflexes. L\'import ajoute ce qui manque ; ',
      'il accepte aussi les anciens fichiers d\'un seul niveau.'),
    h('div', { class: 'practice-actions' },
      h('button', { type: 'button', class: 'btn secondary', onclick: exportFile }, 'Exporter mes résultats'),
      h('label', { class: 'btn secondary file-btn' }, 'Importer un fichier',
        h('input', { type: 'file', accept: 'application/json,.json', onchange: onFile }))),
    status);
}

function resetBlock() {
  return h('section', { class: 'block' },
    h('h2', {}, 'Effacer'),
    h('p', {}, 'Efface les résultats de tous les niveaux, les parties du simulateur et la progression des Réflexes dans ce navigateur. Le prénom est conservé.'),
    h('button', {
      type: 'button', class: 'btn danger',
      onclick: async () => {
        if (!confirm('Effacer les résultats de tous les niveaux ? Cette action est définitive. Pensez à exporter avant.')) return;
        for (const lvl of await levels()) lvl.store.reset();
        clearParties();
        resetReflexes();
        resetChoices();
        renderProfil(main());
      },
    }, 'Effacer tous mes résultats'));
}
