import { camera, limita, medida, mistura, suaviza, vetor } from './ambiente.js';
import { ESPACO, PRIMEIRA, RAIO, planetas, ultimo } from './planetas.js';

export const FIM = PRIMEIRA + planetas.length;
const suaveNosExtremos = f => mistura(f, f * f * f * (f * (f * 6 - 15) + 10), .88);
const ida = s => { const i = limita(Math.floor(s) - PRIMEIRA, 0, planetas.length - 1); return [i, s < PRIMEIRA ? 0 : limita(s - PRIMEIRA - i)]; };
const vistaDoFim = () => vetor(0, -78, ultimo.vista.z - (medida.emPe ? 760 : 560));

function posicao(s) {
  if (s <= PRIMEIRA) return planetas[0].vista.clone().add(vetor(0, 0, 1700 * (1 - suaveNosExtremos(limita(s - 1)))));
  const [i, f] = ida(s);
  return planetas[i].vista.clone().lerp(planetas[i + 1]?.vista ?? vistaDoFim(), suaveNosExtremos(f));
}

// No fim o Sol nasce na borda de Netuno: a direção é a tangente ao planeta vista da última posição.
const solDeNetuno = ultimo.sol.clone();
function solDoEclipse() {
  const frente = ultimo.centro.clone().sub(vistaDoFim()), aberto = Math.asin((RAIO - .6) / frente.length()), lado = 128 * Math.PI / 180;
  frente.normalize();
  const direita = frente.clone().cross(vetor(0, 1, 0)).normalize(), cima = direita.clone().cross(frente);
  return frente.multiplyScalar(Math.cos(aberto)).addScaledVector(direita.multiplyScalar(Math.cos(lado)).addScaledVector(cima, Math.sin(lado)), Math.sin(aberto)).normalize();
}

const sol = vetor(0, 0, 1);
export function atualizaTrajeto(s, vel) {
  const [i, f] = ida(s), aqui = planetas[i], proximo = planetas[i + 1], andado = suaveNosExtremos(f), chegada = suaviza(FIM - .7, FIM, s);
  const olhar = p => medida.emPe || !p ? 0 : p.lado * p.olhar * limita(camera.aspect / 1.78);
  let guinada = mistura(olhar(aqui), olhar(proximo), andado);
  if (proximo) sol.copy(aqui.sol).lerp(proximo.sol, suaviza(.3, .7, andado)).normalize();
  else {
    // Depois de Netuno a câmera dá meia-volta e olha para o caminho percorrido.
    guinada += Math.PI * suaviza(.35, 1, f);
    ultimo.sol.copy(solDeNetuno).lerp(solDoEclipse(), suaviza(.2, .8, f)).normalize();
    sol.copy(ultimo.sol);
  }
  camera.fov = (medida.emPe ? 52 : 40) + vel * 26;
  camera.position.copy(posicao(s));
  camera.quaternion.identity();
  camera.rotateY(-guinada);
  camera.rotateZ(Math.sin(Math.PI * andado) * aqui.lado * -.10);
  return { via: .15 + chegada * .16, estrelas: .75, direcaoSol: sol, distanciaSol: ESPACO + 200, tamanhoSol: mistura(560, 150, limita((s - PRIMEIRA) / 5)) * (1 + chegada * 2.6) };
}
