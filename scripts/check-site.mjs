import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync('out/index.html', 'utf8');
assert.ok(html.includes('San Pedro Cholula, Puebla'));
assert.ok(html.includes('Escribir por WhatsApp'));
assert.ok(!html.includes('Empezar Descubrimiento'));
assert.ok(!existsSync('out/api'));
const images = [...html.matchAll(/<img [^>]*src="(\/portfolio\/[^"]+)"/g)].map(match => match[1]);
assert.deepEqual(images, ['mafeva', 'tierrapay', 'pos', 'deepread'].map(name => `/portfolio/${name}.jpg`));
for (const image of images) assert.ok(existsSync('out' + image), image);
