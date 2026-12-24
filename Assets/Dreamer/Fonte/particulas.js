import * as T from 'three';
import { TAM, cena, glslComum, leve, sorte, u } from './base.js';
import { ALTURA, ATE, DE, LIMPA, PORTAS } from './parede.js';
import { superficie } from './superficie.js';

const uP = { ...u, uCinza: { value: 0 }, mLuz: { value: new T.Matrix4() }, posL: { value: new T.Vector3() }, corL: { value: new T.Color() }, corLampada: { value: new T.Color() }, cookie: { value: null } };
export const particulas = uP;
let lascas, fumaca;

function nuvem(quantas, sorteia, { vert, frag, ordem, mistura = T.NormalBlending }) {
  const molde = new T.PlaneGeometry(1, 1), g = new T.InstancedBufferGeometry(), lugar = new Float32Array(quantas * 3), acaso = new Float32Array(quantas * 4);
  g.index = molde.index; g.setAttribute('position', molde.attributes.position); g.setAttribute('uv', molde.attributes.uv);
  for (let i = 0; i < quantas; i++) { lugar.set(sorteia(), i * 3); acaso.set([sorte(), sorte(), sorte(), sorte()], i * 4); }
  g.setAttribute('lugar', new T.InstancedBufferAttribute(lugar, 3)); g.setAttribute('acaso', new T.InstancedBufferAttribute(acaso, 4)); g.instanceCount = quantas;
  const m = new T.ShaderMaterial({ uniforms: uP, transparent: true, depthWrite: false, blending: mistura, side: T.DoubleSide,
    vertexShader: `${glslComum}\nattribute vec3 lugar; attribute vec4 acaso; uniform float uLente, uCinza; uniform vec2 uResolucao; varying vec2 q; varying vec4 s; varying float vida;\n${vert}`, fragmentShader: `${glslComum}\nvarying vec2 q; varying vec4 s; varying float vida;\n${frag}` });
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = ordem; cena.add(o);
  return o;
}

