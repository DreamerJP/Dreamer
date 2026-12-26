import { aproxima, limita, semMovimento, suaviza, u } from './base.js';
import { alternaSom, andamento, busca, estaTocando, recolhe, retoma, segura, solta, som, suspende, temTraducao, traduz, volta } from './som.js';

const $ = s => document.querySelector(s), GUARDADO = 'dreamer.progress';
const camada = $('.objetos'), leitor = $('.leitor'), folha = $('.folha'), fecha = $('.fecha'), trilho = $('.trilho'), nota = $('.nota'), botaoSom = $('.som'), titulo = $('.titulo'), corda = $('.corda');
export const toque = matchMedia('(hover: none)').matches;
export const lidos = new Set();
try { for (const id of JSON.parse(localStorage.getItem(GUARDADO))?.read ?? []) lidos.add(id); } catch { /* sem armazenamento: a visita começa do zero */ }
let guardou = true;
function guarda() {
  try { localStorage.setItem(GUARDADO, JSON.stringify({ read: [...lidos] })); }
  catch { if (guardou) avisaRapido('O navegador não deixou guardar o que você já leu. Ao recarregar, tudo volta a aparecer como novo.'); guardou = false; }
}

let relogioNota = 0;
export function avisaRapido(texto) { nota.textContent = texto; nota.classList.add('on'); clearTimeout(relogioNota); relogioNota = setTimeout(() => nota.classList.remove('on'), 7000); }
som.aviso = avisaRapido;

export const estado = { aberto: null, peloTeclado: false };
let lista = [], porId = new Map(), vaiAte = () => {};
export const disponivel = f => (f.requer ?? []).every(id => lidos.has(id));

export const tudoLido = () => lista.length > 0 && lista.every(o => lidos.has(o.f.id));

export function montaPagina(objetos, anda) {
  vaiAte = anda; lista = objetos.map(o => {
    const b = document.createElement('button'), marca = document.createElement('i'); b.type = 'button'; b.className = 'objeto'; b.innerHTML = '<span></span>'; b.hidden = true;
    b.addEventListener('click', () => abre(o.f.id));
    b.addEventListener('focus', () => { if (b.matches(':focus-visible')) vaiAte(o); });
    camada.append(b); marca.style.left = `${o.f.at * 100}%`; trilho.append(marca);
    return Object.assign(o, { b, marca, rotulo: b.firstChild, luz: 0 });
  });
  porId = new Map(lista.map(o => [o.f.id, o])); renomeia();
}
function renomeia() {
  for (const o of lista) {
    const lido = lidos.has(o.f.id), ha = disponivel(o.f);
    o.rotulo.textContent = lido ? o.f.titulo : o.f.tipo; o.b.setAttribute('aria-label', o.f.titulo); o.b.classList.toggle('lido', lido);
    o.marca.classList.toggle('lido', lido); o.marca.classList.toggle('falta', !ha); o.existe = ha;
  }
  if (lista.length) trilho.querySelector('span').textContent = `${lista.filter(o => lidos.has(o.f.id)).length} de ${lista.length} lidos`;
}

/* A cada quadro: o rótulo segue o objeto e só aparece quando a luz chega nele. */
export function andaPagina(dt, { x, meia, alvo, ruina, paraTela, fracao }) {
  let achou = null;
  for (const o of lista) {
    const { min, max } = o.alcance, ha = ruina && o.existe && max.x > x - meia && min.x < x + meia;
    const dx = Math.max(min.x - alvo.x, 0, alvo.x - max.x), dy = Math.max(min.y - alvo.y, 0, alvo.y - max.y), luz = ha ? Math.max(1 - suaviza(.12, .75, Math.hypot(dx, dy)), toque ? 1 - suaviza(.35, 1.1, Math.abs(o.meio.x - x)) : 0, o.b.matches(':focus-visible') ? 1 : 0) : 0;
    o.luz = aproxima(o.luz, luz, dt, 7); if (luz > .5) achou = o;
    const naTela = ha || (ruina && o.existe && estado.aberto === null); if (o.b.hidden === naTela) o.b.hidden = !naTela;
    if (naTela) {
      const [ex, ey] = paraTela(min.x, max.y), [dx2, dy2] = paraTela(max.x, min.y), w = Math.max(dx2 - ex, 48), h = Math.max(dy2 - ey, 48);
      o.b.style.cssText = `transform: translate(${((ex + dx2 - w) / 2).toFixed(1)}px, ${((ey + dy2 - h) / 2).toFixed(1)}px); width: ${w.toFixed(0)}px; height: ${h.toFixed(0)}px; --luz: ${o.luz.toFixed(3)}; --x: ${(paraTela(o.meio.x, o.base)[0] - (ex + dx2 - w) / 2).toFixed(1)}px; --y: ${(paraTela(o.meio.x, o.base)[1] - (ey + dy2 - h) / 2).toFixed(1)}px`;
    }
    o.marca.classList.toggle('perto', luz > .5);
  }
  trilho.style.setProperty('--ate', fracao.toFixed(4));
  andaCorda(dt);
  return achou;
}

