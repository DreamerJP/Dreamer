import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { ALEM, FIM, PASTA, QUARTO, cena, leve, sorte, u } from './base.js';
import { faixaDeLuz, glslFresta, luzFresta, medePedras, uFresta } from './fresta.js';
import { metros, superficie } from './superficie.js';
import { ALTURA, ATE, DE, PORTAS, PORTAS_FUNDO, VENTILADOR } from './parede.js';

const TODAS = [...PORTAS, ...PORTAS_FUNDO, QUARTO];

export const caixa = (w, h, d, x, y, z, r = .004) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w * .45, h * .45, d * .45)).translate(x, y, z);
export const junta = gs => mergeGeometries(gs.map((g, i) => metros(g, i * .61)));
export const poe = (g, m, pai = cena) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; pai.add(o); return o; };
export const cilindro = (r, h, x, y, z, eixo = 'y', lados = 24) => { const g = new T.CylinderGeometry(r, r, h, lados); if (eixo === 'z') g.rotateX(Math.PI / 2); if (eixo === 'x') g.rotateZ(Math.PI / 2); return g.translate(x, y, z); };
const rebites = (pontos, r = .0075) => pontos.map(([x, y, z]) => new T.SphereGeometry(r, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, .62).translate(x, y, z));
const fila = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));

// Tubo que faz curva só nos cantos, como conduíte dobrado.
export function tubo(pontos, r, curva = .07, lados = 10) {
  const v = pontos.map(p => new T.Vector3(...p)), c = new T.CurvePath();
  let antes = v[0];
  for (let i = 1; i < v.length - 1; i++) {
    const a = v[i].clone().add(v[i - 1].clone().sub(v[i]).setLength(Math.min(curva, v[i].distanceTo(v[i - 1]) / 2))), b = v[i].clone().add(v[i + 1].clone().sub(v[i]).setLength(Math.min(curva, v[i].distanceTo(v[i + 1]) / 2)));
    c.add(new T.LineCurve3(antes, a)); c.add(new T.QuadraticBezierCurve3(a, v[i], b)); antes = b;
  }
  c.add(new T.LineCurve3(antes, v.at(-1)));
  return mergeGeometries(c.curves.map(q => new T.TubeGeometry(q, q.isLineCurve3 ? 1 : 10, r, lados)));
}
const fio = (pontos, r) => new T.TubeGeometry(new T.CatmullRomCurve3(pontos.map(p => new T.Vector3(...p))), pontos.length * 7, r, 6);

