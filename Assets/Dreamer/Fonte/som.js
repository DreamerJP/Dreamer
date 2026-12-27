import { limita } from './base.js';
import { andaEscrita, apagaEscrita, diagrama, escrevePagina, escreveVerso, folhaLivre } from './letreiro.js';

/* Faixas em ciclo. "inicio" pula a introdução sem tocar no arquivo: os tempos da letra continuam absolutos. "ganho" iguala o volume de uma gravação mais alta que as outras. */
const PASTA = new URL('./audio/', import.meta.url).href, VOLUME = .5, ENTRADA = 1600, RECUO = .6, RESPIRO = 3;
const FAIXAS = [
  { arquivo: 'Letter - From the Lost Days.mp3', letra: 'Letter - From the Lost Days.json', traducao: 'Letter - From the Lost Days.pt.json', inicio: 22 },
  { arquivo: 'Rain of Brass Petals - Three Voices Edit.mp3', letra: 'Rain of Brass Petals - Three Voices Edit.json', traducao: 'Rain of Brass Petals - Three Voices Edit.pt.json', inicio: 52 },
  { arquivo: 'I Want Love (Studio Mix).mp3', letra: 'I Want Love (Studio Mix).json', traducao: 'I Want Love (Studio Mix).pt.json', ganho: .7 }
];
const endereco = nome => PASTA + encodeURIComponent(nome);

let faixa = null, indice = 0, carregada = '', tocando = false, recolhido = false, pulso = 0, quebrou = false, suspensa = false, abafada = false, segurada = false;
let blocos = [], tema = '', bloco = -1, verso = -1, pagina = null, pedido = 0, parado = 0;
export const som = { quer: true, traduzido: true, aoMudar() {}, aoFalhar() {}, aviso() {} };
export const temTraducao = () => !!FAIXAS[indice].traducao;
export const estaTocando = () => tocando;

async function abreLetra() {
  const meu = ++pedido, { letra, traducao } = FAIXAS[indice], nome = som.traduzido && traducao ? traducao : letra;
  if (!nome) { blocos = []; bloco = verso = -1; pagina = null; apagaEscrita(); return; }
  try {
    const r = await fetch(endereco(nome)); if (!r.ok) throw new Error(r.status);
    const d = await r.json(); if (meu !== pedido) return;
    tema = d.tema ?? ''; blocos = agrupa((d.linhas ?? []).slice().sort((a, b) => a.t - b.t));
  } catch (erro) { if (meu !== pedido) return; console.error(erro); blocos = []; som.aviso('A letra desta música não carregou. A música continua.'); }
  bloco = verso = -1; pagina = null; apagaEscrita();
}
// Estrofes são versos separados por mais de RESPIRO segundos de silêncio. "estrofe" num verso abre página nova sem essa pausa.
function agrupa(linhas) {
  const b = [];
  for (const l of linhas) { const p = b.at(-1)?.linhas.at(-1); if (p && l.t - (p.fim ?? p.t) <= RESPIRO) b.at(-1).linhas.push(l); else b.push({ linhas: [l] }); }
  return b.map(({ linhas }) => ({ linhas, t: linhas[0].t, fim: linhas.at(-1).fim ?? linhas.at(-1).t + 6, espelhado: linhas.some(l => l.reverso) }));
}

// Acima desta altura passam os canos e os fios.
const TETO = 2.74;
/* Procura parede livre à vista. "vista" traz o centro da tela, onde ela vai parar, a meia largura e os retângulos que cortariam a letra: portas, ventilador, arandelas e objetos.
   Quando nada livre cabe ao lado, a página estreita, encurta ou sobe para cima das portas. */
