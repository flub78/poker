// Synchronisation des résultats entre les appareils du joueur, par le serveur (api/synchro.php).
//
// Chaque appareil relié garde le même code secret (128 bits, fusion.js, newCode) dans son
// navigateur. Le serveur garde, pour ce code, une sauvegarde complète. Synchroniser : prendre ce que
// le serveur a de plus, puis lui envoyer ce que cet appareil a de plus (fusion.js, syncOnce).
// Aucune suppression ne voyage : effacer ici n'efface ni le serveur ni les autres appareils.
//
// Quand : à l'ouverture du site ; au retour sur l'onglet et au changement de page, au plus une fois
// par minute ; et dès que les résultats locaux ont changé, au changement de page ou en quittant l'onglet.
// Lien pour relier un autre appareil : #synchro/<code> (après le « # », jamais envoyé au serveur).
import { syncOnce, newCode, CODE_PATTERN } from './fusion.js';
import { collectSave, applySave } from './resultats.js';

const KEY = 'poker.synchro';
const API = 'api/synchro.php';
const MIN_PULL_MS = 60 * 1000;

// { code, last: date de la dernière synchronisation réussie, error: dernier échec }
export function syncState() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    return s && CODE_PATTERN.test(s.code) ? s : null;
  } catch { return null; }
}
function saveState(s) {
  try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); return true; } catch { return false; }
}

export const syncLink = (code) => `${location.origin}${location.pathname}#synchro/${code}`;

// Relie cet appareil (code reçu, ou nouveau code) puis synchronise.
export function link(code = newCode()) {
  if (!CODE_PATTERN.test(code)) throw new Error('code de synchronisation non reconnu');
  if (!saveState({ code, last: null })) throw new Error('le navigateur bloque l\'enregistrement (navigation privée ?)');
  return syncNow({ announce: false });
}

// Délie cet appareil : les résultats restent ici et sur le serveur.
export const unlink = () => saveState(null);

async function request(code, method, body) {
  let res;
  try {
    res = await fetch(API, {
      method,
      cache: 'no-store',
      headers: { 'X-Synchro-Code': code, ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    return { status: 0, body: null };
  }
  let json = null;
  try { json = await res.json(); } catch { /* réponse non JSON (serveur sans PHP ?) */ }
  if (json === null && res.ok) return { status: 502, body: { erreur: 'le serveur ne répond pas comme prévu (PHP actif ?)' } };
  return { status: res.status, body: json };
}

// Empreinte des résultats locaux : change quand un résultat est ajouté.
function fingerprint() {
  let s = '';
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k !== KEY && /^poker\.(niveau\d+\.v\d|simulateur\.parties|reflexes|sousniveaux|joueur)/.test(k)) s += `${k}:${localStorage.getItem(k).length};`;
    }
  } catch { /* stockage bloqué */ }
  return s;
}

let running = null;
let lastPrint = null;
let lastPull = 0;

// Synchronise maintenant. Renvoie { received, sent } ; lève une erreur si le serveur refuse.
// Annonce 'resultats-recus' (detail : nombre) quand des résultats sont arrivés, sauf announce = false
// (la page Profil, qui a lancé la synchronisation, se met à jour elle-même).
export function syncNow({ announce = true } = {}) {
  const state = syncState();
  if (!state) return Promise.reject(new Error('cet appareil n\'est pas relié'));
  if (running) return running;
  running = (async () => {
    try {
      const out = await syncOnce({
        request: (method, body) => request(state.code, method, body),
        collect: collectSave,
        apply: async (save) => (await applySave(save)).added,
      });
      saveState({ code: state.code, last: new Date().toISOString() });
      lastPrint = fingerprint();
      lastPull = Date.now();
      if (out.received && announce) window.dispatchEvent(new CustomEvent('resultats-recus', { detail: out.received }));
      return out;
    } catch (err) {
      if (syncState()?.code === state.code) saveState({ ...state, error: err.message });
      throw err;
    } finally {
      running = null;
    }
  })();
  return running;
}

const quiet = () => syncNow().catch((err) => console.warn(`Synchronisation : ${err.message}`));

// Démarre la synchronisation automatique ; renvoie la première synchronisation (ou null).
export function startAutoSync() {
  const pushIfChanged = () => { if (syncState() && fingerprint() !== lastPrint) quiet(); };
  window.addEventListener('hashchange', () => {
    if (syncState() && (fingerprint() !== lastPrint || Date.now() - lastPull > MIN_PULL_MS)) quiet();
  });
  document.addEventListener('visibilitychange', () => {
    if (!syncState()) return;
    if (document.visibilityState === 'hidden') pushIfChanged();
    else if (Date.now() - lastPull > MIN_PULL_MS) quiet();
  });
  return syncState() ? quiet() : null;
}