function materiais(m) {
  const tFerro = { rC: m.ferro.c, rN: m.ferro.n, rR: m.ferro.r, lC: m.liso.c, lN: m.liso.n };
  const ferro = (chave, tinta, escuro, extra = {}) => superficie({
    chave, texturas: tFerro, escreve: true, ...extra,
    limpo: `float k = lum(foto(lC, uv/1.3 + .3)), k2 = lum(foto(lC, uv.yx/2.6 + .1));
      S.cor = ${tinta}*pow(k, .55)*pow(k2, .5)*mix(.86, 1., smoothstep(.0, .30, p.y + .8*(k2 - 1.)));
      S.n = nrm(lN, uv/1.3 + .3)*vec3(.55, .55, 1.) + nrm(lN, uv/.45)*vec3(.28, .28, 0.); S.rug = clamp(.34 + .30*(1. - k)*3., .25, .6);`,
    ruina: `vec2 k = uv/1.55 + .21; vec3 c = texture2D(rC, k).rgb, r = texture2D(rR, k).rgb; float tinta = smoothstep(.02, .10, c.b - c.r*.55);
      float baixo = smoothstep(.9, .0, p.y);
      S.cor = mix(mix(vec3(lum(c)), c, .82)*vec3(.72, .42, .32), vec3(lum(c))*vec3(.40, .385, .34), tinta)*${escuro}*(.45 + .95*texture(uRuido, p*.8).r)*(1. - .3*baixo);
      S.n = nrm(rN, k)*vec3(1.5, 1.5, 1.); S.rug = mix(.95, .55, tinta); S.metal = .25*(1. - tinta); S.ao = r.r;`
  });
  const madeira = superficie({
    chave: 'madeira', escreve: true, texturas: { rC: m.lenho.c, rN: m.lenho.n, rR: m.lenho.r, lC: m.liso.c, lN: m.liso.n },
    // Tinta sobre madeira: o veio aparece de leve no relevo e a sujeira junta na altura da mão e do pé.
    limpo: `float k = lum(foto(lC, uv.yx/1.4 + .2)), k2 = lum(foto(lC, uv/2.3 + .5)), mao = 0.;
      ${[PORTAS[0], PORTAS[2]].map(q => `mao += exp(-dot((p.xy - vec2(${(q.x - .34).toFixed(2)}, 1.02))*vec2(5.5, 3.2), (p.xy - vec2(${(q.x - .34).toFixed(2)}, 1.02))*vec2(5.5, 3.2)));`).join(' ')}
      S.cor = vec3(.60, .61, .62)*pow(k, .55)*pow(k2, .5)*mix(vec3(1.), vec3(.82, .78, .71), clamp(mao*(.35 + 1.1*texture(uRuido, p*3.1).g), 0., 1.)*.7)*mix(vec3(.80, .78, .74), vec3(1.), smoothstep(.0, .28, p.y + .5*(k2 - 1.) + .12*texture(uRuido, p*4.).r));
      vec3 n = nrm(rN, uv.yx/.62); S.n = vec3(-n.y, n.x, n.z)*vec3(.16, .16, 1.) + nrm(lN, uv/.8)*vec3(.35, .35, 0.); S.rug = .36 + .22*k2 + .25*clamp(mao, 0., 1.);`,
    ruina: `vec2 k = uv.yx/.62; vec3 c = texture2D(rC, k).rgb, r = texture2D(rR, k).rgb; float tinta = smoothstep(-.01, .035, c.b - c.r + .012);
      tinta *= smoothstep(.22, .40, texture(uRuido, p*vec3(1.3, .55, 1.3)).r + .25*(texture(uRuido, p*5.).g - .5));
      vec3 lenho = mix(vec3(lum(c)), c, .5)*vec3(.72, .60, .50);
      S.cor = mix(lenho*.75, vec3(.27, .255, .215)*(.55 + .7*texture(uRuido, p*2.3).b), tinta)*(.5 + .8*texture(uRuido, p*.7).r)*(1. - .55*smoothstep(.7, 0., p.y));
      vec3 n = nrm(rN, k); S.n = vec3(-n.y, n.x, n.z)*vec3(1.6, 1.6, 1.); S.n.xy += vec2(dFdx(tinta), dFdy(tinta))*-.5; S.rug = mix(.92, .6, tinta); S.ao = r.r;`
  });
  return {
    madeira, branco: ferro('ferro-branco', 'vec3(.66, .665, .66)', '.95'), cinza: ferro('ferro-cinza', 'vec3(.115, .135, .155)', '.55', { nivelLuz: -2, ganhoLuz: 1 }),
    latao: superficie({ chave: 'latao', envMap: cena.environment, envMapIntensity: .12, texturas: tFerro, limpo: 'S.cor = vec3(.36, .27, .115)*(.75 + .4*texture(uRuido, p*9.).r); S.rug = .34; S.metal = .55;', ruina: 'vec3 c = texture2D(rC, uv/.5).rgb; S.cor = mix(vec3(.10, .07, .04), c*.7, .5); S.n = nrm(rN, uv/.5); S.rug = .75; S.metal = .5;' }),
    rodape: superficie({ chave: 'rodape', texturas: { lC: m.liso.c, lN: m.liso.n, rC: m.pisoRuim.c, rN: m.reboco.n }, limpo: 'S.cor = vec3(.040, .047, .055)*pow(lum(foto(lC, uv/1.1)), 2.5); S.n = nrm(lN, uv/.8)*vec3(1.4, 1.4, 1.); S.rug = .5;', ruina: 'S.cor = texture2D(rC, uv/1.3).rgb*.45; S.n = nrm(rN, uv/1.85); S.rug = .9;' }),
    borracha: superficie({ chave: 'borracha', soDepois: true, texturas: { rN: m.ferro.n }, limpo: '', ruina: 'S.cor = vec3(.018, .017, .016)*(.6 + texture(uRuido, p*4.).r); S.n = nrm(rN, uv*6.); S.rug = .7;' }),
    cano: superficie({ chave: 'cano', soDepois: true, texturas: tFerro, limpo: '', ruina: 'vec2 k = uv*vec2(1.6, .35); vec3 c = texture2D(rC, k).rgb; S.cor = mix(vec3(lum(c)), c, .75)*.55; S.n = nrm(rN, k)*vec3(1.4, 1.4, 1.); S.rug = .85; S.metal = .3;' }),
    entulho: superficie({ chave: 'entulho', soDepois: true, texturas: { rC: m.reboco.c, rN: m.reboco.n, rR: m.reboco.r, ...uFresta }, extra: glslFresta, luzes: luzFresta, limpo: '', ruina: 'vec2 k = uv/1.1; vec3 c = texture2D(rC, k).rgb; S.cor = mix(vec3(lum(c)), c, .5)*vec3(.50, .45, .39)*(.35 + .8*texture(uRuido, p*3.).r); S.n = nrm(rN, k)*vec3(1.3, 1.3, 1.); S.rug = .95;' }),
    papel: superficie({ chave: 'papel', soDepois: true, side: T.DoubleSide, texturas: { rC: m.mofo.c, ...uFresta }, extra: glslFresta, luzes: luzFresta, limpo: '', ruina: 'vec3 c = texture2D(rC, uv*.7).rgb; S.cor = vec3(.20, .17, .125)*(.35 + 1.1*lum(c)); S.rug = .95;' })
  };
}

