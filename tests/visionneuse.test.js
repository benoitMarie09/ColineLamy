import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lire } from './outils.js';

test('la page de catégorie embarque la visionneuse', () => {
  const html = lire('dessin/index.html');
  assert.match(html, /<dialog class="visionneuse"/);
  assert.match(html, /src="\/ColineLamy\/assets\/js\/visionneuse\.js" defer/);
});

test('la visionneuse est nommée par le titre du travail', () => {
  const html = lire('dessin/index.html');
  assert.match(html, /<dialog class="visionneuse" aria-labelledby="visionneuse-titre">/);
  assert.match(html, /<h2 id="visionneuse-titre">/);
});
