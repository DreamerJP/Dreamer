import { Raycaster, Sphere, Vector2 } from 'three';
import { aproxima, camera, cena, limita, medida, semMovimento, suaviza, tela, tempo } from './ambiente.js';
import { medeAneis } from './aneis.js';
import { atualizaCeu, medeCeu, montaCeu } from './ceu.js';
import { alternaCodigo, densidade, desenha, final, gl, medeImagem, precisaAliviar } from './imagem.js';
import { PRIMEIRA, RAIO, atualizaPlanetas, carregaProximos, medePlanetas, planetas } from './planetas.js';
import { avanca, cortando, linkDaParada, medeRolagem, mostraTextos, viagem } from './rolagem.js';
import { acertaNome, areaDoNome, atualizaTerra, escondeTerra, montaTerra } from './terra.js';
import { atualizaTrajeto } from './trajeto.js';
import { atualizaVideo } from './video.js';

const corpo = document.body, raio = new Raycaster(), esfera = new Sphere();
const mira = new Vector2(), balanco = new Vector2();
let inicio = 0, anterior = 0, sobre = null, saida = null;

function mede(forca) {
  const largura = tela.clientWidth, altura = tela.clientHeight;
  if (forca || largura !== medida.largura || altura !== medida.altura) {
    Object.assign(medida, { largura, altura, emPe: altura >= largura });
    camera.aspect = largura / altura;
    medeImagem();
    medeCeu(densidade);
    medeAneis(densidade);
    medePlanetas();
  }
  medeRolagem();
}

const aponta = ({ clientX, clientY }) => {
  mira.set(clientX / medida.largura * 2 - 1, 1 - clientY / medida.altura * 2);
  raio.setFromCamera(mira, camera);
};
const planetaNaMira = () => {
  const { s, veu } = viagem, p = planetas[Math.round(s) - PRIMEIRA];
  if (!p?.pronto || veu > .3 || Math.abs(s - Math.round(s)) > .16) return null;
  return raio.ray.intersectsSphere(esfera.set(p.centro, RAIO)) ? p : null;
};
const nomeNaMira = () => viagem.s < .2 && acertaNome(raio);

// Interferência no nome: pulsos curtos e irregulares, ou enquanto o mouse entra nele.
const falha = { ate: 0, proxima: 0, dentro: false, valor: 0 };
function interfere(agora) {
  if (semMovimento) return 0;
  if (agora > falha.proxima) {
    falha.ate = agora + 380 + Math.random() * 420;
    falha.proxima = agora + 5000 + Math.random() * 5000;
  }
  falha.valor += ((agora < falha.ate ? .40 + .50 * Math.random() : 0) - falha.valor) * .45;
  return falha.valor < .02 ? 0 : falha.valor;
}

function entra(endereco, planeta) {
  if (saida) return;
  if (semMovimento) { location.href = endereco; return; }
  saida = { endereco, planeta, desde: performance.now(), feita: false };
  corpo.classList.add('saindo');
}

function quadro(agora) {
  requestAnimationFrame(quadro);
  const dt = Math.min((agora - anterior) / 1000, .05), aberta = semMovimento ? 99 : (agora - inicio) / 1000;
  anterior = agora;
  tempo.value = agora / 1000;
  avanca(dt, agora);
  carregaProximos(viagem.alvo, gl);

  const { s, veu } = viagem, naTerra = s < 1, f = s % 1;
  let vel = 0, mergulho = 0, escuro, ceu;
  if (!semMovimento && !naTerra) vel = s < 2 ? suaviza(1.48, 1.62, s) * (1 - suaviza(1.70, 1.92, s)) : Math.sin(Math.PI * f) ** 2 * suaviza(.12, .3, f) * suaviza(.12, .3, 1 - f);
  const tremor = s < .5 ? interfere(agora) : 0;

  if (naTerra) ceu = atualizaTerra(s, 1 - (1 - limita(aberta / 5.5)) ** 3, tremor);
  else {
    escondeTerra();
    ceu = atualizaTrajeto(s, vel);
  }
  if (saida) {
    const passou = agora - saida.desde;
    mergulho = suaviza(0, 1100, passou);
    escuro = suaviza(650, 1150, passou);
    camera.position.lerp(saida.planeta.centro, mergulho ** 2 * .5);
    camera.fov += mergulho * 22;
    if (passou > 1180 && !saida.feita) { saida.feita = true; location.href = saida.endereco; }
  } else escuro = Math.max(veu, 1 - suaviza(0, .5, aberta), suaviza(.46, .80, s) * (1 - suaviza(1.28, 1.54, s)));

  balanco.set(aproxima(balanco.x, mira.x, dt, 2.5), aproxima(balanco.y, mira.y, dt, 2.5));
  if (!semMovimento) {
    const livre = 1 - vel * .7;
    camera.rotateY(-balanco.x * .016 * livre);
    camera.rotateX(balanco.y * .010 * livre + Math.sin(tempo.value * .17) * .0012);
    camera.rotateZ(Math.sin(tempo.value * .21) * .0022);
  }
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  if (s >= .5) final.foco.value.set(-9, -9, 1, 1);
  else if (tremor || final.codigo.value) areaDoNome(final.foco.value);
  atualizaCeu(dt, vel, ceu);
  atualizaPlanetas(dt, s, sobre);
  atualizaVideo(dt, s, saida || cortando());
  mostraTextos(suaviza(0, .5, aberta));
  desenha(dt, { vel: Math.max(vel, mergulho) * .8, escuro, falha: tremor });
  if (aberta > 6 && precisaAliviar(dt)) mede(true);
}

