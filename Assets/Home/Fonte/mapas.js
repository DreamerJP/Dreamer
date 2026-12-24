import * as T from 'three';
import { leve } from './ambiente.js';

const barra = document.getElementById('barra');
let pedidos = 0, prontos = 0;

async function busca(arquivo, tentativas = 3) {
  try {
    const resposta = await fetch(new URL(`Mapas/${arquivo}`, import.meta.url));
    if (!resposta.ok) throw new Error(`${arquivo}: ${resposta.status}`);
    return resposta;
  } catch (erro) {
    if (tentativas === 1) throw erro;
    await new Promise(r => setTimeout(r, 600));
    return busca(arquivo, tentativas - 1);
  }
}

export async function baixa(arquivo) {
  pedidos++;
  const resposta = await busca(arquivo);
  barra.style.transform = `scaleX(${++prontos / pedidos})`;
  return resposta;
}

// cor: imagem colorida; sem ela, um canal só. volta: a imagem dá a volta no globo.
export async function mapa(arquivo, { cor = true, volta = false } = {}) {
  const blob = await (await baixa(arquivo)).blob();
  const t = new T.Texture(await createImageBitmap(blob, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }));
  t.flipY = false;
  t.colorSpace = cor ? T.SRGBColorSpace : T.NoColorSpace;
  if (!cor) t.format = T.RedFormat;
  if (volta) t.wrapS = T.RepeatWrapping;
  t.anisotropy = leve ? 4 : 16;
  t.needsUpdate = true;
  return t;
}
