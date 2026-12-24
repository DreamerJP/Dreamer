const comum = `
const float PI = 3.14159265;
float sat(float x) {
  return clamp(x, 0., 1.);
}
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*.1031);
  q += dot(q, q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1, 0)), f.x), mix(hash(i+vec2(0, 1)), hash(i+1.), f.x), f.y);
}
float fbm(vec2 p) {
  float a = .5, s = 0.;
  for (int i = 0; i<5; i++) {
    s += a*ruido(p);
    p = p*2.03+17.;
    a *= .5;
  }
  return s;
}
`;

export const verticeMundo = `
varying vec3 vP, vN;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 w = modelMatrix*vec4(position, 1.);
  vP = w.xyz;
  vN = normalize(mat3(modelMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*w;
}
`;

export const corCeu = `
${comum}
uniform sampler2D via;
uniform float brilho;
uniform mat3 giro;
varying vec3 vP;
void main() {
  vec3 d = normalize(vP-cameraPosition)*giro;
  vec2 u = vec2(.5-atan(d.y, d.x)/(2.*PI), asin(d.z)/PI+.5);
  vec2 passo = 1./vec2(textureSize(via, 0));
  vec3 c = textureGrad(via, u, vec2(passo.x, 0.), vec2(0., passo.y)).rgb;
  c = max(c-.035, 0.);
  c = pow(c, vec3(1.45))*vec3(.92, .96, 1.1);
  gl_FragColor = vec4(c*brilho, 1.);
}
`;

export const verticeEstrelas = `
attribute float mag;
attribute vec3 cor;
uniform float escala, brilho;
varying vec3 vC;
void main() {
  vec4 p = projectionMatrix*mat4(mat3(viewMatrix*modelMatrix))*vec4(position, 1.);
  p.z = p.w*.99999;
  gl_Position = p;
  float f = pow(10., -.4*(mag-2.));
  float s = clamp(1.5+1.1*pow(f, .33), 1.5, 5.5);
  gl_PointSize = s*escala;
  vC = cor*brilho*min(f*3.2+.05, 9.)*(2.6/s);
}
`;

export const corEstrelas = `
varying vec3 vC;
void main() {
  float r = length(gl_PointCoord-.5)*2.;
  gl_FragColor = vec4(vC*exp(-r*r*4.5)*smoothstep(1., .7, r), 1.);
}
`;

export const corTerra = `
${comum}
uniform sampler2D luzes, nuvens, chao, gLuzes, gDia, gNuvens;
uniform vec3 sol;
varying vec3 vP, vN;
void main() {
  vec3 n = normalize(vN), v = normalize(cameraPosition-vP);
  float lat = asin(n.y)*180./PI, lon = atan(-n.z, n.x)*180./PI;
  vec2 g = vec2(lon/360.+.5, lat/180.+.5), b = vec2((lon+62.)/32., (lat+36.)/32.);
  vec2 e = min(b, 1.-b);
  float w = smoothstep(0., .06, min(e.x, e.y));
  float l = mix(texture2D(gLuzes, g).r, texture2D(luzes, b).r, w), nu = mix(texture2D(gNuvens, g).r*.85, texture2D(nuvens, b).r, w);
  vec3 solo = mix(texture2D(gDia, g).rgb, texture2D(chao, b).rgb, w);
  float halo = textureLod(luzes, b, 5.).r*w;
  float agua = smoothstep(.0, .02, solo.b-solo.r);
  float ndl = dot(n, sol);
  vec3 luzSol = vec3(1., .96, .9)*exp(-vec3(.035, .11, .27)/max(ndl+.07, .012))*smoothstep(-.07, .1, ndl)*5.;
  vec3 alb = mix(solo*1.15, vec3(.86), nu*.95);
  vec3 c = alb*luzSol*(max(ndl, 0.)+.05*smoothstep(-.1, .05, ndl));
  vec3 h = normalize(sol+v);
  c += luzSol*pow(max(dot(n, h), 0.), 180.)*agua*(1.-nu)*6.*smoothstep(-.03, .05, ndl);
  float lua = .35+.65*max(dot(n, normalize(cameraPosition)), 0.);
  c += mix(solo*vec3(.20, .26, .42), vec3(.105, .140, .210), nu)*lua*.42;
  float noite = smoothstep(.06, -.05, ndl);
  vec3 quente = mix(vec3(1., .36, .09), vec3(1., .74, .42), smoothstep(.1, .8, l));
  c += quente*(pow(l, 2.1)*4.8+l*.30)*(1.-nu*.88)*noite;
  c += vec3(1., .47, .17)*halo*(.035+nu*.35)*noite;
  gl_FragColor = vec4(c, 1.);
}
`;

