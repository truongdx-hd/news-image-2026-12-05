// World news of Saturday 5 December 2026 in one image.
// entry.png is drawn by build.mjs from data/stories.json (run render.sh); this program delivers it.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = join(import.meta.dirname, 'entry.png');
const size = statSync(src).size;
if (size > 1024 * 1024) throw new Error(`entry.png is ${size} bytes (limit 1 MiB)`);
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));
console.log(`wrote ${join(outDir, 'entry.png')} (${size} bytes)`);
