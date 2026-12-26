import * as T from 'three';
import { leve, limita, suaviza } from './base.js';
import { superficie } from './superficie.js';

/* Colchão e travesseiro em metros, no espaço da cama: x ao longo dela, z para fora da parede.
   `feitio` leva a cada ponto a oclusão, a altura na faixa lateral (-1 fora dela) e a peça (0 colchão, 1 travesseiro, 2 vivo e botões). */
const MOLAS = .492, MEIO_X = .915, MEIO_Z = .405, CENTRO_Z = .58, CANTO = .075, ALTO = .125;
const BOTOES = [-.70, -.35, 0, .35, .70].flatMap((x, i) => [-.25, 0, .25].map((z, k) => [x + .012 * Math.sin(i * 7 + k * 3), z + .010 * Math.sin(i * 5 + k * 11)]));
const TRAVESSEIRO = { x: -.655, z: .02, giro: .15, a: .205, b: .30, alto: .098 };

// Ruído próprio: o sorteio geral tem ordem fixa, e usá-lo aqui mudaria tudo o que é montado depois.
const grao = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
function ondula(x, y) {
  const i = Math.floor(x), k = Math.floor(y), a = suaviza(0, 1, x - i), b = suaviza(0, 1, y - k);
  return (grao(i, k) * (1 - a) + grao(i + 1, k) * a) * (1 - b) + (grao(i, k + 1) * (1 - a) + grao(i + 1, k + 1) * a) * b - .5;
}
const sino = (d, r) => Math.exp(-(d * d) / (r * r));

const naBeira = (x, z) => { const a = Math.abs(x) - MEIO_X + CANTO, b = Math.abs(z) - MEIO_Z + CANTO; return CANTO - Math.hypot(Math.max(a, 0), Math.max(b, 0)) - Math.min(Math.max(a, b), 0); };
function altura(x, z) {
  let h = ALTO - .036 * sino(x - .08, .52) * sino(z - .03, .34) - .020 * sino(x - .30, .24) * sino(z - MEIO_Z, .20) - .012 * sino(x + .66, .22) * sino(z, .30);
  h += .014 * ondula(x * 5 + 3, z * 6) + .002 * ondula(x * 12, z * 9 + 9);
  for (const [a, b] of BOTOES) { const d = Math.hypot(x - a, z - b); h -= .017 * sino(d, .032) + .013 * sino(d, .10); }
  return h - .024 * (1 - suaviza(0, .055, naBeira(x, z))) ** 2;
}

// Volta do colchão em metros, com zero no meio da frente, para o desenho do tecido passar do tampo à lateral; as pontas da volta se encontram atrás, junto da parede.
const RETO_X = MEIO_X - CANTO, RETO_Z = MEIO_Z - CANTO, ARCO = CANTO * Math.PI / 2, VOLTA = 4 * (RETO_X + RETO_Z + ARCO);
const volta = a => (a - .5) * VOLTA;
function contorno(s) {
  let r = ((s % VOLTA) + VOLTA) % VOLTA;
  const lados = [[RETO_X, 0, RETO_Z, 0, 1], [ARCO], [2 * RETO_Z, RETO_X, RETO_Z, 1, 0], [ARCO], [2 * RETO_X, RETO_X, -RETO_Z, 0, -1], [ARCO], [2 * RETO_Z, -RETO_X, -RETO_Z, -1, 0], [ARCO], [RETO_X, -RETO_X, RETO_Z, 0, 1]];
  const quinas = { 1: [RETO_X, RETO_Z, 0], 3: [RETO_X, -RETO_Z, 1], 5: [-RETO_X, -RETO_Z, 2], 7: [-RETO_X, RETO_Z, 3] };
  let i = 0; while (i < 8 && r > lados[i][0]) r -= lados[i++][0];
  let x, z, nx, nz;
  if (quinas[i]) { const [cx, cz, q] = quinas[i], a = (q + r / ARCO) * Math.PI / 2; nx = Math.sin(a); nz = Math.cos(a); x = cx + nx * CANTO; z = cz + nz * CANTO; }
  else { const [, x0, z0, a, b] = lados[i]; nx = a; nz = b; x = x0 + nx * CANTO + nz * r; z = z0 + nz * CANTO - nx * r; }
  const torto = .012 * ondula(s * 3.1, 4) + .005 * ondula(s * 11, 8);
  return { x: x + nx * torto, z: z + nz * torto, nx, nz };
}

