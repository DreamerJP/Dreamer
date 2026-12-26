import { execFileSync } from 'node:child_process';
export const W = 2048, H = 1443;
let sem = 11; export const R = (a = 1, b) => { sem = sem + 0x6D2B79F5 | 0; let t = Math.imul(sem ^ sem >>> 15, 1 | sem); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; const v = ((t ^ t >>> 14) >>> 0) / 4294967296; return b === undefined ? v * a : a + v * (b - a); };
export const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const ru = (x, y, s = 0) => { const i = Math.floor(x), j = Math.floor(y), u = ss(0, 1, x - i), v = ss(0, 1, y - j), m = (a, b, t) => a + (b - a) * t; return m(m(hash(i, j, s), hash(i + 1, j, s), u), m(hash(i, j + 1, s), hash(i + 1, j + 1, s), u), v); };
// Dentes do papel: onde a fibra é alta o grafite pega primeiro.
const dente = new Float32Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) dente[y * W + x] = cl(.5 + (ru(x / 1.7, y / 1.7, 1) - .5) * .75 + (ru(x / 3.6 + y * .05, y / 3.1, 2) - .5) * .75 + (ru(x / 9, y / 14, 3) - .5) * .35);
export const grafite = new Float32Array(W * H);
const tmp = new Float32Array(W * H);
export function pontos(p, passo = 1.5) { // curva suave por todos os pontos
  if (p.length === 2) p = [p[0], [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2], p[1]];
  const q = [p[0], ...p, p.at(-1)], r = [];
  for (let i = 1; i < q.length - 2; i++) { const [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]], n = Math.max(2, Math.hypot(c[0] - b[0], c[1] - b[1]) / passo | 0); for (let k = 0; k < n; k++) { const t = k / n, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); r.push([f(0), f(1)]); } }
  r.push(p.at(-1)); return r;
}
export function risca(p, { w = 7, f = .8, treme = 3, solto = 95, afina = .5, some = null } = {}) {
  const c = pontos(p), s1 = R(9999) | 0, tocados = [], n = c.length; let ant = c[0];
  for (let i = 0; i < n; i++) {
    const s = i * 1.5, ox = (ru(s / solto, 0, s1) - .5) * 2 * treme + (ru(s / 17, 5, s1) - .5) * 1.5, oy = (ru(s / solto, 9, s1) - .5) * 2 * treme + (ru(s / 17, 14, s1) - .5) * 1.5;
    const X = c[i][0] + ox, Y = c[i][1] + oy, ini = Math.min(1, i / Math.min(9, n * .12)), fim = Math.min(1, (n - i) / Math.min(26, n * .22));
    let pr = f * (.80 + .42 * ru(s / 130, 21, s1)) * (afina + (1 - afina) * ini) * (afina * .6 + (1 - afina * .6) * fim); if (some) pr *= some(X, Y); if (pr <= .03) continue;
    const r = w / 2 * (.82 + .3 * pr) * (.9 + .2 * ru(s / 40, 33, s1)), x0 = Math.max(0, X - r - 1 | 0), x1 = Math.min(W - 1, X + r + 2 | 0), y0 = Math.max(0, Y - r - 1 | 0), y1 = Math.min(H - 1, Y + r + 2 | 0);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.hypot(x - X, y - Y), a = cl(r + .6 - d) * pr * (1 - .35 * (d / r) ** 2), k = y * W + x; if (a > tmp[k]) { if (!tmp[k]) tocados.push(k); tmp[k] = a; } }
  }
  for (const k of tocados) { const a = cl((tmp[k] * 1.62 - dente[k] * .92 - .10) * 2.1) * (.45 + .5 * tmp[k]); grafite[k] = 1 - (1 - grafite[k]) * (1 - cl(a)); tmp[k] = 0; }
}
// Borracha: leva quase tudo, deixa o que ficou no fundo do papel e arrasta um pouco de grafite.
export function apaga(p, w, forca = .86) {
  const c = pontos(p, 4), m = new Float32Array(W * H); for (const [X, Y] of c) for (let y = Math.max(0, Y - w | 0); y < Math.min(H, Y + w); y++) for (let x = Math.max(0, X - w | 0); x < Math.min(W, X + w); x++) { const d = Math.hypot((x - X), (y - Y)) / w; m[y * W + x] = Math.max(m[y * W + x], ss(1, .72, d)); }
  const copia = grafite.slice(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (!m[k]) continue; let suja = 0; for (let j = 0; j < 14; j++) suja += copia[Math.min(H - 1, Math.max(0, y + (j - 7) * 2)) * W + Math.min(W - 1, Math.max(0, x + (j - 7) * 5))] / 14; grafite[k] = cl(copia[k] * (1 - m[k] * forca * (.75 + .35 * dente[k])) + suja * m[k] * .22); }
}
export function esfuma(forca = .07) { const o = grafite.slice(); for (let y = 0; y < H; y++) { let a = 0; for (let x = 0; x < W; x++) { a += (o[y * W + x] - a) * .035; grafite[y * W + x] = cl(o[y * W + x] + a * forca * (.5 + ru(x / 150, y / 60, 8))); } } }
// Só o grafite, sobre branco: a cor do papel é multiplicada depois, na cena.
export function salva(arquivo, largura) {
  const b = Buffer.alloc(W * H); for (let k = 0; k < W * H; k++) b[k] = 255 * (1 - grafite[k] * .88);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'gray', '-s', `${W}x${H}`, '-i', '-', '-vf', `scale=${largura}:-2:flags=area`, '-c:v', 'libaom-av1', '-still-picture', '1', '-crf', '30', '-cpu-used', '3', '-pix_fmt', 'yuv420p', arquivo], { input: b });
}
