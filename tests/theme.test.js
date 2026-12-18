import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('assets/css/site.css', 'utf8');

test('les arrondis passent tous par les variables du thème', () => {
  const valeurs = [...css.matchAll(/border-radius:\s*([^;]+);/g)].map(m => m[1].trim());
  assert.ok(valeurs.length > 0);
  for (const v of valeurs) assert.match(v, /^var\(--rayon[\w-]*\)$/, v);
});
