import { aproxima, limita, medida, semMovimento, suaviza } from './ambiente.js';

const secoes = [...document.querySelectorAll('[data-parada]')], blocos = secoes.map(e => e.firstElementChild), pontos = [...document.querySelectorAll('aside [data-vai]')];
const ULTIMA = secoes.length - 1;
let ancoras = [];

// s: posição da viagem, de 0 à última parada. alvo: onde a barra de rolagem está. veu: quanto a tela está escurecida.
export const viagem = { s: 0, alvo: 0, veu: 0 };

const leRolagem = () => {
  let i = 0;
  while (i < ULTIMA - 1 && scrollY > ancoras[i + 1]) i++;
  viagem.alvo = i + limita((scrollY - ancoras[i]) / (ancoras[i + 1] - ancoras[i]));
};

export function medeRolagem() {
  const fim = document.documentElement.scrollHeight - innerHeight;
  ancoras = secoes.map((e, i) => i === 0 ? 0 : i === ULTIMA ? fim : e.offsetTop + (e.offsetHeight - medida.altura) / 2);
  leRolagem();
}

// Trajeto longo e rápido vira corte: escurece, espera a rolagem parar e abre no destino.
let corte = null, partida = 0;
export const cortando = () => !!corte;
const corta = destino => {
  corte = { destino, ultimo: -1, parado: 0 };
  document.body.classList.add('cortando');
};

export function avanca(dt, agora) {
  const v = viagem, falta = Math.abs(v.alvo - v.s);
  if (semMovimento) { v.s = v.alvo; return; }
  if (!corte) {
    if (falta < .2) partida = v.s;
    else if (falta > .4 && Math.abs(v.alvo - partida) > 1.4) corta(null);
  }
  if (!corte) {
    v.veu = Math.max(0, v.veu - dt / .55);
    v.s = aproxima(v.s, v.alvo, dt, 2.7);
    return;
  }
  v.veu = Math.min(1, v.veu + dt / .22);
  if (v.veu < 1) {
    if (corte.destino === null) v.s += limita(v.alvo - v.s, -dt * 1.5, dt * 1.5);
    return;
  }
  if (corte.destino !== null) {
    scrollTo({ top: corte.destino, behavior: 'instant' });
    leRolagem();
    corte.destino = null;
  }
  if (Math.abs(v.alvo - corte.ultimo) > .004) corte.parado = agora;
  v.s = partida = corte.ultimo = v.alvo;
  if (agora - corte.parado > 130) {
    corte = null;
    document.body.classList.remove('cortando');
  }
}

export function vaiPara(i) {
  if (!semMovimento && Math.abs(i - viagem.s) > 1.2) corta(ancoras[i]);
  else scrollTo({ top: ancoras[i], behavior: semMovimento ? 'auto' : 'smooth' });
}

// Quanto cada bloco de texto resiste ao se afastar da sua parada: [começa a sumir, some].
const FAIXAS = secoes.map((_, i) => i === 0 ? [.08, .30] : i === 1 ? [.30, .52] : i === ULTIMA ? [.10, .32] : [.12, .27]);
let marcada = -1;
export function mostraTextos(entrada) {
  const { s, veu } = viagem;
  blocos.forEach((bloco, i) => {
    const opacidade = (1 - suaviza(...FAIXAS[i], Math.abs(s - i))) * (1 - veu) * (i ? 1 : entrada);
    // O bloco do vídeo fica quase transparente, e não invisível, para o navegador já deixá-lo pronto antes de aparecer.
    bloco.style.setProperty('--opacidade', i === 1 && s < 1 ? Math.max(opacidade, .002) : opacidade);
    bloco.classList.toggle('fora', opacidade < .3);
    if (i > 1 && i < ULTIMA && !semMovimento) bloco.style.setProperty('--desvio', `${(i - s) * 60}px`);
  });
  if (Math.round(s) === marcada) return;
  marcada = Math.round(s);
  pontos.forEach((p, i) => p.setAttribute('aria-current', i === marcada));
}

export const linkDaParada = i => secoes[i].querySelector('a');

addEventListener('scroll', leRolagem, { passive: true });
document.addEventListener('click', e => {
  const botao = e.target.closest('[data-vai]');
  if (!botao || e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  vaiPara(+botao.dataset.vai);
});
document.addEventListener('focusin', e => {
  const i = secoes.indexOf(e.target.closest('[data-parada]'));
  if (i >= 0 && e.target.matches(':focus-visible') && Math.abs(viagem.alvo - i) > .4) vaiPara(i);
});
