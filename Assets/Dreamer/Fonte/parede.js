import * as T from 'three';
import { ALEM, ALTURA, ATE, DE, FIM, QUARTO, cena, gl, glslComum, leve, maximo, u, vazia } from './base.js';
import { glslFresta, luzFresta, uFresta } from './fresta.js';
import { superficie } from './superficie.js';

export { ALTURA, ATE, DE };
// Centro, meia largura do vão e altura do vão de cada porta.
export const PORTAS = [{ x: -2.49, m: .44, h: 2.0 }, { x: 0, m: .655, h: 2.02 }, { x: 3.88, m: .44, h: 2.0 }];
// Portas que só existem na ruína, e o vão alto do ventilador.
export const PORTAS_FUNDO = [{ x: 9.95, m: .44, h: 2.0 }, { x: 18.6, m: .44, h: 2.0 }, { x: 25.6, m: .655, h: 2.02 }];
export const VENTILADOR = { x: 13.4, m: .60, de: 1.12, h: 2.32 };
const VAOS = [...PORTAS, ...PORTAS_FUNDO, VENTILADOR], MEIO = (ATE + FIM) / 2;
export const TRECHOS = [[DE, ATE], [ATE, MEIO], [MEIO, FIM - 1], [FIM - 1, ALEM]];

/* A ruína da parede é composta uma vez só, na placa de vídeo, em duas imagens do tamanho da parede inteira:
   assim nenhum trecho se repete e o custo por quadro é o de ler uma textura pronta. */
