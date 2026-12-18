import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('assets/css/site.css', 'utf8');

test('les arrondis passent tous par les variables du thème', () => {
  const valeurs = [...css.matchAll(/border-radius:\s*([^;]+);/g)].map(m => m[1].trim());
  assert.ok(valeurs.length > 0);
  for (const v of valeurs) assert.match(v, /^var\(--rayon[\w-]*\)$/, v);
});

test('la police Outfit est hébergée dans le site et utilisée par le thème', () => {
  const theme = readFileSync('assets/css/theme.css', 'utf8');
  const url = theme.match(/@font-face\s*{[^}]*font-family:\s*"Outfit"[^}]*src:\s*url\("\.\.\/fonts\/([^"]+)"\)/)?.[1];
  assert.equal(url, 'outfit.woff2');
  assert.equal(readFileSync(`assets/fonts/${url}`).subarray(0, 4).toString(), 'wOF2');
  assert.match(theme, /--police-titres:\s*"Outfit"/);
  assert.match(theme, /--police-texte:\s*"Outfit"/);
});
