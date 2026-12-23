// Copy the web tool from ../pipetica into www/ for Capacitor. The service worker is left out:
// the app already serves every file from the device.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, '..', 'pipetica'), out = join(root, 'www');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ['index.html', 'g3d.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'privacy.html', 'fonts', 'img', 'vendor']) cpSync(join(src, f), join(out, f), { recursive: true });
console.log('Copied ../pipetica to www/');
