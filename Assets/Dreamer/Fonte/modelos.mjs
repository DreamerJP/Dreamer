// Junta, simplifica e comprime os modelos baixados por materiais.py. Uso: node Assets/Dreamer/Fonte/modelos.mjs
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const VERSOES = { '@gltf-transform/core': '4.5.1', '@gltf-transform/extensions': '4.5.1', '@gltf-transform/functions': '4.5.1', meshoptimizer: '0.25.0' };
const fonte = dirname(fileURLToPath(import.meta.url)), cache = join(fonte, '../../../.cache'), ferramentas = join(cache, 'modelos'), bruto = join(cache, 'dreamer/modelos'), saida = join(fonte, '../Materiais');
if (!existsSync(join(ferramentas, 'node_modules'))) {
  mkdirSync(ferramentas, { recursive: true });
  writeFileSync(join(ferramentas, 'package.json'), '{ "private": true }');
  execSync(`npm install ${Object.entries(VERSOES).map(v => v.join('@')).join(' ')}`, { cwd: ferramentas, stdio: 'inherit' });
}
const pede = createRequire(join(ferramentas, 'package.json')), abre = async n => { const m = await import(pathToFileURL(pede.resolve(n))); return m.default?.NodeIO || m.default?.weld ? m.default : m; };
const { Logger, NodeIO } = await abre('@gltf-transform/core'), { ALL_EXTENSIONS, EXTTextureWebP } = await abre('@gltf-transform/extensions'), F = await abre('@gltf-transform/functions');
const { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } = await import(pathToFileURL(pede.resolve('meshoptimizer')));
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready]);

// Fração de triângulos mantida. O corredor é visto a 8,5 m, então detalhe menor que isso não aparece.
const FICA = { industrial_caged_sconce: .35, old_bed_frame: .22, wheelchair_01: .6, korean_public_payphone_01: .25, binder_notebook: .2, clipboard: .4, ornate_mirror_01: .4 };
// No orelhão, normais quase iguais deixam cada canto repetido cinco vezes, e a solda comum só junta pontos idênticos.
const REPETE = new Set(['korean_public_payphone_01']);
const soldaQuaseIguais = d => {
  for (const p of d.getRoot().listMeshes().flatMap(m => m.listPrimitives())) {
    const partes = [['POSITION', 1e4], ['NORMAL', 20], ['TEXCOORD_0', 2048]].map(([n, passo]) => [p.getAttribute(n), passo]), vistos = new Map(), novo = [], fica = [];
    for (let i = 0; i < partes[0][0].getCount(); i++) {
      const chave = partes.flatMap(([a, passo]) => a.getElement(i, []).map(v => Math.round(v * passo))).join();
      if (!vistos.has(chave)) { vistos.set(chave, fica.length); fica.push(i); }
      novo.push(vistos.get(chave));
    }
    const antigo = p.getIndices().getArray(), indices = [];
    for (let i = 0; i < antigo.length; i += 3) { const t = [0, 1, 2].map(k => novo[antigo[i + k]]); if (new Set(t).size === 3) indices.push(...t); }
    for (const [a] of partes) a.setArray(new Float32Array(fica.flatMap(i => a.getElement(i, []))));
    p.getIndices().setArray(new Uint32Array(indices)); for (const n of p.listSemantics()) if (!['POSITION', 'NORMAL', 'TEXCOORD_0'].includes(n)) p.setAttribute(n, null);
  }
};
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
await Promise.all(readdirSync(bruto).map(async nome => {
  const d = await io.read(join(bruto, nome, `${nome}.gltf`)).then(d => d.setLogger(new Logger(Logger.Verbosity.ERROR))), fica = FICA[nome] ?? 1;
  if (nome === 'industrial_caged_sconce') for (const n of d.getRoot().listNodes()) if (n.getName() !== 'industrial_caged_sconce_a') n.dispose();
  d.createExtension(EXTTextureWebP).setRequired(true);
  for (const t of d.getRoot().listTextures()) t.setImage(readFileSync(join(bruto, nome, 'textures', basename(t.getURI()).replace(/\.\w+$/, '.webp')))).setMimeType('image/webp').setURI('');
  await d.transform(F.prune(), F.weld(), ...(fica < 1 ? [F.simplify({ simplifier: MeshoptSimplifier, ratio: fica, error: .002 })] : []), ...(REPETE.has(nome) ? [soldaQuaseIguais] : []),
    F.meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  await io.write(join(saida, `${nome}.glb`), d);
}));
