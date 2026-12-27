import * as T from 'three';
import { aproxima, gl, leve, limita, maximo } from './base.js';

/* A letra da música é escrita na própria parede. Cada página de versos vira uma imagem com três informações:
   vermelho é o traço (fraco no contorno que escurece a parede em volta), verde é a ordem em que ele aparece e azul é o verso a que pertence. */
const W = leve ? 1024 : 1536, H = W * 5 / 8, VERSOS = 4, ENTRELINHA = { carta: 1.22, vozes: 1.62 }, FAIXAS = 16, CONTORNO = 44;
// Frações do verso. VAO (entre palavras) tem que ser maior que MACIO (ponta da escrita), senão a palavra seguinte aparece antes da hora.
const MACIO = .03, VAO = .035;
// Segundos que uma página leva para sumir: sem pressa, e quando outra já vai ser escrita.
const SUMIR = 2.2, SUMIR_LOGO = .35;
// As duas páginas dividem uma imagem só: a parede já usa quase todas as 16 imagens que um material pode ler.
const quadro = Object.assign(document.createElement('canvas'), { width: W, height: H * 2 }), x = quadro.getContext('2d', { willReadFrequently: true }), imagem = new T.DataTexture(new Uint8Array(W * H * 8), W, H * 2);
Object.assign(imagem, { colorSpace: T.NoColorSpace, anisotropy: Math.min(4, maximo), magFilter: T.LinearFilter, minFilter: T.LinearMipmapLinearFilter, generateMipmaps: true, needsUpdate: true });
x.fillStyle = '#000'; x.fillRect(0, 0, W, H * 2);
const folhas = [0, 1].map(k => ({ topo: k * H, lugar: new T.Vector4(0, 1.7, 1, 1), escrito: new T.Vector4(), forca: new T.Vector4(), some: 1, sumir: SUMIR, tom: 0, alvo: 1, pronta: true, dura: [1, 1, 1, 1], ritmo: [], palavras: [], ate: -1 }));
let atual = 0, tarefas = [];
export const uEscrita = {
  uFolhas: { value: imagem }, uLugarA: { value: folhas[0].lugar }, uLugarB: { value: folhas[1].lugar },
  uEscritoA: { value: folhas[0].escrito }, uEscritoB: { value: folhas[1].escrito }, uForcaA: { value: folhas[0].forca }, uForcaB: { value: folhas[1].forca },
  uSome: { value: new T.Vector2(1, 1) }, uTom: { value: new T.Vector2() }
};
export const glslEscrita = /* glsl */`
uniform sampler2D uFolhas; uniform vec4 uLugarA, uLugarB, uEscritoA, uEscritoB, uForcaA, uForcaB; uniform vec2 uSome, uTom;
void traco(float meio, vec4 lugar, vec4 escrito, vec4 forca, float some, float tom, inout vec3 cor, inout float rug, inout vec3 brilho, vec3 p){
  vec2 c = (p.xy - lugar.xy)/lugar.zw + .5; vec3 k = texture2D(uFolhas, vec2(clamp(c.x, .001, .999), clamp(1. - c.y, .004, .996)*.5 + meio)).rgb;
  if (some >= 1. || k.r < .02 || any(greaterThan(abs(c - .5), vec2(.5)))) return;
  vec4 qual = vec4(equal(ivec4(clamp(k.b*4., 0., 3.)), ivec4(0, 1, 2, 3))); bool sangue = tom > 1.5; float grao = texture(uRuido, vec3(p.xy*3.1, .3)).r*.55 + texture(uRuido, vec3(p.xy*11., .8)).g*.45;
  float v = smoothstep(.26, .52, k.r*(sangue ? 1.1 + .5*grao : .78 + .56*grao)), ja = smoothstep(0., ${MACIO}, dot(escrito, qual)*${1 + MACIO} - k.g)*smoothstep(some*1.25 - .25, some*1.25, grao + .001); v *= ja;
  vec3 tinta = sangue ? vec3(.055, .003, .002) : tom > .5 ? vec3(.50, .53, .55) : vec3(.62, .57, .47);
  cor = mix(cor*(1. - (sangue ? 0. : .62)*smoothstep(.04, .17, k.r)*ja), tinta, v*(sangue ? .92 : .86)); rug = mix(rug, sangue ? .8 : .95, v);
  brilho += sangue ? vec3(.62, .035, .02)*v*(dot(forca, qual) + .10) : tinta*v*dot(forca, qual);
}
void risca(inout vec3 cor, inout float rug, inout vec3 brilho, vec3 p){
  if (p.z < -.12 || p.z > .2) return;
  traco(0., uLugarA, uEscritoA, uForcaA, uSome.x, uTom.x, cor, rug, brilho, p);
  traco(.5, uLugarB, uEscritoB, uForcaB, uSome.y, uTom.y, cor, rug, brilho, p);
}`;