// Varre um perfil (afastamento, altura) por cantos de esquadria: molduras e almofadas com o encontro em 45 graus.
function esquadria(perfil, canto, lados, fecha) {
  const pos = [], quina = (i, k) => canto(i % 4, perfil[k][0]).concat(perfil[k][1]);
  for (let i = 0; i < lados; i++) for (let k = 0; k < perfil.length - 1; k++) { const a = quina(i, k), b = quina(i + 1, k), c = quina(i + 1, k + 1), d = quina(i, k + 1); pos.push(...a, ...b, ...c, ...a, ...c, ...d); }
  if (fecha) { const [a, b, c, d] = [0, 1, 2, 3].map(i => quina(i, perfil.length - 1)); pos.push(...a, ...b, ...c, ...a, ...c, ...d); }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
const almofada = (w, h, cx, cy) => esquadria([[0, .0205], [.003, .0215], [.008, .019], [.013, .011], [.019, .0055], [.025, .004], [.030, .004], [.033, .0065], [.062, .0145], [.065, .0175], [.068, .0175]],
  (i, d) => [cx + (i === 0 || i === 3 ? -1 : 1) * (w / 2 - d), cy + (i < 2 ? -1 : 1) * (h / 2 - d)], 4, true);

// Com "gira", a alavanca da maçaneta é uma peça solta, presa pelo eixo dela.
function portaDeMadeira(M, { x, h }, lado, aberta = 0, gira = false) {
  const L = .84, H = h - .015, z = -.075, e = .04, g = [], larg = .115, xs = [-L / 2 + larg / 2, 0, L / 2 - larg / 2], ys = [[.0, .22], [.80, .93], [H - .13, H]];
  xs.forEach(c => g.push(caixa(larg - (c ? 0 : .012), H, e, c, H / 2, 0)));
  ys.forEach(([a, b]) => g.push(caixa(L - .02, b - a, e - .002, 0, (a + b) / 2, 0)));
  g.push(caixa(L - .1, H - .1, .012, 0, H / 2, -.006, .001));
  for (const s of [-1, 1]) for (const [a, b] of [[.22, .80], [.93, H - .13]]) { const w = (L - larg * 3) / 2; g.push(almofada(w, b - a, s * (larg / 2 + w / 2), (a + b) / 2)); }
  const eixo = new T.Group(), grupo = new T.Group(); eixo.position.set(x - lado * L / 2, .008, z); grupo.position.x = lado * L / 2; eixo.rotation.y = lado * -aberta; eixo.add(grupo); cena.add(eixo);
  poe(junta(g), M.madeira, grupo);
  const mx = lado * (L / 2 - larg / 2);
  const placa = [caixa(.042, .235, .008, mx, .98, .024, .02), cilindro(.007, .012, mx, .93, .024, 'z')], alavanca = [cilindro(.011, .05, mx, 1.03, .045, 'z'), caixa(.12, .018, .016, mx - lado * .052, 1.03, .068, .008)];
  poe(junta(gira ? placa : [...placa, ...alavanca]), M.latao, grupo);
  if (gira) { const a = poe(junta(alavanca).translate(-mx, -1.03, 0), M.latao, grupo); a.position.set(mx, 1.03, 0); eixo.userData.alavanca = a; }
  return eixo;
}

function batente(M, { x, m, h }, mat) {
  const g = [esquadria([[.083, 0], [.083, .034], [.080, .039], [.073, .041], [.066, .038], [.061, .030], [.056, .0265], [.020, .0235], [.016, .0265], [.006, .0265], [-.004, .0225], [-.010, .015], [-.012, 0]].reverse(),
    (i, d) => [x + (i < 2 ? -1 : 1) * (m + d), i === 0 || i === 3 ? 0 : h + d], 3, false)];
  for (const s of [-1, 1]) g.push(caixa(.02, h, .19, x + s * (m - .008), h / 2, -.085, .002));
  g.push(caixa(m * 2, .02, .19, x, h - .008, -.085, .002), caixa(m * 2, .012, .20, x, .004, -.09, .002));
  poe(junta(g), mat);
}

// Folha de ferro com cintas rebitadas, dobradiças em tira e ferrolho.
function folhaDeFerro(M, lado, meio = 0) {
  const L = .650, H = 1.99, g = [caixa(L, H, .045, 0, 0, 0, .003)], zf = .0225, t = .009, pts = [], c = .046;
  for (const s of [-1, 1]) {
    g.push(caixa(c, H - .01, t, s * (L / 2 - c / 2 - .003), 0, zf + t / 2, .002), caixa(L - .02, c, t, 0, s * (H / 2 - c / 2 - .005), zf + t / 2 + .0004, .002));
    fila(-H / 2 + .07, H / 2 - .07, 18).forEach(y => pts.push([s * (L / 2 - c / 2 - .003), y, zf + t])); fila(-L / 2 + .08, L / 2 - .08, 6).forEach(x => pts.push([x, s * (H / 2 - c / 2 - .005), zf + t]));
  }
  for (const y of [-.70, .0, .77]) {
    const w = .30, x = lado * (L / 2 - w / 2 + .012);
    g.push(caixa(w, .056, .012, x, y, zf + .013, .005), cilindro(.028, .012, x - lado * w / 2, y, zf + .013, 'z', 28), cilindro(.0145, .10, lado * (L / 2 + .012), y, zf + .008));
    [.02, .10, .19, .285].forEach(k => pts.push([lado * (L / 2 - k), y, zf + .019]));
  }
  g.push(...rebites(pts));
  const grupo = new T.Group(), folha = poe(junta(g), M.branco, grupo);
  grupo.position.set(meio + lado * (L + .002), 1.005, -.05);
  folha.position.x = -lado * L / 2;
  cena.add(grupo);
  return grupo;
}

const leitor = new GLTFLoader().setPath(PASTA).setMeshoptDecoder(MeshoptDecoder);
const pedidos = new Map();
export const abreModelos = nomes => Promise.all(nomes.map(async n => {
  if (!pedidos.has(n)) pedidos.set(n, leitor.loadAsync(`${n}.glb`));
  return (await pedidos.get(n)).scene.clone();
}));
// Envelhece um modelo pronto com a mesma ferrugem do corredor.
export function veste(raiz, chave, m, { tom = 'vec3(1.)', gasto = .45, limpo, ruina = '', soDepois = true } = {}) {
  raiz.traverse(o => {
    if (!o.isMesh) return;
    const a = o.material, tex = { mC: { value: a.map }, mN: { value: a.normalMap }, mR: { value: a.roughnessMap }, fC: m.ferro.c };
    if (a.emissiveMap) tex.mE = { value: a.emissiveMap };
    const le = 'S.cor = texture2D(mC, uv).rgb; S.n = nrm(mN, uv); vec3 r = texture2D(mR, uv).rgb; S.ao = r.r; S.rug = r.g; S.metal = r.b;';
    o.material = superficie({ chave, soDepois, nivelLuz: 6, ganhoLuz: .22, ...(soDepois ? {} : { envMap: cena.environment, envMapIntensity: .12 }), texturas: tex, side: a.side, limpo: soDepois ? '' : le + (limpo ?? ''), ruina: `${le} S.cor = mix(S.cor, texture2D(fC, uv*2.).rgb*.6, ${gasto.toFixed(2)})*${tom}; S.metal *= .4; S.rug = max(S.rug, .55); ${ruina}`, extra: 'uniform float uLampada;', depois: a.emissiveMap ? 'brilho += texture2D(mE, vMetro).rgb*uLampada*vec3(30., 17., 7.);' : '' });
    o.castShadow = o.receiveShadow = true;
  });
  return raiz;
}

// Onde ficam as duas arandelas; a segunda é a que pisca no fim do corredor.
export const ARANDELAS = [-.015, 29.0];
// O que a fiação e as arandelas deixam à frente da parede na altura dos olhos: x de, x até, y de, y até.
export const FIXOS = [...ARANDELAS.map(x => [x - .16, x + .16, 2.2, 2.7]), [-3.2, -3.04, 1.24, 2.86], [-1.6, -1.27, 1.24, 3.2], [-1, -.84, 1.26, 3.2], [.8, .94, 1.24, 2.7], [4.94, 5.06, 1.26, 3.2], [5.3, 5.6, 2.55, 3.2], [21.05, 21.35, 1.58, 3.2], [23.32, 23.66, 1.08, 3.2], [31.22, 31.58, 1.4, 1.84]];
async function arandelas(m) {
  const [arandela] = await abreModelos(['industrial_caged_sconce']);
  veste(arandela, 'arandela', m, { soDepois: false, limpo: 'S.cor = mix(S.cor, vec3(.42, .31, .15), .8*S.metal)*(.7 + .4*texture(uRuido, p*6.).r); S.rug = clamp(S.rug*.8, .22, .5);' });
  arandela.traverse(o => { o.castShadow = false; });
  const peca = arandela.getObjectByName('industrial_caged_sconce_a') ?? arandela; peca.position.set(0, 0, 0);
  // Vira para baixo, com o vidro pendurado como na cena original.
  return ARANDELAS.map(x => { const o = new T.Group(); o.add(arandela.clone()); o.position.set(x, 2.60, 0); o.rotation.z = Math.PI; o.scale.setScalar(1.12); cena.add(o); return o; });
}
const MOVEIS = ['old_bed_frame', 'wheelchair_01', 'painted_wooden_chair_01'];
export const adiantaMoveis = () => abreModelos(MOVEIS);
async function moveis(m) {
  const [cama, cadeirante, cadeira] = await abreModelos(MOVEIS);
  veste(cama, 'cama', m, { tom: 'vec3(.9, .82, .72)' }); veste(cadeirante, 'cadeirante', m, { tom: 'vec3(.7, .62, .55)' }); veste(cadeira, 'cadeira', m, { tom: 'vec3(.17, .145, .12)' });
  const poeEm = (o, x, y, z, ry = 0, rx = 0, rz = 0) => { const c = o.clone(); c.position.set(x, y, z); c.rotation.set(rx, ry, rz, 'YXZ'); cena.add(c); return c; };
  const depois = [poeEm(cama, -.62, 0, -2.15, .32), poeEm(cadeirante, .62, 0, -1.55, -.55), poeEm(cadeira, 2.95, .235, .95, .5, -1.45, .35), poeEm(cadeira, -1.38, 0, .42, .5), poeEm(cadeirante, 10.15, 0, -1.7, 2.7), poeEm(cadeirante, 27.3, 0, .55, .9), poeEm(cadeira, 16.9, .235, .6, 2.2, -1.5, .2)];
  const breu = new T.MeshBasicMaterial({ color: 0x010101 });
  for (const [x, y, z, a, b, c] of [[-3.9, .16, 3.5, -1.3, .9, .5], [5.9, .20, 3.3, -1.5, 2.6, -.4], [14.3, .18, 3.4, -1.4, .3, .4], [24.1, .20, 3.3, -1.5, 1.7, -.3], [32.2, .16, 3.5, -1.3, 2.2, .5]]) { const o = poeEm(cadeira, x, y, z, b, a, c); o.traverse(q => { q.material = breu; q.castShadow = q.receiveShadow = false; }); depois.push(o); }
  return { modelo: { cama, cadeira }, depois };
}

function quarto(m, x) {
  const mat = superficie({ chave: 'quarto', soDepois: true, side: T.BackSide, texturas: { rC: m.reboco.c, rN: m.reboco.n }, limpo: '', ruina: 'vec2 k = uv/1.85; vec3 c = texture2D(rC, k).rgb; S.cor = mix(vec3(lum(c)), c, .4)*vec3(.42, .40, .36)*(.35 + texture(uRuido, p*.6).r); S.n = nrm(rN, k); S.rug = .95;' });
  const g = metros(new T.BoxGeometry(3.6, ALTURA - .02, 3.6).translate(x, ALTURA / 2 - .012, -2.02)), p = g.attributes.position, n = g.attributes.normal, fica = [];
  for (let i = 0; i < p.count; i += 3) if (n.getZ(i) < .5) fica.push(i, i + 1, i + 2);
  g.setIndex(fica);
  return poe(g, mat);
}

function entulho(M, de, ate, montes, cacos = leve ? 110 : 330, folhas = 26) {
  const formas = Array.from({ length: 6 }, (_, k) => {
    // Caco de reboco: contorno quebrado e faces irregulares, não pedra lapidada.
    const n = 15, estica = sorte(.5, .95), s = new T.Shape(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, r = .5 * sorte(.52, 1); return new T.Vector2(Math.cos(a) * r, Math.sin(a) * r * estica); }));
    const g = new T.ExtrudeGeometry(s, { depth: .10 + .05 * k / 5, steps: 2, bevelEnabled: true, bevelSize: .018, bevelThickness: .02, bevelSegments: 2 }).rotateX(-Math.PI / 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x + Math.sin(z * 31 + y * 47) * .012, y * (1 + .35 * Math.sin(x * 9 + k) * Math.cos(z * 7)) + Math.sin(x * 23 + z * 19 + k) * .010, z + Math.sin(x * 37 + y * 41) * .012); }
    g.computeVertexNormals(); return metros(g, k);
  });
  const grupos = formas.map(g => { const o = new T.InstancedMesh(g, M.entulho, cacos); o.castShadow = o.receiveShadow = true; cena.add(o); return o; });
  const o = new T.Object3D();
  grupos.forEach((ins, k) => {
    for (let i = 0; i < ins.count; i++) {
      const miudo = i > ins.count * .16, s = miudo ? .012 + .05 * sorte() ** 3 : .05 + .13 * sorte() ** 2, M_ = montes[sorte(montes.length) | 0], solto = sorte() < .35;
      let x = solto ? sorte(de, ate) : M_[0] + (sorte() + sorte() - 1) * M_[2], z = solto ? .06 + 2.6 * sorte() ** 1.8 : M_[1] + (sorte() + sorte() - 1) * .42 * M_[2];
      z = Math.max(z, .05 + s * .4);
      if (!miudo && z < .55 && TODAS.some(p => Math.abs(p.x - x) < p.m + .1)) z += .6;
      const perto = solto ? 0 : Math.max(0, 1 - Math.hypot(x - M_[0], (z - M_[1]) * 2) / M_[2]);
      o.position.set(x, s * .02 + perto * .10 * sorte(), z); o.rotation.set(sorte(-.35, .35) + perto * sorte(-.6, .6), sorte(6.28), sorte(-.35, .35)); o.scale.set(s, s, s); o.updateMatrix(); ins.setMatrixAt(i, o.matrix);
    }
  });
  const folha = new T.PlaneGeometry(.21, .297, 6, 8).rotateX(-Math.PI / 2), p = folha.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, .006 + .03 * Math.pow(Math.abs(p.getX(i) * 6.2 + p.getZ(i) * 2.2), 2.4) * .35);
  folha.computeVertexNormals();
  const papeis = new T.InstancedMesh(folha, M.papel, folhas); papeis.castShadow = papeis.receiveShadow = true;
  for (let i = 0; i < folhas; i++) { o.position.set(sorte(de, ate), .004 + i * .0004, sorte(.15, 2.3)); o.rotation.set(0, sorte(6.28), 0); o.scale.setScalar(sorte(.75, 1)); o.updateMatrix(); papeis.setMatrixAt(i, o.matrix); }
  cena.add(papeis); for (const g of [...grupos, papeis]) g.computeBoundingSphere();
  return [...grupos, papeis];
}

