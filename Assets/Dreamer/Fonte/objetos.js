import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PERCURSO, cena, gl, leve, maximo, sorte, u } from './base.js';
import { abreModelos, caixa, junta, poe, veste } from './pecas.js';
import { metros, superficie } from './superficie.js';

/* Cada texto mora num objeto do corredor. O lugar vem do próprio arquivo de textos (campo "at");
   a forma é escolhida pelo "id", e um texto novo sem forma própria vira uma folha presa na parede. */
const LETRA = '"Homemade Apple", "Segoe Script", cursive', MAQUINA = '"IBM Plex Mono", ui-monospace, monospace';
const limpaElos = t => t.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');
const uEmbaca = { value: 0 };
export const espelhoEmbacado = uEmbaca;

function pintaPapel(f, { w, h, tipo, tom = '#cfc5ae', tinta = '#1d1a22' }) {
  const L = leve ? 512 : 768, A = Math.round(L * h / w), c = Object.assign(document.createElement('canvas'), { width: L, height: A }), x = c.getContext('2d'), m = L * .09;
  x.fillStyle = tom; x.fillRect(0, 0, L, A);
  for (let i = 0; i < 26; i++) { const r = L * sorte(.08, .5), px = sorte(L), py = sorte(A), g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(70,48,22,${sorte(.02, .10)})`); g.addColorStop(1, 'rgba(70,48,22,0)'); x.fillStyle = g; x.fillRect(0, 0, L, A); }
  const beira = x.createLinearGradient(0, 0, 0, A); beira.addColorStop(0, 'rgba(40,26,10,.35)'); beira.addColorStop(.08, 'rgba(40,26,10,0)'); beira.addColorStop(.85, 'rgba(40,26,10,0)'); beira.addColorStop(1, 'rgba(40,26,10,.45)'); x.fillStyle = beira; x.fillRect(0, 0, L, A);
  x.fillStyle = tinta; x.textBaseline = 'alphabetic';
  const escreve = (texto, fonte, corpo, passo, y, ate) => {
    x.font = `${corpo}px ${fonte}`;
    for (const par of texto) {
      let linha = '';
      for (const p of [...limpaElos(par).split(' '), null]) {
        if (p !== null && x.measureText(`${linha} ${p}`).width < L - 2 * m) { linha = linha ? `${linha} ${p}` : p; continue; }
        if (y > ate) return y;
        x.fillText(linha, m, y); y += passo; linha = p;
      }
      y += passo * .45;
    }
    return y;
  };
  if (tipo === 'recibo') {
    x.strokeStyle = tinta; x.lineWidth = L * .008; x.lineCap = 'round';
    for (let k = 0; k < 3; k++) { x.beginPath(); for (let i = 0; i <= 90; i++) x.lineTo(m + (L - 2 * m) * (i % 2 ? sorte(.55, 1) : sorte(.0, .4)), A * (.17 + .11 * k) + sorte(-1, 1) * L * .055); x.stroke(); }
    escreve([f.texto.at(-1)], LETRA, L * .17, L * .2, A * .74, A);
  } else if (tipo === 'carta') {
    escreve(f.texto, LETRA, L * .036, L * .068, A * .12, A * .92);
    for (const [a, b, q, r] of [[0, A / 2, L, A / 2], [L / 2, 0, L / 2, A]]) { x.strokeStyle = 'rgba(40,28,12,.55)'; x.lineWidth = 2; x.beginPath(); x.moveTo(a, b); x.lineTo(q, r); x.stroke(); x.strokeStyle = 'rgba(255,248,228,.5)'; x.beginPath(); x.moveTo(a + 3, b + 3); x.lineTo(q + 3, r + 3); x.stroke(); }
  } else {
    x.font = `400 ${L * .052}px ${MAQUINA}`; x.fillText(f.titulo.toUpperCase(), m, A * .085); x.fillRect(m, A * .105, L - 2 * m, 2);
    escreve([f.data ?? ''], MAQUINA, L * .028, L * .04, A * .14, A);
    escreve(f.texto, tipo === 'mao' ? LETRA : MAQUINA, L * (tipo === 'mao' ? .032 : .030), L * (tipo === 'mao' ? .062 : .047), A * .21, A * .93);
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(8, maximo); gl.initTexture(t);
  return t;
}

let moldePapel;
function papel(f, op) {
  const { w, h, dobra = .012 } = op, g = new T.PlaneGeometry(w, h, 12, 16), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const a = p.getX(i) / w, b = .5 - p.getY(i) / h; p.setZ(i, dobra * (b * b * (1 + 1.6 * Math.abs(a)) + .25 * Math.sin(a * 9 + b * 5) * b)); }
  g.computeVertexNormals();
  const mat = superficie({ chave: 'folha-escrita', soDepois: true, side: T.DoubleSide, texturas: { mC: { value: pintaPapel(f, op) } }, limpo: '', ruina: 'S.cor = texture2D(mC, uv).rgb*.36; S.rug = .95; S.n.xy = (vec2(texture(uRuido, p*9.).r, texture(uRuido, p*9. + .5).g) - .5)*.30;' });
  return new T.Mesh(g, mat);
}
function fita(w, h) {
  moldePapel ??= superficie({ chave: 'fita', soDepois: true, transparent: true, opacity: .55, limpo: '', ruina: 'S.cor = vec3(.42, .36, .22)*(.7 + .6*texture(uRuido, p*14.).r); S.rug = .35;' });
  return new T.Mesh(new T.PlaneGeometry(w, h), moldePapel);
}
function presoNaParede(f, op, y, z = .010) {
  const g = new T.Group(), p = papel(f, op); g.add(p);
  for (const s of op.fitas ?? [-1, 1]) { const t = fita(.075, .026); t.position.set(s * op.w * .42, op.h * .485, .004); t.rotation.z = s * .55 + sorte(-.15, .15); g.add(t); }
  g.position.y = y; g.position.z = z; g.rotation.z = op.giro ?? sorte(-.05, .05);
  return g;
}

const vidro = () => superficie({ chave: 'vidro', soDepois: true, transparent: true, opacity: .22, side: T.DoubleSide, envMap: cena.environment, envMapIntensity: .5, limpo: '', ruina: 'S.cor = vec3(.05, .06, .06); S.rug = .12; S.metal = .1;' });
function copo(mat, cheio) {
  const g = new T.LatheGeometry([[0, 0], [.028, 0], [.030, .004], [.034, .105], [.0325, .105], [.0285, .010], [0, .008]].map(([a, b]) => new T.Vector2(a, b)), 28), o = new T.Mesh(g, mat);
  if (cheio) { const a = new T.Mesh(new T.CylinderGeometry(.0315, .029, .05, 24).translate(0, .035, 0), mat); o.add(a); }
  return o;
}

const FORMAS = {
  async limiar(f, m, [criado]) {
    const g = new T.Group(), topo = .617; g.position.z = .32; g.add(criado); criado.rotation.y = .06;
    const caixas = Array.from({ length: 5 }, (_, i) => caixa(.050, .076, .022, 0, 0, 0, .002).rotateY(sorte(-.05, .05)).translate(-.212 + i * .0545, topo + .039, .185));
    const remedio = superficie({ chave: 'caixa-remedio', soDepois: true, limpo: '', ruina: `float y = p.y - ${topo.toFixed(3)}, faixa = step(.022, y)*step(y, .038); S.cor = mix(vec3(.46, .45, .41), vec3(.07, .14, .20), faixa)*(.22 + .5*texture(uRuido, p*6.).r); S.rug = .8;` });
    poe(junta(caixas), remedio, g);
    // Abajur aceso: a cúpula brilha por conta própria e um halo faz a luz dela na parede.
    const perfil = pontos => new T.LatheGeometry(pontos.map(([a, b]) => new T.Vector2(a, b)), 36), ax = .125, az = -.03;
    poe(metros(perfil([[0, 0], [.058, 0], [.058, .010], [.030, .020], [.014, .05], [.022, .085], [.012, .12], [.007, .20], [0, .20]]).translate(ax, topo, az)), superficie({ chave: 'pe-abajur', soDepois: true, limpo: '', ruina: 'S.cor = vec3(.10, .075, .05)*(.5 + texture(uRuido, p*9.).r); S.rug = .45;' }), g);
    const cupula = new T.Mesh(perfil([[.098, 0], [.060, .130]]).translate(ax, topo + .165, az), superficie({ chave: 'cupula', soDepois: true, side: T.DoubleSide, limpo: '', ruina: 'S.cor = vec3(.30, .24, .16); S.rug = .95;', depois: `{ float y = (vMundo.y - ${(topo + .165).toFixed(3)})/.13; brilho += uAcesa*vec3(1.25, .56, .20)*(.55 + .75*exp(-pow((y - .32)*2.6, 2.)))*(.85 + .3*texture(uRuido, vMundo*11.).r); }` })); g.add(cupula);
    const halo = new T.Mesh(new T.PlaneGeometry(1.7, 1.7).translate(ax, topo + .22, -.27), new T.ShaderMaterial({ uniforms: { uAcesa: u.uAcesa }, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec2 q; void main(){ q = uv - .5; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', fragmentShader: 'varying vec2 q; uniform float uAcesa; void main(){ float d = length(q*vec2(1.15, 1.)); gl_FragColor = vec4(uAcesa*vec3(1., .47, .17)*pow(max(1. - d*2., 0.), 2.6)*.16, 1.); }' })); halo.renderOrder = 3; g.add(halo);
    const cartoes = Array.from({ length: 9 }, (_, i) => new T.BoxGeometry(.085, .0022, .055).rotateY(sorte(-.06, .06)).translate(.125, topo + .002 + i * .0024, .165)); cartoes.push(new T.BoxGeometry(.005, .024, .058).translate(.115, topo + .012, .165));
    poe(junta(cartoes), superficie({ chave: 'cartao', soDepois: true, limpo: '', ruina: 'S.cor = vec3(.42, .38, .30)*(.6 + .6*texture(uRuido, p*8.).r); S.rug = .9;' }), g);
    const v = vidro(), a = copo(v, true), b = copo(v); a.position.set(-.195, topo, -.05); b.position.set(.212, topo, .10); g.add(a, b);
    return { g, zoom: 2.5 };
  },
  async relogio(f) { return { g: presoNaParede(f, { w: .16, h: .27, tipo: 'recibo', tom: '#d8d2c4', giro: -.07, dobra: .03, fitas: [0] }, 1.50), zoom: 3.2 }; },
  async corredor(f, m, [fone]) { const g = new T.Group(); g.position.set(0, 1.0, .125); fone.scale.setScalar(1.12); g.add(fone); return { g, zoom: 2.3 }; },
  async chave(f, m, [mesa, cadeira, caderno]) {
    const g = new T.Group(); mesa.position.z = .42; mesa.rotation.y = .04; cadeira.position.set(.83, 0, .66); cadeira.rotation.y = -2.2; g.add(mesa, cadeira);
    caderno.traverse(o => { if (o.isMesh && !/closed/.test(o.name)) o.visible = false; });
    caderno.position.set(-.30, .885, .42); g.add(caderno);
    const lapis = Array.from({ length: 5 }, (_, i) => new T.CylinderGeometry(.0042, .0042, .16, 6).rotateX(Math.PI / 2).translate(-.17 + i * .021, .89, .5));
    poe(junta(lapis), superficie({ chave: 'lapis', soDepois: true, limpo: '', ruina: 'S.cor = vec3(.32, .20, .05); S.rug = .5;' }), g);
    const ficha = presoNaParede(f, { w: .30, h: .42, tipo: 'mao', giro: .025 }, 1.40); g.add(ficha);
    return { g, zoom: 2.1, foco: ficha };
  },
  async espelho(f, m, [moldura]) {
    const g = new T.Group(), k = 1.5; g.position.set(0, 1.56, .004); moldura.scale.setScalar(k); g.add(moldura);
    const L = 512, A = 800, c = Object.assign(document.createElement('canvas'), { width: L, height: A }), x = c.getContext('2d');
    const nevoa = x.createRadialGradient(L / 2, A * .55, 0, L / 2, A * .55, A * .52); nevoa.addColorStop(0, 'rgba(255,255,255,1)'); nevoa.addColorStop(.7, 'rgba(255,255,255,.8)'); nevoa.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = nevoa; x.fillRect(0, 0, L, A);
    x.globalCompositeOperation = 'destination-out'; x.translate(L, 0); x.scale(-1, 1); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '108px "Rock Salt", "Segoe Script", cursive';
    const palavras = limpaElos(f.texto.at(-1)).split(' ');
    palavras.forEach((p, i) => { const y = A * .5 + (i - (palavras.length - 1) / 2) * 150; x.fillText(p, L / 2, y); for (let j = 0; j < 4; j++) { const xx = L / 2 + sorte(-120, 120); x.fillRect(xx, y + 10, 4, sorte(40, 190)); } });
    const t = new T.CanvasTexture(c); gl.initTexture(t);
    const mat = superficie({ chave: 'embacado', soDepois: true, transparent: true, depthWrite: false, texturas: { mC: { value: t }, uEmbaca }, extra: 'uniform float uEmbaca;', limpo: '', ruina: 'S.cor = vec3(.20, .215, .22); S.rug = 1.;', depois: 'diffuseColor.a = texture2D(mC, vMetro).a*uEmbaca*(.55 + .5*texture(uRuido, vMundo*5.).r);' });
    const s = new T.Shape(), a = .218 * k, base = -.392 * k, topo = .088 * k; s.moveTo(-a, base); s.lineTo(a, base); s.lineTo(a, topo); s.absarc(0, topo, a, 0, Math.PI); s.lineTo(-a, base);
    const q = new T.ShapeGeometry(s, 24), p = q.attributes.position, uv = q.attributes.uv, alto = topo + a - base; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / a / 2 + .5, (p.getY(i) - base) / alto);
    const embaca = new T.Mesh(q, mat); embaca.position.z = .024 * k; embaca.renderOrder = 2; g.add(embaca);
    return { g, zoom: 2.3 };
  },
  async carta(f) { return { g: presoNaParede(f, { w: .26, h: .36, tipo: 'carta', tom: '#ddd4bd', giro: .03, dobra: .02 }, 1.47, -.028), zoom: 2.9 }; },
  async degrau(f, m, [cama, prancheta]) {
    const g = new T.Group(); cama.rotation.y = Math.PI / 2; cama.position.z = .58; g.add(cama);
    const pano = superficie({ chave: 'lencol', soDepois: true, texturas: { rN: m.reboco.n }, limpo: '', ruina: 'S.cor = vec3(.40, .39, .35)*(.55 + .7*texture(uRuido, p*1.7).r)*mix(vec3(1.), vec3(.62, .52, .40), smoothstep(.35, .95, texture(uRuido, p*1.6 + .3).g))*.75; S.n = nrm(rN, uv/1.4)*vec3(.35, .35, 1.); S.rug = .95;' });
    const colchao = metros(new RoundedBoxGeometry(1.84, .15, .82, 4, .05)), almofada = new RoundedBoxGeometry(.36, .11, .56, 6, .05); poe(colchao, pano, g).position.set(0, .56, .58); poe(metros(almofada), pano, g).position.set(-.70, .68, .58);
    prancheta.rotation.x = Math.PI / 2; const pr = new T.Group(); prancheta.scale.setScalar(1.45); pr.add(prancheta);
    const folha = papel(f, { w: .27, h: .37, tipo: 'mao', dobra: .006 }); folha.position.set(0, -.045, .022); pr.add(folha); pr.position.set(.30, 1.42, .008); pr.rotation.z = -.03; g.add(pr);
    return { g, zoom: 1.9, foco: pr };
  },
  async quarto(f) { const g = presoNaParede(f, { w: .30, h: .42, tipo: 'maquina', tom: '#d3ccb8', giro: -.02 }, 1.50, -.012); g.position.x = -.33; return { g, zoom: 2.7 }; },
  async ruido(f, m, _, { cadeira }) { const g = new T.Group(); for (const s of [-1, 1]) { const c = cadeira.clone(); c.position.set(s * .36, 0, .60); c.rotation.y = -s * .22; g.add(c); } return { g, zoom: 1.8 }; }
};
const PRECISA = { limiar: ['painted_wooden_nightstand'], corredor: ['korean_public_payphone_01'], chave: ['SchoolDesk_01', 'SchoolChair_01', 'binder_notebook'], espelho: ['ornate_mirror_01'], degrau: ['old_bed_frame', 'clipboard'] };
const TOM = { korean_public_payphone_01: ['vec3(.34, .32, .28)', .42], SchoolChair_01: ['vec3(.6, .6, .6)', .4], SchoolDesk_01: ['vec3(.62, .55, .48)', .35], painted_wooden_nightstand: ['vec3(.6, .57, .52)', .22], // O vidro é a parte cinza do modelo; a moldura é dourada.
  ornate_mirror_01: ['vec3(.42, .36, .29)', .25, 'float vidro = smoothstep(.16, .06, texture2D(mC, uv).r - texture2D(mC, uv).b); S.cor = mix(S.cor, vec3(.012, .014, .015)*(.4 + 1.4*texture(uRuido, p*2.4).r), vidro); S.rug = mix(S.rug, .7, vidro); S.metal *= 1. - vidro;'], clipboard: ['vec3(.7)', .15], binder_notebook: ['vec3(.8)', .1], old_bed_frame: ['vec3(.9, .82, .72)', .45] };

export const adiantaObjetos = textos => abreModelos(textos.flatMap(f => PRECISA[f.id] ?? []));
export async function montaObjetos(textos, m, modelo) {
  return Promise.all(textos.map(async f => {
    const nomes = PRECISA[f.id] ?? [];
    // Sem o modelo do objeto, o texto continua no corredor como folha na parede.
    const modelos = await abreModelos(nomes).catch(erro => { console.error(erro); return null; });
    modelos?.forEach((o, i) => veste(o, `m-${nomes[i]}`, m, { tom: TOM[nomes[i]][0], gasto: TOM[nomes[i]][1], ruina: TOM[nomes[i]][2] }));
    const { g, zoom, foco } = FORMAS[f.id] && modelos ? await FORMAS[f.id](f, m, modelos, modelo) : { g: presoNaParede(f, { w: .28, h: .38, tipo: f.tipo === 'registro' ? 'maquina' : 'carta' }, 1.45), zoom: 2.8 };
    g.traverse(o => { if (o.isMesh) o.receiveShadow = true; if (o.isMesh && !o.material.transparent) o.castShadow = true; });
    const raiz = new T.Group(); raiz.visible = false; raiz.add(g); raiz.position.x = PERCURSO[0] + f.at * (PERCURSO[1] - PERCURSO[0]); cena.add(raiz); raiz.updateMatrixWorld(true);
    const alcance = new T.Box3().setFromObject(raiz), nele = new T.Box3().setFromObject(foco ?? raiz), meio = nele.getCenter(new T.Vector3());
    return { f, raiz, alcance, meio, base: nele.min.y, zoom };
  }));
}