function ondeEscrever(versos, vista, espelhado) {
  const letra = espelhado ? 'carta' : tema, estreita = vista.meia < 1.5, corpo = (letra === 'vozes' ? .130 : .215) * (estreita ? .74 : 1), cheia = estreita ? vista.meia * 2 - .5 : espelhado ? 3.4 : 3.2;
  // Com o celular em pé, a porta e a arandela só deixam livre uma coluna: a letra diminui para caber nela. À direita desce o fio que marca o andamento da música.
  const tamanhos = [[1, 1], [.8, 1], [.64, 1], ...(estreita ? [[.46, .76], [.46, .64]] : [])], peso = estreita ? 90 : 30, borda = estreita ? .12 : .2, fio = estreita ? .13 : .25;
  let melhor = null, custo = 1e9;
  for (const [parte, reduz] of tamanhos) for (const linhas of [6, 3]) {
    const d = diagrama(versos, letra, cheia * parte, corpo * reduz, linhas), folga = Math.max(0, vista.meia - d.largura / 2 - borda);
    for (const y of [1.6, 1.75, 1.95, TETO - d.altura / 2]) for (let k = -16; k <= 16; k++) {
      const x = vista.vai + (k > 0 ? Math.max(0, folga - fio) : folga) * k / 16, [a, b, c, e] = [x - d.largura / 2 - .06, x + d.largura / 2 + .06, y - d.altura / 2, y + d.altura / 2];
      const cobre = vista.ocupado.reduce((s, o) => s + Math.max(0, Math.min(b, o[1]) - Math.max(a, o[0])) * Math.max(0, Math.min(e, o[3]) - Math.max(c, o[2])), (b - a) * Math.max(0, e - TETO));
      const n = cobre * peso + Math.abs(x - vista.vai) * .22 + (1 - parte) * 1.2 + (1 - reduz) * 1.5 + Math.abs(y - 1.7) * .9 + (linhas < 6 ? .5 : 0); if (n < custo) { custo = n; melhor = { ...d, tema: letra, x, y, corpo: corpo * reduz }; }
    }
  }
  return melhor;
}
function abrePagina(b, i, vista) {
  const outra = b.linhas.findIndex((l, k) => k > i && l.estrofe), lugar = ondeEscrever(b.linhas.slice(i, outra < 0 ? undefined : outra).map(l => l.texto), vista, b.espelhado);
  escrevePagina(lugar.blocos, { ...lugar, espelhado: b.espelhado });
  pagina = { de: i, ate: i + lugar.blocos.length, esq: lugar.x - lugar.largura / 2, dir: lugar.x + lugar.largura / 2 };
}
let vistaAtual = null;
function acompanha(dt) {
  if (!faixa || !vistaAtual || recolhido) return;
  const v = vistaAtual, t = faixa.currentTime, novo = blocos.findIndex(b => t >= b.t - .3 && t <= b.fim + 1.6);
  parado = Math.abs(v.vai - v.x) < .1 ? parado + dt : 0;
  if (novo !== bloco) { bloco = novo; verso = -1; pagina = null; if (novo < 0) apagaEscrita((blocos.find(b => b.t > t)?.t ?? Infinity) - t); }
  if (bloco < 0) return;
  const { linhas } = blocos[bloco], i = linhas.findLastIndex(l => l.t <= t + .12); if (i < 0) return;
  const l = linhas[i], fim = l.fim ?? linhas[i + 1]?.t ?? l.t + 3, cortada = pagina && (pagina.esq < v.vai - v.meia + .1 || pagina.dir > v.vai + v.meia - .1);
  const proximo = linhas[i + 1], ultima = l.palavras?.at(-1);
  if (pagina && proximo && i === verso && i === pagina.ate - 1) {
    const escrito = ultima ? Math.min(ultima[1], ultima[0] + 1) : l.t + Math.min((fim - l.t) * .82, 4.5);
    if (t > Math.min(Math.max(escrito + .1, proximo.t - .9), Math.max(ultima ? ultima[0] + .5 : escrito, proximo.t - .4))) apagaEscrita(proximo.t - t);
  }
  // Quem andou deixa a página para trás: ela recomeça inteira onde a pessoa parou, no verso que está sendo cantado.
  const abre = !pagina || i < pagina.de || i >= pagina.ate || cortada && (i !== verso || parado > .25 && fim - t > .8);
  if (i === verso && !abre || abre && !folhaLivre()) return;
  if (abre) abrePagina(blocos[bloco], i, v);
  verso = i; escreveVerso(i - pagina.de, Math.max(.7, Math.min((fim - l.t) * .82, 4.5) - Math.max(0, t - l.t)), l.palavras);
}

