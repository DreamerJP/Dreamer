import * as T from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { abreLuz, ALEM, APAGAO, FIM, FIM_DA_MUDANCA, PASTA, PERCURSO, QUARTO, ULTIMO, aproxima, assaEscamas, camera, cena, frenteEm, gl, leve, limita, material, opcao, respira, semMovimento, suaviza, tela, u } from './base.js';
import { desenha, ensaia, espelho, final, medeImagem } from './imagem.js';
import { uFresta, uLanterna } from './fresta.js';
import { apagaEscrita, carregaFontes, escrevePagina, escreveVerso } from './letreiro.js';
import { adiantaObjetos, espelhoEmbacado, montaObjetos } from './objetos.js';
import { andaPagina, avisaRapido, disponivel, estado, medeCorda, montaPagina, toque, tudoLido } from './pagina.js';
import { ATE, DE, PORTAS, PORTAS_FUNDO, TRECHOS, VENTILADOR, montaParede, montaPisoETeto } from './parede.js';
import { ARANDELAS, FIXOS, abreModelos, adiantaMoveis, completaPecas, montaPecas, montaQuarto } from './pecas.js';
import { montaPorta } from './porta.js';
import { montaParticulas, mostraParticulas, particulas } from './particulas.js';
import { andaSom, faixaDeTeste, retoma, busca } from './som.js';
import { comInteiras, soLimpo, voltaInteiras } from './superficie.js';

const corpo = document.body, INICIO = innerWidth < innerHeight ? 0 : PERCURSO[0];
let densidade = Math.min(devicePixelRatio, leve ? 1.25 : 1.5);