addEventListener('resize', () => mede());
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  const livre = !e.target.closest('a, button');
  aponta(e);
  sobre = livre && !saida ? planetaNaMira() : null;
  corpo.classList.toggle('mirando', !!sobre);
  const noNome = livre && nomeNaMira();
  if (noNome && !falha.dentro) falha.ate = Math.max(falha.ate, performance.now() + 550);
  falha.dentro = noNome;
});
document.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  const link = e.target.closest('a, button');
  if (link) {
    const p = planetas[link.dataset.planeta];
    if (!p?.pronto || Math.abs(viagem.s - p.i - PRIMEIRA) > .3) return;
    e.preventDefault();
    entra(link.href, p);
    return;
  }
  aponta(e);
  const p = planetaNaMira();
  if (p) entra(linkDaParada(p.i + PRIMEIRA).href, p);
});
addEventListener('pageshow', e => {
  if (!e.persisted) return;
  saida = null;
  corpo.classList.remove('saindo');
});

// Código Konami no teclado; no toque, segurar o nome por 1,5 s.
const SEQUENCIA = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'], SEGURAR = 1500;
const dispara = () => {
  alternaCodigo();
  falha.ate = performance.now() + 900;
  navigator.vibrate?.([80, 40, 80]);
};
let acertos = 0, toque = null;
addEventListener('keydown', e => {
  const tecla = e.key.toLowerCase();
  acertos = tecla === SEQUENCIA[acertos] ? acertos + 1 : tecla === 'arrowup' ? acertos === 2 ? 2 : 1 : 0;
  if (acertos === SEQUENCIA.length) { acertos = 0; dispara(); }
});
const solta = () => { clearTimeout(toque?.espera); toque = null; };
addEventListener('touchstart', e => {
  solta();
  const [dedo] = e.touches;
  if (e.touches.length > 1 || e.target.closest('a, button')) return;
  aponta(dedo);
  if (!nomeNaMira()) return;
  falha.ate = performance.now() + SEGURAR;
  toque = { x: dedo.clientX, y: dedo.clientY, espera: setTimeout(dispara, SEGURAR) };
}, { passive: true });
addEventListener('touchmove', e => {
  if (toque && Math.hypot(e.touches[0].clientX - toque.x, e.touches[0].clientY - toque.y) > 10) solta();
}, { passive: true });
addEventListener('touchend', solta);
addEventListener('touchcancel', solta);
addEventListener('contextmenu', e => { if (toque) e.preventDefault(); });

// A placa de vídeo pode ser tomada pelo sistema; sem devolução em 4 s, a página segue sem a cena.
let espera = 0;
tela.addEventListener('webglcontextlost', () => { espera = setTimeout(semCena, 4000); });
tela.addEventListener('webglcontextrestored', () => clearTimeout(espera));

mede(true);
await Promise.all([montaCeu(), montaTerra()]);
await gl.compileAsync(cena, camera);
// Desenha tudo uma vez com a tela ainda coberta: a estreia de cada material trava o quadro em que acontece.
atualizaTrajeto(PRIMEIRA, 0);
camera.updateProjectionMatrix();
for (const p of planetas) p.grupo.visible = true;
desenha(0, { vel: 0, escuro: 1, falha: 0 });
inicio = anterior = performance.now();
viagem.s = viagem.alvo;
falha.proxima = inicio + 5200;
corpo.classList.add('pronta');
requestAnimationFrame(quadro);