function esmaece(alvo, ms) {
  clearInterval(pulso); const de = faixa.volume, t0 = performance.now();
  pulso = setInterval(() => { const k = limita((performance.now() - t0) / ms); faixa.volume = limita(de + (alvo - de) * k); if (k >= 1) clearInterval(pulso); }, 40);
}
const altura = () => VOLUME * (FAIXAS[indice].ganho ?? 1) * (recolhido ? RECUO : 1) * (abafada ? .4 : 1);
const vaiPara = t => { if (faixa.readyState >= 1) faixa.currentTime = t; else faixa.addEventListener('loadedmetadata', () => { faixa.currentTime = t; }, { once: true }); };
function falhou(erro) {
  // Pausar durante o carregamento e o bloqueio de som antes de um gesto não são defeito do arquivo.
  if (erro?.name === 'AbortError') return;
  tocando = false; clearInterval(pulso); som.aoMudar(false);
  if (erro?.name === 'NotAllowedError') return;
  quebrou = true; faixa.pause(); apagaEscrita(); som.aoFalhar(); som.aviso('A música não carregou. O corredor continua sem som.');
}
function prepara(doComeco) {
  if (!faixa) { faixa = new Audio(); faixa.preload = 'auto'; faixa.addEventListener('ended', () => { if (!segurada) passa(); }); faixa.addEventListener('error', falhou); }
  const { arquivo, inicio = 0 } = FAIXAS[indice];
  if (carregada !== arquivo) { carregada = arquivo; faixa.src = endereco(arquivo); abreLetra(); doComeco = true; }
  if (doComeco) vaiPara(inicio);
}
function passa() { indice = (indice + 1) % FAIXAS.length; if (tocando) toca(true); else prepara(true); }
function toca(doComeco) {
  prepara(doComeco);
  faixa.volume = 0; tocando = true;
  faixa.play().then(() => { esmaece(altura(), ENTRADA); som.aoMudar(true); }).catch(falhou);
}
export function retoma() { if (!tocando && som.quer && !quebrou) toca(!faixa); }
export function alternaSom() {
  if (tocando) { tocando = false; som.quer = false; clearInterval(pulso); faixa.pause(); som.aoMudar(false); } else { som.quer = true; toca(!faixa); }
}
export function suspende() { if (!tocando) return; suspensa = true; tocando = false; clearInterval(pulso); faixa.pause(); }
export function volta() { if (suspensa) { suspensa = false; toca(false); } }
export function traduz(v) { som.traduzido = v; if (faixa) abreLetra(); }
// Enquanto se lê, nada é escrito atrás do texto; ao fechar, a letra retoma no verso que está tocando.
export function recolhe(v) { recolhido = v; bloco = verso = -1; pagina = null; apagaEscrita(); if (tocando) esmaece(altura(), 500); }
// A música recua enquanto algo acontece na porta.
export function abafa(v) { if (v === abafada) return; abafada = v; if (tocando) esmaece(altura(), v ? 600 : 2500); }
export function andamento() {
  const { inicio = 0 } = FAIXAS[indice], total = faixa && isFinite(faixa.duration) ? faixa.duration - inicio : 0;
  return { atual: faixa ? Math.max(0, faixa.currentTime - inicio) : 0, total };
}
export function busca(fracao) {
  const { total } = andamento(); if (total <= 0) return;
  if (fracao >= 1 && !segurada) return passa();
  vaiPara((FAIXAS[indice].inicio ?? 0) + limita(fracao, 0, .995) * total); bloco = verso = -1; pagina = null; apagaEscrita();
  if (tocando && faixa.paused) faixa.play().catch(falhou);
}
// Com a lâmpada na mão a faixa não troca: cada movimento seguinte levaria também a nova para o fim.
export function segura() { segurada = true; }
export function solta(noFim) { segurada = false; if (faixa?.ended || noFim && andamento().total > 0) passa(); }
export function andaSom(dt, vista, semMovimento) { vistaAtual = vista; if (tocando) acompanha(dt); andaEscrita(dt, semMovimento, faixa?.currentTime ?? 0); }
export const faixaDeTeste = () => faixa;
