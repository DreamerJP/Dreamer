import * as T from 'three';

export const PASTA = new URL('./Materiais/', import.meta.url).href;
const pede = new URLSearchParams(location.search);
export const opcao = nome => pede.has(nome) ? (pede.get(nome) === '' ? 1 : +pede.get(nome)) : null;
export const leve = opcao('leve') ?? matchMedia('(hover: none)').matches;
export const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const tela = document.querySelector('canvas');
export const cena = new T.Scene(), camera = new T.PerspectiveCamera(41, 1, .1, 40);
export const gl = new T.WebGLRenderer({ canvas: tela, powerPreference: 'high-performance' });
gl.outputColorSpace = T.LinearSRGBColorSpace;
gl.shadowMap.enabled = true;
gl.debug.onShaderError = (c, programa, v, f) => { console.error(c.getProgramInfoLog(programa), c.getShaderInfoLog(f), c.getShaderInfoLog(v)); avisa('A placa de vídeo recusou parte do desenho da cena, que não vai aparecer inteira.', true); };
// A biblioteca lê a sombra em 5 pontos sorteados por ponto da tela, o que aparece como serrilhado; aqui são mais pontos, sem sorteio.
{
  const n = leve ? 9 : 22, antes = T.ShaderChunk.shadowmap_pars_fragment, novo = antes.replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample[\s\S]*?\) \* 0\.2;/, `shadow = 0.; for (int i = 0; i < ${n}; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, ${n}, ${leve ? 'phi' : '0.'})*radius, shadowCoord.z)); shadow /= ${n}.;`);
  if (novo === antes) console.warn('A sombra ficou no modo padrão da biblioteca.');
  T.ShaderChunk.shadowmap_pars_fragment = novo;
}
gl.shadowMap.autoUpdate = false;

// Corredor em metros. Até ATE ele existe limpo e em ruína; de ATE a FIM só existe em ruína, e só se chega lá depois da mudança.
export const ALTURA = 3.22, DE = -6.4, ATE = 8.6, FIM = 35, ALEM = 40;
// Onde a câmera está no começo e no fim do percurso; a posição de cada texto é uma fração disso.
export const PERCURSO = [.33, 30.8];
// Depois de FIM só se passa com todos os textos lidos. A porta é apoiada na parede, sem vão, para antes disso não haver nada ali.
export const QUARTO = { x: 35.2, m: .44, h: 2.0 }, ULTIMO = 35.45;

