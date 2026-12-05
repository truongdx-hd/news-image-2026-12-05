// Delivers the pre-rendered news page for Saturday 5 December 2026.
// render.sh turns data/stories.json into entry.png; this script only hands that file over.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const rendered = path.resolve(import.meta.dirname, 'entry.png');
const bytes = readFileSync(rendered);

// The bounty accepts one PNG of at most 1 MiB.
const MAX_BYTES = 1 << 20;
if (bytes.length > MAX_BYTES) {
  console.error(`entry.png has ${bytes.length} bytes, more than ${MAX_BYTES}`);
  process.exit(1);
}

// Refuse anything that is not a real PNG, and check it is the expected 1024x1024.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  console.error('entry.png does not start with the PNG signature');
  process.exit(1);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  console.error(`entry.png is ${width}x${height}, expected 1024x1024`);
  process.exit(1);
}

mkdirSync(destination, { recursive: true });
copyFileSync(rendered, path.join(destination, 'entry.png'));
console.log(`entry.png (${width}x${height}, ${bytes.length} bytes) -> ${destination}`);
