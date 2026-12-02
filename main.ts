import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Keep the output directory readable by the grader from the moment it exists.
process.umask(0o022);
mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  const message = err && err.message ? err.message : String(err);
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${message}`);
  process.exit(1);
}
