// Fusion de deux sauvegardes complètes et protocole de synchronisation entre appareils.
// Module pur (ni DOM ni localStorage) : testé sous Node (tests/synchro/).
//
// Sauvegarde : le contenu du fichier exporté depuis la page Profil,
//   { format: 'poker-resultats', version: 1, joueur, niveaux: { n: données du niveau },
//     simulateur: [parties], reflexes: { version, suites }, sousNiveaux: { n: { code, date } } }.
//
// Règle : une fusion ajoute, elle ne retire jamais rien. Tentatives et parties sont réunies sans
// doublon ; un critère coché garde sa date la plus ancienne ; une suite des Réflexes garde la
// progression la plus avancée (leitner.js) ; le sous-niveau choisi, le plus récent ; le prénom,
// celui de base s'il existe. Les niveaux inconnus de cette version sont gardés tels quels.
import { mergeData } from './storage.js';
import { mergeChoices } from './sous-niveaux.js';
import { mergeSuites } from '../reflexes/leitner.js';
import { mergePartyLists } from '../simulateur/historique.js';

export const FILE_FORMAT = 'poker-resultats';

export const emptySave = () => ({
  format: FILE_FORMAT, version: 1, joueur: '', niveaux: {}, simulateur: [], reflexes: { version: 1, suites: {} }, sousNiveaux: {},
});

const isObject = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

// JSON indépendant de l'ordre des clés : deux suites égales s'écrivent pareil.
const canonical = (x) => JSON.stringify(x, (k, v) => (isObject(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) : v));

// Ajoute à base ce que incoming a de plus. Renvoie { data, added } ; base et incoming ne sont pas
// modifiés. added compte ce qui vient de incoming : tentatives, critères cochés, parties, suites des
// Réflexes changées, sous-niveaux repris (0 : base contient déjà tout incoming).
export function mergeSaves(base, incoming) {
  const a = { ...emptySave(), ...(isObject(base) ? base : {}) };
  const b = isObject(incoming) ? incoming : {};
  let added = 0;

  const niveaux = { ...(isObject(a.niveaux) ? a.niveaux : {}) };
  for (const [n, lvl] of Object.entries(isObject(b.niveaux) ? b.niveaux : {})) {
    if (!isObject(lvl)) continue;
    const mine = isObject(niveaux[n]) ? niveaux[n] : { version: 1, tests: {}, manual: {} };
    const merged = mergeData({ ...mine, tests: isObject(mine.tests) ? mine.tests : {} }, { ...lvl, tests: isObject(lvl.tests) ? lvl.tests : {} });
    niveaux[n] = merged.data;
    added += merged.added;
  }

  const parties = mergePartyLists(a.simulateur, b.simulateur);
  added += parties.added;

  const suites = { ...(isObject(a.reflexes?.suites) ? a.reflexes.suites : {}) };
  for (const [n, suite] of Object.entries(isObject(b.reflexes?.suites) ? b.reflexes.suites : {})) {
    if (!isObject(suite) || !isObject(suite.items)) continue;
    const merged = mergeSuites(suites[n], suite);
    if (canonical(merged) !== canonical(suites[n])) added++;
    suites[n] = merged;
  }

  const choices = mergeChoices(isObject(a.sousNiveaux) ? a.sousNiveaux : {}, isObject(b.sousNiveaux) ? b.sousNiveaux : {});
  added += choices.changed;

  return {
    data: {
      ...a,
      format: FILE_FORMAT,
      joueur: a.joueur || b.joueur || '',
      niveaux,
      simulateur: parties.list,
      reflexes: { ...(isObject(a.reflexes) ? a.reflexes : {}), version: 1, suites },
      sousNiveaux: choices.data,
    },
    added,
  };
}

// Un aller-retour avec le serveur (api/synchro.php), dépendances fournies par l'appelant :
//   request(method, body) → { status, body }   GET : 200 { rev, data } ou 404 ; POST { rev, data } :
//                                               200 { rev } ou 409 (quelqu'un a écrit entre-temps)
//   collect() → sauvegarde locale ;  apply(save) → nombre d'éléments ajoutés ici.
// 1. lire le serveur et l'ajouter ici ; 2. renvoyer au serveur sa sauvegarde complétée de ce qui
// n'existe qu'ici. On envoie la fusion (jamais la seule copie locale, que le navigateur a pu
// raccourcir) et seulement sur la version lue : le serveur refuse sinon, et on recommence.
// Renvoie { received, sent, rev }.
export async function syncOnce({ request, collect, apply, tries = 3 }) {
  let received = 0;
  for (let i = 0; i < tries; i++) {
    const got = await request('GET');
    if (got.status !== 200 && got.status !== 404) throw new Error(errorText(got));
    const rev = got.status === 200 ? got.body.rev : 0;
    const server = got.status === 200 && isObject(got.body.data) ? got.body.data : emptySave();
    received += await apply(server);
    const { data, added } = mergeSaves(server, await collect());
    if (rev > 0 && !added) return { received, sent: 0, rev };
    const put = await request('POST', { rev, data });
    if (put.status === 200) return { received, sent: added, rev: put.body.rev };
    if (put.status !== 409) throw new Error(errorText(put));
  }
  throw new Error('le serveur est occupé, réessayez dans un instant');
}

function errorText({ status, body }) {
  if (isObject(body) && typeof body.erreur === 'string') return body.erreur;
  return status ? `réponse ${status} du serveur` : 'serveur injoignable';
}

// Code de synchronisation : 16 octets aléatoires (128 bits) en base64url, 22 caractères.
export const CODE_PATTERN = /^[A-Za-z0-9_-]{22}$/;

export function newCode(random = (n) => crypto.getRandomValues(new Uint8Array(n))) {
  return btoa(String.fromCharCode(...random(16))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
