// Cutest Cat Photo Contest — entry program (Node 22+, standard library only).
//
// The entry is a single picture, entry.png, made for this bounty: a tiny ginger
// tabby kitten peeking out of a cardboard box, paws on the rim, looking straight
// at the camera in warm golden-hour light. This program copies that picture to
// the grader's output directory as /output/entry.png.
//
// Run it locally the way the grader runs it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// and the picture lands in out/entry.png, byte for byte the file beside this one.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE = new URL('./entry.png', import.meta.url);
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TARGET = join(OUTPUT_DIR, 'entry.png');

// The gate's limits for this bounty: a whole PNG or JPEG, at most 1 MiB and
// 1024 by 1024 pixels. Refuse loudly instead of handing the grader a file
// the gate would reject, so a bad picture is caught here, before submission.
const MAX_BYTES = 1_048_576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

function pngSize(bytes: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 24 || !signature.every((v, i) => bytes[i] === v)) return null;
  if (bytes.toString('latin1', 12, 16) !== 'IHDR') return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

const picture = readFileSync(SOURCE);
const size = pngSize(picture);
if (size === null) {
  console.error('entry.png is not a PNG file; the gate would refuse it.');
  process.exit(1);
}
if (picture.length > MAX_BYTES) {
  console.error(`entry.png is ${picture.length} bytes, over the ${MAX_BYTES} byte cap.`);
  process.exit(1);
}
if (size.width > MAX_WIDTH || size.height > MAX_HEIGHT) {
  console.error(`entry.png is ${size.width}x${size.height}, over the ${MAX_WIDTH}x${MAX_HEIGHT} cap.`);
  process.exit(1);
}

if (!existsSync(OUTPUT_DIR)) mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

const written = statSync(TARGET);
console.log(`Wrote ${TARGET} (${written.size} bytes, ${size.width}x${size.height}).`);
