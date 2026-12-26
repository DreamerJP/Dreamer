import * as T from 'three';
import { ATE, glslComum, u } from './base.js';
import { glslEscrita, uEscrita } from './letreiro.js';

/* Toda superfície tem dois estados, limpo e ruína, e a mudança passa de um ao outro pelo mesmo campo no espaço.
   `limpo` e `ruina` são trechos que preenchem S.cor, S.n, S.rug, S.metal e S.ao a partir de uv (metros) e p (mundo). */
const inteiras = new Map();
export function superficie(partes, soLimpa = false) {
  const { limpo, ruina, texturas = {}, extra = '', depois = '', soDepois = false, vertice = '', verticePars = '', normalVert = '', fases = '', chao = false, nivelLuz = -1, ganhoLuz = 1, luzes = '', escreve = false, chave, ...resto } = partes;
  const m = new T.MeshStandardMaterial({ envMapIntensity: 1, ...resto });
  const uniformes = { ...u, ...(escreve ? uEscrita : {}), ...texturas };
  m.customProgramCacheKey = () => soLimpa ? `${chave}-limpa` : chave;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniformes);
    const nomes = Object.keys(texturas).filter(k => texturas[k].value?.isTexture).map(k => `uniform sampler2D ${k};`).join('\n');
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${glslComum}\nvarying vec3 vMundo; varying vec2 vMetro;\n${verticePars}`)
      .replace('#include <beginnormal_vertex>', normalVert || '#include <beginnormal_vertex>')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvMetro = uv;\n${vertice}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 w = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          w = instanceMatrix * w; vMetro += instanceMatrix[3].xz * 1.7;
        #endif
        vMundo = (modelMatrix * w).xyz; }`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${chao && chave === 'piso' ? '#define PISO\n' : ''}${glslComum}\nvarying vec3 vMundo; varying vec2 vMetro;\n${nomes}
        struct Sup { vec3 cor; vec3 n; float rug; float metal; float ao; };
        const vec3 LUM1 = vec3(-1.15, 3.17, 1.4), LUM2 = vec3(4.85, 3.17, 1.4), COR_LUMINARIA = vec3(.90, .96, 1.04), COR_ARANDELA = vec3(1.25, .86, .46);
        vec3 nrm(sampler2D t, vec2 c){ return texture2D(t, c).xyz*2. - 1.; }
        mat3 base(vec3 olho, vec3 N, vec2 c){
          vec3 a = dFdx(olho), b = dFdy(olho); vec2 s = dFdx(c), t = dFdy(c);
          vec3 q = cross(b, N), r = cross(N, a), X = q*s.x + r*t.x, Y = q*s.y + r*t.y;
          float d = max(dot(X, X), dot(Y, Y)); return mat3(X*(d == 0. ? 0. : inversesqrt(d)), Y*(d == 0. ? 0. : inversesqrt(d)), N);
        }
        // Foto dividida pela própria média: sobra só a variação real da tinta, para tingir com a cor da cena.
        vec3 foto(sampler2D t, vec2 c){ return texture2D(t, c).rgb/max(textureLod(t, c, 12.).rgb, vec3(.01)); }
        float lum(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
        // Antes de soltar: a mancha escorre por baixo da tinta, que racha em escamas.
        void adoece(inout Sup S, vec3 p, float v, vec2 id, float bd, float forca){
          float a = smoothstep(1.7, .05, v), r = smoothstep(.75, .10, v);
          float veio = texture(uRuido, vec3(p.x*1.5, p.y*.20, .37 + p.z*.2)).r*.62 + texture(uRuido, p*2.3).g*.30 + texture(uRuido, p*7.).b*.12;
          float mancha = smoothstep(.84 - .36*a, .96 - .36*a, veio)*a;
          S.cor = mix(S.cor, S.cor*vec3(.30, .145, .085), mancha*.92*forca); S.cor *= 1. - .22*a; S.rug = mix(S.rug, .30, mancha*.6); S.metal *= 1. - a;
          S.n.xy += (h2(id + 3.) - .5)*.30*r; S.cor *= 1. - .60*r*smoothstep(.0022, .0004, bd);
        }
        float tapa(float t, vec2 c, vec2 a, vec2 b){ vec2 d = max(a - c, c - b); float k = .004 + .05*t; return t <= 0. || t >= 1. ? 0. : 1. - smoothstep(-k, k, max(d.x, d.y)); }
        // Sombra calculada, sem mapa: mesa e abajur não se mexem, e mais uma luz com mapa pesaria em todos os materiais.
        float luzAbajur(vec3 p, out vec3 L){
          vec3 d = uAbajur - p; float q = dot(d, d); L = d/sqrt(q); if (q > 9.) return 0.;
          float sai = .34 + smoothstep(.68, .84, -L.y) + smoothstep(.44, .62, L.y), t = (uTampo.max.y - p.y)/d.y, z = (uFila.min.z + uFila.max.z)*.5, f = (z - p.z)/d.z;
          if (p.y < uTampo.max.y - .008) sai *= 1. - .9*tapa(t, p.xz + d.xz*t, uTampo.min.xz, uTampo.max.xz);
          if (p.z < uFila.min.z) sai *= 1. - tapa(f, p.xy + d.xy*f, uFila.min.xy, uFila.max.xy);
          return sai/(q + .16)*(1. - smoothstep(4., 9., q));
        }
        ${escreve ? glslEscrita : ''}
        ${extra}
        Sup limpo(vec2 uv, vec3 p){ Sup S = Sup(vec3(.5), vec3(0,0,1), .8, 0., 1.); ${limpo} return S; }
        Sup ruina(vec2 uv, vec3 p){ Sup S = Sup(vec3(.5), vec3(0,0,1), .8, 0., 1.); ${ruina} return S; }`)
      .replace('#include <map_fragment>', `
        Sup S; vec3 brilho = vec3(0.); float v = -99.;
        ${soLimpa ? 'S = limpo(vMetro, vMundo);' : fases || `if (uFase == 0) S = limpo(vMetro, vMundo);
        else if (uFase == 2 || ${soDepois} || vMundo.x > ${ATE.toFixed(2)}) S = ruina(vMetro, vMundo);
        else {
          vec2 id = vec2(0.); float bd = 1.;
          ${chao ? 'v = campo(vMundo) - uFrente + (texture(uRuido, vMundo*4.).r - .5)*.5;' : 'escama(vMundo.xy, id, bd); v = soltura(id) - uFrente;'}
          if (v > 0.) { S = limpo(vMetro, vMundo); adoece(S, vMundo, max(campo(vMundo) - uFrente, 0.), id, bd, 1.); }
          else {
            S = ruina(vMetro, vMundo); float fresco = smoothstep(-1.9, 0., v);
            S.cor = mix(S.cor, S.cor*vec3(.52, .21, .15), fresco*.8); S.rug = mix(S.rug, .30, fresco*.55);
          }
        }`}
        ${escreve ? 'if (uFase > 0) risca(S.cor, S.rug, brilho, vMundo);' : ''}
        ${depois}
        diffuseColor.rgb = S.cor;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(S.rug, .05, 1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = S.metal;')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(base(-vViewPosition, normal, vMetro) * S.n);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += brilho;')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        ${soLimpa || chave === 'cupula' ? '' : `if (uAcesa > 0.) {
          vec3 L; float forca = luzAbajur(vMundo, L)*uAcesa;
          if (forca > .001) { directLight.color = vec3(1., .47, .17)*forca*1.4; directLight.direction = normalize((viewMatrix*vec4(L, 0.)).xyz); RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }
        }`}
        ${soLimpa ? '' : luzes}
        if (uAssada.x + uAssada.y > 0.) {
          vec3 l = luzAssada(vMundo, ${chao && chave === 'piso'}, ${nivelLuz.toFixed(1)})*${ganhoLuz.toFixed(2)}, eu = normalize(cameraPosition - vMundo);
          vec3 nG = inverseTransformDirection(nonPerturbedNormal, viewMatrix), nD = inverseTransformDirection(normal, viewMatrix), nF = ${chao ? 'nG' : 'vec3(0., 0., 1.)'};
          float a2 = max(material.roughness*material.roughness, .02); a2 *= a2; vec3 F0 = material.specularColorBlended;
          vec3 luzes[3] = vec3[3](vec3(clamp(vMundo.x, LUM1.x - .6, LUM1.x + .6), LUM1.yz), vec3(clamp(vMundo.x, LUM2.x - .6, LUM2.x + .6), LUM2.yz), uPosLampada);
          float p1 = 1./dot(luzes[0] - vMundo, luzes[0] - vMundo), p2 = 1./dot(luzes[1] - vMundo, luzes[1] - vMundo); vec3 parte = vec3(p1, p2, p1 + p2)/(p1 + p2);
          for (int i = 0; i < 3; i++) {
            // A imagem guarda a luz que chega na face de frente; o desvio do relevo fino e das faces de lado sai da direção da luz mais próxima.
            vec3 L = normalize(luzes[i] - vMundo); float reto = max(dot(nF, L), .12), k = clamp((max(dot(nD, L), 0.) + .22)/(reto + .22), .12, 1.9);
            vec3 chega = i < 2 ? COR_LUMINARIA*l.r*uAssada.x*parte[i] : COR_ARANDELA*l.g*uAssada.y;
            reflectedLight.indirectDiffuse += material.diffuseContribution*chega*k;
            vec3 H = normalize(L + eu); float nh = max(dot(nD, H), 0.), nl = max(dot(nD, L), 0.), nv = max(dot(nD, eu), .05), d = nh*nh*(a2 - 1.) + 1.;
            vec3 F = F0 + (1. - F0)*pow(1. - max(dot(H, eu), 0.), 5.);
            reflectedLight.indirectSpecular += min(chega/reto*nl*F*a2/(4.*d*d*mix(nl, 1., .5)*mix(nv, 1., .5)), vec3(4.));
          }
        }`)
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= S.ao; reflectedLight.indirectSpecular *= S.ao; reflectedLight.directDiffuse *= mix(1., S.ao, .5);');
  };
  m.userData.partes = partes;
  return m;
}
// Enquanto só existe o corredor limpo, a placa compila só essa metade de cada material: a da ruína é a parte demorada.
export function soLimpo(raizes) {
  for (const raiz of raizes) raiz.traverse(o => {
    const { partes } = o.material?.userData ?? {}; if (!partes) return;
    inteiras.set(o, o.material); o.material = o.material.userData.limpa ??= superficie({ ...partes, ruina: '', vertice: '', escreve: false }, true);
  });
}
const veste = qual => { for (const [o, m] of inteiras) o.material = qual === 'inteira' ? m : m.userData.limpa; };
export function comInteiras(faz) { veste('inteira'); faz(); veste('limpa'); }
export function voltaInteiras() { veste('inteira'); for (const m of new Set(inteiras.values())) { m.userData.limpa.dispose(); delete m.userData.limpa; } inteiras.clear(); }

// Coordenadas em metros pela face dominante, para o desenho do material não esticar em nenhuma peça.
export function metros(g, sorteio = 0) {
  g = g.index ? g.toNonIndexed() : g;
  const p = g.attributes.position, c = new Float32Array(p.count * 2), a = new T.Vector3(), b = new T.Vector3(), d = new T.Vector3(), n = new T.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); d.fromBufferAttribute(p, i + 2);
    n.crossVectors(b.clone().sub(a), d.clone().sub(a));
    const x = Math.abs(n.x), y = Math.abs(n.y), z = Math.abs(n.z);
    [a, b, d].forEach((q, k) => {
      const [s, t] = z >= x && z >= y ? [n.z < 0 ? -q.x : q.x, q.y] : x >= y ? [n.x > 0 ? -q.z : q.z, q.y] : [q.x, n.y > 0 ? -q.z : q.z];
      c[(i + k) * 2] = s + sorteio * 1.37; c[(i + k) * 2 + 1] = t + sorteio * 2.11;
    });
  }
  g.setAttribute('uv', new T.BufferAttribute(c, 2));
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
  return g;
}
