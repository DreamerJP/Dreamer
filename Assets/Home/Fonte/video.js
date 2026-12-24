import { aproxima, semMovimento, suaviza } from './ambiente.js';

const video = document.getElementById('video'), botao = document.getElementById('som');
let volume = null, comSom = false, nivel = 0;

// O iPhone ignora o volume do vídeo; o controle de ganho do áudio vale em todos.
botao.addEventListener('click', async () => {
  if (!volume) {
    const audio = new AudioContext();
    volume = audio.createGain();
    volume.gain.value = 0;
    audio.createMediaElementSource(video).connect(volume).connect(audio.destination);
  }
  volume.context.resume();
  comSom = !comSom;
  if (comSom) video.muted = false;
  botao.classList.toggle('ligado', comSom);
  botao.setAttribute('aria-pressed', comSom);
  botao.setAttribute('aria-label', comSom ? 'Desligar o som' : 'Ligar o som');
  video.play().catch(() => {});
});

export function atualizaVideo(dt, s, calado) {
  const alvo = comSom && !calado ? 1 - suaviza(.10, .75, Math.abs(s - 1)) : 0, perto = s > .35 && s < 1.7;
  nivel = aproxima(nivel, alvo, dt, alvo < nivel && comSom ? 1.3 : 2.8);
  if (!alvo && nivel < .01) nivel = 0;
  if (volume) volume.gain.value = nivel * nivel;
  if (!comSom && !nivel) video.muted = true;
  if (perto && video.paused && !semMovimento) video.play().catch(() => {});
  if (!perto && !nivel && !video.paused) video.pause();
}
