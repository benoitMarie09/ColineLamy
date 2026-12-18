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

test('à propos présente formation, compétences, logiciels et réseaux', () => {
  const html = lire('a-propos/index.html');
  const formation = [...html.matchAll(/<li class="formation__item"><span class="formation__periode">([^<]+)<\/span> <strong>([^<]+)<\/strong> <span>([^<]+)<\/span><\/li>/g)]
    .map(m => m.slice(1));
  assert.deepEqual(formation, [
    ['2026 – 2027', 'Formation en communication (en cours)', 'Établissement exemple'],
    ['2018 – 2021', 'Diplôme en arts appliqués', 'École exemple'],
  ]);
  const etiquettes = classe => [...(html.split(`etiquettes ${classe}">`)[1]?.split('</ul>')[0] ?? '').matchAll(/<li>([^<]+)<\/li>/g)].map(m => m[1]);
  assert.deepEqual(etiquettes('competences'), ['Identité visuelle', 'Illustration', 'Mise en page']);
  assert.deepEqual(etiquettes('logiciels'), ['Illustrator', 'Photoshop', 'InDesign', 'Procreate']);
  assert.match(html, /<a class="reseau" href="https:\/\/instagram\.com\/exemple">Instagram<\/a>/);
});