export const corAtmosfera = (N, M) => `
${comum}
uniform vec3 sol;
varying vec3 vP;
const float R = 100., T = 102.6;
const vec3 bR = vec3(.185, .64, 1.26), bO = vec3(.034, .092, .004);
const float bM = .16;
vec2 esf(vec3 o, vec3 d, float r) {
  float b = dot(o, d), c = dot(o, o)-r*r, h = b*b-c;
  if (h<0.) return vec2(1e9, -1e9);
  h = sqrt(h);
  return vec2(-b-h, -b+h);
}
vec3 dens(vec3 p) {
  float h = length(p)-R;
  return vec3(exp(-h/.19), exp(-h/.05), max(0., 1.-abs(h-.62)/.42));
}
void main() {
  vec3 o = cameraPosition, d = normalize(vP-o);
  vec2 a = esf(o, d, T);
  if (a.y<0.) discard;
  float t0 = max(a.x, 0.), t1 = a.y;
  vec2 s = esf(o, d, R);
  if (s.x>0. && s.x<1e8) t1 = min(t1, s.x);
  float dt = (t1-t0)/float(${N});
  vec3 od = vec3(0.), sR = vec3(0.), sM = vec3(0.);
  for (int i = 0; i<${N}; i++) {
    vec3 p = o+d*(t0+dt*(float(i)+.5));
    vec3 q = dens(p)*dt;
    od += q;
    float m = dot(p, sol), rp = sqrt(max(dot(p, p)-m*m, 0.));
    float sombra = m>0.?1.:smoothstep(R-.12, R+.10, rp);
    if (sombra <= 0.) continue;
    float L = esf(p, sol, T).y/float(${M});
    vec3 ol = vec3(0.);
    for (int j = 0; j<${M}; j++) ol += dens(p+sol*L*(float(j)+.5))*L;
    vec3 at = exp(-(bR*(od.x+ol.x)+bM*1.1*(od.y+ol.y)+bO*(od.z+ol.z)*.25))*sombra;
    sR += at*q.x;
    sM += at*q.y;
  }
  float mu = dot(d, sol), g = .80, pR = 3./(16.*PI)*(1.+mu*mu), pM = 3./(8.*PI)*((1.-g*g)*(1.+mu*mu))/((2.+g*g)*pow(1.+g*g-2.*g*mu, 1.5));
  vec3 c = (sR*bR*pR+sM*bM*pM)*34.;
  vec3 brilhoNoite = vec3(.10, .34, .16)*od.z*.0035;
  vec3 tr = exp(-(bR*od.x+bM*1.1*od.y));
  gl_FragColor = vec4(c+brilhoNoite, 1.-dot(tr, vec3(.3, .5, .2)));
}
`;

export const corSol = `
varying vec2 vUv;
void main() {
  float r = length(vUv-.5)*2.;
  float d = smoothstep(.052, .044, r)*26.+.010/(r*r+.0035)*pow(max(1.-r, 0.), 3.);
  gl_FragColor = vec4(vec3(1., .93, .82)*d, 1.);
}
`;

export const verticeLocal = `
varying vec3 vL, vN;
varying vec2 vUv;
void main() {
  vUv = uv;
  vL = position;
  vN = normal;
  gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.);
}
`;

const sombraAnel = `
uniform sampler2D anel;
vec4 perfil(float r) {
  float x = (r/60.-1.24)/(2.27-1.24);
  return texture2D(anel, vec2(clamp(x, .004, .996), .5))*step(.004, x)*step(x, .996);
}
`;