// f(a, b) devolve [x, y, z, u, v, oclusão, faixa]; a normal sai da própria função, para não haver emenda onde a malha se fecha.
function malha(na, nb, peca, f, vira = 1) {
  const pos = [], nor = [], uv = [], feitio = [], idx = [], A = new T.Vector3(), B = new T.Vector3(), e = 1e-3;
  for (let j = 0; j <= nb; j++) for (let i = 0; i <= na; i++) {
    const a = i / na, b = j / nb, q = f(a, b), n = q[7];
    pos.push(q[0], q[1], q[2]); uv.push(q[3], q[4]); feitio.push(q[5], q[6], peca);
    if (n) A.set(...n); else { const [p, r, s, t] = [f(a + e, b), f(a - e, b), f(a, Math.min(b + e, 1)), f(a, Math.max(b - e, 0))]; A.set(p[0] - r[0], p[1] - r[1], p[2] - r[2]); B.set(s[0] - t[0], s[1] - t[1], s[2] - t[2]); A.cross(B).multiplyScalar(vira); }
    A.normalize(); nor.push(A.x, A.y, A.z);
    if (i < na && j < nb) { const k = j * (na + 1) + i, l = k + na + 1; idx.push(...(vira > 0 ? [k, k + 1, l, k + 1, l + 1, l] : [k, l, k + 1, k + 1, l, l + 1])); }
  }
  const g = new T.BufferGeometry(); g.setIndex(idx);
  for (const [nome, v, n] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['feitio', feitio, 3]]) g.setAttribute(nome, new T.Float32BufferAttribute(v, n));
  return g;
}

const cg = Math.cos(TRAVESSEIRO.giro), sg = Math.sin(TRAVESSEIRO.giro);
function sobOTravesseiro(x, z) {
  const a = x - TRAVESSEIRO.x, b = z - TRAVESSEIRO.z, d = Math.max(Math.abs(a * cg - b * sg) / TRAVESSEIRO.a, Math.abs(a * sg + b * cg) / TRAVESSEIRO.b);
  return 1 - .72 * (1 - suaviza(.86, 1.26, d));
}
function tampo(x, z) {
  const e = .004, h = altura(x, z); let oco = sobOTravesseiro(x, z);
  for (const [a, b] of BOTOES) oco *= 1 - .55 * sino(Math.hypot(x - a, z - b), .026);
  return [x, MOLAS + h, z, x, -z, oco, -1, [(altura(x - e, z) - altura(x + e, z)) / (2 * e), 1, (altura(x, z - e) - altura(x, z + e)) / (2 * e)]];
}
function lateral(a, k) {
  const s = volta(a), c = contorno(s), alto = altura(c.x, c.z) - .004, cai = .012 * (.5 + ondula(s * 2.3, 21)) * Math.max(c.nz, 0);
  const incha = .017 * Math.sin(Math.PI * k) * (1 + 1.1 * ondula(s * 6, 2)) - .005 * (sino(k - .3, .05) + sino(k - .7, .05)) + .004 * ondula(s * 26, k * 4);
  return [c.x + c.nx * incha, MOLAS - cai + (alto + cai) * k, c.z + c.nz * incha, s, MOLAS + alto * k - MEIO_Z, .45 + .55 * suaviza(0, .22, k) * (1 - .5 * suaviza(.9, 1, k)), k];
}
function vivo(a, b, k) {
  const s = volta(a), [x, y, z] = lateral(a, k), c = contorno(s), g = b * Math.PI * 2, r = .0058 + .0012 * ondula(s * 40, 5);
  return [x + c.nx * (Math.cos(g) * r + .002), y + Math.sin(g) * r, z + c.nz * (Math.cos(g) * r + .002), s, b * .036, .9, -1];
}
function almofada(a, b, cima) {
  const { x: X, z: Z, a: A, b: B, alto } = TRAVESSEIRO, u = Math.sin((limita(a) - .5) * Math.PI), v = Math.sin((limita(b) - .5) * Math.PI);
  const lx = A * u * (1 - .085 * (1 - v * v)) + .010 * ondula(v * 3, 31) * Math.abs(u), lz = B * v * (1 - .055 * (1 - u * u)) + .012 * ondula(u * 3, 37) * Math.abs(v);
  const x = X + lx * cg + lz * sg, z = Z - lx * sg + lz * cg, cheio = Math.pow(Math.max((1 - u * u) * (1 - v * v), 0), .40);
  const murcho = 1 - .50 * sino(u - .12, .52) * sino(v - .08, .50) + .34 * ondula(u * 2.6 + 5, v * 3.1) + .12 * ondula(u * 5, v * 5 + 3);
  const beira = Math.max(u * u, v * v) ** 3, y = MOLAS + altura(x, z) + .003 + .020 * beira * (1 - .7 * u * u * v * v);
  return [x, y + (cima ? alto * cheio * murcho : 0), z, lx + .021, lz, cima ? .55 + .45 * suaviza(.05, .5, cheio) : .3, -1];
}
function costura(a, b) {
  const t = a * 4, i = Math.min(Math.floor(((t % 4) + 4) % 4), 3), r = (((t % 4) + 4) % 4) - i, [p, q, fx, fz] = [[0, r, -1, 0], [r, 1, 0, 1], [1, 1 - r, 1, 0], [1 - r, 0, 0, -1]][i], [x, y, z] = almofada(p, q, false), g = b * Math.PI * 2;
  return [x + fx * Math.cos(g) * .0042, y + Math.sin(g) * .0042, z + fz * Math.cos(g) * .0042, a * 1.9, b * .026, .85, -1, [fx * Math.cos(g), Math.sin(g), fz * Math.cos(g)]];
}

