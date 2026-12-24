import * as T from 'three';
import { RAD, SOBREPOE, camera, cena, leve, material, medida, mistura, suaviza, tempo, vetor } from './ambiente.js';
import { mapa } from './mapas.js';
import * as S from './sombreadores.js';

const RAIO = 100, DISTANCIA_NOME = 74;
const terra = new T.Group();
const sol = { value: vetor(1, 0, 0) };
const nomeU = { mapa: { value: null }, alfa: { value: 1 }, falha: { value: 0 }, tempo };
const nome = new T.Mesh(new T.PlaneGeometry(4, 1), material(S.verticeMundo, S.corTitulo, nomeU, SOBREPOE));
nome.renderOrder = -5;

// Partida sobre o Paraná, com a câmera virada para o nordeste do Brasil.
const lon = -53.5 * RAD, lat = -28.5 * RAD;
const cima = vetor(Math.cos(lat) * Math.cos(lon), Math.sin(lat), -Math.cos(lat) * Math.sin(lon));
const leste = vetor(0, 1, 0).cross(cima).normalize(), norte = cima.clone().cross(leste);
const rumo = azimute => norte.clone().multiplyScalar(Math.cos(azimute * RAD)).addScaledVector(leste, Math.sin(azimute * RAD));
const direcao = (azimute, elevacao) => rumo(azimute).multiplyScalar(Math.cos(elevacao * RAD)).addScaledVector(cima, Math.sin(elevacao * RAD));
const frente = rumo(48);

async function desenhaNome() {
  const fontes = ['300 760px Fraunces', 'italic 300 760px Fraunces'], partes = ['DREAM', 'er'];
  await Promise.all(fontes.map((f, i) => document.fonts.load(f, partes[i])));
  const tela = Object.assign(document.createElement('canvas'), { width: 4096, height: 1024 }), c = tela.getContext('2d');
  c.fillStyle = '#fff';
  c.letterSpacing = '-14px';
  const larguras = partes.map((p, i) => { c.font = fontes[i]; return c.measureText(p).width; });
  let x = (tela.width - larguras[0] - larguras[1]) / 2;
  partes.forEach((p, i) => { c.font = fontes[i]; c.fillText(p, x, 800); x += larguras[i]; });
  nomeU.mapa.value = Object.assign(new T.CanvasTexture(tela), { anisotropy: 16 });
}

export async function montaTerra() {
  const v = value => ({ value }), umCanal = { cor: false }, sufixo = leve ? '_leve' : '';
  const [luzes, nuvens, chao, gLuzes, gDia, gNuvens] = await Promise.all([
    mapa(`terra_luzes${sufixo}.webp`, umCanal), mapa(`terra_nuvens${sufixo}.webp`, umCanal), mapa('terra_solo.webp'),
    mapa('globo_luzes.webp', { ...umCanal, volta: true }), mapa('globo_solo.webp', { volta: true }), mapa('globo_nuvens.webp', { ...umCanal, volta: true }), desenhaNome()]);
  const globo = new T.Mesh(new T.SphereGeometry(RAIO, 256, 160), material(S.verticeMundo, S.corTerra, { luzes: v(luzes), nuvens: v(nuvens), chao: v(chao), gLuzes: v(gLuzes), gDia: v(gDia), gNuvens: v(gNuvens), sol }));
  const atmosfera = new T.Mesh(new T.SphereGeometry(RAIO + 2.7, 192, 128), material(S.verticeMundo, S.corAtmosfera(leve ? 14 : 32, leve ? 5 : 8), { sol }, SOBREPOE));
  atmosfera.renderOrder = 3;
  terra.add(globo, atmosfera, nome);
  cena.add(terra);
}

export const escondeTerra = () => { terra.visible = false; };

// s vai de 0 (rente ao horizonte) a 1 (subida); amanhecer vai de 0 a 1 nos primeiros segundos.
export function atualizaTerra(s, amanhecer, falha) {
  const { emPe } = medida, giro = s * s * 26 * RAD, altura = 12 + s * s * 34;
  const acima = cima.clone().multiplyScalar(Math.cos(giro)).addScaledVector(frente, Math.sin(giro));
  const adiante = frente.clone().multiplyScalar(Math.cos(giro)).addScaledVector(cima, -Math.sin(giro));
  const inclina = mistura(emPe ? -23.5 : -22.2, 14, suaviza(.12, 1, s)) * RAD;
  terra.visible = true;
  camera.fov = emPe ? 56 : 38;
  camera.position.copy(acima).multiplyScalar(RAIO + altura);
  camera.up.copy(acima);
  camera.lookAt(camera.position.clone().addScaledVector(adiante, Math.cos(inclina)).addScaledVector(acima, Math.sin(inclina)));

  const olho = cima.clone().multiplyScalar(RAIO + 12), meiaTela = Math.tan(camera.fov / 2 * RAD);
  nome.scale.setScalar(Math.min(2 * DISTANCIA_NOME * meiaTela * camera.aspect * (emPe ? 1.22 : .80), 78) / 4);
  nome.position.copy(olho).addScaledVector(direcao(48, emPe ? -20.2 : -19.6), DISTANCIA_NOME);
  nome.up.copy(cima);
  nome.lookAt(olho);
  nomeU.alfa.value = 1 - suaviza(.22, .46, s);
  nomeU.falha.value = falha;
  sol.value.copy(direcao((emPe ? 58 : 71) + s * 16, mistura(-31.2, -26.2, amanhecer) + s * 1.5));
  return { via: .085, estrelas: .42, direcaoSol: sol.value, distanciaSol: 900, tamanhoSol: 430 };
}

// Centro e meia medida do nome na tela, de 0 a 1.
export function areaDoNome(destino) {
  const p = nome.position.clone().project(camera), alto = nome.scale.x / (4 * DISTANCIA_NOME * Math.tan(camera.fov / 2 * RAD));
  return destino.set(p.x / 2 + .5, p.y / 2 + .5, alto * 2 / camera.aspect, alto / 2);
}

export function acertaNome(raio) {
  const toque = raio.intersectObject(nome)[0];
  return !!toque && toque.uv.y > .16 && toque.uv.y < .84;
}