export const corPlaneta = def => `
${def}
${comum}
uniform sampler2D mapa, relevo;
uniform vec3 camL, solL, halo, tinta;
uniform float tempo, forca, realce, ganho, surge;
varying vec3 vL, vN;
varying vec2 vUv;
#ifdef ANEL
${sombraAnel}
#endif
float inc(vec2 u) {
  float a = (texture2D(relevo, u).r-.5)*2.;
  return a*abs(a);
}
void main() {
  vec3 n = normalize(vN), v = normalize(camL-vL);
  float ndv = max(dot(n, v), 0.), g0 = dot(n, solL);
  vec3 a, c;
#ifdef ROCHA
  vec3 e = normalize(vec3(n.z, 0., -n.x)), no = cross(n, e);
  float y = clamp(vUv.y, .002, .998);
  vec2 k = vec2(inc(vec2(vUv.x, .5+y*.5)), inc(vec2(vUv.x, y*.5)))*forca;
  vec3 b = normalize(n-e*k.x-no*k.y);
  float ndl = max(dot(b, solL), 0.)*smoothstep(-.06, .10, g0);
  a = texture2D(mapa, vUv).rgb;
  float lu = dot(a, vec3(.3, .6, .1));
  a = mix(vec3(lu), a, tinta.x);
  a = pow(a, vec3(tinta.y))*tinta.z;
  c = a*mix(ndl, ndl/(ndl+ndv+.12)*1.15, .55)*ganho*vec3(1., .965, .91);
  c += a*vec3(.010, .013, .020)*(.5+.5*dot(b, v));
#else
  vec2 u = vUv;
  float la = u.y, z = cos((la-.5)*PI);
  float fx = ruido(vec2(la*46., 1.))-.5;
  vec2 q = vec2(u.x*34.*z+tempo*fx*.10, la*90.);
  float t1 = fbm(q+vec2(fbm(q*.7+tempo*.012)*2.4, 0.));
  u += vec2((t1-.5)*.0045, (fbm(q*1.3+9.)-.5)*.0030)*realce;
  a = texture2D(mapa, u).rgb;
  a = pow(a, vec3(tinta.y));
  float lu = dot(a, vec3(.3, .6, .1));
  a = max(mix(vec3(lu), a, tinta.x), 0.)*tinta.z;
  a *= 1.-.16*realce+.32*realce*fbm(vec2(u.x*9.*z, la*260.)+t1);
  float s = 1.;
#ifdef ANEL
  if (abs(solL.y)>1e-4) {
    float k = -vL.y/solL.y;
    if (k>0.) {
      vec3 h = vL+solL*k;
      s = 1.-perfil(length(h.xz)).a*.9;
    }
  }
#endif
  float luz = smoothstep(-.05, .30, g0)*max(g0+.05, 0.);
  c = a*luz*s*ganho*vec3(1., .965, .91)*mix(.55, 1., pow(ndv, .4));
  c += a*.010;
#endif
  c += halo*pow(1.-ndv, 3.6)*smoothstep(-.32, .30, g0);
  gl_FragColor = vec4(c*surge, 1.);
}
`;

export const corAura = `
uniform vec3 camL, solL, halo;
uniform float surge;
varying vec3 vL, vN;
void main() {
  vec3 v = normalize(vL-camL);
  float b = dot(camL, v);
  float d = sqrt(max(dot(camL, camL)-b*b, 0.));
  vec3 p = normalize(camL-v*b);
  float px = fwidth(d), h = (d-60.)/3.;
  if (h>1.) discard;
  float a = h<0.?exp((d-60.)/max(.22, px*1.3)):exp(-(d-60.)/max(.62, px*1.5))*(1.-h);
  if (a<.004) discard;
  gl_FragColor = vec4(halo*surge*a*smoothstep(-.35, .45, dot(p, solL)+.5*max(dot(v, solL), 0.)), 0.);
}
`;