const FONTES = { carta: '"Covered By Your Grace"', vozes: '"Rock Salt"' }, RESERVA = ', "Segoe Script", cursive';
// A lista de fontes chega sem segurar a página; pedir uma fonte antes dela não encontra nada.
const listaDeFontes = () => new Promise(r => { const l = document.querySelector('link[href*="fonts.googleapis.com/css"]'); if (!l || l.sheet) return r(); for (const e of ['load', 'error']) l.addEventListener(e, r); setTimeout(r, 5000); });
export const carregaFontes = () => listaDeFontes().then(() => Promise.all(Object.values(FONTES).map(f => document.fonts.load(`40px ${f}`, 'aãçé')))).catch(() => {});

// Larguras em centésimos do corpo da letra. Medir texto é lento, e a escolha do lugar mede as mesmas palavras muitas vezes.
const larguras = {};
function largura100(texto, tema) {
  const guarda = larguras[tema] ??= new Map(); let l = guarda.get(texto);
  if (l === undefined) { x.font = `100px ${FONTES[tema] ?? FONTES.carta}${RESERVA}`; l = x.measureText(texto).width; guarda.set(texto, l); }
  return l;
}
function parte(texto, largo, tema) {
  const linhas = [], espaco = largura100(' ', tema); let linha = '', soma = 0;
  for (const p of texto.split(' ')) { const l = largura100(p, tema); if (linha && soma + espaco + l > largo) { linhas.push(linha); linha = p; soma = l; } else { soma += linha ? espaco + l : l; linha = linha ? `${linha} ${p}` : p; } }
  return [...linhas, linha];
}
// Aperta a largura enquanto o número de linhas não muda, para não sobrar uma palavra sozinha.
function quebra(texto, largo, tema) {
  let linhas = parte(texto, largo, tema); if (linhas.length < 2) return linhas;
  for (let l = largo * .95; l > largo * .4; l *= .95) { const t = parte(texto, l, tema); if (t.length > linhas.length) break; linhas = t; }
  return linhas;
}

// Divide em linhas os versos que cabem numa página com esta largura e diz o tamanho que ela ocupa, em metros.
export function diagrama(versos, tema, largura, corpo, maximoDeLinhas) {
  const blocos = [], metros = corpo / 100; let linhas = 0, largo = 0;
  for (const v of versos) {
    const l = quebra(v, largura / metros, tema); if (blocos.length && (blocos.length === VERSOS || linhas + l.length > maximoDeLinhas)) break;
    blocos.push(l); linhas += l.length; largo = Math.max(largo, ...l.map(t => largura100(t, tema) * metros));
  }
  return { blocos, largura: largo, altura: linhas * corpo * (ENTRELINHA[tema] ?? ENTRELINHA.carta) };
}

// A folha que sai só dá lugar à próxima depois de sumir por inteiro.
export const folhaLivre = () => { const f = folhas[1 - atual]; if (f.some < 1) f.sumir = Math.min(f.sumir, SUMIR_LOGO); return f.some >= 1 && !tarefas.length; };

