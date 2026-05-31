import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const envPath = resolve(root, '.env');
const envExamplePath = resolve(root, '.env.example');

if (existsSync(envPath)) {
  console.log('.env already exists. No changes made.');
} else {
  copyFileSync(envExamplePath, envPath);
  console.log('Created .env from .env.example. Add your API key to continue.');
}
