// Recalcula a luz do corredor limpo. Só é preciso quando mudam as portas, as peças ou as medidas dele.
// Uso: node Assets/Dreamer/Fonte/luz/assar.mjs [amostras] [pasta de saída], depois abrir o endereço mostrado e deixar a aba à frente.
// Precisa de Python com Pillow 11.3 ou mais novo.
import { execSync, spawnSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const VERSOES = { three: '0.188.0', 'three-mesh-bvh': '0.10.1', esbuild: '0.28.2' }, PORTA = 8793;
const aqui = dirname(fileURLToPath(import.meta.url)), raiz = join(aqui, '../../../..'), cache = join(raiz, '.cache/luz'), modulos = join(cache, 'node_modules');
const amostras = +(process.argv[2] ?? 1400), saida = process.argv[3] ?? join(aqui, '../../Materiais');
if (!existsSync(modulos)) {
  mkdirSync(cache, { recursive: true }); writeFileSync(join(cache, 'package.json'), '{ "private": true }');
  execSync(`npm install ${Object.entries(VERSOES).map(v => v.join('@')).join(' ')}`, { cwd: cache, stdio: 'inherit' });
}
const { build } = await import(pathToFileURL(join(modulos, 'esbuild/lib/main.js')));
await build({ entryPoints: [join(aqui, 'assa.js')], outfile: join(cache, 'assa.js'), nodePaths: [modulos], bundle: true, format: 'esm', target: 'es2022' });

// Média das amostras em 8 bits: vermelho para as luminárias, verde para a arandela, azul para a proximidade de outra peça.
// A escala é a mesma nas duas imagens, para piso e parede casarem no encontro. Ponto sem dado copia o vizinho.
const TAMANHO = { parede: [4096, 880], piso: [2048, 448] };
function converte(bruto, [w, h]) {
  const a = new Float32Array(bruto.buffer.slice(bruto.byteOffset, bruto.byteOffset + bruto.byteLength)), certo = Uint8Array.from({ length: w * h }, (_, i) => a[i * 4 + 3] >= 1 ? 1 : 0), b = Buffer.alloc(w * h * 3), ate1 = v => Math.min(1, Math.max(0, v));
  for (let volta = 1; volta <= 12; volta++) for (let i = 0; i < w * h; i++) if (!certo[i]) { const v = [i - 1, i + 1, i - w, i + w].find(k => certo[k] && certo[k] <= volta); if (v !== undefined) { a.copyWithin(i * 4, v * 4, v * 4 + 4); certo[i] = volta + 1; } }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, o = ((h - 1 - y) * w + x) * 3, n = Math.max(a[i + 3], 1), pontilha = Math.random() - .5;
    b[o] = ate1(Math.sqrt(ate1(a[i] / n / .016)) + pontilha / 255) * 255; b[o + 1] = ate1(Math.cbrt(ate1(a[i + 1] / n / 6)) + pontilha / 255) * 255; b[o + 2] = ate1(a[i + 2] / n + pontilha / 255) * 255;
  }
  return b;
}
const GRAVA = "import sys; from PIL import Image; w, h = map(int, sys.argv[2:4]); Image.frombytes('RGB', (w, h), sys.stdin.buffer.read()).save(sys.argv[1], quality=88, subsampling='4:4:4', speed=4)";
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.avif': 'image/avif', '.glb': 'model/gltf-binary' }, chegou = new Set();
const servidor = createServer((q, r) => {
  const { pathname, searchParams } = new URL(q.url, 'http://x');
  if (q.method === 'POST') {
    const nome = pathname.split('/').at(-1), partes = []; if (!['parede', 'piso'].includes(nome)) return r.writeHead(404).end();
    q.on('data', p => partes.push(p)).on('end', () => {
      const [w, h] = TAMANHO[nome], py = spawnSync('python', ['-c', GRAVA, join(saida, `luz_${nome}.avif`), w, h], { input: converte(Buffer.concat(partes), [w, h]), encoding: 'utf8', maxBuffer: 1e8 });
      if (py.status !== 0) { console.error(py.stderr || py.error); r.writeHead(500).end(`A imagem luz_${nome}.avif não foi gravada; o motivo está no terminal.`); return process.exitCode = 1; }
      console.log(`luz_${nome}.avif gravada em ${saida}`); chegou.add(nome); r.end();
      if (chegou.size === 2) setTimeout(() => process.exit(), 500);
    }); return;
  }
  const caminho = normalize(join(raiz, decodeURIComponent(pathname))); if (!caminho.startsWith(normalize(raiz)) || !existsSync(caminho) || !statSync(caminho).isFile()) return r.writeHead(404).end();
  r.writeHead(200, { 'Content-Type': TIPOS[extname(caminho)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
  if (searchParams.has('assar')) return r.end(readFileSync(caminho, 'utf8').replace('</body>', '<script type="module" src="/.cache/luz/assa.js"></script></body>'));
  createReadStream(caminho).pipe(r);
}).listen(PORTA, '127.0.0.1', () => console.log(`Abra http://127.0.0.1:${PORTA}/dreamer.html?mede&assar=${amostras}`));