function fiacaoLimpa(M) {
  const tubos = [], caixas = [], z = .022, presilha = (x, y, vert) => caixas.push(caixa(vert ? .042 : .016, vert ? .016 : .042, .012, x, y, .012, .004)), y0 = 2.80;
  tubos.push(tubo([[-3.12, 1.36, z], [-3.12, y0, z], [ATE, y0, z]], .0115, .09));
  for (let x = -2.4; x < ATE; x += .83) presilha(x, y0, false);
  presilha(-3.12, 2.35, true); presilha(-3.12, 1.65, true); caixas.push(caixa(.085, .085, .05, -3.12, 1.30, .025, .01), cilindro(.013, .022, -3.12, 1.30, .056, 'z'));
  tubos.push(tubo([[-1.52, ALTURA, z], [-1.52, 1.52, z]], .017), tubo([[-1.35, ALTURA, z], [-1.35, 1.60, z]], .017)); [2.9, 2.18].forEach(y => { presilha(-1.52, y, true); presilha(-1.35, y, true); });
  caixas.push(caixa(.05, .06, .04, -1.52, 1.50, .02, .01), cilindro(.062, .05, -1.35, 1.56, .025, 'z', 32), cilindro(.022, .035, -1.35, 1.56, .062, 'z'));
  tubos.push(tubo([[-1.52, 1.47, z], [-1.52, 1.27, z]], .009)); caixas.push(cilindro(.014, .03, -1.52, 1.26, z));
  tubos.push(tubo([[-.92, y0, z], [-.92, 1.36, z]], .0115)); presilha(-.92, 2.45, true); presilha(-.92, 1.62, true);
  caixas.push(cilindro(.058, .045, -.92, y0, .022, 'z', 32), caixa(.092, .088, .048, -.92, 1.32, .024, .008), caixa(.03, .045, .012, -.92, 1.32, .052, .004));
  tubos.push(tubo([[.10, 2.63, z], [.87, 2.63, z], [.87, 1.33, z]], .0115, .09)); presilha(.25, 2.63, false); presilha(.68, 2.63, false); presilha(.87, 2.1, true); caixas.push(cilindro(.036, .04, .87, 1.30, .02, 'z', 28), cilindro(.014, .02, .87, 1.30, .048, 'z'));
  caixas.push(caixa(.24, .29, .11, 5.45, 2.72, .055, .008), caixa(.22, .27, .006, 5.45, 2.72, .112, .003)); [5.38, 5.45, 5.52].forEach(x => tubos.push(tubo([[x, ALTURA, z + .03], [x, 2.85, z + .03]], .013)));
  tubos.push(tubo([[5.0, y0, z], [5.0, 1.36, z]], .0115)); caixas.push(cilindro(.04, .04, 5.0, 1.32, .02, 'z', 28));
  poe(mergeGeometries([...tubos.map((g, i) => metros(g, i * .4)), ...caixas.map((g, i) => metros(g, i * .7))]), M.cinza);
}