export const corAnel = `
${comum}
${sombraAnel}
uniform vec3 camL, solL;
uniform float surge;
varying vec3 vL;
void main() {
  vec3 P = vec3(vL.x, 0., -vL.y);
  float r = length(P.xz);
  vec4 p = perfil(r);
  vec3 v = normalize(P-camL);
  float d = distance(P, camL);
  float px = fwidth(r);
  float f1 = ruido(vec2(r*2.1, 3.)), f2 = ruido(vec2(r*9., 7.)), f3 = ruido(vec2(r*34., 1.));
  float fino = mix(1., .62+.76*f1, sat(1.-px))*mix(1., .70+.6*f2, sat(1.-px*5.))*mix(1., .75+.5*f3, sat(1.-px*18.));
  float al = p.a*mix(.75, 1., fino);
  float m = dot(P, solL), rp = sqrt(max(dot(P, P)-m*m, 0.));
  float somb = m>0.?1.:smoothstep(57., 60.5, rp);
  float mu = dot(v, solL), fase = .75+2.4*pow(max(mu, 0.), 6.)+.5*pow(max(-mu, 0.), 3.);
  vec3 cor = pow(p.rgb/max(p.a, .2), vec3(1.15))*vec3(1.16, 1.02, .86)*fino;
  al *= mix(1., 1.25, 1.-sat(abs(v.y)*6.));
  gl_FragColor = vec4(cor*fase*somb*1.7+cor*.014, surge*sat(al)*smoothstep(1., 26., d));
}
`;

export const verticePoeira = `
attribute vec3 dado;
uniform float tempo, escala;
uniform vec3 sol;
varying float vA;
varying vec3 vC;
void main() {
  vec3 p = position;
  p.x += sin(tempo*.05+dado.y*40.)*.25;
  vec4 w = modelMatrix*vec4(p, 1.), m = viewMatrix*w;
  gl_Position = projectionMatrix*m;
  float d = -m.z;
  float s = dado.x*escala/max(d, .1);
  gl_PointSize = clamp(s, 1., 7.*escala/900.);
  vA = min(s, 1.)*smoothstep(.6, 4., d)*smoothstep(190., 70., d);
  float mu = dot(normalize(w.xyz-cameraPosition), sol);
  vC = mix(vec3(1., .86, .66), vec3(.82, .90, 1.), dado.z)*(.34+.5*pow(max(mu, 0.), 5.));
}
`;

export const corPoeira = `
varying float vA;
varying vec3 vC;
void main() {
  float r = length(gl_PointCoord-.5)*2.;
  float a = smoothstep(1., .15, r)*vA;
  if (a<.003) discard;
  gl_FragColor = vec4(vC*a, a*.6);
}
`;

export const verticeRocha = `
varying vec3 vP, vN;
void main() {
  vec4 w = modelMatrix*instanceMatrix*vec4(position, 1.);
  vP = w.xyz;
  vN = normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*w;
}
`;

export const corRocha = `
uniform vec3 sol;
varying vec3 vP, vN;
float h3(vec3 p) {
  p = fract(p*.3183099+.1);
  p *= 17.;
  return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
}
float n3(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f*f*(3.-2.*f);
  return mix(mix(mix(h3(i), h3(i+vec3(1, 0, 0)), f.x), mix(h3(i+vec3(0, 1, 0)), h3(i+vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i+vec3(0, 0, 1)), h3(i+vec3(1, 0, 1)), f.x), mix(h3(i+vec3(0, 1, 1)), h3(i+vec3(1, 1, 1)), f.x), f.y), f.z);
}
void main() {
  vec3 n = normalize(vN), v = normalize(cameraPosition-vP), q = vP*13.;
  float a = n3(q)+.5*n3(q*2.7)+.25*n3(q*6.1);
  vec3 gr = vec3(dFdx(a), dFdy(a), 0.);
  n = normalize(n+(-gr.x*normalize(dFdx(vP))-gr.y*normalize(dFdy(vP)))*.45);
  float d = distance(vP, cameraPosition), l = max(dot(n, sol), 0.), tr = pow(max(dot(-v, sol), 0.), 3.);
  vec3 b = mix(vec3(.40, .35, .30), vec3(.86, .85, .84), smoothstep(.55, 1.15, a));
  vec3 c = b*(l*2.4*vec3(1., .93, .82)+vec3(.085, .075, .066))+vec3(1., .85, .66)*tr*.16+pow(max(dot(n, normalize(sol+v)), 0.), 50.)*.5;
  c = mix(c, vec3(.012, .010, .008), 1.-exp(-d*.006));
  gl_FragColor = vec4(c, 1.);
}
`;