const tecido = `varying vec3 vFeitio, vLocal;
  float risco(float x, float meio, float largo){ float w = fwidth(x)*.75 + .0006; return smoothstep(largo + w, largo - w, abs(x - meio))*min(1., largo*2.6/w); }
  float mancha(vec2 q, vec2 c, float r, float t, out float beira){ float d = length(q - c)/r + (texture(uRuido, vec3(q*1.3, t)).r - .5)*1.5 + (texture(uRuido, vec3(q*5.5, t)).g - .5)*.42; beira = exp(-pow((d - .92)/.055, 2.)) + .5*exp(-pow((d - .66)/.04, 2.)); return smoothstep(1., .80, d); }
  float ruga(vec2 q){
    float n = texture(uRuido, vec3(q*vec2(1.5, 3.4), vFeitio.z*.37 + .2)).r, m = texture(uRuido, vec3(q*vec2(5.2, 3.1) + n, .61)).g;
    float h = exp(-pow((n - .5)/.13, 2.))*.0060 + exp(-pow((m - .5)/.16, 2.))*.0022;
    if (vFeitio.y >= 0.) { float b = abs(vFeitio.y*2. - 1.); h += texture(uRuido, vec3(q.x*4.6, .15, .8)).b*.012*b*b; }
    return h*(vFeitio.y >= 0. ? 1. : vFeitio.z == 1. ? .26 : .09);
  }`;

