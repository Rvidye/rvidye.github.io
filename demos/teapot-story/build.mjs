// Copies the player in site/ to dist/ unchanged. It is plain HTML with relative
// URLs, so nothing is compiled; this file exists to meet the demo build contract
// in demos/README.md (`npm run build` must write dist/index.html).

import { cpSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const here = import.meta.dirname;
const site = join(here, 'site');
const dist = join(here, 'dist');

rmSync(dist, { recursive: true, force: true });
cpSync(site, dist, { recursive: true });

// The film is the 1080p file cut into pieces under 100 MB (GitHub's limit per
// file): film/film.m3u8 lists them. Without it the page has nothing to play.
if (!existsSync(join(dist, 'film', 'film.m3u8'))) {
  throw new Error('demos/teapot-story/site/film/film.m3u8 is missing: the page would have no film.');
}
console.log('[teapot-story] site/ → dist/');
