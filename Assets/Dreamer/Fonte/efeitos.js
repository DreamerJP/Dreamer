import { limita } from './base.js';
import { som } from './som.js';

/* Sons da porta num arquivo só. Cada recorte é um som inteiro, com o próprio final: [início, duração] em segundos. */
const ARQUIVO = new URL('./audio/porta.mp3', import.meta.url).href, RECORTES = {
  batida: [[.1, .633], [.853, .633], [1.605, .633], [2.358, .633]], aperta: [[3.11, .48], [3.71, .46], [4.29, .52]], solta: [[4.93, .42], [5.47, .38]],
  sacode: [[5.97, 1.02]], raspa1: [[7.11, .6]], raspa2: [[7.83, .74]], raspa3: [[8.69, 1.2]], dobra: [[10.01, 1]]
};
let ctx, saida, eco, gravacao = null, falhou = false, avisou = false;
const ultimo = {};
export async function carregaSons() {
  try { const r = await fetch(ARQUIVO); if (!r.ok) throw new Error(r.status); gravacao = await new OfflineAudioContext(1, 1, 48000).decodeAudioData(await r.arrayBuffer()); }
  catch (erro) { console.error(erro); falhou = true; }
}
function abre() {
  if (!ctx) {
    ctx = new AudioContext(); saida = ctx.createGain(); saida.connect(ctx.destination); eco = ctx.createConvolver();
    // Corredor de reboco: cauda curta, que perde os agudos primeiro.
    const taxa = ctx.sampleRate, b = ctx.createBuffer(2, taxa * 1.8, taxa);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let s = 0; for (let i = 0; i < d.length; i++) { const t = i / taxa; s += (Math.random() * 2 - 1 - s) * (.05 + .22 * Math.exp(-t * 7)); d[i] = t < .018 ? 0 : s * Math.exp(-t * 4.2); } }
    eco.buffer = b; eco.connect(saida);
  }
  if (ctx.state === 'suspended') ctx.resume();
}
// "dentro": o que vem do outro lado da porta chega sem agudos e mais no eco do que direto.
export function soa(nome, { ganho = 1, ritmo = 1, dentro = false } = {}) {
  if (!som.quer) return;
  if (!gravacao) { if (falhou && !avisou) { avisou = true; som.aviso('Os sons da porta não carregaram. Ela continua funcionando sem som.'); } return; }
  abre();
  const lista = RECORTES[nome]; let i = Math.random() * lista.length | 0; if (lista.length > 1 && i === ultimo[nome]) i = (i + 1) % lista.length; ultimo[nome] = i;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), m = ctx.createGain(), [de, dura] = lista[i];
  s.buffer = gravacao; s.playbackRate.value = ritmo * (.98 + Math.random() * .04); f.type = 'lowpass'; f.Q.value = .3; f.frequency.value = dentro ? 900 : 6500; g.gain.value = ganho; m.gain.value = dentro ? .55 : .22;
  s.connect(f).connect(g); g.connect(saida); g.connect(m).connect(eco); s.start(0, de, dura);
}
export function afasta(metros) { if (ctx) saida.gain.setTargetAtTime(limita(1 - (metros - 1.2) / 5, .06, 1), ctx.currentTime, .1); }