export const corTitulo = `
uniform sampler2D mapa;
uniform float alfa, falha, tempo;
varying vec2 vUv;
float h(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*.1031);
  q += dot(q, q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
void main() {
  float q = floor(tempo*17.);
  vec2 u = vUv;
  float rasgo = 0.;
  if (falha>.001) {
    for (int i = 0; i<3; i++) {
      float n = i == 0?5.:i == 1?17.:46.;
      float f = floor(u.y*n+h(vec2(q, float(i)))*n);
      float x = h(vec2(f, q+float(i)*7.));
      rasgo += step(1.-.22*falha, x)*(h(vec2(f*3.1, q))-.5)*(i == 0?.036:i == 1?.062:.018);
    }
  }
  float sep = falha*(.0035+.010*h(vec2(q, 9.)))+abs(rasgo)*.22;
  u.x += rasgo;
  float r = texture2D(mapa, u+vec2(sep, 0.)).a, g = texture2D(mapa, u).a, b = texture2D(mapa, u-vec2(sep, 0.)).a;
  float linha = 1.-falha*.22*step(.5, fract(vUv.y*96.+tempo*3.));
  float corte = 1.-step(.965, h(vec2(floor(vUv.y*31.), q+3.)))*falha;
  vec3 base = mix(vec3(.80, .84, .95), vec3(1., .90, .78), smoothstep(.75, .15, vUv.y))*1.75*(1.+falha*.5);
  vec3 c = mix(vec3(g), max(vec3(g), r*vec3(.95, .34, .16)+b*vec3(.10, .72, .92)), step(.001, falha));
  float a = max(max(r, g), b);
  gl_FragColor = vec4(c*base*linha*corte*alfa, a*corte*alfa);
}
`;

export const verticeRisco = `
attribute vec4 dado;
uniform float viagem, vel, aspecto;
varying float vA;
varying vec2 vQ;
varying vec3 vC;
void main() {
  float z = -mod(dado.z*300.-viagem, 300.);
  float L = vel*(10.+30.*dado.w);
  vec3 a = vec3(dado.xy, z), b = vec3(dado.xy, z-L);
  vec4 A = projectionMatrix*vec4(a.xy, min(a.z, -.6), 1.), B = projectionMatrix*vec4(b, 1.);
  vec2 sa = A.xy/A.w, sb = B.xy/B.w;
  vec2 dir = (sa-sb)*vec2(aspecto, 1.);
  dir = length(dir)>1e-5?normalize(dir):vec2(1., 0.);
  vec2 nn = vec2(-dir.y, dir.x)/vec2(aspecto, 1.);
  vec4 P = position.x>0.?A:B;
  P.xy += nn*position.y*(.0011+.0013*dado.w)*P.w;
  gl_Position = P;
  vQ = position.xy;
  vA = smoothstep(300., 190., -z)*smoothstep(.02, .35, vel)*(.25+.75*dado.w);
  vC = mix(vec3(.62, .78, 1.), vec3(1., .86, .68), fract(dado.w*7.3));
}
`;

export const corRisco = `
varying float vA;
varying vec2 vQ;
varying vec3 vC;
void main() {
  float a = (1.-vQ.y*vQ.y)*smoothstep(-1., 1., vQ.x)*vA;
  gl_FragColor = vec4(vC*a*2.2, a);
}
`;