function fiacaoDaRuina(M) {
  const z = .022, y0 = 2.80, canos = [], fios = [];
  canos.push(tubo([[DE, 3.06, .62], [1.55, 3.06, .62], [1.55, 2.72, .70]], .055, .16, 18), tubo([[2.5, 3.04, .62], [FIM, 3.04, .62]], .055, .1, 18), tubo([[DE, 3.10, 1.02], [FIM, 3.10, 1.02]], .034, .1, 14), tubo([[2.5, 3.04, .62], [2.28, 2.90, .66]], .055, .1, 18));
  for (let x = DE + .7; x < FIM; x += 1.45) canos.push(cilindro(.068, .05, x, 3.06, .62, 'x', 20), cilindro(.009, .20, x + .3, 3.15, .62));
  for (let i = 0; i < 72; i++) {
    const x = sorte(DE + 1, FIM - 1), zf = sorte() < .6 ? .62 + sorte(-.05, .05) : sorte(.25, 1.1), c = .25 + 1.0 * sorte() ** 2.2, v = sorte(-.12, .12), s = sorte(.004, .0085);
    fios.push(fio([[x, 3.12, zf], [x + v * .3, 3.0 - c * .3, zf + .03], [x + v, 3.0 - c * .75, zf + sorte(-.04, .04)], [x + v * 1.6 + sorte(-.04, .04), 3.0 - c, zf + sorte(-.06, .06)]], s));
  }
  for (let i = 0; i < 30; i++) {
    const x = sorte(DE + 1, FIM - 2.4), l = sorte(.8, 1.9), q = sorte(.12, .42), zf = sorte(.4, 1.05);
    fios.push(fio([[x, 3.05, zf], [x + l * .25, 3.05 - q * .75, zf], [x + l * .5, 3.05 - q, zf + .02], [x + l * .75, 3.05 - q * .75, zf], [x + l, 3.05, zf]], sorte(.005, .009)));
  }
  // Canos e fios perto da câmera, só silhueta: dão profundidade sem pedir luz.
  const perto = [tubo([[DE, 2.50, 3.4], [1.0, 2.50, 3.4], [1.0, 2.36, 3.42]], .035, .1, 12), tubo([[2.3, 2.53, 3.1], [FIM, 2.53, 3.1]], .05, .1, 12)];
  for (let i = 0; i < 40; i++) { const x = sorte(DE + 1, FIM - 1), c = .12 + .5 * sorte() ** 2, v = sorte(-.08, .08); perto.push(fio([[x, 2.65, 3.3], [x + v * .3, 2.6 - c * .3, 3.32], [x + v, 2.6 - c * .75, 3.3], [x + v * 1.7, 2.6 - c, 3.31]], sorte(.003, .006))); }
  for (let i = 0; i < 16; i++) { const x = sorte(DE + 1, FIM - 2), l = sorte(.7, 1.6), q = sorte(.06, .2); perto.push(fio([[x, 2.56, 3.2], [x + l * .5, 2.56 - q, 3.2], [x + l, 2.56, 3.2]], sorte(.003, .006))); }
  const vulto = new T.Mesh(mergeGeometries(perto.map(g => metros(g))), new T.MeshBasicMaterial({ color: 0x010101 })); cena.add(vulto);
  // Conduíte que continua na parede do fundo, interrompido onde a parede cedeu.
  const g = [tubo([[ATE, y0, z], [12.3, y0, z], [12.3, 2.5, z]], .0115, .09), tubo([[14.6, 2.62, z + .05], [14.8, y0, z], [21.2, y0, z], [21.2, 1.9, z]], .0115, .09), tubo([[23.4, ALTURA, z], [23.4, 1.7, z]], .017), tubo([[23.57, ALTURA, z], [23.57, 1.2, z]], .017), tubo([[24.2, y0, z], [28.3, y0, z], [28.3, 2.3, z], [28.86, 2.3, z]], .0115, .09), tubo([[30.6, y0, z], [FIM, y0, z]], .0115)];
  const resto = [caixa(.24, .29, .11, 21.2, 1.75, .055, .008), cilindro(.062, .05, 23.57, 1.16, .025, 'z', 32), caixa(.30, .40, .13, 31.4, 1.62, .065, .01), caixa(.28, .38, .006, 31.4, 1.62, .133, .004)];
  poe(mergeGeometries([...g, ...resto].map((q, i) => metros(q, i * .4))), M.cinza); poe(junta(canos), M.cano); poe(mergeGeometries(fios.map((g, i) => metros(g, i))), M.borracha);
}

