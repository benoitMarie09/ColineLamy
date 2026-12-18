import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lire } from './outils.js';

const metas = html => Object.fromEntries(
  [...html.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)">/g)].map(m => [m[1], m[2]])
);
const accroche = 'Illustration et design graphique : identité visuelle, édition jeunesse, supports de communication';

test('accueil décrit le site pour les aperçus de lien', () => {
  const m = metas(lire('index.html'));
  assert.equal(m['description'], accroche);
  assert.equal(m['og:title'], 'Prénom Nom (exemple)');
  assert.equal(m['og:description'], accroche);
  assert.equal(m['og:url'], 'https://benoitmarie09.github.io/ColineLamy/');
  assert.equal(m['og:image'], 'https://benoitmarie09.github.io/ColineLamy/images/partage.png');
  assert.equal(m['og:type'], 'website');
  assert.equal(m['og:locale'], 'fr_FR');
  assert.equal(m['twitter:card'], 'summary_large_image');
});

test('une catégorie a son propre titre et sa propre description', () => {
  const m = metas(lire('dessin/index.html'));
  assert.equal(m['og:title'], 'Dessin · Prénom Nom (exemple)');
  assert.equal(m['og:description'], 'Tableaux');
  assert.equal(m['og:url'], 'https://benoitmarie09.github.io/ColineLamy/dessin/');
});

test('l’image de partage est un PNG de 1200 × 630', () => {
  const png = readFileSync('_site/images/partage.png');
  assert.equal(png.subarray(1, 4).toString(), 'PNG');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
});

test('icônes d’onglet et d’écran d’accueil déclarées et publiées', () => {
  const html = lire('index.html');
  assert.match(html, /<link rel="icon" href="\/ColineLamy\/favicon-32\.png" sizes="32x32" type="image\/png">\s*<link rel="icon" href="\/ColineLamy\/favicon\.svg" type="image\/svg\+xml">/);
  const png32 = readFileSync('_site/favicon-32.png');
  assert.deepEqual([png32.readUInt32BE(16), png32.readUInt32BE(20)], [32, 32]);
  assert.match(html, /<link rel="apple-touch-icon" href="\/ColineLamy\/apple-touch-icon\.png">/);
  assert.match(lire('favicon.svg'), /^<svg /);
  const png = readFileSync('_site/apple-touch-icon.png');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [180, 180]);
});
