import { readFileSync } from 'node:fs';

export const lire = chemin => readFileSync(`_site/${chemin}`, 'utf8');