export const corFinal = `
uniform sampler2D tDiffuse, letras;
uniform float tempo, vel, escuro, codigo, falha, celula, miudo;
uniform vec4 foco;
uniform vec2 res;
varying vec2 vUv;
float h(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*.1031);
  q += dot(q, q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
vec3 aces(vec3 c) {
  const mat3 A = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777), B = mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602);
  c = A*c;
  c = (c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
  return clamp(B*c, 0., 1.);
}
float letra(vec2 cel) {
  vec2 id = floor(gl_FragCoord.xy/cel);
  float qual = floor(h(id+floor(tempo*(1.5+5.*h(id))))*64.);
  return texture2D(letras, (vec2(mod(qual, 16.), floor(qual/16.))+fract(gl_FragCoord.xy/cel))/vec2(16., 4.)).a;
}
// Parte da célula coberta pelo branco do nome, em 12 pontos: com um só, os traços finos somem.
float cobertura(vec2 canto, vec2 cel) {
  float soma = 0.;
  for (int i = 0; i<12; i++) {
    vec2 ponto = (vec2(mod(float(i), 3.), floor(float(i)/3.))+.5)/vec2(3., 4.);
    vec3 p = texture2D(tDiffuse, (canto+ponto)*cel/res).rgb;
    soma += smoothstep(.3, .7, min(p.r, min(p.g, p.b)));
  }
  return smoothstep(.02, .45, soma/12.);
}
void main() {
  vec2 d = vUv-.5;
  vec3 c = vec3(0.);
  float r2 = dot(d, d);
  if (falha>.001) {
    float q = floor(tempo*17.), f = floor(vUv.y*40.);
    float perto = 1.-smoothstep(.75, 1.35, length((vUv-foco.xy)/foco.zw/vec2(1.08, 1.7)));
    d.x += perto*step(1.-.30*falha, h(vec2(f, q)))*(h(vec2(f, q+5.))-.5)*.016;
  }
  float k = vel*.075;
  float j = h(gl_FragCoord.xy+tempo);
  if (k>.0015) {
    for (int i = 0; i<10; i++) {
      float s = 1.-k*r2*3.*(float(i)+j)/10.;
      c += texture2D(tDiffuse, .5+d*s).rgb;
    }
    c /= 10.;
  }
  else {
    float q = r2*.0022;
    c = vec3(texture2D(tDiffuse, .5+d*(1.+q)).r, texture2D(tDiffuse, .5+d).g, texture2D(tDiffuse, .5+d*(1.-q)).b);
  }
  c *= 1.-smoothstep(.12, .75, r2*1.5)*.55;
  c = aces(c*1.12);
  c = pow(c, vec3(1./2.2));
  if (codigo>.001) {
    vec2 cel = vec2(celula*.625, celula), id = floor(gl_FragCoord.xy/cel);
    float col = h(vec2(id.x, 1.));
    float frente = 1.-codigo*1.35+col*.35;
    if (vUv.y>frente) {
      vec3 s = aces(texture2D(tDiffuse, (id+.5)*cel/res).rgb*1.5);
      float lu = pow(dot(s, vec3(.3, .6, .1)), .62);
      float y = vUv.y+tempo*(.05+.11*col)+col*13.;
      float cauda = fract(y*(1.1+col));
      cauda = pow(cauda, 5.);
      float ponta = smoothstep(.965, 1., fract(y*(1.1+col)));
      float br = lu*1.25+cauda*(.10+lu*.7)+ponta*.45;
      c = letra(cel)*mix(vec3(.05, 1., .32), vec3(.80, 1., .88), clamp(ponta*.8+pow(lu, 3.)*.6, 0., 1.))*br+vec3(.0, .020, .007)+lu*vec3(.0, .11, .035);
      vec2 q = abs(vUv-foco.xy)/foco.zw;
      float noNome = (1.-smoothstep(2., 2.3, q.x))*(1.-smoothstep(1.24, 1.44, q.y));
      if (noNome>.001) {
        vec2 fina = cel*miudo, canto = floor(gl_FragCoord.xy/fina);
        float vivo = .48+.8*h(canto+floor(tempo*1.3+h(canto)*9.));
        vec3 n = letra(fina)*mix(vec3(.05, 1., .32), vec3(.80, 1., .88), clamp(ponta*.8+cauda*.3, 0., 1.))*(vivo+cauda*.7+ponta*.45)+vec3(.0, .11, .035);
        c = mix(c, mix(c*.7, n, cobertura(canto, fina)), noNome);
      }
    }
    else if (vUv.y>frente-.02) c += vec3(.1, .9, .35)*.6;
  }
  float l = dot(c, vec3(.3, .6, .1));
  c += (h(gl_FragCoord.xy*1.01+fract(tempo)*91.7)-.5)*mix(.030, .012, l);
  c *= 1.-escuro;
  gl_FragColor = vec4(c, 1.);
}
`;

export const verticeTela = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.);
}
`;
