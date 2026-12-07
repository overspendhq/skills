// Builds the copy editor (editor/index.html): one self-contained page holding
// the live copy, the page template and a form. It is published as a Claude
// artifact, not deployed with the site. Run: node editor.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { X, C } from './build.mjs';
import { renderIndex } from './render.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const fn = renderIndex.toString().replace(/^export\s+/, '').replace(/<\/script/g, '<\\/script');

const page = readFileSync(join(here, 'editor.template.html'), 'utf8')
  .replace('/*__LIVE__*/null', () => json(C))
  .replace('/*__X__*/null', () => json({ ...X, preview: true }))
  .replace('/*__RENDER__*/null', () => fn);

mkdirSync(join(here, 'editor'), { recursive: true });
writeFileSync(join(here, 'editor/index.html'), page);
console.log(`editor/index.html ${(page.length / 1024).toFixed(0)} KB`);