// Ventilador de parede: aro, grade e pás que giram contra a luz do outro lado.
function ventilador(M) {
  const { x, m: r, de, h } = VENTILADOR, y = (de + h) / 2, grupo = new T.Group(), g = [], breu = M.breu;
  for (const [w, a, cx, cy] of [[r * 2 + .16, .08, 0, r + .04], [r * 2 + .16, .08, 0, -r - .04], [.08, r * 2, r + .04, 0], [.08, r * 2, -r - .04, 0]]) g.push(caixa(w, a, .06, x + cx, y + cy, .02, .006), caixa(w, a, .34, x + cx * .97, y + cy * .97, -.18, .004));
  for (let i = -4; i <= 4; i++) g.push(cilindro(.0065, r * 2, x + i * r / 5, y, .012, 'y', 8), cilindro(.0065, r * 2, x, y + i * r / 5, .024, 'x', 8));
  g.push(new T.TorusGeometry(r * .93, .03, 10, 48).translate(x, y, -.10));
  poe(junta(g), M.cano);
  const pas = [new T.CylinderGeometry(.10, .10, .16, 24).rotateX(Math.PI / 2)];
  for (let i = 0; i < 5; i++) pas.push(new T.BoxGeometry(.25, r * .80, .008).rotateY(.55).translate(0, r * .48, 0).rotateZ(i / 5 * Math.PI * 2));
  const helice = poe(mergeGeometries(pas.map(q => metros(q))), M.cano, grupo); grupo.position.set(x, y, -.20); cena.add(grupo);
  const fundo = new T.Mesh(new T.PlaneGeometry(r * 2.6, r * 2.6).translate(x, y, -1.15), new T.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 q; void main(){ q = uv - .5; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }',
    fragmentShader: `precision highp sampler3D; uniform sampler3D uRuido; uniform float uTempo; varying vec2 q; void main(){ float n = texture(uRuido, vec3(q*.7 + vec2(0., -uTempo*.02), uTempo*.015)).r, d = length(q);
      gl_FragColor = vec4(vec3(.85, .20, .055)*pow(max(1. - d*1.55, 0.), 1.6)*(.25 + 1.1*n)*(.92 + .08*sin(uTempo*9.)*sin(uTempo*3.7))*.42, 1.); }` })); cena.add(fundo);
  return helice;
}

