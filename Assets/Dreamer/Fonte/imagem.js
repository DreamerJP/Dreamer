import * as T from 'three';
import { camera, cena, gl, leve, opcao, u } from './base.js';

const HF = T.HalfFloatType, alvoCor = o => new T.WebGLRenderTarget(4, 4, { type: HF, depthBuffer: false, ...o });
const principal = new T.WebGLRenderTarget(4, 4, { type: HF, samples: leve ? 2 : 4, depthTexture: new T.DepthTexture(4, 4, T.UnsignedIntType) });
const ar = [alvoCor(), alvoCor()], NIVEIS = 6, brilhos = Array.from({ length: NIVEIS }, () => [alvoCor(), alvoCor()]);

const palco = new T.Scene(), olho = new T.Camera(), folha = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)));
folha.frustumCulled = false; palco.add(folha);
const passe = (uniforms, frag) => new T.ShaderMaterial({ glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms, vertexShader: 'out vec2 q; void main(){ q = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `precision highp sampler3D; precision highp sampler2DShadow; in vec2 q; out vec4 cor;\n${frag}` });
const roda = (m, alvo) => { folha.material = m; gl.setRenderTarget(alvo); gl.render(palco, olho); };

// Reflexo do piso: a cena vista por baixo, com níveis de desfoque para as partes foscas.
export const espelho = { imagem: { value: null }, matriz: { value: new T.Matrix4() } };
const reflexo = new T.WebGLRenderTarget(4, 4, { type: HF, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }), camEspelho = new T.PerspectiveCamera();
espelho.imagem.value = reflexo.texture;
const frente = new T.Vector3(), alvoE = new T.Vector3();
function refleteNoPiso(escondidos) {
  camera.getWorldDirection(frente);
  camEspelho.position.copy(camera.position); camEspelho.position.y *= -1;
  camEspelho.up.set(0, -1, 0);
  alvoE.copy(camEspelho.position).add(frente.setY(-frente.y));
  camEspelho.lookAt(alvoE);
  camEspelho.projectionMatrix.copy(camera.projectionMatrix); camEspelho.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
  camEspelho.updateMatrixWorld();
  espelho.matriz.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(camEspelho.projectionMatrix).multiply(camEspelho.matrixWorldInverse);
  const antes = escondidos.map(o => o.visible);
  escondidos.forEach(o => { o.visible = false; });
  espelho.imagem.value = null;
  gl.setRenderTarget(reflexo); gl.render(cena, camEspelho);
  espelho.imagem.value = reflexo.texture;
  escondidos.forEach((o, i) => { o.visible = antes[i]; });
}

const uAr = {
  ...u, prof: { value: principal.depthTexture }, sombra: { value: null }, cookie: { value: null }, mSombra: { value: new T.Matrix4() }, posL: { value: new T.Vector3() }, corL: { value: new T.Color() },
  invP: { value: camera.projectionMatrixInverse }, mundo: { value: camera.matrixWorld }, olho: { value: camera.position }, corLampada: { value: new T.Color() }, quadroN: { value: 0 }, nevoa: { value: 1 }, meio: { value: new T.Vector2() }
};
const mAr = passe(uAr, /* glsl */`
  uniform sampler2D prof, cookie; uniform sampler2DShadow sombra; uniform sampler3D uRuido; uniform mat4 mSombra, invP, mundo; uniform vec3 posL, corL, olho, uPosLampada, corLampada; uniform float uTempo, nevoa; uniform vec2 meio;
  vec3 vista(vec2 c){ vec4 p = invP*vec4(vec3(c, texture(prof, c).r)*2. - 1., 1.); return p.xyz/p.w; }
  void main(){
    vec3 P = vista(q); vec2 px = 1./meio;
    vec3 dx1 = vista(q + vec2(px.x, 0.)) - P, dx2 = P - vista(q - vec2(px.x, 0.)), dy1 = vista(q + vec2(0., px.y)) - P, dy2 = P - vista(q - vec2(0., px.y));
    vec3 N = normalize(cross(abs(dx1.z) < abs(dx2.z) ? dx1 : dx2, abs(dy1.z) < abs(dy2.z) ? dy1 : dy2));
    float ign = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
    float oc = 0.;
    const int A = ${leve ? 10 : 20};
    for (int i = 0; i < A; i++) {
      // Metade das amostras procura a sombra larga dos cantos, metade a sombra fina das frestas.
      float raio = (i & 1) == 0 ? .34 : .055, naTela = raio/(-P.z)*.5/(invP[1][1]);
      float f = (float(i) + ign)/float(A), a = (float(i)*2.399963 + ign*6.2831);
      vec3 d = vista(q + vec2(cos(a)*invP[1][1]/invP[0][0], sin(a))*naTela*mix(.06, 1., f*f)) - P; float l = length(d);
      oc += max(dot(N, d/max(l, 1e-4)) - .10, 0.)*smoothstep(raio*1.6, raio*.3, l);
    }
    cor.a = pow(clamp(1. - oc/float(A)*2.1, 0., 1.), 1.5);
    vec3 fim = (mundo*vec4(P, 1.)).xyz, dir = fim - olho; float L = min(length(dir), 9.); dir = normalize(dir);
    vec3 soma = vec3(0.);
    if (nevoa > 0.) {
      const int M = ${leve ? 10 : 26};
      float passo = L/float(M);
      for (int i = 0; i < M; i++) {
        vec3 p = olho + dir*passo*(float(i) + ign);
        vec4 s = mSombra*vec4(p, 1.); s.xyz /= s.w;
        if (s.w <= 0. || any(lessThan(s.xy, vec2(0.))) || any(greaterThan(s.xy, vec2(1.)))) continue;
        float d = distance(p, posL), livre = texture(sombra, vec3(s.xy, s.z - .0008));
        float po = .35 + 1.3*pow(texture(uRuido, p*.33 + vec3(uTempo*.012, -uTempo*.006, uTempo*.009)).r, 2.) *texture(uRuido, p*1.1 - uTempo*.013).g*1.6;
        soma += texture(cookie, s.xy).rgb*livre*po*smoothstep(3., 7., d)/(d*d + .4)*passo;
      }
      soma *= corL*nevoa;
    }
    // Halo da lâmpada: integral exata de uma luz pontual ao longo do raio.
    vec3 k = olho - uPosLampada; float b = dot(dir, k), c2 = dot(k, k), s2 = inversesqrt(max(c2 - b*b, .0004));
    soma += corLampada*s2*(atan((L + b)*s2) - atan(b*s2));
    cor.rgb = soma;
  }`);
const mBorra = passe({ t: { value: null }, prof: { value: principal.depthTexture }, eixo: { value: new T.Vector2() }, perto: { value: .1 }, longe: { value: 40 } }, `
  uniform sampler2D t, prof; uniform vec2 eixo; uniform float perto, longe;
  float z(vec2 c){ return perto*longe/(longe - texture(prof, c).r*(longe - perto)); }
  void main(){ float c = z(q), w = .2; vec4 s = texture(t, q)*w;
    for (int i = -4; i <= 4; i++) { if (i == 0) continue; vec2 k = q + eixo*float(i); float g = exp(-float(i*i)*.09)*.2*exp(-abs(z(k) - c)*9./c); s += texture(t, k)*g; w += g; }
    cor = s/w; }`);
const mDesce = passe({ t: { value: null }, px: { value: new T.Vector2() }, corte: { value: 0 } }, `
  uniform sampler2D t; uniform vec2 px; uniform float corte;
  vec3 a(float x, float y){ vec3 c = min(texture(t, q + vec2(x, y)*px).rgb, vec3(60.)); return corte > 0. ? c/(1. + dot(c, vec3(.3))*.12) : c; }
  void main(){ vec3 c = a(0., 0.)*.125 + (a(-2., 2.) + a(2., 2.) + a(-2., -2.) + a(2., -2.))*.03125 + (a(0., 2.) + a(-2., 0.) + a(2., 0.) + a(0., -2.))*.0625 + (a(-1., 1.) + a(1., 1.) + a(-1., -1.) + a(1., -1.))*.125;
    cor = vec4(c, 1.); }`);
const mSobe = passe({ t: { value: null }, mais: { value: null }, px: { value: new T.Vector2() } }, `
  uniform sampler2D t, mais; uniform vec2 px; vec3 a(float x, float y){ return texture(t, q + vec2(x, y)*px).rgb; }
  void main(){ vec3 c = a(0., 0.)*4. + (a(-1., 0.) + a(1., 0.) + a(0., 1.) + a(0., -1.))*2. + a(-1., -1.) + a(1., -1.) + a(-1., 1.) + a(1., 1.);
    cor = vec4(mix(texture(mais, q).rgb, c/16., .62), 1.); }`);
export const final = { t: { value: principal.texture }, a: { value: ar[0].texture }, b: { value: brilhos[0][1].texture }, uTempo: u.uTempo, res: u.uResolucao, escuro: { value: 1 }, exposicao: { value: 1 }, ruinaG: { value: 0 }, canto: { value: .9 }, ver: { value: opcao('ver') ?? 0 } };
const mFinal = passe(final, `
  uniform sampler2D t, a, b; uniform float uTempo, escuro, exposicao, ruinaG, canto, ver; uniform vec2 res;
  float acaso(vec2 p){ vec3 k = fract(vec3(p.xyx)*.1031); k += dot(k, k.yzx + 33.33); return fract((k.x + k.y)*k.z); }
  vec3 filme(vec3 x){ // AgX
    const mat3 E = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104);
    const mat3 I = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116);
    x = clamp((log2(max(E*x, 1e-10)) + 12.47393)/16.5, 0., 1.); vec3 y = x*x, z = y*y;
    x = 15.5*z*y - 40.14*z*x + 31.96*z - 6.868*y*x + .4298*y + .1191*x - .00232;
    return pow(max(I*x, 0.), vec3(2.2));
  }
  void main(){
    vec2 m = q - .5; float r2 = dot(m, m);
    vec2 d = m*r2*.0010;
    vec3 c = vec3(texture(t, q - d).r, texture(t, q).g, texture(t, q + d).b);
    vec4 ambiente = texture(a, q);
    c = c*mix(1., ambiente.a, canto) + ambiente.rgb;
    c = mix(c, texture(b, q).rgb, .07);
    if (ver == 1.) c = ambiente.aaa*.4; if (ver == 2.) c = ambiente.rgb;
    c *= exposicao*(1. - smoothstep(.16, .62, r2)*mix(.62, .66, ruinaG));
    c = filme(c*1.25);
    float l = dot(c, vec3(.2126, .7152, .0722));
    c = mix(vec3(l), c, mix(1.05, 1.0, ruinaG));
    c = pow(max(c, 0.), vec3(mix(1.12, 1.16, ruinaG)));
    c = mix(12.92*c, 1.055*pow(max(c, 1e-6), vec3(1./2.4)) - .055, step(.0031308, c));
    float g = acaso(gl_FragCoord.xy + fract(uTempo*7.13)*vec2(173.3, 91.7)) + acaso(gl_FragCoord.xy + fract(uTempo*5.71)*vec2(61.1, 211.9)) - 1.;
    c += g*mix(.012, .030, ruinaG)*(1. - l*.6);
    cor = vec4(c*(1. - escuro), 1.);
  }`);

export function medeImagem(w, h, densidade) {
  gl.setPixelRatio(densidade); gl.setSize(w, h, false);
  const W = Math.round(w * densidade), H = Math.round(h * densidade), mw = Math.ceil(W / 2), mh = Math.ceil(H / 2);
  u.uResolucao.value.set(W, H);
  principal.setSize(W, H); reflexo.setSize(leve ? mw >> 1 : mw, leve ? mh >> 1 : mh); ar.forEach(a => a.setSize(mw, mh)); uAr.meio.value.set(mw, mh);
  brilhos.forEach((b, i) => b.forEach(a => a.setSize(Math.max(2, W >> i + 1), Math.max(2, H >> i + 1))));
}

// Desenha num quadro minúsculo só para a placa receber formas, imagens e materiais antes de eles aparecerem.
const ensaio = new T.WebGLRenderTarget(48, 48, { type: HF, samples: principal.samples, depthTexture: new T.DepthTexture(48, 48, T.UnsignedIntType) });
export function ensaia(escondidos) {
  gl.shadowMap.needsUpdate = true; refleteNoPiso(escondidos);
  gl.setRenderTarget(ensaio); gl.render(cena, camera); gl.setRenderTarget(null);
}

export function desenha({ lanterna, lampada, escondidos }) {
  uAr.quadroN.value++;
  gl.shadowMap.needsUpdate = true;
  refleteNoPiso(escondidos);
  gl.setRenderTarget(principal); gl.render(cena, camera);
  const s = lanterna.shadow;
  uAr.sombra.value = s.map?.depthTexture ?? null; uAr.mSombra.value.copy(s.matrix); uAr.cookie.value = lanterna.map;
  uAr.posL.value.copy(lanterna.position); uAr.corL.value.copy(lanterna.color).multiplyScalar(lanterna.intensity * .0007);
  uAr.corLampada.value.copy(lampada.color).multiplyScalar(lampada.intensity * .0042);
  uAr.nevoa.value = uAr.sombra.value && lanterna.visible && lanterna.intensity > 0 ? 1 : 0;
  roda(mAr, ar[0]);
  const { x, y } = uAr.meio.value, b = mBorra.uniforms;
  b.t.value = ar[0].texture; b.eixo.value.set(1 / x, 0); roda(mBorra, ar[1]);
  b.t.value = ar[1].texture; b.eixo.value.set(0, 1 / y); roda(mBorra, ar[0]);
  let fonte = principal;
  brilhos.forEach(([a], i) => { const m = mDesce.uniforms; m.t.value = fonte.texture; m.px.value.set(1 / fonte.width, 1 / fonte.height); m.corte.value = i ? 0 : 1; roda(mDesce, a); fonte = a; });
  for (let i = NIVEIS - 2; i >= 0; i--) { const m = mSobe.uniforms, de = i === NIVEIS - 2 ? brilhos[i + 1][0] : brilhos[i + 1][1]; m.t.value = de.texture; m.mais.value = brilhos[i][0].texture; m.px.value.set(1 / de.width, 1 / de.height); roda(mSobe, brilhos[i][1]); }
  roda(mFinal, null);
}
