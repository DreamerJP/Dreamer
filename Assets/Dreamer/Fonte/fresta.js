import * as T from 'three';
import { QUARTO, leve } from './base.js';

// Luz que sai por baixo da porta trancada, calculada sem mapa de sombra: de cada ponto do piso, quanto da lâmpada do quarto se vê pelo vão. uLuzQuarto: afastamento da lâmpada em x, força.
// uPedras: o que está no chão diante da porta e corta essa luz (x, z, meia largura, altura). A última é o papel.
const PEDRAS = leve ? 13 : 25;
export const uFresta = { uLuzQuarto: { value: new T.Vector2(.16, 0) }, uPedras: { value: Array.from({ length: PEDRAS }, () => new T.Vector4(0, 99, 0, 0)) } };
export const uLanterna = { value: new T.Vector4(0, 1, 8, 0) };
export const papelNaLuz = uFresta.uPedras.value.at(-1);
const glslLuz = 'uniform vec2 uLuzQuarto; const vec3 COR_QUARTO = vec3(.80, .93, 1.10);';
export const glslFresta = `${glslLuz} uniform vec4 uPedras[${PEDRAS}];
  float fresta(vec3 p){
    float d = p.z - .03; if (d <= .001 || d > 3.4 || abs(p.x - ${QUARTO.x.toFixed(2)}) > 3.) return 0.;
    const vec2 L = vec2(-1., 1.); float x = ${QUARTO.x.toFixed(2)} - p.x;
    vec2 lamp = (x + uLuzQuarto.x + L*.12)/(d + 2.4), vao = (x + L*${QUARTO.m.toFixed(2)})/d;
    float ve = max(min(lamp.y, vao.y) - max(lamp.x, vao.x), 0.);
    // Sombra de contato: some a poucos palmos da pedra, porque a luz do quarto também chega rebatida, de todos os lados.
    vec2 larga = (x + uLuzQuarto.x + L*.30)/(d + 2.4);
    float passa = 1.; if (ve > 0.) for (int i = 0; i < ${PEDRAS}; i++) {
      vec4 k = uPedras[i]; float q = p.z - k.y; if (q <= 0. || k.w <= p.y) continue;
      vec2 s = (k.x - p.x + L*k.z)/q; passa *= 1. - .62*smoothstep(0., 1., (min(s.y, larga.y) - max(s.x, larga.x))/(larga.y - larga.x))*clamp((k.w - p.y)*d/(.030*q), 0., 1.)*exp(-q*3.2);
    }
    float direta = passa*smoothstep(0., 1., ve/(lamp.y - lamp.x))/(1. + d*d*.75), difusa = (atan(vao.y) - atan(vao.x))*.05/(1. + d*d*6.);
    return (direta + difusa*(.4 + .6*passa))*(1. - smoothstep(1.4, 3.4, d))*(1. - smoothstep(.5, 1., p.y/(.03 + .16*d)));
  }`;
export const luzFresta = `if (uLuzQuarto.y > 0.) {
    float forca = fresta(vMundo)*uLuzQuarto.y;
    #if defined(PISO) && defined(USE_SHADOWMAP) && NUM_SPOT_LIGHT_SHADOWS > 0
    // No piso esta luz é bem mais forte que a lanterna e apagaria a sombra dela: aqui ela cede onde a lanterna está tapada. A lanterna é a primeira da lista por ser a única com imagem projetada.
    if (forca > .0005) {
      getSpotLightInfo(spotLights[0], geometryPosition, directLight); float facho = smoothstep(1., 9., directLight.color.r);
      if (facho > 0.) forca *= 1. - .62*facho*(1. - getShadow(spotShadowMap[0], spotLightShadows[0].shadowMapSize, 1., spotLightShadows[0].shadowBias, spotLightShadows[0].shadowRadius*1.5, vSpotLightCoord[0]));
    }
    #endif
    if (forca > .0005) { directLight.color = COR_QUARTO*forca; directLight.direction = normalize((viewMatrix*vec4(normalize(vec3((${QUARTO.x.toFixed(2)} + uLuzQuarto.x - vMundo.x)*.4, .22, -1.)), 0.)).xyz); RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }
  }`;

// uLanterna: posição e quanto a sombra dela aparece na faixa (só de perto; de longe a faixa é luz pura).
export function faixaDeLuz() {
  const m = new T.ShaderMaterial({ uniforms: { ...uFresta, uLanterna }, vertexShader: 'varying vec3 q; void main(){ vec4 p = modelMatrix*vec4(position, 1.); q = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }',
    fragmentShader: `${glslLuz} uniform vec4 uPedras[${PEDRAS}], uLanterna; varying vec3 q; void main(){
      float tapa = 0.; if (uLanterna.w > 0.) for (int i = 0; i < ${PEDRAS}; i++) {
        vec4 k = uPedras[i]; if (k.y <= q.z || k.y > .8) continue;
        vec2 s = mix(uLanterna.xy, q.xy, (uLanterna.z - k.y)/(uLanterna.z - q.z)); float alto = s.y/k.w, larga = i == ${PEDRAS - 1} ? k.z : k.z*sqrt(max(1. - alto*alto, 0.)), beira = .002 + .02*k.y;
        tapa = max(tapa, smoothstep(beira, -beira, abs(s.x - k.x) - larga)*smoothstep(beira, -beira, s.y - k.w));
      }
      gl_FragColor = vec4(COR_QUARTO*uLuzQuarto.y*(1. - .5*abs(q.x - ${QUARTO.x.toFixed(2)} - uLuzQuarto.x))*.45*(1. - .6*uLanterna.w*tapa), 1.); }` });
  return new T.Mesh(new T.PlaneGeometry(QUARTO.m * 2, .034).translate(QUARTO.x, .017, .017), m);
}

// Mede a silhueta de cada pedra vista da porta e fica com as que mais cortam a luz.
export function medePedras(grupos) {
  const m = new T.Matrix4(), v = new T.Vector3(), achadas = [];
  for (const g of grupos) for (let i = 0; i < g.count; i++) {
    g.getMatrixAt(i, m); const [x, z] = [m.elements[12] - QUARTO.x, m.elements[14]]; if (z > 2.6 || Math.abs(x) > QUARTO.m + z * .35) continue;
    const p = g.geometry.attributes.position; let a = 1e9, b = -1e9, alto = 0;
    for (let j = 0; j < p.count; j++) { v.fromBufferAttribute(p, j).applyMatrix4(m); a = Math.min(a, v.x); b = Math.max(b, v.x); alto = Math.max(alto, v.y); }
    achadas.push([(a + b) / 2, z, (b - a) / 2, alto]);
  }
  achadas.sort((a, b) => b[2] * Math.min(b[3], .03) - a[2] * Math.min(a[3], .03)).slice(0, PEDRAS - 1).forEach((q, i) => uFresta.uPedras.value[i].set(...q));
  return achadas.length;
}
