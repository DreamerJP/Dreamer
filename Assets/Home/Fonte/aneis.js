import * as T from 'three';
import { SOBREPOE, geometria, leve, material, medida, sorteio, sorteioNormal, tempo, vetor } from './ambiente.js';
import * as S from './sombreadores.js';

const escala = { value: 1 };
export const medeAneis = densidade => { escala.value = medida.altura * densidade; };

function rocha(forma) {
  const g = new T.IcosahedronGeometry(1, 12), posicao = g.attributes.position, v = vetor(0, 0, 0), CORTES = 22;
  const eixos = Array.from({ length: CORTES }, (_, i) => {
    const a = forma * 9 + i * 2.4, y = 1 - 2 * (i + .5) / CORTES, r = Math.sqrt(1 - y * y);
    return vetor(r * Math.cos(a), y, r * Math.sin(a));
  });
  const onda = k => Math.sin(v.x * k * 2.1 + forma) * Math.sin(v.y * k * 2.7 + forma * 2) * Math.sin(v.z * k * 2.3 + forma * 3);
  for (let i = 0; i < posicao.count; i++) {
    v.fromBufferAttribute(posicao, i).normalize();
    const faces = eixos.map((e, j) => (.70 + .26 * Math.abs(Math.sin(j * 7.7 + forma))) / Math.max(v.dot(e), .05));
    v.multiplyScalar(Math.min(1.25, ...faces) + onda(2) * .10 + onda(6) * .035 + onda(15) * .014);
    posicao.setXYZ(i, v.x, v.y * .78, v.z * .88);
  }
  g.computeVertexNormals();
  return g;
}

// Gelo solto em volta do ponto em que a câmera cruza o plano dos anéis.
export function montaGelo(grupo, direcaoSol) {
  const sol = { value: direcaoSol }, n = leve ? 7000 : 30000, posicao = new Float32Array(n * 3), dado = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = 2 * Math.PI * sorteio(), r = 76 + sorteio() * 58;
    posicao.set([Math.cos(a) * r, sorteioNormal() * (i % 5 ? .35 : 1.4), Math.sin(a) * r], i * 3);
    dado.set([.014 + sorteio() ** 7 * .11, sorteio(), sorteio()], i * 3);
  }
  const poeira = new T.Points(geometria({ position: [posicao, 3], dado: [dado, 3] }), material(S.verticePoeira, S.corPoeira, { tempo, escala, sol }, SOBREPOE));
  poeira.renderOrder = 5;
  poeira.frustumCulled = false;
  grupo.add(poeira);

  const pedra = material(S.verticeRocha, S.corRocha, { sol }), matriz = new T.Matrix4(), giro = new T.Quaternion(), quantas = leve ? 120 : 420;
  for (const forma of [1.7, 3.4, 5.1]) {
    const pedras = new T.InstancedMesh(rocha(forma), pedra, quantas);
    for (let i = 0; i < quantas; i++) {
      const lado = .035 + sorteio() ** 5 * .55, a = 2 * Math.PI * sorteio(), r = 78 + sorteio() * 54;
      giro.setFromEuler(new T.Euler(sorteio() * 6, sorteio() * 6, sorteio() * 6));
      pedras.setMatrixAt(i, matriz.compose(vetor(Math.cos(a) * r, sorteioNormal() * .9, Math.sin(a) * r), giro, vetor(lado, lado, lado)));
    }
    pedras.frustumCulled = false;
    grupo.add(pedras);
  }
}
