import * as T from 'three';
import { SOBREPOE, aproxima, camera, cena, leve, limita, material, medida, mistura, semMovimento, tempo, vetor } from './ambiente.js';
import { montaGelo } from './aneis.js';
import { mapa } from './mapas.js';
import * as S from './sombreadores.js';

export const ESPACO = 2200, RAIO = 60, PRIMEIRA = 2;
const ALCANCE = 1.7;
const formaBola = new T.SphereGeometry(RAIO, leve ? 128 : 256, leve ? 80 : 160), formaAura = new T.SphereGeometry(RAIO + 3.4, 128, 80);

// lado: metade da tela em que o planeta fica (1 = direita). longe: distância da câmera, lateral, vertical e de frente.
// tinta: saturação, contraste e brilho da cor.
export const planetas = [
  { nome: 'lua', tipo: 'ROCHA', lado: 1, longe: [84, 2, 150], sol: [-.90, .16, .22], giro: [.05, 2.55, .06], halo: [0, 0, 0], tinta: [.35, 1.25, .95], ganho: 2.5, forca: 2.6 },
  { nome: 'marte', tipo: 'ROCHA', lado: -1, longe: [84, -4, 152], sol: [.93, .24, .12], giro: [.12, .25, .42], halo: [.24, .16, .11], aura: [.24, .15, .10], tinta: [.50, 1.45, 1.35], ganho: 2.3, forca: 2.2 },
  { nome: 'jupiter', lado: 1, longe: [90, 4, 134], sol: [-.78, .14, .52], giro: [.10, 1.2, -.05], halo: [.30, .22, .15], aura: [.16, .12, .09], tinta: [1.15, 1.55, 1.25], ganho: 1.45, realce: 1, achata: .94 },
  { nome: 'saturno', tipo: 'ANEL', lado: -1, longe: [122, -4, 272], emPe: [18, -52, 385], olhar: .10, sol: [.84, .30, .34], giro: [.30, 0, .30], halo: [.22, .16, .09], aura: [.10, .07, .04], tinta: [1, 1.75, 1.05], ganho: 1.05, realce: 1, achata: .92 },
  { nome: 'urano', lado: 1, longe: [82, 0, 150], sol: [-.93, .20, -.10], giro: [.2, 0, 1.45], halo: [.18, .42, .50], aura: [.12, .30, .36], tinta: [1.25, 1.7, 1.05], ganho: 1.75, realce: .35 },
  { nome: 'netuno', lado: -1, longe: [84, 2, 150], sol: [.90, .22, .22], giro: [.1, 2.4, .48], halo: [.12, .24, .62], aura: [.08, .17, .46], tinta: [.62, 1.15, 1.35], ganho: 1.7, realce: .5 }
].map((dados, i) => {
  const grupo = new T.Group(), roda = new T.Group(), centro = vetor(0, 0, -i * ESPACO), sol = vetor(...dados.sol).normalize(), v = value => ({ value });
  const { tipo, giro, halo, tinta, forca = 0, realce = 0, ganho, aura } = dados;
  const luz = { camL: v(vetor(0, 0, 0)), solL: v(vetor(0, 0, 0)), surge: v(0) }, mapas = { mapa: v(null), relevo: v(null), anel: v(null) }, ganhoU = v(ganho);
  const bola = new T.Mesh(formaBola, material(S.verticeLocal, S.corPlaneta(tipo ? `#define ${tipo}` : ''), { ...luz, ...mapas, halo: v(vetor(...halo)), tinta: v(vetor(...tinta)), forca: v(forca), realce: v(realce), ganho: ganhoU, tempo }));
  roda.add(bola);
  if (aura) {
    const contorno = new T.Mesh(formaAura, material(S.verticeLocal, S.corAura, { ...luz, halo: v(vetor(...aura)) }, SOBREPOE));
    contorno.renderOrder = 3;
    roda.add(contorno);
  }
  for (const m of roda.children) m.scale.y = dados.achata ?? 1;
  grupo.add(roda);
  if (tipo === 'ANEL') {
    const disco = new T.Mesh(new T.RingGeometry(74, 137, 360, 1), material(S.verticeLocal, S.corAnel, { ...luz, anel: mapas.anel }, { transparent: true, depthWrite: false, side: T.DoubleSide }));
    disco.rotation.x = -Math.PI / 2;
    disco.renderOrder = 4;
    roda.add(disco);
    montaGelo(grupo, sol);
  }
  grupo.rotation.set(...giro);
  grupo.position.copy(centro);
  grupo.visible = false;
  cena.add(grupo);
  return { emPe: [22, -46, 222], olhar: .13, ...dados, i, grupo, roda, bola, centro, sol, luz, mapas, ganhoU, vista: vetor(0, 0, 0), pedido: false, pronto: false };
});
export const ultimo = planetas.at(-1);

// vista: de onde a câmera olha cada planeta.
export function medePlanetas() {
  const k = limita(1.78 / camera.aspect, .85, 1.35);
  for (const p of planetas) {
    const [x, y, z] = medida.emPe ? p.emPe : [p.longe[0] * mistura(1, .92, k - 1), -p.longe[1], p.longe[2] * mistura(1, k, .6)];
    p.vista.set(-p.lado * x, y, z).add(p.centro);
  }
}

async function carrega({ nome, tipo, mapas }, gl) {
  const sufixo = leve && !['saturno', 'urano', 'netuno'].includes(nome) ? '_leve' : '', arquivos = { mapa: mapa(`${nome}${sufixo}.webp`, { volta: true }) };
  if (tipo === 'ROCHA') arquivos.relevo = mapa(`${nome}_relevo${sufixo}.webp`, { cor: false, volta: true });
  if (tipo === 'ANEL') arquivos.anel = mapa('saturno_aneis.png');
  await Promise.all(Object.values(arquivos));
  for (const [uso, textura] of Object.entries(arquivos)) {
    // Um envio por quadro: mandar tudo junto para a placa de vídeo trava a rolagem.
    await new Promise(requestAnimationFrame);
    mapas[uso].value = await textura;
    gl.initTexture(mapas[uso].value);
  }
}

export function carregaProximos(parada, gl) {
  for (const p of planetas) {
    if (p.pedido || Math.abs(p.i + PRIMEIRA - parada) > ALCANCE) continue;
    p.pedido = true;
    carrega(p, gl).then(() => { p.pronto = true; }, erro => {
      console.error(`Planeta ${p.nome} não carregou`, erro);
      setTimeout(() => { p.pedido = false; }, 5000);
    });
  }
}

const inversa = new T.Matrix4(), rotacao = new T.Quaternion();
export function atualizaPlanetas(dt, s, sobre) {
  for (const p of planetas) {
    p.grupo.visible = p.pronto && s >= 1 && p.centro.distanceTo(camera.position) < ESPACO * 1.3 && (s < 7.4 || p === ultimo);
    if (!p.grupo.visible) continue;
    p.luz.surge.value = Math.min(1, p.luz.surge.value + dt * 1.5);
    p.ganhoU.value = aproxima(p.ganhoU.value, p.ganho * (p === sobre ? 1.18 : 1), dt, 12);
    if (!semMovimento) p.roda.rotation.y = tempo.value * .006;
    p.grupo.updateMatrixWorld(true);
    p.luz.camL.value.copy(camera.position).applyMatrix4(inversa.copy(p.bola.matrixWorld).invert());
    p.luz.solL.value.copy(p.sol).applyQuaternion(p.bola.getWorldQuaternion(rotacao).invert());
  }
}