export const limita = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const suaviza = (a, b, v) => { const t = limita((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const aproxima = (de, para, dt, forca) => para + (de - para) * Math.exp(-forca * dt);

let semente = 7;
export const sorte = (a = 1, b) => {
  semente = semente + 0x6D2B79F5 | 0;
  let t = Math.imul(semente ^ semente >>> 15, 1 | semente);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  const v = ((t ^ t >>> 14) >>> 0) / 4294967296;
  return b === undefined ? v * a : a + v * (b - a);
};

// Volume de ruído que se repete sem emenda; o mesmo dado serve ao sombreador e ao cálculo das partículas.
const N = 64, dados = new Uint8Array(N ** 3 * 4);
{
  // Estica a grade pequena até N, um eixo por vez: o mesmo valor da mistura dos oito cantos, em um terço do tempo.
  const oitava = passo => {
    let v = Float32Array.from({ length: passo ** 3 }, () => sorte()), lados = [passo, passo, passo];
    for (let eixo = 0; eixo < 3; eixo++) {
      const novo = lados.with(eixo, N), pulos = ([a, b]) => [1, a, a * b], P = pulos(lados), Q = pulos(novo), [m, n] = [0, 1, 2].filter(e => e !== eixo), r = new Float64Array(novo[0] * novo[1] * novo[2]);
      for (let t = 0; t < N; t++) {
        const f = t * passo / N, i = f | 0, w = f - i, k = w * w * w * (w * (w * 6 - 15) + 10), de = i * P[eixo], ate = (i + 1) % passo * P[eixo];
        for (let y = 0; y < lados[n]; y++) for (let x = 0; x < lados[m]; x++) { const o = x * P[m] + y * P[n], a = v[o + de]; r[x * Q[m] + y * Q[n] + t * Q[eixo]] = a + (v[o + ate] - a) * k; }
      }
      v = r; lados = novo;
    }
    return v;
  };
  for (let canal = 0; canal < 4; canal++) {
    const [a, b, c] = [8, 16, 32].map(oitava);
    for (let i = 0; i < a.length; i++) dados[i * 4 + canal] = limita(((a[i] * .58 + b[i] * .28 + c[i] * .14) - .5) * 1.75 + .5) * 255;
  }
}
const ruido = new T.Data3DTexture(dados, N, N, N);
Object.assign(ruido, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, wrapR: T.RepeatWrapping, needsUpdate: true });

const le = (x, y, z, canal) => {
  const c = v => { v = (v - Math.floor(v)) * N - .5; const i = Math.floor(v); return [(i + N) % N, (i + 1) % N, v - i]; };
  const [x0, x1, u] = c(x), [y0, y1, v] = c(y), [z0, z1, w] = c(z), d = (a, b, e) => dados[(e * N * N + b * N + a) * 4 + canal] / 255, m = (p, q, t) => p + (q - p) * t;
  return m(m(m(d(x0, y0, z0), d(x1, y0, z0), u), m(d(x0, y1, z0), d(x1, y1, z0), u), v), m(m(d(x0, y0, z1), d(x1, y0, z1), u), m(d(x0, y1, z1), d(x1, y1, z1), u), v), w);
};

// uFrente: metros já tomados a partir de uOrigem. uFase: 0 limpo, 1 mudando, 2 ruína. uLente: altura da tela em metros a um metro da câmera, invertida.
export const u = {
  uRuido: { value: ruido }, uTempo: { value: 0 }, uAgora: { value: -1 }, uFrente: { value: -9 }, uOrigem: { value: new T.Vector3(0, 1.1, 0) }, uFase: { value: 0 },
  uLampada: { value: 1 }, uAcesa: { value: 0 }, uAbajur: { value: new T.Vector3(0, -99, 0) }, uTampo: { value: new T.Box3() }, uFila: { value: new T.Box3() }, uPosLampada: { value: new T.Vector3() }, uResolucao: { value: new T.Vector2(1, 1) }, uLente: { value: 2.3 }, uCelulas: { value: null }, uCentros: { value: null },
  uLuzParede: { value: null }, uLuzPiso: { value: null }, uAssada: { value: new T.Vector2(1, 1) }
};

// Avanço em metros, em função dos segundos desde o clique, e o inverso no sombreador.
const PARTIDA = -1.05, V0 = .40, AC = .10;
export const frenteEm = t => t < 0 ? -9 : PARTIDA + V0 * t + AC * t * t;
export const FIM_DA_MUDANCA = 15.5, APAGAO = 4.1;
export const TAM = leve ? .11 : .070;

/* A tinta sai em escamas: a parede é dividida em células irregulares e cada uma tem o seu instante de soltar.
   O mesmo cálculo decide onde a parede já mostra a ruína e onde nasce a lasca, para uma encaixar na outra. */
export const glslComum = /* glsl */`
precision highp sampler3D;
uniform sampler3D uRuido; uniform float uTempo, uFrente, uAgora; uniform vec3 uOrigem; uniform int uFase;
uniform sampler2D uLuzParede, uLuzPiso; uniform vec2 uAssada; uniform float uAcesa; uniform vec3 uPosLampada, uAbajur; uniform struct Bloco { vec3 min, max; } uTampo, uFila;
vec3 luzAssada(vec3 p, bool chao, float nivel){
  vec2 c = vec2((p.x - ${DE.toFixed(2)})/${(ATE - DE).toFixed(2)}, chao ? p.z/3.2 : p.y/${ALTURA.toFixed(2)});
  c = clamp(c, vec2(.001), vec2(.999)); vec3 t;
#ifdef PISO
  t = texture2D(uLuzPiso, c).rgb;
#else
  if (nivel < -1.5) {
    // Peça saliente: a imagem traz a parede escondida atrás dela, então vale a luz dos lados.
    vec2 d = vec2(.19/${(ATE - DE).toFixed(2)}, 0.); t = max(textureLod(uLuzParede, c + d, 3.).rgb, textureLod(uLuzParede, c - d, 3.).rgb);
  }
  else if (nivel < 0.) t = texture2D(uLuzParede, c).rgb; else t = textureLod(uLuzParede, c, nivel).rgb;
#endif
  return vec3(t.r*t.r, t.g*t.g*t.g, t.b);
}
float campo(vec3 p){
  vec3 d = p - uOrigem; d.y *= d.y > 0. ? .84 : 1.1; d.z *= .8;
  return length(d) + (texture(uRuido, p*.115).r - .5)*1.5 + (texture(uRuido, p*.41 + .3).g - .5)*.62 + (texture(uRuido, p*1.7).b - .5)*.17;
}
float instante(float metros){ return (-${V0.toFixed(3)} + sqrt(max(0., ${(V0 * V0).toFixed(4)} + ${(4 * AC).toFixed(3)}*(metros - (${PARTIDA.toFixed(3)})))))/${(2 * AC).toFixed(3)}; }
const float TAM = ${TAM.toFixed(4)};
uniform sampler2D uCelulas; uniform highp sampler2D uCentros;
vec2 h2(vec2 i){ vec3 a = fract(vec3(i.xyx)*vec3(.1031, .1030, .0973)); a += dot(a, a.yzx + 33.33); return fract((a.xx + a.yz)*a.zy); }
void escama(vec2 p, out vec2 id, out float borda){ vec3 c = textureLod(uCelulas, (p - vec2(${DE.toFixed(2)}, 0.))/vec2(${(ATE - DE).toFixed(2)}, ${ALTURA.toFixed(2)}), 0.).rgb; id = c.rg; borda = c.b; }
vec2 centro(vec2 id){ return texelFetch(uCentros, ivec2(id) + ivec2(${Math.ceil(-DE / TAM) + 4}, 4), 0).rg; }
float soltura(vec2 id){ return campo(vec3(centro(id), 0.)) + (h2(id + 17.).x - .5)*.75; }`;

// O desenho das escamas é calculado uma vez e guardado: refazer a busca em cada material deixava a abertura lenta.
export function assaEscamas() {
  const pinta = (w, h, tipo, corpo) => {
    const alvo = new T.WebGLRenderTarget(w, h, { type: tipo, depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    const m = new T.ShaderMaterial({ depthTest: false, uniforms: { uRuido: u.uRuido }, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `precision highp sampler3D; uniform sampler3D uRuido; varying vec2 q; const float TAM = ${TAM.toFixed(4)};
vec2 h2(vec2 i){ vec3 a = fract(vec3(i.xyx)*vec3(.1031, .1030, .0973)); a += dot(a, a.yzx + 33.33); return fract((a.xx + a.yz)*a.zy); }
vec2 torce(vec2 p){ return (texture(uRuido, vec3(p*.35, .77)).rg - .5)*.085 + (texture(uRuido, vec3(p*2.7, .31)).gb - .5)*.022 + (texture(uRuido, vec3(p*8., .11)).rb - .5)*.010; }
void escama(vec2 p, out vec2 id, out float borda){
  vec2 g = (p + torce(p))/TAM, b = floor(g); float d1 = 9., d2 = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 i = b + vec2(x, y); float d = distance(g, i + .08 + .84*h2(i)); if (d < d1) { d2 = d1; d1 = d; id = i; } else if (d < d2) d2 = d; }
  borda = (d2 - d1)*.5*TAM;
}
vec2 centro(vec2 id){ vec2 c = (id + .08 + .84*h2(id))*TAM, q = c - torce(c); q = c - torce(q); return c - torce(q); }
void main(){ ${corpo} }` });
    const malha = new T.Mesh(new T.PlaneGeometry(2, 2), m); malha.frustumCulled = false;
    gl.setRenderTarget(alvo); gl.render(new T.Scene().add(malha), new T.Camera()); gl.setRenderTarget(null); m.dispose(); malha.geometry.dispose();
    return alvo.texture;
  };
  const w = leve ? 3072 : 6144;
  u.uCelulas.value = pinta(w, Math.round(w * ALTURA / (ATE - DE)), T.HalfFloatType, `vec2 id; float b; escama(vec2(${DE.toFixed(2)} + q.x*${(ATE - DE).toFixed(2)}, q.y*${ALTURA.toFixed(2)}), id, b); gl_FragColor = vec4(id, b, 1.);`);
  u.uCentros.value = pinta(Math.ceil((ATE - DE) / TAM) + 12, Math.ceil(ALTURA / TAM) + 12, T.FloatType, `gl_FragColor = vec4(centro(floor(gl_FragCoord.xy) - vec2(${Math.ceil(-DE / TAM) + 4}., 4.)), 0., 1.);`);
}

const carregador = new T.TextureLoader().setPath(PASTA);

// Luz do corredor limpo, traçada antes com rebatimento e guardada em duas imagens: vermelho para as luminárias, verde para a arandela, azul para a proximidade de outra peça.
export async function abreLuz() {
  const [parede, piso] = await Promise.all(['luz_parede', 'luz_piso'].map(n => carregador.loadAsync(`${n}.avif`)));
  for (const t of [parede, piso]) Object.assign(t, { anisotropy: 4, colorSpace: T.NoColorSpace });
  u.uLuzParede.value = parede; u.uLuzPiso.value = piso;
}
export const maximo = gl.capabilities.getMaxAnisotropy();
// As imagens entram depois, no mesmo lugar: até lá o material usa um ponto cinza, e o que ainda não se vê pode ser montado sem esperar a rede.
export const vazia = new T.DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1); vazia.needsUpdate = true;
export function material(nome) {
  const m = Object.fromEntries(['c', 'n', 'r'].map(k => [k, { value: vazia }]));
  m.abre = (quais = 'cnr') => Promise.all([...quais].filter(k => m[k].value === vazia).map(async k => {
    const t = await carregador.loadAsync(`${leve ? 'leve/' : ''}${nome}_${k}.avif`);
    m[k].value = Object.assign(t, { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, anisotropy: Math.min(8, maximo), colorSpace: k === 'c' ? T.SRGBColorSpace : T.NoColorSpace }); return t;
  }));
  return m;
}
// Espera o próximo quadro, para o trabalho feito em pedaços não prender a tela.
export const respira = () => new Promise(r => requestAnimationFrame(r));