export function escrevePagina(blocos, { tema, espelhado, x: cx, y: cy, largura, altura, corpo }) {
  Object.assign(folhas[atual], { alvo: 1, sumir: Math.min(folhas[atual].sumir, SUMIR_LOGO) }); atual = 1 - atual;
  const f = folhas[atual], folga = corpo * 1.1, largo = Math.max(largura + folga * 2, (altura + corpo) * W / H), escala = W / largo, px = corpo * escala, dir = tema === 'vozes' ? .5 : .06;
  x.save(); x.setTransform(1, 0, 0, 1, 0, f.topo); x.beginPath(); x.rect(0, 0, W, H); x.clip(); x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
  x.font = `${px}px ${FONTES[tema] ?? FONTES.carta}${RESERVA}`; x.textBaseline = 'middle';
  const total = blocos.flat().length, passo = px * (ENTRELINHA[tema] ?? ENTRELINHA.carta), margem = (W - largura * escala) / 2;
  if (espelhado) x.setTransform(-1, 0, 0, 1, W, f.topo);
  // Hastes de uma linha invadem a vizinha, então a ordem acompanha o contorno de cada letra e não a faixa da linha.
  const letras = [], espaco = x.measureText(' ').width; f.palavras = blocos.map(() => []); let y = H / 2 - passo * (total - 1) / 2;
  blocos.forEach((linhas, i) => {
    const todas = linhas.flatMap(l => l.split(' ')), soma = todas.reduce((s, p) => s + x.measureText(p).width, 0), vaos = todas.length - 1;
    const vao = vaos ? Math.min(Math.max(VAO, espaco / (soma + espaco * vaos)), .5 / vaos) : 0, parte = (1 - vao * vaos) / soma, azul = (i + .5) / VERSOS * 255; let a = 0;
    for (const l of linhas) {
      let esq = tema === 'vozes' || espelhado ? (W - x.measureText(l).width) / 2 : margem + Math.random() * px * dir;
      for (const p of l.split(' ')) {
        const lp = x.measureText(p).width, x0 = esq, b = a + lp * parte; f.palavras[i].push([a, b, p.length]);
        for (const ch of p) {
          const lc = x.measureText(ch).width, meio = esq + lc / 2, ordem = x.createLinearGradient(x0 - meio, 0, x0 + lp - meio, 0); esq += lc;
          ordem.addColorStop(0, `rgb(${CONTORNO},${a * 255},${azul})`); ordem.addColorStop(1, `rgb(${CONTORNO},${b * 255},${azul})`);
          letras.push({ ch, lc, ordem, x: meio, y: y + (Math.random() - .5) * px * .07, gira: (Math.random() - .5) * .06 });
        }
        esq += espaco; a = b + vao;
      }
      y += passo;
    }
  });
  const base = x.getTransform(), fonte = x.font; x.restore();
  const cada = (modo, pinta) => letras.map(l => () => {
    x.save(); x.setTransform(1, 0, 0, 1, 0, f.topo); x.beginPath(); x.rect(0, 0, W, H); x.clip(); x.setTransform(base); x.font = fonte; x.textBaseline = 'middle'; x.globalCompositeOperation = modo;
    x.translate(l.x, l.y); x.rotate(l.gira); pinta(l); x.restore(); x.getImageData(0, 0, 1, 1);
  });
  // Desenhar e enviar a página toda de uma vez trava um quadro. As letras e depois as faixas da imagem vão aos poucos, e a escrita começa no fim.
  // Ler um ponto do quadro obriga o navegador a desenhar na hora; sem isso ele junta tudo no envio.
  tarefas = [...cada('source-over', ({ ch, lc, ordem }) => {
    // Em volta de um pingo menor que a grossura do contorno sobra um anel sem tinta, que seria lido como do primeiro verso. Os contornos finos fecham o anel.
    x.lineJoin = 'round'; x.fillStyle = x.strokeStyle = ordem; for (const g of [.26, .14, .06]) { x.lineWidth = px * g; x.strokeText(ch, -lc / 2, 0); } x.fillText(ch, -lc / 2, 0);
  }), ...cada('lighter', ({ ch, lc }) => {
    x.fillStyle = '#f00'; x.fillText(ch, -lc / 2, 0);
    if (tema === 'vozes') { x.globalAlpha = .35; x.fillText(ch, -lc / 2 + px * .02, px * .02); x.globalAlpha = 1; }
  }), ...Array.from({ length: FAIXAS }, (_, i) => () => {
    const alto = H / FAIXAS, faixa = new T.DataTexture(x.getImageData(0, f.topo + i * alto, W, alto).data, W, alto);
    gl.copyTextureToTexture(faixa, imagem, null, new T.Vector2(0, f.topo + i * alto));
  }), () => { f.pronta = true; }];
  f.lugar.set(cx, cy, largo, largo * H / W); f.escrito.set(0, 0, 0, 0); f.forca.set(0, 0, 0, 0);
  Object.assign(f, { ritmo: [], ate: -1, alvo: 0, some: 0, sumir: SUMIR, pronta: false, tom: espelhado ? 2 : tema === 'vozes' ? 1 : 0 });
}
// "ritmo" traz o começo e o fim de cada palavra na música; sem ele, ou se não casar com o texto, o verso é escrito por igual em "segundos".
export function escreveVerso(i, segundos, ritmo) {
  const f = folhas[atual], palavras = f.palavras[i] ?? []; f.ate = i; f.dura[i] = Math.max(.35, segundos);
  f.ritmo[i] = ritmo?.length === palavras.length ? ritmo.map(([de, ate], k) => { const [a, b, letras] = palavras[k]; return [de, Math.min(ate, de + .15 + letras * .08), a / (1 + MACIO), (b + MACIO) / (1 + MACIO)]; }) : null;
}
function escritoEm(ritmo, t) {
  for (const [de, ate, a, b] of ritmo) { if (t < de) return a; if (t < ate) return a + (b - a) * (t - de) / (ate - de); }
  return 1;
}
export function apagaEscrita(prazo = SUMIR) { for (const f of folhas) if (!f.alvo) Object.assign(f, { alvo: 1, sumir: limita(prazo, SUMIR_LOGO, SUMIR) }); }
export const paginaAtual = () => folhas[atual];

export function andaEscrita(dt, semMovimento, tempo) {
  for (const t0 = performance.now(); tarefas.length && performance.now() - t0 < 1.5;) tarefas.shift()();
  folhas.forEach((f, k) => {
    if (!f.pronta) { uEscrita.uSome.value.setComponent(k, 1); return; }
    f.some = f.alvo ? limita(f.some + dt / f.sumir) : 0;
    for (let i = 0; i < VERSOS; i++) {
      const e = f.escrito.getComponent(i); if (i <= f.ate && e < 1) f.escrito.setComponent(i, semMovimento || i < f.ate ? limita(e + dt * 4) : f.ritmo[i] ? Math.max(e, Math.min(escritoEm(f.ritmo[i], tempo), e + dt * 3)) : limita(e + dt / f.dura[i]));
      f.forca.setComponent(i, aproxima(f.forca.getComponent(i), i > f.ate ? 0 : i === f.ate ? .30 : .085, dt, 2.5));
    }
    uEscrita.uSome.value.setComponent(k, f.some); uEscrita.uTom.value.setComponent(k, f.tom);
  });
}