function rodape(M, de, ate, portas) {
  const vaos = [de, ...portas.flatMap(p => [p.x - p.m - .085, p.x + p.m + .085]), ate], tiras = [];
  for (let i = 0; i < vaos.length; i += 2) tiras.push(caixa(vaos[i + 1] - vaos[i], .125, .02, (vaos[i] + vaos[i + 1]) / 2, .0625, .008, .005));
  return poe(junta(tiras), M.rodape);
}

// O que já se vê no corredor limpo. O resto entra em completaPecas, escondido até a mudança.
export async function montaPecas(m) {
  const lampadas = await arandelas(m), M = materiais(m), [esq, meio, dir] = PORTAS;
  batente(M, esq, M.madeira); batente(M, dir, M.madeira); batente(M, meio, M.branco);
  portaDeMadeira(M, esq, -1); portaDeMadeira(M, dir, -1);
  const folhas = [folhaDeFerro(M, -1), folhaDeFerro(M, 1)];
  const ferrolho = [caixa(.40, .064, .016, .11, 1.0, .0, .005), caixa(.028, .092, .034, -.055, 1.0, .004, .006), caixa(.028, .092, .034, .285, 1.0, .004, .006), new T.TorusGeometry(.030, .0085, 10, 22, Math.PI).rotateZ(Math.PI).translate(-.055, .945, .012), ...rebites([[.02, 1.0, .008], [.2, 1.0, .008]])];
  const trava = junta(ferrolho).translate(-.65, -1.005, .032);
  poe(trava, M.branco, folhas[1]);
  rodape(M, DE, ATE, PORTAS); fiacaoLimpa(M);
  lampadas[1].visible = false;
  return { M, folhas, helice: null, depois: [lampadas[1]] };
}
export async function completaPecas(pecas, m) {
  await adiantaMoveis();
  const { M } = pecas, [sala, carta, laudo] = PORTAS_FUNDO, antes = new Set(cena.children);
  fiacaoDaRuina(M);
  batente(M, sala, M.madeira); batente(M, carta, M.madeira); batente(M, laudo, M.branco); portaDeMadeira(M, sala, -1, 1.05); portaDeMadeira(M, carta, 1);
  folhaDeFerro(M, -1, laudo.x); folhaDeFerro(M, 1, laudo.x); rodape(M, ATE, ALEM, [...PORTAS_FUNDO, QUARTO]);
  pecas.helice = ventilador(M); for (const o of cena.children) if (!antes.has(o)) o.visible = false;
  const { modelo, depois } = await moveis(m);
  pecas.modelo = modelo; pecas.depois.push(...depois, quarto(m, 0), quarto(m, sala.x),
    ...entulho(M, DE + 1, ATE - 1, [[-3.3, .3, 1.], [-1.55, .22, .7], [1.05, .2, .8], [2.4, .3, 1.2], [5.3, .3, 1.1], [-.9, 2.0, .7], [2.9, 1.9, .8], [-3.4, 1.7, 1.]]),
    ...entulho(M, ATE, 21, [[8.9, .3, 1.], [11.0, .25, .8], [13.4, .3, 1.3], [16.4, .3, 1.], [19.7, .3, 1.1], [12.6, 1.9, .8], [17.6, 2., .9]]),
    ...entulho(M, 21, FIM - 1, [[20.6, .3, 1.], [24.1, .3, 1.1], [26.9, .3, .9], [30.4, .3, 1.2], [32.6, .3, 1.2], [23.0, 2., .9], [28.2, 1.9, .8]]));
  pecas.depois = cena.children.filter(o => !antes.has(o) || pecas.depois.includes(o)); for (const o of pecas.depois) o.visible = false;
}