function assaRuina({ peel, reboco, mofo, ferrugem }, de, ate) {
  const vaos = VAOS.filter(v => v.x > de - 2 && v.x < ate + 2);
  const w = Math.min(Math.round((ate - de) * (leve ? 200 : 410) / 4) * 4, gl.capabilities.maxTextureSize), h = Math.round(w * ALTURA / (ate - de) / 4) * 4;
  const alvo = new T.WebGLRenderTarget(w, h, { count: 2, depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: Math.min(8, maximo) });
  const m = new T.ShaderMaterial({
    glslVersion: T.GLSL3, depthTest: false,
    uniforms: { ...u, pC: peel.c, pN: peel.n, pR: peel.r, rC: reboco.c, rN: reboco.n, rR: reboco.r, mC: mofo.c, mN: mofo.n, fC: ferrugem.c, fN: ferrugem.n },
    vertexShader: 'out vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `${glslComum}
      in vec2 q; layout(location = 0) out vec4 sCor; layout(location = 1) out vec4 sNor;
      uniform sampler2D pC, pN, pR, rC, rN, rR, mC, mN, fC, fN;
      float lum(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
      float n1(vec2 p, float z){ return texture(uRuido, vec3(p, z)).r; }
      float n2(vec2 p, float z){ return texture(uRuido, vec3(p, z)).g; }
      float porta(vec2 p, float x, float m, float b, float h){ vec2 d = vec2(abs(p.x - x) - m - .1, max(p.y - h - .1, b - .1 - p.y)); return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
      float dPortas(vec2 p){ return ${vaos.map(p => `porta(p, ${p.x.toFixed(3)}, ${p.m.toFixed(3)}, ${(p.de ?? -9).toFixed(3)}, ${p.h.toFixed(3)})`).reduce((a, b) => `min(${a}, ${b})`, '9.')}; }
      // Positivo onde o reboco caiu; a borda segue as trincas da textura.
      float queda(vec2 p){
        float d = dPortas(p), f = (n1(p*.16, .13) - .5)*1.5 + (n2(p*.55, .4) - .5)*.95 + (n1(p*2.1, .7) - .5)*.34 + (n2(p*8., .2) - .5)*.10;
        return f - .43 + .30*exp(-d*3.2) + .16*smoothstep(2.5, 3.2, p.y) + .15*smoothstep(.55, .0, p.y);
      }
      float tinta(vec2 p){
        float f = (n2(p*.21, .9) - .5)*1.2 + (n1(p*.8, .55) - .5)*1.0 + (n2(p*3.3, .1) - .5)*.55 + (n1(p*11., .33) - .5)*.2;
        return .13 - f - .12*exp(-dPortas(p)*2.5);
      }
      float relevo(vec2 p){ return -.026*smoothstep(-.004, .028, queda(p)) - .0022*smoothstep(.02, -.01, tinta(p)); }
      void main(){
        vec2 p = vec2(mix(${de.toFixed(2)}, ${ate.toFixed(2)}, q.x), q.y*${ALTURA.toFixed(2)});
        vec2 a = p/1.8, b = p/1.85 + vec2(.13, .41), c = p/2.9 + .2;
        vec3 cP = texture(pC, a).rgb, cR = texture(rC, b).rgb, cM = texture(mC, c).rgb, rP = texture(pR, a).rgb, rR_ = texture(rR, b).rgb;
        float resta = smoothstep(.05, .12, cP.r - cP.g), Q = queda(p), K = tinta(p);
        float caiu = smoothstep(-.002, .010, Q), pintado = resta*smoothstep(-.012, .012, K)*(1. - caiu);
        float sujo = lum(cM)/.42;
        vec3 velha = vec3(.108, .114, .108)*(.55 + 1.5*lum(cP)/.2*.45)*mix(1., sujo, .75);
        vec3 nua = mix(vec3(lum(cR)), cR, .30)*vec3(1., .96, .87)*mix(1., sujo, .85)*.60;
        vec3 cF = texture(fC, p/1.7 + .37).rgb, funda = mix(vec3(lum(cF)), cF, .62)*vec3(.45, .345, .25)*mix(1., sujo, .9)*(.30 + 1.1*n1(p*1.3, .28))*(.55 + .9*n2(p*5.5, .66))*(.6 + .8*smoothstep(.10, .30, lum(cF)));
        vec3 cor = mix(mix(nua, funda, caiu), velha, pintado);
        float oco = smoothstep(.09, -.01, Q)*step(0., Q);
        float ao = mix(rP.r, rR_.r, 1. - pintado)*(1. - .55*oco);
        cor *= 1. - .25*smoothstep(.02, .0, abs(K))*(1. - caiu);
        // Água que desceu do teto: riscos longos, mais fortes perto da origem.
        float veio = smoothstep(.50, .74, n1(vec2(p.x*1.9, p.y*.07), .21)*.55 + n2(vec2(p.x*5.7, p.y*.12), .6)*.5);
        float ate = smoothstep(.15 + 2.6*n2(vec2(p.x*.9, .5), .8), 3.3, p.y);
        cor *= mix(vec3(1.), vec3(.16, .145, .12), veio*ate*.92);
        // Mofo preto que desce em faixas e ferrugem que sangra por baixo do que caiu.
        float mofo_ = smoothstep(.41, .66, n2(vec2(p.x*1.15, p.y*.16), .84)*.6 + n1(p*1.9, .44)*.28 + n2(p*7., .5)*.16 + .30*(.55 - sujo));
        cor *= mix(vec3(1.), vec3(.13, .13, .115), mofo_*.92);
        float sangra = smoothstep(.56, .80, n1(vec2(p.x*1.25 + .06*n2(p*1.3, .2), p.y*.13), .71)*.50 + n2(vec2(p.x*4.1, p.y*.30), .15)*.20 + n1(p*.45, .93)*.42)*smoothstep(3.1, 1.6, p.y + (n2(vec2(p.x*2.1, .3), .4) - .5)*2.4);
        cor = mix(cor, vec3(.040, .013, .008)*(.4 + 1.2*n1(p*5., .2)), sangra*.62);
        cor *= mix(vec3(1.), vec3(.42, .38, .32), smoothstep(.75, .0, p.y + (n1(p*.9, .3) - .5)*.7)*.8);
        cor *= mix(vec3(1.), vec3(.35), smoothstep(2.5, 3.3, p.y + (n1(p*.6, .8) - .5)*.8)*.8);
        cor *= .72 + .56*n1(p*.31, .47);
        vec3 nP = texture(pN, a).xyz*2. - 1., nR = texture(rN, b).xyz*2. - 1., nM = texture(mN, c).xyz*2. - 1.;
        vec3 nF = texture(fN, p/1.7 + .37).xyz*2. - 1.; vec3 N = mix(mix(nR*vec3(1.25, 1.25, 1.), nF*vec3(2.2, 2.2, 1.), caiu), nP*vec3(1.2, 1.2, 1.), pintado); N.xy += nM.xy*.35;
        const float e = .0022;
        N.xy -= vec2(relevo(p + vec2(e, 0.)) - relevo(p - vec2(e, 0.)), relevo(p + vec2(0., e)) - relevo(p - vec2(0., e)))/(2.*e)*.9;
        N = normalize(N);
        float alt = relevo(p) + (1. - caiu)*(rP.b - .55)*.010 + (1. - pintado)*(rR_.b - .85)*.016;
        sCor = vec4(sqrt(clamp(cor, 0., 1.)), clamp(alt/.06 + .75, 0., 1.));
        sNor = vec4(N.xy*.5 + .5, clamp(mix(.93, .62 + .2*rP.g, pintado) - .25*veio*ate - .30*sangra, 0., 1.), ao);
      }` });
  const malha = new T.Mesh(new T.PlaneGeometry(2, 2), m), palco = new T.Scene().add(malha);
  malha.frustumCulled = false;
  gl.setRenderTarget(alvo); gl.render(palco, new T.Camera()); gl.setRenderTarget(null);
  m.dispose(); malha.geometry.dispose();
  return alvo.textures;
}

function grade(passo, de, ate) {
  const vaos = VAOS.filter(v => v.x > de && v.x < ate);
  const linha = (a, b, cortes) => {
    const r = [a, ...new Set(cortes.filter(c => c > a && c < b).sort((p, q) => p - q)), b], s = [];
    for (let i = 0; i < r.length - 1; i++) { const n = Math.max(1, Math.round((r[i + 1] - r[i]) / passo)); for (let k = 0; k < n; k++) s.push(r[i] + (r[i + 1] - r[i]) * k / n); }
    return [...s, b];
  };
  const xs = linha(de, ate, vaos.flatMap(p => [p.x - p.m, p.x + p.m])), ys = linha(0, ALTURA, vaos.flatMap(p => [p.de ?? 0, p.h])), pos = [], nor = [], uv = [], idx = [];
  for (const y of ys) for (const x of xs) { pos.push(x, y, 0); nor.push(0, 0, 1); uv.push(x, y); }
  const W = xs.length, dentro = (x, y) => vaos.some(p => Math.abs(x - p.x) < p.m && y < p.h && y > (p.de ?? 0));
  for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < W - 1; i++) {
    if (dentro((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2)) continue;
    const a = j * W + i; idx.push(a, a + 1, a + W + 1, a, a + W + 1, a + W);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  return g.setIndex(idx);
}

export const LIMPA = `float f1 = lum(foto(lC, uv/2. + .13)), f2 = lum(foto(lC, uv.yx/3.7 + .41));
      S.cor = vec3(.080, .095, .113)*pow(f1, .85)*pow(f2, .55)*(.92 + .16*texture(uRuido, vec3(uv*.13, .5)).r)*mix(.80, 1., smoothstep(.0, .40, uv.y + .35*(f1 - 1.) + .25*texture(uRuido, vec3(uv*.8, .1)).r));
      S.n = nrm(lN, uv/2. + .13)*vec3(.75, .75, 1.) + nrm(lN, uv/.62)*vec3(.30, .30, 0.); S.rug = clamp(.40 + .55*texture2D(lR, uv/2. + .13).g - .35*(f1 - 1.), .3, 1.);`;
const naParede = 'uniform vec2 uTrecho; vec2 noMapa(vec2 p){ return vec2((p.x - uTrecho.x)/uTrecho.y, p.y/' + ALTURA.toFixed(2) + '); }';
function trechoDeParede(m, de, ate) {
  const texturas = { aC: { value: vazia }, aN: { value: vazia }, lC: m.liso.c, lN: m.liso.n, lR: m.liso.r, uTrecho: { value: new T.Vector2(de, ate - de) } };
  const mat = superficie({
    chave: 'parede', escreve: true, texturas, extra: naParede,
    verticePars: `uniform sampler2D aC; ${naParede}`,
    vertice: `if (uFase > 0) { vec3 w = (modelMatrix*vec4(position, 1.)).xyz;
      float k = uFase == 2 || w.x >= ${ATE.toFixed(2)} ? 1. : smoothstep(-.35, -1.2, campo(w) - uFrente);
      transformed.z += (texture2D(aC, noMapa(uv)).a - .75)*.06*k; }`,
    limpo: LIMPA,
    ruina: `vec2 k = noMapa(uv); vec4 c = texture2D(aC, k), n = texture2D(aN, k);
      S.cor = c.rgb*c.rgb; S.n.xy = n.xy*2. - 1.; S.n.z = sqrt(max(.05, 1. - dot(S.n.xy, S.n.xy))); S.rug = n.z; S.ao = n.w;`
  });
  const malha = new T.Mesh(grade(leve ? .035 : .016, de, ate), mat);
  malha.castShadow = malha.receiveShadow = true;
  cena.add(malha);
  return { malha, assa() { [texturas.aC.value, texturas.aN.value] = assaRuina(m, de, ate); } };
}
export const montaParede = (m, trecho) => trechoDeParede(m, ...TRECHOS[trecho]);

export function montaPisoETeto(m, espelho) {
  const texturas = { lC: m.piso.c, lN: m.piso.n, lR: m.piso.r, rC: m.pisoRuim.c, rN: m.pisoRuim.n, rR: m.pisoRuim.r, uEspelho: espelho.imagem, uMEspelho: espelho.matriz, ...uFresta };
  const plano = (y, vira) => {
    const g = new T.PlaneGeometry(ALEM - DE, 10.5).rotateX(vira ? Math.PI / 2 : -Math.PI / 2).translate((DE + ALEM) / 2, y, 1.65), p = g.attributes.position, c = g.attributes.uv;
    for (let i = 0; i < p.count; i++) c.setXY(i, p.getX(i), vira ? p.getZ(i) : -p.getZ(i));
    return g;
  };
  const piso = new T.Mesh(plano(0), superficie({
    chave: 'piso', chao: true, texturas, extra: `uniform mat4 uMEspelho; float molhado = 0.; ${glslFresta}`, luzes: luzFresta,
    limpo: `vec3 c = foto(lC, uv/2.7), g = foto(lC, uv.yx/5.3 + .37); float k = lum(c), k2 = lum(g);
      S.cor = vec3(.058, .063, .069)*pow(mix(k, 1., .45), 1.3)*pow(k2, 1.5)*(.72 + .56*texture(uRuido, vec3(uv*.21, .4)).r);
      S.n = nrm(lN, uv/2.7)*vec3(.35, .35, 1.); S.rug = clamp(.30 + .55*(texture2D(lR, uv/2.7).g - .5) + .5*(1. - k2), .16, .8);`,
    ruina: `vec3 r = texture2D(rR, uv/2.6).rgb, c = texture2D(rC, uv/2.6).rgb;
      float poca = texture(uRuido, vec3(uv*.17, .62)).r*.75 + texture(uRuido, vec3(uv*.6, .1)).g*.25 - (r.b - .55)*.5;
      // Poça não mostra sombra: diante da porta trancada o piso é seco.
      poca -= .34*smoothstep(1.9, .7, abs(p.x - ${QUARTO.x.toFixed(2)}));
      molhado = smoothstep(.53, .60, poca)*smoothstep(-.05, .35, p.z);
      float umido = smoothstep(.38, .58, poca);
      S.cor = mix(vec3(lum(c)), c, .55)*vec3(.98, .90, .80)*.62*(.6 + .8*texture(uRuido, vec3(uv*.5, .3)).b)*mix(1., .36, umido);
      S.n = normalize(mix(nrm(rN, uv/2.6)*vec3(1.5, 1.5, 1.), vec3(0., 0., 1.), molhado*.97)); S.rug = mix(mix(.92, .5, umido), .06, molhado); S.ao = r.r;`,
    depois: `{ vec4 q = uMEspelho*vec4(vMundo, 1.); vec2 k = q.xy/q.w + S.n.xy*mix(.05, .018, molhado);
      vec3 olho = normalize(cameraPosition - vMundo); float F = .04 + .96*pow(1. - max(olho.y, 0.), 5.);
      bool r = uFase == 2 || (uFase == 1 && v < 0.);
      vec3 e = vec3(0.);
      if (r) { float nivel = mix(5.5, .4, molhado); e = textureLod(uEspelho, k, nivel).rgb*.6 + textureLod(uEspelho, k + vec2(0., .01), nivel + 1.).rgb*.4; }
      else {
        // Piso polido: o reflexo é nítido no encontro com a parede, desfaz-se com a distância e estica na vertical.
        float longe = .10 + vMundo.z*(.30 + 1.1*S.rug), nivel = clamp(log2(longe*26.), .6, 4.6), p = 0.;
        for (int i = -4; i <= 4; i++) { float f = float(i)/4., g = exp(-f*f*2.2); e += textureLod(uEspelho, k + vec2(f*.004*longe, f*.085*longe), nivel).rgb*g; p += g; } e /= p;
      }
      e = e/(1. + lum(e)*.18); brilho += e*(r ? mix(.05, 1., molhado)*(F*1.5 + .03) : F*(1.55 - 1.4*S.rug)); }`
  }));
  piso.receiveShadow = true;
  const teto = new T.Mesh(plano(ALTURA, true), superficie({
    chave: 'teto', chao: true, ganhoLuz: .7, texturas: { rC: m.pisoRuim.c, rN: m.pisoRuim.n },
    limpo: 'S.cor = vec3(.05, .058, .066); S.rug = .8;', ruina: 'S.cor = texture2D(rC, uv/2.3).rgb*.5; S.n = nrm(rN, uv/2.3); S.rug = .95;'
  }));
  teto.receiveShadow = true;
  cena.add(piso, teto);
  return piso;
}
