// Gera Assets/Dreamer/cena.js. Uso: node Assets/Dreamer/Fonte/gerar.mjs
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const VERSOES = { three: '0.188.0', esbuild: '0.28.2' };
const fonte = dirname(fileURLToPath(import.meta.url)), ferramentas = join(fonte, '../../../.cache/cena'), modulos = join(ferramentas, 'node_modules');

if (!existsSync(modulos)) {
  mkdirSync(ferramentas, { recursive: true });
  writeFileSync(join(ferramentas, 'package.json'), '{ "private": true }');
  execSync(`npm install ${Object.entries(VERSOES).map(v => v.join('@')).join(' ')}`, { cwd: ferramentas, stdio: 'inherit' });
}
const { build } = await import(pathToFileURL(join(modulos, 'esbuild/lib/main.js')));
await build({ entryPoints: [join(fonte, 'principal.js')], outfile: join(fonte, '../cena.js'), nodePaths: [modulos], bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'eof', logLevel: 'info' });
