import * as T from 'three';
import { SOMA, camera, cena, geometria, leve, limita, material, medida, mistura, sorteio } from './ambiente.js';
import { baixa, mapa } from './mapas.js';
import * as S from './sombreadores.js';

const inclinacao = new T.Matrix4().makeRotationFromEuler(new T.Euler(.9, .35, 2.2));
const ceuU = { via: { value: null }, brilho: { value: 0 }, giro: { value: new T.Matrix3().setFromMatrix4(inclinacao) } };
const estrelasU = { escala: { value: 1 }, brilho: { value: 0 } };
const riscosU = { viagem: { value: 0 }, vel: { value: 0 }, aspecto: { value: 1 } };

const ceu = new T.Mesh(new T.SphereGeometry(1500, 48, 32), material(S.verticeMundo, S.corCeu, ceuU, { side: T.BackSide, depthWrite: false, depthTest: false }));
const sol = new T.Mesh(new T.PlaneGeometry(1, 1), material(S.verticeMundo, S.corSol, {}, SOMA));
const riscos = montaRiscos(leve ? 320 : 900);
ceu.renderOrder = -10; sol.renderOrder = -8; riscos.renderOrder = 20;
ceu.frustumCulled = riscos.frustumCulled = false;

function montaRiscos(n) {
  const g = geometria({ position: [new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3] }, T.InstancedBufferGeometry);
  const dado = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const a = sorteio() * 2 * Math.PI, r = 5 + sorteio() ** .7 * 85;
    dado.set([Math.cos(a) * r, Math.sin(a) * r, sorteio(), sorteio()], i * 4);
  }
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('dado', new T.InstancedBufferAttribute(dado, 4));
  return new T.Mesh(g, material(S.verticeRisco, S.corRisco, riscosU, { ...SOMA, depthTest: false, side: T.DoubleSide }));
}

function montaEstrelas(catalogo) {
  const n = catalogo.length / 4, posicao = new Float32Array(n * 3), mag = new Float32Array(n), cor = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const [ascensao, declinacao, magnitude, indice] = catalogo.subarray(i * 4, i * 4 + 4), k = limita((indice + .3) / 2);
    posicao.set([Math.cos(declinacao) * Math.cos(ascensao) * 1000, Math.cos(declinacao) * Math.sin(ascensao) * 1000, Math.sin(declinacao) * 1000], i * 3);
    cor.set([mistura(.68, 1.15, k), mistura(.82, .80, k), mistura(1.2, .52, k)], i * 3);
    mag[i] = magnitude;
  }
  const estrelas = new T.Points(geometria({ position: [posicao, 3], mag: [mag, 1], cor: [cor, 3] }), material(S.verticeEstrelas, S.corEstrelas, estrelasU, SOMA));
  estrelas.rotation.setFromRotationMatrix(inclinacao);
  estrelas.renderOrder = -9;
  estrelas.frustumCulled = false;
  return estrelas;
}

export async function montaCeu() {
  const [via, catalogo] = await Promise.all([mapa(`via_lactea${leve ? '_leve' : ''}.webp`, { volta: true }), baixa('estrelas.bin').then(r => r.arrayBuffer())]);
  ceuU.via.value = via;
  cena.add(ceu, sol, riscos, montaEstrelas(new Float32Array(catalogo)));
}

export function medeCeu(densidade) {
  estrelasU.escala.value = densidade * Math.max(medida.altura / 1000, .8);
  riscosU.aspecto.value = medida.largura / medida.altura;
}

export function atualizaCeu(dt, vel, { via, estrelas, direcaoSol, distanciaSol, tamanhoSol }) {
  ceuU.brilho.value = via;
  estrelasU.brilho.value = estrelas;
  ceu.position.copy(camera.position);
  sol.position.copy(camera.position).addScaledVector(direcaoSol, distanciaSol);
  sol.scale.setScalar(tamanhoSol);
  sol.lookAt(camera.position);
  riscosU.viagem.value += dt * (4 + vel * 260);
  riscosU.vel.value = vel;
  riscos.visible = vel > .01;
}