export function colchaoETravesseiro() {
  const mat = superficie({
    chave: 'colchao', soDepois: true, extra: tecido, limpo: '',
    verticePars: 'attribute vec3 feitio; varying vec3 vFeitio, vLocal;', vertice: 'vFeitio = feitio; vLocal = position;',
    ruina: `bool lado = vFeitio.y >= 0.; float peca = vFeitio.z, g = texture(uRuido, p*2.1).r, fino = texture(uRuido, p*11.).g;
      vec3 pano = vec3(.212, .202, .176);
      if (peca < 1.5) {
        float x = mod(uv.x + (texture(uRuido, vec3(uv*.8, .5)).b - .5)*.012, .084) - .042, gasto = .55 + .45*smoothstep(.62, .40, g);
        pano = mix(pano, vec3(.070, .082, .104), (risco(x, 0., .0062) + .75*(risco(x, -.014, .0018) + risco(x, .014, .0018)))*gasto*.85);
      } else pano *= vec3(.62, .60, .60);
      vec2 q = vec2(vLocal.x, vLocal.z + (lado ? (.61 - vLocal.y)*.55 : 0.)); float b, r = 0., m = 0.;
      if (peca < .5 || peca > 1.5) {
        m = max(m, mancha(q, vec2(.14, .36), .27, .1, b)*.75); r = max(r, b); m = max(m, mancha(q, vec2(-.27, .44), .15, .3, b)); r = max(r, b*.9);
        m = max(m, mancha(q, vec2(.60, .40), .17, .5, b)*.6); r = max(r, b*.7); m = max(m, mancha(q, vec2(.32, .02), .30, .7, b)*.8); r = max(r, b*.8);
      } else { m = mancha(q, vec2(-.60, .06), .15, .9, b)*.8; r = b*.8; m = max(m, mancha(q, vec2(-.70, .26), .10, .2, b)*.6); r = max(r, b*.6); }
      pano *= mix(vec3(1.), vec3(.68, .54, .38), m*.80); pano *= mix(vec3(1.), vec3(.42, .29, .18), min(r, 1.)*.72*step(.02, m + r));
      float sujo = smoothstep(.40, .72, g*.7 + fino*.3 + (lado ? .16*(1. - vFeitio.y) : 0.)); pano *= mix(vec3(1.), vec3(.52, .46, .39), sujo*.75);
      pano *= .80 + .40*fino;
      if (lado) { float k = min(abs(vFeitio.y - .3), abs(vFeitio.y - .7)), w = fwidth(vFeitio.y); pano *= 1. - .45*smoothstep(.022 + w, .004, k)*step(.35, fract(uv.x*62.)); }
      S.cor = pano; S.rug = .96; S.ao = vFeitio.x;
      float e = .007, h = ruga(uv), nitido = smoothstep(.022, .004, length(fwidth(uv))); S.n = normalize(vec3(vec2(h - ruga(uv + vec2(e, 0.)), h - ruga(uv + vec2(0., e)))/e*nitido, 1.));`
  });
  const n = leve ? .5 : 1, seg = q => Math.round(q * n), g = new T.Group(), dentro = x => Math.max(-.55, Math.min(.55, x));
  const disco = (a, b) => { const c = contorno(volta(a)), m = dentro(c.x); return [m + (c.x - m) * b, c.z * b]; };
  const pecas = [
    malha(seg(300), seg(30), 0, (a, b) => tampo(...disco(a, b)), -1),
    malha(seg(300), 1, 0, (a, b) => { const [x, z] = disco(a, b); return [x, MOLAS, z, x, z, .3, -1, [0, -1, 0]]; }),
    malha(seg(360), seg(16), 0, lateral),
    malha(seg(360), 7, 2, (a, b) => vivo(a, b, 1)), malha(seg(360), 7, 2, (a, b) => vivo(a, b, .02)),
    malha(seg(56), seg(64), 1, (a, b) => almofada(a, b, true), -1), malha(seg(28), seg(32), 1, (a, b) => almofada(a, b, false)),
    malha(seg(160), 6, 2, costura),
    ...BOTOES.map(([x, z]) => malha(10, 4, 2, (a, b) => { const t = a * Math.PI * 2, r = Math.sin(b * Math.PI / 2) * .012; return [x + Math.cos(t) * r, MOLAS + altura(x, z) + .002 + Math.cos(b * Math.PI / 2) * .005, z + Math.sin(t) * r, x + Math.cos(t) * r, z + Math.sin(t) * r, .8, -1, [Math.cos(t) * r * 60, 1, Math.sin(t) * r * 60]]; }))
  ];
  for (const p of pecas) g.add(new T.Mesh(p, mat));
  g.position.z = CENTRO_Z;
  return g;
}
