import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lire } from './outils.js';

test('accueil lie le thème sous le baseurl', () => {
  const html = lire('index.html');
  assert.match(html, /href="\/ColineLamy\/assets\/css\/theme\.css"/);
  assert.match(html, /href="\/ColineLamy\/assets\/css\/site\.css"/);
  assert.match(html, /<html lang="fr">/);
});

test('en-tête affiche le nom et la navigation', () => {
  const html = lire('index.html');
  assert.match(html, /href="\/ColineLamy\/a-propos\/"/);
  assert.match(html, /href="\/ColineLamy\/contact\/"/);
});

test('les fichiers techniques ne sont pas publiés', () => {
  assert.throws(() => lire('Gemfile'));
  assert.throws(() => lire('Gemfile.lock'));
  assert.throws(() => lire('package.json'));
});

test('les feuilles publiées sont les nôtres, pas celles d’un thème', () => {
  for (const f of ['theme.css', 'site.css']) {
    assert.equal(lire(`assets/css/${f}`), readFileSync(`assets/css/${f}`, 'utf8'));
  }
});
