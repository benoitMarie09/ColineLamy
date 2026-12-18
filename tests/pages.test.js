import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lire } from './outils.js';

test('à propos sans photo ni CV n’affiche ni image ni lien cassé', () => {
  const html = lire('a-propos/index.html');
  assert.match(html, /Texte de présentation d(&#39;|')exemple\./);
  assert.doesNotMatch(html, /class="a-propos__photo"/);
  assert.doesNotMatch(html, /class="a-propos__cv"/);
});

test('contact affiche e-mail et réseaux renseignés', () => {
  const html = lire('contact/index.html');
  assert.match(html, /href="mailto:exemple@example\.com"/);
  assert.match(html, /href="https:\/\/instagram\.com\/exemple"[^>]*>Instagram</);
  assert.equal((html.match(/class="reseau"/g) ?? []).length, 1);
});
