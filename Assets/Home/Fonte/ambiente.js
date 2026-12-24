import * as T from 'three';

export const leve = innerWidth < 768 || matchMedia('(pointer: coarse)').matches;
export const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const RAD = Math.PI / 180;
export const vetor = (x, y, z) => new T.Vector3(x, y, z);
export const limita = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
export const mistura = (a, b, t) => a + (b - a) * t;
export const suaviza = (a, b, x) => { x = limita((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const aproxima = (atual, alvo, dt, ritmo) => atual + (alvo - atual) * (1 - Math.exp(-dt * ritmo));

// Sorteio com semente fixa: a cena nasce igual em toda visita.
let semente = 7;
export const sorteio = () => { semente = semente * 16807 % 2147483647; return semente / 2147483647; };
export const sorteioNormal = () => Math.sqrt(-2 * Math.log(sorteio())) * Math.cos(2 * Math.PI * sorteio());

export const tela = document.getElementById('cena');
export const medida = { largura: 1, altura: 1, emPe: false };
export const camera = new T.PerspectiveCamera(38, 1, .3, 9000);
export const cena = new T.Scene();
export const tempo = { value: 0 };

export const SOMA = { transparent: true, depthWrite: false, blending: T.AdditiveBlending };
export const SOBREPOE = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor };
export const material = (vertexShader, fragmentShader, uniforms, opcoes) => new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms, ...opcoes });

export function geometria(atributos, Tipo = T.BufferGeometry) {
  const g = new Tipo();
  for (const [nome, [valores, tamanho]] of Object.entries(atributos)) g.setAttribute(nome, new T.BufferAttribute(valores, tamanho));
  return g;
}