// O trecho além do último texto é montado por último, para o sorteio não mudar a posição de nada do que vem antes.
export function montaQuarto(pecas) {
  const { M } = pecas, z = .022, antes = new Set(cena.children), novos = () => cena.children.filter(o => !antes.has(o));
  const canos = [tubo([[FIM, 3.04, .62], [ALEM, 3.04, .62]], .055, .1, 18), tubo([[FIM, 3.10, 1.02], [ALEM, 3.10, 1.02]], .034, .1, 14)], fios = [], perto = [tubo([[FIM, 2.53, 3.1], [ALEM, 2.53, 3.1]], .05, .1, 12)];
  for (let x = DE + .7; x < ALEM; x += 1.45) if (x >= FIM) canos.push(cilindro(.068, .05, x, 3.06, .62, 'x', 20), cilindro(.009, .20, x + .3, 3.15, .62));
  for (let i = 0; i < 9; i++) { const x = sorte(FIM - .6, ALEM - .5), zf = .62 + sorte(-.05, .05), c = .25 + .8 * sorte() ** 2, v = sorte(-.12, .12); fios.push(fio([[x, 3.12, zf], [x + v * .3, 3.0 - c * .3, zf + .03], [x + v, 3.0 - c * .75, zf], [x + v * 1.6, 3.0 - c, zf + sorte(-.06, .06)]], sorte(.004, .0085))); }
  for (let i = 0; i < 5; i++) { const x = sorte(FIM - .5, ALEM - .5), c = .12 + .5 * sorte() ** 2, v = sorte(-.08, .08); perto.push(fio([[x, 2.65, 3.3], [x + v * .3, 2.6 - c * .3, 3.32], [x + v, 2.6 - c * .75, 3.3], [x + v * 1.7, 2.6 - c, 3.31]], sorte(.003, .006))); }
  cena.add(new T.Mesh(mergeGeometries(perto.map(g => metros(g))), new T.MeshBasicMaterial({ color: 0x010101 })));
  poe(junta(canos), M.cano); poe(mergeGeometries(fios.map((g, i) => metros(g, i))), M.borracha); poe(metros(tubo([[FIM, 2.80, z], [ALEM, 2.80, z]], .0115)), M.cinza);
  const cacos = entulho(M, FIM - .8, ALEM - .4, [[33.9, .3, 1.], [36.9, .3, 1.1], [38.7, .3, 1.2], [33.4, 1.9, .8], [37.6, 1.9, .9]], leve ? 45 : 130, 8);
  const pedras = cacos.slice(0, -1); medePedras(pedras);
  pecas.depois.push(...novos()); for (const o of novos()) { o.visible = false; antes.add(o); }

  const tampa = rodape(M, QUARTO.x - QUARTO.m - .085, QUARTO.x + QUARTO.m + .085, []); antes.add(tampa); tampa.visible = false; pecas.depois.push(tampa);
  // A única peça que continua limpa na ruína.
  const nova = ({ userData: { partes } }, chave, fim = '') => superficie({ ...partes, chave, escreve: false, ruina: partes.limpo + fim }), tinta = nova(M.madeira, 'madeira-nova', ' S.cor *= .50; S.rug *= .62;'), pintada = { madeira: tinta, latao: nova(M.latao, 'latao-novo') };
  batente(pintada, QUARTO, tinta); const folha = portaDeMadeira(pintada, { ...QUARTO, h: QUARTO.h - .02 }, -1, 0, true); folha.position.set(folha.position.x, .026, .018);
  const breu = new T.Mesh(new T.PlaneGeometry(QUARTO.m * 2, QUARTO.h).translate(QUARTO.x, QUARTO.h / 2, .0165), new T.MeshBasicMaterial({ color: 0x010101 })); cena.add(breu, faixaDeLuz());
  const quarto = new T.Group(); quarto.add(...novos()); quarto.visible = false; cena.add(quarto); return { quarto, folha, pedras, alavanca: folha.userData.alavanca, revela() { quarto.visible = true; tampa.visible = false; } };
}