function montaLascas({ liso }) {
  const molde = new T.PlaneGeometry(1, 1, 7, 7), g = new T.InstancedBufferGeometry(), ids = [];
  for (const k of ['position', 'normal', 'uv']) g.setAttribute(k, molde.attributes[k]); g.index = molde.index;
  for (let x = Math.floor(DE / TAM) - 1; x <= ATE / TAM + 1; x++) for (let y = -1; y <= ALTURA / TAM + 2; y++) ids.push(x, y);
  g.setAttribute('celula', new T.InstancedBufferAttribute(new Float32Array(ids), 2)); g.instanceCount = ids.length / 2;
  const vao = (p, folga) => `step(abs(c.x - ${p.x.toFixed(3)}), ${(p.m + folga).toFixed(3)})*step(c.y, ${(p.h + folga).toFixed(3)})`;
  const lascaMat = superficie({
    chave: 'lasca', side: T.DoubleSide, texturas: { lC: liso.c, lN: liso.n, lR: liso.r },
    verticePars: `attribute vec2 celula; varying vec2 vId; varying float vGasto; varying float vSolto; varying float vBranco; vec2 resto; vec3 pF;
      mat3 gira(vec3 e, float a){ e = normalize(e); float c = cos(a), n = sin(a); return mat3(c) + (1. - c)*mat3(e*e.x, e*e.y, e*e.z) + n*mat3(0., e.z, -e.y, -e.z, 0., e.x, e.y, -e.x, 0.); }`,
    normalVert: `vec3 objectNormal;
      { vec2 c = centro(celula), h = h2(celula + 5.), k = h2(celula + 9.); vId = celula;
        float t = uAgora - instante(soltura(celula)), solta = .15 + 1.5*h.x*h.x, dura = 2.6 + 3.2*h.y, f = max(t - solta, 0.); vGasto = f/dura; vSolto = clamp(t/.5, 0., 2.);
        vec2 l = position.xy*TAM*2.7; resto = c + l;
        float an = (k.y - .5)*2.4, rolo = smoothstep(-.15, solta + .35, t)*step(0., t)*mix(.7, 2.9, k.x)*(1. + .05*sin(uTempo*17. + k.y*40.)), dobra = max(rolo, .02)/(TAM*1.5);
        vec2 e = vec2(sin(an), cos(an)), lado = vec2(e.y, -e.x); float s = dot(l, -e) + TAM*.55, r = max(s, 0.)*dobra, ao = s > 0. ? sin(r)/dobra : s;
        pF = vec3(lado*dot(l, lado) - e*(ao - TAM*.55), (1. - cos(r))/dobra); objectNormal = vec3(e*sin(r), cos(r));
        mat3 G = gira(vec3(h - .5, k.x - .35), f*(.35 + 1.5*k.y)); pF = G*pF*mix(1., .30 + .70*k.y*h.y, smoothstep(.2, 2.2, f)); objectNormal = G*objectNormal;
        float vaoF = ${vao(PORTAS[1], 0)}, vaoM = max(${vao(PORTAS[0], 0)}, ${vao(PORTAS[2], 0)}), moldura = max(max(${vao(PORTAS[0], .085)}, ${vao(PORTAS[1], .085)}), ${vao(PORTAS[2], .085)});
        vBranco = moldura; float z = vaoF > 0. ? -.010 : vaoM > 0. ? -.042 : moldura > 0. ? .034 : c.y < .13 ? .021 : .005;
        float cai = step(.90, h.y), g = smoothstep(0., 1.2, f);
        vec3 ar = (texture(uRuido, vec3(c*.23, uTempo*.035)).rgb - .5)*vec3(1.5, .7, .9) + (texture(uRuido, vec3(c*.9, uTempo*.09)).gbr - .5)*.45;
        pF += vec3(c, z) + ar*f*g*.55 + vec3(0., mix(.16 + .34*k.x, -.75*f*.6, cai)*f*g, (.05 + .17*h.x)*f);
        pF.y = max(pF.y, .012);
        if (t < 0. || vGasto > 1. || c.y > ${ALTURA.toFixed(2)}) pF = vec3(0., -60., 0.); }`,
    vertice: 'transformed = pF; vMetro = resto;',
    extra: 'varying vec2 vId; varying float vSolto; varying float vGasto; varying float vBranco;',
    limpo: `if (vBranco > .5) { S.cor = vec3(.52, .53, .53); S.rug = .5; } else { ${LIMPA} }`, ruina: '',
    fases: `{ vec2 id; float bd; escama(vMetro, id, bd); if (distance(id, vId) > .5) discard;
      float g = texture(uRuido, vec3(vMetro*5., .6)).r*.6 + texture(uRuido, vec3(vMetro*17., .2)).g*.4;
      if (g < vGasto*1.15 - .28 || bd < (.001 + .008*g)*min(vGasto*5., 1.)) discard;
      S = limpo(vMetro, vMundo); adoece(S, vec3(vMetro, 0.), max(campo(vec3(vMetro, 0.)) - soltura(id), 0.), id, 1., 1. - .8*smoothstep(0., .06, vGasto + .05*vSolto));
      if (!gl_FrontFacing) S.cor = vec3(.20, .195, .185)*(.55 + .7*g);
      S.cor = mix(S.cor, vec3(.030, .029, .028), smoothstep(.04, .62, vGasto + (g - .5)*.5)); S.cor *= 1. - .5*smoothstep(.12, .0, g - vGasto*1.15 + .28); S.rug = mix(S.rug, .95, min(vGasto*3., 1.)); }`
  });
  lascas = new T.Mesh(g, lascaMat); lascas.frustumCulled = false; lascas.receiveShadow = true; cena.add(lascas);
}

