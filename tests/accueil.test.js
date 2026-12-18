import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lire } from './outils.js';

test('accueil affiche nom, accroche et trois vignettes dans l’ordre', () => {
  const html = lire('index.html');
  assert.match(html, /Prénom Nom \(exemple\)/);
  assert.match(html, /Dessin · Illustration · Graphisme/);
  const liens = [...html.matchAll(/class="categorie-carte"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*class="categorie-carte"/g)]
    .map(m => m[1] ?? m[2]);
  assert.deepEqual(liens, ['/portfolio/dessin/', '/portfolio/illustration/', '/portfolio/communication/']);
  assert.match(html, /src="\/portfolio\/images\/exemples\/couverture-dessin\.svg"/);
});