let indo = null;
// [[id|palavra]] vira ligação para outro objeto; enquanto ele não existe, fica só a palavra.
function comElos(linha) {
  const p = document.createElement('p'); let fim = 0;
  for (const m of linha.matchAll(/\[\[([^|\]]+)\|([^\]]+)\]\]/g)) {
    p.append(linha.slice(fim, m.index)); fim = m.index + m[0].length; const o = porId.get(m[1]);
    if (!o || !disponivel(o.f)) { p.append(m[2]); continue; }
    const b = document.createElement('button'); b.type = 'button'; b.className = 'elo'; b.textContent = m[2]; b.addEventListener('click', () => { fechaLeitor(false); indo = o; vaiAte(o, () => { if (indo === o) abre(o.f.id); }); }); p.append(b);
  }
  p.append(linha.slice(fim)); return p;
}
const cria = (tag, classe, texto) => Object.assign(document.createElement(tag), { className: classe, textContent: texto });
export function abre(id) {
  const o = porId.get(id); if (!o || !disponivel(o.f) || estado.aberto) return;
  const { f } = o, denovo = lidos.has(id) && f.revisita?.length, linhas = (denovo ? f.revisita : f.texto).map(comElos);
  linhas.forEach((p, i) => p.style.setProperty('--i', i));
  const h = cria('h2', '', f.titulo); h.id = 'tituloDaFolha';
  folha.replaceChildren(h, cria('div', 'dados', [f.tipo, f.data, f.rascunho && 'rascunho', denovo && 'segunda leitura'].filter(Boolean).join(', ')), ...linhas);
  entraNaFolha(o);
  if (!lidos.has(id)) { lidos.add(id); guarda(); renomeia(); }
}
// Algo que se lê no próprio objeto: a tela só chega perto dele, e o texto fica para o leitor de tela.
export function abreFolha(o) {
  if (estado.aberto) return;
  const h = cria('h2', '', o.f.titulo); h.id = 'tituloDaFolha'; folha.replaceChildren(h); entraNaFolha(o); leitor.classList.add('perto');
}
function entraNaFolha(o) {
  leitor.classList.remove('perto'); folha.scrollTop = 0; estado.peloTeclado = !!document.activeElement?.matches(':focus-visible'); estado.aberto = o;
  document.body.classList.add('lendo', 'leu'); for (const e of [camada, $('.topo'), corda]) e.inert = true;
  leitor.inert = false; fecha.focus({ preventScroll: true }); recolhe(true); vaiAte(o);
  if (!noHistorico()) history.pushState({ lendo: true }, '');
}
function fechaLeitor(devolve = true) {
  const o = estado.aberto; if (!o) return; estado.aberto = null;
  document.body.classList.remove('lendo'); for (const e of [camada, $('.topo'), corda]) e.inert = false; leitor.inert = true; recolhe(false);
  if (devolve && estado.peloTeclado) { o.b.hidden = false; o.b.focus({ preventScroll: true }); } else document.activeElement?.blur();
}
/* Cada leitura ocupa um passo no histórico, para o voltar do celular fechar o texto em vez de sair da página.
   Seguir uma ligação reaproveita o passo: voltar e avançar logo em seguida se atropelam, porque o navegador volta com atraso. */
const noHistorico = () => !!history.state?.lendo;
const encerraLeitura = () => { if (!estado.aberto) return; fechaLeitor(); if (noHistorico()) history.back(); };
addEventListener('popstate', () => { indo = null; if (!noHistorico()) fechaLeitor(); });
if (noHistorico()) history.back();
fecha.addEventListener('click', encerraLeitura);
leitor.addEventListener('click', e => { if (e.target === leitor) encerraLeitura(); });