function facho() {
  const c = Object.assign(document.createElement('canvas'), { width: 512, height: 512 }), x = c.getContext('2d'), g = x.createRadialGradient(256, 256, 0, 256, 256, 250);
  [[0, '#fff'], [.10, '#fdfdfd'], [.24, '#b9b9b9'], [.36, '#7d7d7d'], [.46, '#6e6e6e'], [.54, '#474747'], [.72, '#1d1d1d'], [.88, '#0a0a0a'], [1, '#000']].forEach(([p, k]) => g.addColorStop(p, k));
  x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  x.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(${i % 2 ? '255,255,255' : '120,120,120'},.07)`; x.lineWidth = 2 + i % 5; x.beginPath(); x.ellipse(256 + i % 7 - 3, 256 + i % 5 - 2, 14 + i * 8.6, 14 + i * 8.3, i, 0, 7); x.stroke(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t;
}

const sombra = (l, lado, perto, longe, vies, raio = 1) => { l.castShadow = true; l.shadow.mapSize.set(lado, lado); l.shadow.camera.near = perto; l.shadow.camera.far = longe; l.shadow.bias = vies; l.shadow.normalBias = .006; l.shadow.radius = raio; return l; };
const lampadaLuz = sombra(new T.PointLight(0xffc27a, 0, 0, 2), leve ? 512 : 1024, .04, 9, -.002, 3);
const lanterna = sombra(new T.SpotLight(0xffe6c6, 0, 0, .165, .3, 2), leve ? 1024 : 2048, 2, 16, -.00035, 2);
lanterna.map = facho();
// Luz de trás: luar pelo quarto da porta dupla; mais adiante, o clarão vermelho por trás do ventilador.
const fundo = sombra(new T.SpotLight(0x7f9cc4, 0, 0, .6, .8, 2), 512, .3, 6, -.001, 3);
cena.add(lampadaLuz, lanterna, lanterna.target, fundo, fundo.target);

// Luz apagada também custa em cada ponto da tela; cada fase só mantém as que usa.
function escolheLuzes(ruina) { lampadaLuz.visible = lanterna.visible = fundo.visible = ruina; }
let qualArandela = -1, qualFundo = -1;
function levaLuzes(x) {
  const a = x > (ARANDELAS[0] + ARANDELAS[1]) / 2 ? 1 : 0, f = x > 5.6 ? 1 : 0;
  if (a !== qualArandela) { qualArandela = a; lampadaLuz.position.set(ARANDELAS[a], 2.40, .17); u.uPosLampada.value.copy(lampadaLuz.position); lampadaLuz.shadow.needsUpdate = true; }
  if (f !== qualFundo) {
    qualFundo = f; fundo.color.set(f ? 0xff5a26 : 0x7f9cc4); fundo.angle = f ? .75 : .6; fundo.shadow.needsUpdate = true;
    if (f) { fundo.position.set(VENTILADOR.x - .25, 2.25, -1.05); fundo.target.position.set(VENTILADOR.x + .1, .55, 1.4); } else { fundo.position.set(1.4, 2.7, -3.3); fundo.target.position.set(-.5, .3, -1.6); }
  }
}
const LUMINARIAS = 1.6, ARANDELA = 9.5, FRESTA = 4.8;
let pecas, objetos = [], piso, inicio = null, assentou = false, anterior = 0, comeco = 0;
const mira = new T.Vector2(.1, .1), olhar = new T.Vector2(.1, .1), raio = new T.Raycaster(), planoMira = new T.Plane(new T.Vector3(0, 0, 1), -.1), ponto = new T.Vector3(), alvo = new T.Vector3(0, 1.3, 0);
let destino = 0, lugar = 0, passo = 0, ritmo = 4.2, porta = 0, trocou = false, viagem = null;
const ESPERA = .35, LONGE = 8.5, OLHO = 1.5, MEIO = 1.35, limites = [0, 0];
let meia = 3, foco = 0, focado = null, alem, trancada, revelado = false, clareia = 0;

// Anda em velocidade constante, com arranque e freada curtos; a roda só diz até onde ir.
const ARRANQUE = 16, FREIO = 10;
function caminha(dt) {
  const falta = destino - lugar, quer = Math.sign(falta) * Math.min(ritmo, Math.sqrt(2 * FREIO * Math.abs(falta)));
  passo += limita(quer - passo, -ARRANQUE * dt, ARRANQUE * dt);
  if (Math.abs(falta) < .002 && Math.abs(passo) < .15) { lugar = destino; passo = 0; if (viagem) { const v = viagem; viagem = null; v(); } } else lugar += passo * dt;
}
// O destino nunca fica muito à frente, para a cena parar logo que a roda para.
function empurra(metros) {
  if (estado.aberto) return;
  viagem = null; ritmo = 4.2;
  if (metros * (destino - lugar) < 0) destino = lugar;
  destino = limita(limita(destino + metros, lugar - 1.6, lugar + 1.6), ...limites);
}
function vaiAte(o, chegou) {
  const x = limita(o.meio.x - INICIO, ...limites); ritmo = Math.max(4.2, Math.abs(x - lugar) / 2.6); destino = x; viagem = chegou ?? null;
}

/* Câmera nivelada com o quadro deslocado, como lente de arquitetura: as portas ficam a prumo em qualquer ponto.
   Para ler, o quadro é ampliado e deslocado sobre o objeto, sem girar nem mover a câmera. */
const naTela = new T.Vector3();
function projeta() {
  camera.updateProjectionMatrix(); const e = camera.projectionMatrix.elements; e[9] = (MEIO - OLHO) * e[5] / LONGE;
  if (foco > 0 && focado) {
    const k = suaviza(0, 1, foco), perto = camera.aspect < 1 ? focado.emPe ?? 1.15 + (focado.zoom - 1) * .62 : focado.zoom, s = 1 + (perto - 1) * k; naTela.copy(focado.meio).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
    const { centro } = focado, tx = k * ((centro || camera.aspect < 1 ? 0 : -.46) - s * naTela.x), ty = k * ((centro ? .08 : camera.aspect < 1 ? .52 : .02) - s * naTela.y);
    for (let c = 0; c < 16; c += 4) { e[c] = s * e[c] + tx * e[c + 3]; e[c + 1] = s * e[c + 1] + ty * e[c + 3]; }
  }
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(); u.uLente.value = e[5] / 2;
}
const paraTela = (x, y) => { naTela.set(x, y, .1).project(camera); return [(naTela.x + 1) / 2 * innerWidth, (1 - naTela.y) / 2 * innerHeight]; };

function mede() {
  const w = innerWidth, h = innerHeight, alto = w < h ? 4.1 : 3.7;
  camera.aspect = w / h; camera.fov = 2 * Math.atan(alto / 2 / LONGE) * 180 / Math.PI; meia = alto * camera.aspect / 2;
  limites[0] = Math.max(DE + Math.min(meia, 6), -2.6) - INICIO; limitaDireita(); projeta();
  destino = limita(destino, ...limites); lugar = limita(lugar, ...limites);
  medeImagem(w, h, densidade); medeCorda();
}
// O trecho seguinte só existe em ruína: o corredor se abre para a direita conforme a mudança o alcança.
function limitaDireita() {
  const intacto = ATE - Math.min(meia, 7) - INICIO, tudo = (revelado ? Math.min(ULTIMO, ALEM - meia) : Math.min(PERCURSO[1], FIM - meia)) - INICIO, frente = u.uFase.value === 2 ? 1e9 : u.uFrente.value;
  limites[1] = frente > Math.abs(ATE - u.uOrigem.value.x) + 2 ? tudo : Math.max(intacto, 0);
}

function entra(x, y) {
  if (inicio !== null || !corpo.classList.contains('pronta')) return;
  mira.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2);
  raio.setFromCamera(mira, camera);
  if (!raio.ray.intersectPlane(new T.Plane(new T.Vector3(0, 0, 1), 0), ponto)) return;
  u.uOrigem.value.set(ponto.x, limita(ponto.y, .15, 3), 0);
  mostraParticulas(true);
  inicio = performance.now(); corpo.classList.add('dentro'); retoma();
}

// Quedas de energia: [instante, nível, duração da passagem]. As luminárias falham primeiro e a arandela, sozinha, sobrecarrega e queima no APAGAO.
// Os intervalos são irregulares de propósito e nunca há mais de três clarões por segundo.
const ESCURO = .85, QUEDAS = semMovimento ? { luminarias: [[.4, 0, 2.2]], arandela: [[2.4, 0, 1.6]], lanterna: [[0, 1, .8]] } : {
  luminarias: [[.42, .70, .02], [.50, 1, .12], [1.18, .10, .015], [1.33, .82, .03], [1.40, .45, .05], [1.52, .80, .30], [2.22, .04, .015], [2.52, 1.2, .02], [2.58, .16, .10], [2.78, .07, .05], [2.95, 0, .45]],
  arandela: [[1.18, .80, .03], [1.33, 1, .15], [2.22, .55, .04], [2.52, .85, .20], [2.95, 1.75, .85], [3.86, .25, .03], [3.93, .5, .03], [3.97, .015, .13]],
  lanterna: [[0, .45, .02], [.06, 0, .05], [.42, .22, .02], [.50, .05, .06], [.72, 1, .16]]
};
const nivel = (quedas, de, q) => quedas.reduce((v, [t, ate, dura]) => q < t ? v : v + (ate - v) * suaviza(t, t + dura, q), de);
function pisca(t) { const a = Math.sin(t * 1.7) * Math.sin(t * 2.9 + 1.3), b = Math.sin(t * 31) * Math.sin(t * 17.3); return a > .62 ? .35 + .3 * b : a < -.86 ? .12 : .9 + .08 * b; }

function atualiza(t, dt) {
  u.uTempo.value = t;
  const parado = opcao('t');
  const q = parado !== null ? parado : inicio === null ? -1 : (performance.now() - inicio) / 1000 - ESPERA, mudando = q >= -ESPERA && inicio !== null;
  u.uAgora.value = q;
  u.uFrente.value = mudando ? frenteEm(Math.max(q, 0)) : -9;
  u.uFase.value = !mudando ? 0 : q > FIM_DA_MUDANCA ? 2 : 1;
  escolheLuzes(mudando && q > APAGAO + .15);
  if (u.uFase.value === 2 && !assentou) { assentou = true; mostraParticulas(false); lampadaLuz.shadow.needsUpdate = true; }
  // Os objetos da ruína entram enquanto a luz está toda apagada.
  if (mudando && q > APAGAO + .15 && !trocou) { trocou = true; pecas.depois.forEach(o => { o.visible = true; }); lampadaLuz.shadow.needsUpdate = fundo.shadow.needsUpdate = true; }
  for (const o of objetos) o.raiz.visible = trocou && disponivel(o.f);
  if (!revelado && trocou && !estado.aberto && tudoLido()) { revelado = true; alem.revela(); }
  limitaDireita();

  const apagado = mudando && q > APAGAO && q < APAGAO + ESCURO, depois = mudando && q >= APAGAO + ESCURO, ruina = mudando ? suaviza(APAGAO + .5, APAGAO + 2.6, q) : 0;
  const falha = !mudando || depois ? 1 : apagado ? 0 : nivel(QUEDAS.luminarias, 1, q);
  // No apagão nada tem luz própria: o fundo, o ambiente e o abajur só voltam depois da lanterna.
  const volta = depois ? suaviza(APAGAO + ESCURO + .7, APAGAO + ESCURO + 2, q) : 0; u.uAcesa.value = depois ? suaviza(APAGAO + ESCURO + 1.5, APAGAO + ESCURO + 1.75, q) : 0;
  final.canto.value = lampadaLuz.visible ? .9 : .3;
  const luzL = depois ? (semMovimento ? .9 : pisca(t)) * .7 * suaviza(APAGAO + 1.9, APAGAO + 3.2, q) : apagado ? .015 * (1 - suaviza(APAGAO, APAGAO + .5, q)) : mudando ? nivel(QUEDAS.arandela, 1, q) : 1;
  cena.environmentIntensity = lampadaLuz.visible ? .045 * (.05 + .95 * volta) : .012 * (.15 + .60 * falha + .25 * Math.min(luzL, 1));
  if (lampadaLuz.visible) u.uAssada.value.set(0, 0); else u.uAssada.value.set(LUMINARIAS * falha, ARANDELA * luzL);
  u.uLampada.value = luzL; lampadaLuz.intensity = 3 * luzL * (1 - ruina * .55);
  lampadaLuz.color.setRGB(1, .62 - .10 * ruina, .32 - .13 * ruina);
  const acende = depois ? nivel(QUEDAS.lanterna, 0, q - APAGAO - ESCURO) : 0;
  lanterna.intensity = 1250 * acende; fundo.intensity = volta * (qualFundo ? 26 : 7);
  final.ruinaG.value = depois ? 1 : 0; final.exposicao.value = 1 + .2 * ruina; particulas.uCinza.value = ruina;

  caminha(dt);
  if (estado.aberto) focado = estado.aberto;
  foco = limita(foco + (estado.aberto ? 1 : -1) * dt / (semMovimento ? .01 : 1.15));
  camera.position.set(INICIO + lugar, OLHO, LONGE); camera.rotation.set(0, 0, 0); camera.updateMatrixWorld(); projeta();
  const x = camera.position.x; levaLuzes(x);

  olhar.x = aproxima(olhar.x, mira.x, dt, 9); olhar.y = aproxima(olhar.y, mira.y, dt, 9);
  if (estado.aberto) { ponto.set(estado.aberto.meio.x, estado.aberto.meio.y, .1); alvo.lerp(ponto, 1 - Math.exp(-5 * dt)); }
  else if (foco === 0) { raio.setFromCamera(olhar, camera); if (raio.ray.intersectPlane(planoMira, ponto)) alvo.copy(ponto); }
  // Quase na altura do olho, a sombra do que está no chão fica escondida atrás de quem a faz: para ler ali, a lanterna desce e vem de lado.
  const baixa = focado?.centro ? suaviza(0, 1, foco) : 0; lanterna.position.set(x + .75 + 1.45 * baixa, OLHO - .45 - .5 * baixa, LONGE - .4); uLanterna.value.set(...lanterna.position, baixa); lanterna.target.position.copy(alvo);
  const perto = 1 - limita(Math.abs(alvo.x + .2) / 1.1), abre = ruina * (.16 + .95 * suaviza(.1, .9, perto) * suaviza(9, 11, q));
  const era = porta; porta = aproxima(porta, abre, dt, 1.5);
  pecas.folhas[0].rotation.y = -porta * 1.15; pecas.folhas[1].rotation.y = ruina * .035;
  if (Math.abs(porta - era) > 1e-4 && x < 6) lampadaLuz.shadow.needsUpdate = fundo.shadow.needsUpdate = true;
  if (!semMovimento && pecas.helice) { pecas.helice.rotation.z -= dt * 1.15; if (qualFundo && Math.abs(x - VENTILADOR.x) < meia + 2) fundo.shadow.needsUpdate = true; }

  const vapor = objetos.find(o => o.f.id === 'espelho'); if (vapor) espelhoEmbacado.value = aproxima(espelhoEmbacado.value, Math.hypot(alvo.x - vapor.meio.x, alvo.y - vapor.meio.y) < .8 ? 1 : 0, dt, .9);
  andaSom(dt, { x, vai: INICIO + destino, meia, ocupado }, semMovimento);
  const achou = andaPagina(dt, { x, meia, alvo, ruina: mudando && q > APAGAO + 2, paraTela, fracao: limita((x - PERCURSO[0]) / (PERCURSO[1] - PERCURSO[0])) });
  let porPerto = achou;
  if (revelado) { const p = trancada.anda(dt, { x, meia, alvo, paraTela }); porPerto ??= p.perto; clareia = limita(clareia + dt / 3); uFresta.uLuzQuarto.value.y = FRESTA * suaviza(0, 1, clareia) * volta * p.forca; }
  // No toque não há ponteiro: solto o dedo, a lanterna procura o objeto mais próximo.
  if (toque && !dedo && porPerto && !estado.aberto) { naTela.copy(porPerto.meio).project(camera); mira.set(naTela.x, naTela.y); }

  particulas.mLuz.value.copy(lanterna.shadow.matrix); particulas.posL.value.copy(lanterna.position); particulas.corL.value.copy(lanterna.color).multiplyScalar(lanterna.intensity * .04);
  particulas.corLampada.value.copy(lampadaLuz.color).multiplyScalar(lampadaLuz.intensity * .05); particulas.cookie.value = lanterna.map;
  final.escuro.value = 1 - suaviza(0, .9, t - comeco);
}
let ocupado = [];

const imagem = () => desenha({ lanterna, lampada: lampadaLuz, escondidos: [piso] });
if (opcao('mede') !== null) {
  window.obj = { cena, lanterna, u, particulas, final, camera, fundo, estado, busca, porta: () => trancada.teste(), faixa: faixaDeTeste, escrevePagina, escreveVerso, apagaEscrita, objetos: () => objetos, vai: x => { destino = lugar = limita(x - INICIO, ...limites); }, onde: () => ({ x: INICIO + lugar, limites, foco }) };
  // Custo real por quadro: desenha sem esperar o monitor e força a placa a terminar.
  window.mede = (n = 200) => { const c = gl.getContext(), p = new Uint8Array(4), fim = () => { gl.setRenderTarget(null); c.readPixels(0, 0, 1, 1, c.RGBA, c.UNSIGNED_BYTE, p); }; for (let i = 0; i < 60; i++) imagem(); fim(); const t = performance.now(); for (let i = 0; i < n; i++) imagem(); fim(); return +((performance.now() - t) / n).toFixed(2); };
}
let medidos = 0, lentos = 0;
// Placa fraca: quando quase metade de 90 quadros passa de 21 ms, a resolução cai um degrau.
function alivia(dt) {
  medidos++; if (dt > .0215) lentos++;
  if (medidos < 90) return;
  if (lentos > 40 && densidade > .6) { densidade = Math.max(.6, densidade * .82); mede(); }
  medidos = lentos = 0;
}
function quadro(ms) {
  requestAnimationFrame(quadro);
  const dt = Math.min((ms - anterior) / 1000, .05); anterior = ms;
  if (corpo.classList.contains('dentro')) alivia(dt);
  atualiza(ms / 1000, dt); imagem();
}

addEventListener('resize', mede);
tela.addEventListener('webglcontextlost', () => avisa('A placa de vídeo interrompeu a cena. Recarregue a página.'));
let dedo = null;
addEventListener('pointermove', e => { if (opcao('mx') === null && e.pointerType !== 'touch') mira.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); });
addEventListener('wheel', e => empurra((e.deltaY + e.deltaX) * (e.deltaMode ? 33 : 1) * .0085), { passive: true });
const naCena = e => !estado.aberto && !e.target.closest?.('.lampada');
addEventListener('touchstart', e => { const [d] = e.touches; if (!naCena(e) || e.touches.length > 1) return; dedo = { x: d.clientX }; mira.set(d.clientX / innerWidth * 2 - 1, 1 - d.clientY / innerHeight * 2); }, { passive: true });
function arrasta(x) { if (!estado.aberto) { viagem = null; ritmo = 6; destino = limita(destino - (x - dedo.x) * 4.1 / innerHeight * 1.35, ...limites); } dedo.x = x; }
addEventListener('touchmove', e => { if (dedo) arrasta(e.touches[0].clientX); }, { passive: true });
for (const ev of ['touchend', 'touchcancel']) addEventListener(ev, () => { dedo = null; }, { passive: true });

// Os objetos andam com a cena e podem continuar sob o ponteiro ao soltar: depois de um arrasto, o clique é descartado.
const FOLGA = 5;
let arrastou = false;
const solta = () => { dedo = null; corpo.classList.remove('arrastando'); };
addEventListener('pointerdown', e => {
  arrastou = false;
  if (e.pointerType === 'mouse' && e.button === 0 && inicio !== null && naCena(e) && !e.target.closest?.('button:not(.objeto)')) dedo = { x: e.clientX };
});
addEventListener('pointermove', e => {
  if (!dedo || e.pointerType !== 'mouse') return;
  if (!(e.buttons & 1)) return solta();
  if (!arrastou) { if (Math.abs(e.clientX - dedo.x) < FOLGA) return; arrastou = true; corpo.classList.add('arrastando'); dedo.x = e.clientX; }
  arrasta(e.clientX);
});
for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, e => { if (e.pointerType === 'mouse') solta(); });
// Clique vindo do teclado tem detail 0 e nunca é resto de arrasto.
addEventListener('click', e => { if (arrastou && e.detail) { e.preventDefault(); e.stopPropagation(); } arrastou = false; }, true);
document.querySelector('.convite').addEventListener('click', e => { e.stopPropagation(); entra(e.detail ? e.clientX : innerWidth / 2, e.detail ? e.clientY : innerHeight / 2); });
addEventListener('click', e => { if (!e.target.closest?.('button')) entra(e.clientX, e.clientY); });
addEventListener('keydown', e => {
  if (inicio === null || estado.aberto || e.ctrlKey || e.altKey || e.metaKey) return;
  const m = { ArrowRight: 1.2, ArrowDown: 1.2, ArrowLeft: -1.2, ArrowUp: -1.2, PageDown: 1.6, PageUp: -1.6 }[e.key];
  if (m) { e.preventDefault(); empurra(m); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); viagem = null; destino = e.key === 'Home' ? Math.max(0, limites[0]) : limites[1]; ritmo = Math.max(4.2, Math.abs(destino - lugar) / 3); }
});

if (toque) { document.querySelector('.convite').textContent = 'toque para entrar'; document.querySelector('.dica').textContent = 'arraste para percorrer'; }
async function abreTextos() {
  const r = await fetch(new URL('./fragmentos.json', import.meta.url)); if (!r.ok) throw new Error(`erro ${r.status}`);
  return ((await r.json()).fragmentos ?? []).sort((a, b) => a.at - b.at);
}
try {
  const nomes = { liso: 'painted_plaster_wall', peel: 'peeling_painted_wall', reboco: 'damaged_plaster', mofo: 'worn_mossy_plasterwall', piso: 'concrete_floor_worn_001', pisoRuim: 'concrete_floor_damaged_01', ferro: 'rusty_metal_04', ferrugem: 'rust_coarse_01', lenho: 'wood_peeling_paint_weathered' };
  const m = Object.fromEntries(Object.entries(nomes).map(([k, nome]) => [k, material(nome)]));
  // Primeiro só o que a porta fechada mostra; o resto do corredor chega e é montado com ela já na tela.
  const [ceu] = await Promise.all([new HDRLoader().loadAsync(`${PASTA}ambiente.hdr`), abreModelos(['industrial_caged_sconce']), abreLuz(), m.liso.abre(), m.piso.abre(), m.lenho.abre('n')]);
  const chegada = Promise.all([abreTextos().catch(e => { console.error(e); avisaRapido('Os textos não carregaram. O corredor abre sem eles; recarregue a página para tentar de novo.'); return []; }).then(async t => { await adiantaObjetos(t).catch(() => {}); return t; }), Promise.all(Object.values(m).map(x => x.abre())), adiantaMoveis(), carregaFontes()]);
  chegada.catch(() => {});
  ceu.mapping = T.EquirectangularReflectionMapping;
  cena.environment = new T.PMREMGenerator(gl).fromEquirectangular(ceu).texture; ceu.dispose();
  const paredes = [montaParede(m, 0)]; piso = montaPisoETeto(m, espelho); pecas = await montaPecas(m);
  soLimpo(cena.children);
  mede(); camera.position.set(INICIO, OLHO, LONGE); camera.updateMatrixWorld(); escolheLuzes(false); await gl.compileAsync(cena, camera);
  anterior = performance.now(); comeco = anterior / 1000; corpo.classList.add('visivel'); requestAnimationFrame(quadro);

  // Os materiais da ruína não dependem das imagens: a placa os prepara enquanto elas são baixadas.
  const compila = () => comInteiras(() => { for (const r of [true, false]) { escolheLuzes(r); gl.compile(cena, camera); } });
  for (let i = 0; i < 3; i++) await respira();
  compila();

  const [textos, novas] = await chegada;
  for (const t of novas.flat()) { gl.initTexture(t); await respira(); }
  assaEscamas(); await respira();
  for (const k of TRECHOS.keys()) { if (k) paredes.push(montaParede(m, k)); paredes[k].assa(); await respira(); }
  await completaPecas(pecas, m); await respira();
  objetos = await montaObjetos(textos, m, pecas.modelo); await respira();
  montaParticulas(m); mostraParticulas(false); alem = montaQuarto(pecas); await respira();
  montaPagina(objetos, vaiAte); trancada = montaPorta(alem, vaiAte);
  ocupado = [...FIXOS, [VENTILADOR.x - VENTILADOR.m - .1, VENTILADOR.x + VENTILADOR.m + .1, VENTILADOR.de - .1, VENTILADOR.h + .1], ...[...PORTAS, ...PORTAS_FUNDO, QUARTO].map(p => [p.x - p.m - .12, p.x + p.m + .12, 0, p.h + (p === QUARTO ? .3 : .12)]),
    ...objetos.map(({ alcance: { min, max } }) => [min.x - .06, max.x + .06, min.y - .06, max.y + .06])];
  for (const l of [lampadaLuz, fundo]) l.shadow.autoUpdate = false;
  // Prepara as três fases e o corredor inteiro fora da tela, um pedaço por quadro: a estreia de cada material trava o quadro em que acontece.
  compila();
  while (!gl.info.programs.every(p => p.isReady())) await respira();
  const mostra = v => { for (const o of [alem.quarto, ...pecas.depois, ...objetos.map(o => o.raiz)]) o.visible = v; mostraParticulas(v); };
  const prepara = async (x, fase, ruina) => {
    comInteiras(() => {
      mostra(true); u.uFase.value = fase; escolheLuzes(ruina);
      camera.position.set(x, OLHO, LONGE); camera.updateMatrixWorld(); lanterna.position.set(x + .7, 1, 8); lanterna.target.position.set(x, 1.3, 0); levaLuzes(x); for (const l of [lampadaLuz, fundo]) l.shadow.needsUpdate = true;
      ensaia([piso]); mostra(false);
    });
    await respira();
  };
  for (let x = ULTIMO; x > 0; x -= Math.max(meia * 1.6, 2.5)) await prepara(x, 2, true);
  for (const [fase, r] of [[2, true], [1, true], [1, false], [0, false]]) await prepara(0, fase, r);
  voltaInteiras();
  for (const l of [lampadaLuz, fundo]) l.shadow.needsUpdate = true;
  if (opcao('t') !== null) { u.uFase.value = 2; u.uOrigem.value.set(0, 1.1, 0); mostraParticulas(true); inicio = 0; corpo.classList.add('dentro'); comeco = -9; atualiza(0, 0); }
  if (opcao('x') !== null) destino = lugar = limita(opcao('x') - INICIO, ...limites);
  if (opcao('mx') !== null) { mira.set(opcao('mx'), opcao('my') ?? 0); olhar.copy(mira); }
  corpo.classList.add('pronta'); window.abriu = Math.round(performance.now());
} catch (erro) {
  console.error(erro);
  const arquivo = /[\w-]+\.(?:glb|hdr|avif)/.exec(erro.message ?? erro.target?.src ?? '')?.[0];
  avisa(arquivo ? `O arquivo ${arquivo}, que faz parte da cena, não carregou. Verifique a conexão e recarregue a página.` : `A cena parou por um erro ao abrir: ${erro.message}`);
}
