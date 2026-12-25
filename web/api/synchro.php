<?php
// Synchronisation des résultats entre les appareils d'un joueur (client : js/synchro.js).
//
// Le serveur ne fait que garder une sauvegarde par code ; la fusion se fait dans le navigateur
// (js/fusion.js). Pour qu'aucune écriture n'en écrase une autre, chaque sauvegarde a un numéro de
// version (rev) : on n'écrit que sur la version lue, sinon 409 et le client recommence.
//
//   GET  avec l'en-tête X-Synchro-Code   200 { rev, date, data } ou 404 { rev: 0 }
//   POST { rev, data }, même en-tête      200 { rev } ; 409 { rev } si la version a changé
//
// Code : 22 caractères base64url (128 bits aléatoires, créés par le navigateur). Le fichier porte
// l'empreinte SHA-256 du code, jamais le code. Les BACKUPS versions précédentes sont gardées.
//
// Dossier des données : variable d'environnement POKER_SYNCHRO_DIR, sinon « poker-synchro » dans le
// dossier « private » voisin de la racine du site s'il existe (Hestia : le seul endroit non public où
// PHP peut écrire), sinon à côté de la racine. Toujours hors de la partie publique.
// Refus de démarrer si le dossier est dans la racine publique.
declare(strict_types=1);

const MAX_BYTES = 8 * 1024 * 1024;   // taille maximale d'une sauvegarde
const MAX_FILES = 2000;              // nombre maximal de joueurs
const BACKUPS = 3;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function dataDir(): string
{
    $root = realpath($_SERVER['DOCUMENT_ROOT'] ?? '') ?: '';
    $dir = getenv('POKER_SYNCHRO_DIR') ?: '';
    if ($dir === '' && $root !== '') {
        $private = dirname($root) . '/private';
        $dir = (@is_dir($private) ? $private : dirname($root)) . '/poker-synchro';
    }
    if ($dir === '') reply(500, ['erreur' => 'dossier des données non configuré']);
    if (!is_dir($dir) && !@mkdir($dir, 0700, true)) reply(500, ['erreur' => 'dossier des données impossible à créer']);
    $dir = realpath($dir);
    if ($root !== '' && str_starts_with($dir . '/', $root . '/')) reply(500, ['erreur' => 'dossier des données dans la partie publique : refusé']);
    return $dir;
}

$code = $_SERVER['HTTP_X_SYNCHRO_CODE'] ?? '';
if (!preg_match('/^[A-Za-z0-9_-]{22}$/', $code)) reply(400, ['erreur' => 'code de synchronisation absent ou mal formé']);

$dir = dataDir();
$file = $dir . '/' . hash('sha256', $code) . '.json';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// Verrou par joueur : lectures partagées, écriture exclusive.
$lock = fopen($file . '.lock', 'c');
if ($lock === false) reply(500, ['erreur' => 'verrou impossible']);

if ($method === 'GET') {
    flock($lock, LOCK_SH);
    if (!is_file($file)) reply(404, ['rev' => 0]);
    http_response_code(200);
    readfile($file);
    exit;
}

if ($method !== 'POST') reply(405, ['erreur' => 'méthode non permise']);

$raw = file_get_contents('php://input', false, null, 0, MAX_BYTES + 1);
if ($raw === false || strlen($raw) > MAX_BYTES) reply(413, ['erreur' => 'sauvegarde trop grosse (plus de 8 Mo)']);
// Objets PHP (pas de tableaux) : un objet vide {} reste {} quand on le réécrit.
$body = json_decode($raw, false, 512);
if (!is_object($body) || !is_int($body->rev ?? null) || !is_object($body->data ?? null)
    || ($body->data->format ?? '') !== 'poker-resultats') {
    reply(400, ['erreur' => 'contenu non reconnu']);
}

flock($lock, LOCK_EX);
$current = 0;
if (is_file($file)) {
    $stored = json_decode((string) file_get_contents($file), true);
    $current = is_array($stored) && is_int($stored['rev'] ?? null) ? $stored['rev'] : 0;
} elseif (count(glob($dir . '/*.json', GLOB_NOSORT) ?: []) >= MAX_FILES * (BACKUPS + 1)) {
    reply(507, ['erreur' => 'le serveur n\'accepte plus de nouveaux joueurs']);
}
if ($body->rev !== $current) reply(409, ['rev' => $current]);

// Copies de secours : .1.json (la précédente) … .BACKUPS.json.
if (is_file($file)) {
    for ($i = BACKUPS - 1; $i >= 1; $i--) {
        if (is_file("$file.$i.json")) rename("$file.$i.json", "$file." . ($i + 1) . '.json');
    }
    copy($file, "$file.1.json");
}

$rev = $current + 1;
$out = json_encode(['rev' => $rev, 'date' => gmdate('c'), 'data' => $body->data], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
$tmp = $file . '.tmp';
if ($out === false || file_put_contents($tmp, $out) === false || !rename($tmp, $file)) reply(500, ['erreur' => 'écriture impossible']);
reply(200, ['rev' => $rev]);
