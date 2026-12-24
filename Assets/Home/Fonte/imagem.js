import * as T from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { camera, cena, leve, limita, material, medida, tela, tempo } from './ambiente.js';
import { corFinal, verticeTela } from './sombreadores.js';

export const gl = new T.WebGLRenderer({ canvas: tela, powerPreference: 'high-performance' });
gl.outputColorSpace = T.LinearSRGBColorSpace;

export const final = {
  tDiffuse: { value: null }, letras: { value: null }, tempo, vel: { value: 0 }, escuro: { value: 1 }, codigo: { value: 0 }, falha: { value: 0 },
  foco: { value: new T.Vector4() }, celula: { value: 16 }, miudo: { value: leve ? .64 : 1 }, res: { value: new T.Vector2() }
};
const compositor = new EffectComposer(gl, new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: leve ? 2 : 4 }));
const brilho = new UnrealBloomPass(new T.Vector2(1, 1), .1, .62, 1);
compositor.addPass(new RenderPass(cena, camera));
compositor.addPass(brilho);
compositor.addPass(new ShaderPass(material(verticeTela, corFinal, final)));

const DENSIDADE_MINIMA = .75;
export let densidade = Math.min(devicePixelRatio, leve ? 1.5 : 2);

export function medeImagem() {
  const { largura, altura } = medida;
  gl.setPixelRatio(densidade);
  gl.setSize(largura, altura, false);
  compositor.setPixelRatio(densidade);
  compositor.setSize(largura, altura);
  final.res.value.set(largura, altura).multiplyScalar(densidade);
  final.celula.value = Math.round((leve ? 11 : 13) * densidade);
}

// Placa fraca: quando quase metade de 90 quadros passa de 21 ms, a resolução cai um degrau.
let quadros = 0, lentos = 0;
export function precisaAliviar(dt) {
  quadros++;
  if (dt > .0215) lentos++;
  if (quadros < 90) return false;
  const alivia = lentos > 40 && densidade > DENSIDADE_MINIMA;
  quadros = lentos = 0;
  if (alivia) densidade = Math.max(densidade * .82, DENSIDADE_MINIMA);
  return alivia;
}

let codigoLigado = false;
export function alternaCodigo() {
  final.letras.value ??= desenhaLetras();
  codigoLigado = !codigoLigado;
}

function desenhaLetras() {
  const COLUNAS = 16, LINHAS = 4, LARGO = 64, ALTO = 102.5, sinais = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789DREAMER';
  const folha = Object.assign(document.createElement('canvas'), { width: COLUNAS * LARGO, height: LINHAS * ALTO }), c = folha.getContext('2d');
  Object.assign(c, { fillStyle: '#fff', font: '600 78px "MS Gothic", "Noto Sans JP", monospace', textAlign: 'center', textBaseline: 'middle' });
  for (let i = 0; i < COLUNAS * LINHAS; i++) {
    const espelha = i < 46 ? -.76 : 1;
    c.setTransform(espelha, 0, 0, 1, (i % COLUNAS + .5) * LARGO, (Math.floor(i / COLUNAS) + .5) * ALTO);
    c.fillText(sinais[i % sinais.length], 0, 0);
  }
  return new T.CanvasTexture(folha);
}

export function desenha(dt, { vel, escuro, falha }) {
  final.vel.value = vel;
  final.escuro.value = escuro;
  final.falha.value = falha;
  final.codigo.value = limita(final.codigo.value + (codigoLigado ? dt : -dt) * .8);
  brilho.strength = .10 + falha * .05;
  compositor.render(dt);
}
