// Traça a luz do corredor limpo, com rebatimento, a partir da cena já montada na página. Quem abre isto é o assar.mjs.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshBVH, MeshBVHUniformStruct, FloatVertexAttributeTexture, BVHShaderGLSL } from 'three-mesh-bvh';
const COR = { parede: .095, madeira: .58, 'ferro-branco': .63, 'ferro-cinza': .125, latao: .2, rodape: .045, piso: .13, teto: .06 };
const DE = -6.4, ATE = 8.6, ALTURA = 3.22, FUNDO = 3.3, LAMP = [-.015, 2.40, .17];
const LUM = [[-1.15, 3.17, 1.4], [4.85, 3.17, 1.4]], MEIO = [.60, .10];
const espera = () => new Promise(r => setTimeout(r));
async function assaCorredor(amostras) {
  const gs = [], frente = [];
  const junta = (o, cor, lista) => {
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry; const q = new T.BufferGeometry(), M = new T.Matrix4().fromArray(o.matrixWorld.elements);
    q.setAttribute('position', new T.BufferAttribute(new Float32Array(g.attributes.position.array), 3)); q.setAttribute('normal', new T.BufferAttribute(new Float32Array(g.attributes.normal.array), 3));
    q.setAttribute('color', new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(cor), 1)); q.applyMatrix4(M); lista.forEach(l => l.push(q));
  };
  obj.cena.updateMatrixWorld(true);
  obj.cena.traverse(o => { if (!o.isMesh || o.isInstancedMesh) return; for (let p = o; p; p = p.parent) if (!p.visible) return; const k = o.material.customProgramCacheKey(); if (!(k in COR)) return; junta(o, COR[k], k === 'ferro-cinza' || k === 'piso' || k === 'teto' ? [gs] : [gs, frente]); });
  const extra = (g, cor) => junta(new T.Mesh(g), cor, [gs]);
  extra(new T.PlaneGeometry(ATE - DE, ALTURA).rotateY(Math.PI).translate((DE + ATE) / 2, ALTURA / 2, FUNDO), .095);
  extra(new T.PlaneGeometry(FUNDO, ALTURA).rotateY(Math.PI / 2).translate(DE, ALTURA / 2, FUNDO / 2), .06); extra(new T.PlaneGeometry(FUNDO, ALTURA).rotateY(-Math.PI / 2).translate(ATE, ALTURA / 2, FUNDO / 2), .06);
  // Tampa e grade da arandela, que recortam a luz na parede.
  const [lx, ly, lz] = LAMP; extra(new T.CylinderGeometry(.030, .056, .05, 24).translate(lx, ly + .085, lz), .2); extra(new T.CylinderGeometry(.02, .02, .13, 12).rotateX(Math.PI / 2).translate(lx, ly + .17, lz - .09), .2);
  for (const [y, r] of [[.045, .056], [-.01, .056], [-.06, .05]]) extra(new T.TorusGeometry(r, .0028, 6, 28).rotateX(Math.PI / 2).translate(lx, ly + y, lz), .2);
  for (let i = 0; i < 6; i++) extra(new T.CylinderGeometry(.0028, .0028, .13, 6).translate(lx + Math.cos(i / 6 * 6.283) * .056, ly - .01, lz + Math.sin(i / 6 * 6.283) * .056), .2);
  const tudo = mergeGeometries(gs), bvh = new MeshBVH(tudo, { maxLeafTris: 4 }), uB = new MeshBVHUniformStruct(), tCor = new FloatVertexAttributeTexture();
  uB.updateFrom(bvh); tCor.updateFrom(tudo.attributes.color);

  const gl = new T.WebGLRenderer({ powerPreference: 'high-performance' }); gl.outputColorSpace = T.LinearSRGBColorSpace; gl.autoClear = false;
  const erros = []; gl.debug.onShaderError = (c, p, v, f) => erros.push(c.getShaderInfoLog(f) || c.getShaderInfoLog(v) || c.getProgramInfoLog(p));
  const quadro = new T.Mesh(new T.PlaneGeometry(2, 2)), palco = new T.Scene().add(quadro), olho = new T.Camera(); quadro.frustumCulled = false;
  const alvo = (w, h, count = 1) => new T.WebGLRenderTarget(w, h, { type: T.FloatType, count, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  const vs = 'void main(){ gl_Position = vec4(position.xy, 0., 1.); }', saida = {};
  for (const [nome, W, H] of [['parede', 4096, 880], ['piso', 2048, 448]]) {
    const g = alvo(W, H, 2); gl.setRenderTarget(g); gl.setClearColor(0, 0); gl.clear();
    if (nome === 'parede') {
      const c = new T.OrthographicCamera(DE, ATE, ALTURA, 0, .1, 6); c.position.z = 3;
      gl.render(new T.Scene().add(new T.Mesh(mergeGeometries(frente), new T.ShaderMaterial({ glslVersion: T.GLSL3, side: T.DoubleSide, vertexShader: 'out vec3 P, N; void main(){ P = position; N = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }', fragmentShader: 'precision highp float; in vec3 P, N; layout(location=0) out vec4 a; layout(location=1) out vec4 b; void main(){ a = vec4(P, 1.); b = vec4(normalize(N), 1.); }' }))), c);
    } else { quadro.material = new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: vs, fragmentShader: `precision highp float; layout(location=0) out vec4 a; layout(location=1) out vec4 b; void main(){ vec2 q = gl_FragCoord.xy/vec2(${W}., ${H}.); a = vec4(${DE.toFixed(1)} + q.x*${(ATE - DE).toFixed(1)}, 0., .001 + q.y*3.2, 1.); b = vec4(0., 1., 0., 1.); }` }); gl.render(palco, olho); }
    const soma = alvo(W, H), traca = new T.ShaderMaterial({
      glslVersion: T.GLSL3, depthTest: false, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor,
      uniforms: { bvh: { value: uB }, tCor: { value: tCor }, gP: { value: g.textures[0] }, gN: { value: g.textures[1] }, vez: { value: 0 } }, vertexShader: vs,
      fragmentShader: `precision highp float; precision highp int; precision highp isampler2D; precision highp usampler2D;
      ${BVHShaderGLSL.common_functions} ${BVHShaderGLSL.bvh_struct_definitions} ${BVHShaderGLSL.bvh_ray_functions}
      uniform BVH bvh; uniform sampler2D tCor, gP, gN; uniform int vez; out vec4 cor; uvec4 sem;
      float a1(){ sem = sem*1664525u + 1013904223u; sem.x += sem.y*sem.w; sem.y += sem.z*sem.x; sem.z += sem.x*sem.y; sem.w += sem.y*sem.z; sem ^= sem >> 16u; sem.x += sem.y*sem.w; return float(sem.x)/4294967296.; }
      vec3 co(vec3 n){ float a = a1()*6.2831853, z = 1. - 2.*a1(), r = sqrt(max(0., 1. - z*z)); return normalize(n + vec3(r*cos(a), r*sin(a), z)*.9999); }
      bool livre(vec3 o, vec3 d, float L){ uvec4 f; vec3 n, b; float s, t; return !bvhIntersectFirstHit(bvh, o, d, f, n, b, s, t) || t > L - .002; }
      void main(){
        ivec2 c = ivec2(gl_FragCoord.xy); vec4 g = texelFetch(gP, c, 0); if (g.a < .5) discard;
        sem = uvec4(uint(c.x), uint(c.y), uint(vez), uint(c.x*7919 + c.y*104729 + vez*15485863)); for (int i = 0; i < 4; i++) a1();
        vec3 P = g.xyz, N = texelFetch(gN, c, 0).xyz; if (N.z < 0. && ${nome === 'parede'}) N = -N;
        float peso = 1.; vec2 soma = vec2(0.); float perto = 0.;
        for (int s = 0; s < 5; s++) {
          vec3 o = P + N*.0004;
          { bool um = a1() < .5; vec3 L = (um ? vec3(${LUM[0]}) : vec3(${LUM[1]})) + vec3((a1()*2. - 1.)*${MEIO[0]}, 0., (a1()*2. - 1.)*${MEIO[1]}), d = L - o; float r2 = dot(d, d), r = sqrt(r2); d /= r;
            float k = dot(N, d); if (k > 0. && d.y > 0. && livre(o, d, r)) soma.x += peso*k*d.y/r2*2.*${(4 * MEIO[0] * MEIO[1]).toFixed(4)}/3.14159; }
          { float z = 1. - 2.*a1(), a = a1()*6.2831853, q = sqrt(max(0., 1. - z*z)); vec3 L = vec3(${LAMP}) + vec3(cos(a)*q, z*1.6, sin(a)*q)*.034, d = L - o; float r2 = dot(d, d), r = sqrt(r2); d /= r;
            float k = dot(N, d); if (k > 0. && livre(o, d, r)) { float e = peso*k/max(r2, .003)/3.14159; soma.y += s > 0 ? min(e, .5) : e; } }
          vec3 dir = co(N); uvec4 f; vec3 n, b; float lado, t; bool bate = bvhIntersectFirstHit(bvh, o, dir, f, n, b, lado, t);
          if (s == 0) perto = bate ? smoothstep(.0, .22, t) : 1.;
          if (!bate) break;
          peso *= textureSampleBarycoord(tCor, b, f.xyz).r; P = o + dir*t; N = n*(dot(n, dir) > 0. ? -1. : 1.);
          if (s > 1) { float v = clamp(peso*4., .05, 1.); if (a1() > v) break; peso /= v; }
        }
        cor = vec4(min(soma, vec2(60.)), perto, 1.);
      }` });
    gl.setRenderTarget(soma); gl.setClearColor(0, 0); gl.clear(); quadro.material = traca;
    const c = gl.getContext(), p = new Float32Array(4), t0 = performance.now();
    for (let i = 0; i < amostras; i++) { traca.uniforms.vez.value = i; gl.setRenderTarget(soma); gl.render(palco, olho); c.readPixels(0, 0, 1, 1, c.RGBA, c.FLOAT, p); if (i % 8 === 0) await espera(); if (erros.length) throw Error(erros[0].slice(0, 900)); document.title = `${nome} ${Math.round(i / amostras * 100)}%`; }
    const d = new Float32Array(W * H * 4); gl.readRenderTargetPixels(soma, 0, 0, W, H, d);
    saida[nome] = Math.round(performance.now() - t0); const r = await fetch(`/recebe/${nome}`, { method: 'POST', body: d }); if (!r.ok) throw Error(await r.text());
  }
  gl.dispose(); return saida;
}
const fim = texto => { document.title = texto; document.body.append(Object.assign(document.createElement('div'), { textContent: texto, style: 'position:fixed;inset:0;z-index:99;display:grid;place-items:center;background:#000;font-size:20px' })); };
while (!document.body.classList.contains('pronta')) { if (document.body.classList.contains('falhou')) throw Error('A cena não abriu.'); await new Promise(r => setTimeout(r, 200)); }
assaCorredor(+new URLSearchParams(location.search).get('assar')).then(() => fim('Luz calculada e gravada.'), erro => { console.error(erro); fim(`O cálculo parou: ${erro.message}`); });