/* O tempo da música é uma lâmpada pendurada num fio: ela desce do teto conforme a faixa toca e puxá-la muda o ponto. */
const fioAceso = $('.corda .aceso'), fioApagado = $('.corda .apagado'), lampada = $('.lampada'), tempo = $('.lampada output');
let puxando = false, desce = 0, alto = 0, balanco = 0, forca = 0, quando = 0, dito = -1;
export function medeCorda() { alto = corda.clientHeight - 40; }
const minutos = s => `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}`;
function andaCorda(dt) {
  if (corda.hidden) return;
  if (!alto) medeCorda();
  const { atual, total } = andamento(), f = total ? limita(atual / total) : 0;
  quando += dt; desce = puxando ? desce : aproxima(desce, f, dt, 6);
  // Pêndulo amortecido, tocado de leve pelo ar e pelo puxão.
  if (!semMovimento) { forca += (-balanco * 9 - forca * .9 + Math.sin(quando * .7) * Math.sin(quando * .23) * 2.2) * dt; balanco += forca * dt; }
  const y = 10 + desce * alto, x = 22 + balanco * (1.5 + desce * 5), meio = 22 + balanco * .6 * (1 + desce * 2);
  fioAceso.setAttribute('d', `M22 0Q${meio.toFixed(2)} ${(y * .55).toFixed(1)} ${x.toFixed(2)} ${y.toFixed(1)}`);
  fioApagado.setAttribute('d', `M${x.toFixed(2)} ${(y + 26).toFixed(1)}Q${x.toFixed(2)} ${((y + alto) / 2 + 30).toFixed(1)} 22 ${(alto + 40).toFixed(1)}`);
  lampada.style.transform = `translate(${(x - 22).toFixed(2)}px, ${y.toFixed(1)}px) rotate(${(-balanco * 1.6).toFixed(2)}deg)`;
  lampada.style.setProperty('--brilho', (estaTocando() ? .55 + .45 * limita(u.uLampada.value) : .06).toFixed(3));
  if ((atual | 0) !== dito) { dito = atual | 0; tempo.textContent = `${minutos(atual)} de ${minutos(total)}`; lampada.setAttribute('aria-valuenow', Math.round(f * 100)); lampada.setAttribute('aria-valuetext', tempo.textContent); }
}
const puxa = e => { const r = corda.getBoundingClientRect(); desce = limita((e.clientY - r.top - 24) / alto); busca(desce); forca += (e.movementX || 0) * .25; };
lampada.addEventListener('pointerdown', e => { puxando = true; segura(); lampada.setPointerCapture(e.pointerId); lampada.classList.add('puxando'); });
lampada.addEventListener('pointermove', e => { if (puxando) puxa(e); });
for (const ev of ['pointerup', 'pointercancel']) lampada.addEventListener(ev, () => { if (!puxando) return; puxando = false; lampada.classList.remove('puxando'); solta(ev === 'pointerup' && desce > .985); });
lampada.addEventListener('keydown', e => {
  const { atual, total } = andamento(), passo = { ArrowDown: 5, ArrowRight: 5, ArrowUp: -5, ArrowLeft: -5, PageDown: 30, PageUp: -30, Home: -1e9, End: 1e9 }[e.key]; if (!passo || !total) return;
  e.preventDefault(); e.stopPropagation(); busca((atual + passo) / total);
});
som.aoMudar = v => botaoSom.setAttribute('aria-pressed', v);
som.aoFalhar = () => { corda.hidden = true; botaoSom.hidden = true; };

botaoSom.addEventListener('click', alternaSom);
// No computador a música segue tocando em segundo plano; no celular ela para com a tela bloqueada ou em outro aplicativo.
if (toque) document.addEventListener('visibilitychange', () => { if (document.hidden) suspende(); else volta(); });
titulo.addEventListener('click', () => {
  if (!document.body.classList.contains('dentro')) return;
  if (!temTraducao()) { avisaRapido('Esta música só tem a letra original.'); return; }
  traduz(!som.traduzido); titulo.setAttribute('aria-pressed', som.traduzido); avisaRapido(som.traduzido ? 'Letra em português' : 'Letra original');
});
// Depois de entrar, qualquer gesto tenta tocar de novo: o navegador pode ter recusado a primeira tentativa.
for (const ev of ['click', 'keydown']) addEventListener(ev, e => { if (document.body.classList.contains('dentro') && !botaoSom.contains(e.target) && e.code !== 'Space') retoma(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') return encerraLeitura();
  if (e.code !== 'Space' || e.repeat || e.ctrlKey || e.altKey || e.metaKey || estado.aberto || botaoSom.hidden || !document.body.classList.contains('dentro') || e.target.closest?.('button')) return;
  e.preventDefault(); alternaSom();
});