export function montaParticulas(m) {
  montaLascas(m);
  // Escuridão que sai de trás da tinta e sobe.
  fumaca = nuvem(leve ? 200 : 460, () => sorte() < .85 ? [sorte(-6, 8.2), sorte(.1, ALTURA), .10] : [sorte(-6, 8.2), .05, sorte(.2, 2.2)], { ordem: 4, vert: `
    void main(){ q = uv; s = acaso; float dura = 3.4 + 4.*acaso.x, t = uAgora - instante(campo(lugar)) - .1 - .6*acaso.w, k = clamp(t/dura, 0., 1.); vida = k;
      vec3 c = lugar + vec3((acaso.z - .5)*.22*t, .30*t*(1. - .3*k), .05 + (.05 + .12*acaso.w)*t);
      float tam = (.25 + 1.2*sqrt(k))*(.7 + .6*acaso.y), an = acaso.z*6.28 + t*(acaso.x - .5)*.3; vec2 g = mat2(cos(an), sin(an), -sin(an), cos(an))*position.xy*tam*step(0., t)*step(k, .999);
      vec4 v = viewMatrix*vec4(c, 1.); v.xy += g; gl_Position = projectionMatrix*v; }`,
    frag: `void main(){ vec2 p = q - .5; float b = texture(uRuido, vec3(q*.42 + s.xy*5., s.z + uTempo*.02)).r, m = texture(uRuido, vec3(q*1.25 + s.zw*5., uTempo*.04)).g;
      gl_FragColor = vec4(vec3(.0016, .0014, .0013), smoothstep(.5, .08, length(p))*smoothstep(.34, .80, b*.68 + m*.40)*smoothstep(0., .15, vida)*pow(1. - vida, 1.3)*.50); }` });

  // Cinza que cai devagar depois da mudança, visível onde a luz passa.
  nuvem(leve ? 260 : 900, () => [sorte(-6, 8.2), sorte(0, 3.2), .15 + 4 * sorte() ** 1.3], { ordem: 6, vert: `uniform mat4 mLuz; uniform vec3 posL, corL, corLampada; uniform sampler2D cookie; varying vec3 luz;
    void main(){ q = uv - .5; s = acaso; vida = 0.; vec3 c = lugar; c.x += 14.2*floor((cameraPosition.x - lugar.x)/14.2 + .5); c.y = mod(lugar.y - uTempo*(.05 + .07*acaso.x), 3.2); c += (texture(uRuido, vec3(lugar.xz*.2, uTempo*.03 + acaso.w)).rgb - .5)*vec3(.9, 0., .7);
      vec4 l = mLuz*vec4(c, 1.); l.xyz /= l.w; float d = distance(c, posL), dentro = step(0., l.w)*step(abs(l.x - .5), .5)*step(abs(l.y - .5), .5), e = distance(c, uPosLampada);
      luz = corL*textureLod(cookie, l.xy, 2.).rgb*dentro/(d*d + .3)*1.6 + corLampada*1.6/(e*e + .08);
      float an = acaso.y*6.28 + uTempo*(acaso.z - .5)*2.4, r = .0030 + .0055*acaso.x*acaso.x; vec2 g = mat2(cos(an), sin(an), -sin(an), cos(an))*(position.xy*vec2(1., .35 + .6*abs(sin(uTempo*(.6 + acaso.w) + acaso.x*9.))))*r*2.*step(.001, uCinza);
      vec4 v = viewMatrix*vec4(c, 1.); v.xy += g; vida = uCinza*smoothstep(0., .25, c.y)*smoothstep(3.2, 2.7, c.y); gl_Position = projectionMatrix*v; }`,
    frag: `varying vec3 luz; void main(){ float b = texture(uRuido, vec3(q*.35 + s.xy*6., s.z)).r; if (length(q) > .22 + .5*(b - .25)) discard; gl_FragColor = vec4(luz*.32 + .0006, vida*.9); }` });

  // Poeira parada no ar, visível só onde a luz passa.
  nuvem(leve ? 400 : 1200, () => [sorte(-6, 8.2), sorte(.05, 3.1), .12 + 5 * sorte()], { ordem: 7, mistura: T.AdditiveBlending, vert: `uniform mat4 mLuz; uniform vec3 posL, corL, corLampada; uniform sampler2D cookie; varying vec3 luz;
    void main(){ q = uv - .5; s = acaso; vida = 0.; vec3 c = lugar + vec3(14.2*floor((cameraPosition.x - lugar.x)/14.2 + .5), 0., 0.) + (texture(uRuido, lugar*.17 + uTempo*.011).rgb - .5)*1.1 + (texture(uRuido, lugar*.6 + uTempo*.02).gbr - .5)*.22;
      vec4 l = mLuz*vec4(c, 1.); l.xyz /= l.w; float d = distance(c, posL), dentro = step(0., l.w)*step(abs(l.x - .5), .5)*step(abs(l.y - .5), .5);
      luz = corL*textureLod(cookie, l.xy, 2.).rgb*dentro/(d*d + .3); float e = distance(c, uPosLampada); luz += corLampada/(e*e + .05);
      vec4 v = viewMatrix*vec4(c, 1.), a = projectionMatrix*v; float r = .0014*(.6 + 1.7*acaso.x*acaso.x), px = r*uResolucao.y/-v.z*uLente, m = max(px, .9); luz *= min(1., px*px/(m*m))*smoothstep(.3, .9, -v.z);
      a.xy += position.xy*m*2.6/uResolucao*a.w*2.; gl_Position = a; }`,
    frag: 'varying vec3 luz; void main(){ gl_FragColor = vec4(luz*smoothstep(.5, .1, length(q)), 1.); }' });
}

export const mostraParticulas = sim => { lascas.visible = fumaca.visible = sim; };
