import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const conf = readFileSync('.pages.yml', 'utf8');
const champs = new Set([...conf.matchAll(/^\s*-?\s*name:\s*(\S+)/gm)].map(m => m[1]));

test('chaque clé de front matter des travaux est déclarée dans Pages CMS', () => {
  for (const f of readdirSync('_travaux')) {
    const fm = readFileSync(`_travaux/${f}`, 'utf8').split('---')[1];
    for (const [, cle] of fm.matchAll(/^(\w+):/gm)) assert.ok(champs.has(cle), `${f}: ${cle}`);
  }
});

test('chaque clé de premier niveau de site.yml est déclarée', () => {
  const site = readFileSync('_data/site.yml', 'utf8');
  for (const [, cle] of site.matchAll(/^(\w+):/gm)) assert.ok(champs.has(cle), cle);
});
