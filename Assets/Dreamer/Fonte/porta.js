import * as T from 'three';
import { PASTA, QUARTO, aproxima, gl, leve, limita, maximo, semMovimento, sorte, suaviza } from './base.js';
import { afasta, carregaSons, soa } from './efeitos.js';
import { glslFresta, luzFresta, papelNaLuz, uFresta } from './fresta.js';
import { abreFolha, estado, toque } from './pagina.js';
import { abafa, som } from './som.js';
import { superficie } from './superficie.js';

/* A porta trancada do fim: a maçaneta, as batidas e o papel. Quem está do outro lado só responde depois que a pessoa para. */
const sorteia = (a, b) => a + Math.random() * (b - a), L = .21, A = .148, FECHADO = 1.51, SOLTO = 1.36, ABERTO = .36;

function dobrado() {
  const W = leve ? 1024 : 1536, H = Math.round(W * A * 2 / L), c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d');
  x.fillStyle = '#d6cfbd'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) { const r = W * sorte(.1, .5), a = sorte(W), b = sorte(H), g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, `rgba(80,60,34,${sorte(.02, .07)})`); g.addColorStop(1, 'rgba(80,60,34,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(16, maximo); gl.initTexture(t); const papel = { g: new T.Group(), falhou: false };
  const figura = new Image(); figura.src = `${PASTA}desenho_porta.avif`;
  figura.decode().then(() => { x.globalCompositeOperation = 'multiply'; x.drawImage(figura, 0, 0, W, H / 2); t.needsUpdate = true; gl.initTexture(t); }).catch(erro => { console.error(erro); papel.falhou = true; });
  // O que está deitado responde à luz como se estivesse inclinado para quem olha: de raspão, sairia da cor do piso.
  // A luz da fresta é rasteira e só atravessa a barra do papel em pé.
  const mat = superficie({ chave: 'papel-dobrado', soDepois: true, side: T.DoubleSide, texturas: { mC: { value: t }, ...uFresta }, extra: glslFresta, luzes: luzFresta, limpo: '', ruina: 'S.cor = (gl_FrontFacing ? texture2D(mC, uv).rgb : vec3(.67, .62, .51))*.30; S.rug = .95; S.n.xy = (vec2(texture(uRuido, p*9.).r, texture(uRuido, p*9. + .5).g) - .5)*(uv.y < .5 ? .03 : .30); if (uv.y < .5) S.n.y -= 2.; else if (!gl_FrontFacing) S.n.y += 2.;', depois: 'if (vMetro.y > .5) brilho += S.cor*COR_QUARTO*uLuzQuarto.y*.10*smoothstep(.055, .012, vMundo.y);' });
  const metade = (de, curva, lado = 1) => { const g = new T.PlaneGeometry(L, A, 10, 10).translate(0, lado * A / 2, 0), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const k = lado * p.getY(i) / A, h = p.getX(i) / L; p.setZ(i, curva * k * k * (1 + .9 * h) + lado * (.0022 * Math.sin(h * 7 + k * 5) + .0011 * Math.sin(h * 19 - k * 13)) * Math.min(1, k * 3)); uv.setY(i, de + (de ? .5 : -.5) * k + (de ? 0 : .5)); } g.computeVertexNormals(); const o = new T.Mesh(g, mat); o.castShadow = o.receiveShadow = true; return o; };
  const { g } = papel, aba = metade(.5, -.014), base = metade(0, .003, -1); base.rotation.x = -Math.PI / 2; base.position.y = .0055; aba.position.y = .006; aba.rotation.x = FECHADO; g.add(base, aba); g.rotation.y = .10;
  return Object.assign(papel, { aba });
}
// Onde o papel sai sem passar por cima de nenhuma pedra.
function lugarLivre() {
  let melhor = 0, custo = 1e9;
  for (let x = -.27; x <= .27; x += .03) { const n = uFresta.uPedras.value.slice(0, -1).reduce((s, k) => s + (k.y < .5 ? Math.max(0, L / 2 + .03 + k.z - Math.abs(k.x - QUARTO.x - x)) : 0), Math.abs(x) * .02); if (n < custo) { custo = n; melhor = x; } }
  return QUARTO.x + melhor;
}

// Tira do caminho os cacos miúdos que atravessariam o papel deitado.
function abreCaminho(pedras, x) {
  const m = new T.Matrix4(), some = new T.Matrix4().makeScale(0, 0, 0);
  for (const g of pedras) for (let i = 0; i < g.count; i++) { g.getMatrixAt(i, m); const [a, z, r] = [m.elements[12], m.elements[14], m.getMaxScaleOnAxis() / 2]; if (Math.abs(a - x) > L / 2 + .02 + r || z > .165 + A + .02 + r) continue; g.setMatrixAt(i, some); for (const k of uFresta.uPedras.value.slice(0, -1)) if (Math.abs(k.y - z) < 1e-5) k.set(0, 99, 0, 0); }
}

export function montaPorta({ quarto, folha, pedras, alavanca }, vaiAte) {
  const folhinha = dobrado(), { g: papel, aba } = folhinha; papel.position.set(lugarLivre(), 0, -.45); abreCaminho(pedras, papel.position.x); quarto.add(papel);
  const de = (x0, x1, y0, y1, z = .1) => ({ min: new T.Vector3(x0, y0, 0), max: new T.Vector3(x1, y1, z), meio: new T.Vector3((x0 + x1) / 2, (y0 + y1) / 2, z) });
  const eixo = QUARTO.x - QUARTO.m + .0775, partes = {
    porta: { ...de(QUARTO.x - .42, QUARTO.x + .42, .03, QUARTO.h - .03), rotulo: 'bater', dito: 'Bater na porta', em: [QUARTO.x, QUARTO.h + .25], perto: .12, longe: .6, faz: bate },
    macaneta: { ...de(eixo - .05, eixo + .15, .92, 1.17), rotulo: 'abrir', dito: 'Tentar abrir a porta', em: [QUARTO.x - QUARTO.m - .26, 1.11], perto: .03, longe: .16, faz: gira },
    papel: { ...de(papel.position.x - .13, papel.position.x + .13, 0, .17), rotulo: 'papel', dito: 'Ver o papel', em: [papel.position.x, -.06], perto: .06, longe: .4, faz: () => { abreFolha(folhaDele); if (folhinha.falhou) som.aviso('O desenho do papel não carregou.'); } }
  };
  const camada = document.querySelector('.objetos'), folhaDele = { meio: new T.Vector3(papel.position.x, .085, .2), zoom: 15, emPe: 8, centro: true, b: null, f: { id: 'porta', titulo: 'Desenho a lápis: uma menina no escuro e um menino no claro, cada um de um lado da mesma porta, com a mão encostada nela na mesma altura.' } };
  for (const p of Object.values(partes)) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'objeto'; b.hidden = true; b.setAttribute('aria-label', p.dito); b.append(Object.assign(document.createElement('span'), { textContent: p.rotulo }));
    b.addEventListener('click', p.faz); b.addEventListener('focus', () => { if (b.matches(':focus-visible')) vaiAte(p); }); camada.append(b); Object.assign(p, { b, luz: 0 });
  }
  folhaDele.b = partes.papel.b;

  let agenda = [], agora = 0, batidas = [], respondendo = false, sossega = -9, treme = 0, empurrao = 0, angulo = 0, veloz = 0, quer = 0, dureza = 420, apaga = 0, chegou = false, trecho = null, lendo = 0, aberta = 0;
  carregaSons();
  const daqui = (s, faz) => { agenda.push({ t: agora + s, faz }); sossega = Math.max(sossega, agora + s + 1.4); };
  const escuta = () => { agenda = []; respondendo = false; quer = 0; };
  const sacode = f => { if (!semMovimento) empurrao += f; };

  function gira() {
    escuta(); batidas = []; dureza = 900; quer = -.62; soa('aperta', { ganho: .5 });
    // Os trancos caem nos instantes em que a gravação bate.
    daqui(.34, () => soa('sacode', { ganho: .42 })); for (const t of [.44, .80, 1.18]) daqui(t, () => sacode(.13)); daqui(1.42, () => { quer = 0; soa('solta', { ganho: .5 }); });
    const volta = 1.42 + sorteia(2, 3.6);
    daqui(volta, () => { dureza = 26; quer = -.60; });
    daqui(volta + .72, () => soa('aperta', { ganho: .42, ritmo: .92 }));
    daqui(volta + 1.55, () => soa('sacode', { ganho: .5, ritmo: .9, dentro: true })); for (const t of [1.66, 2.06, 2.48]) daqui(volta + t, () => sacode(-.08));
    daqui(volta + 3.1, () => { dureza = 34; quer = 0; soa('solta', { ganho: .36, ritmo: .92 }); });
  }
  function bate() {
    if (respondendo || !batidas.length) { escuta(); batidas = []; }
    agenda = []; batidas.push(agora); soa('batida', { ganho: sorteia(.48, .58) }); sacode(.045); treme = 1;
    daqui(1.25, responde);
  }
  function responde() {
    const n = batidas.length, passo = limita(n > 1 ? (batidas.at(-1) - batidas[0]) / (n - 1) * 1.7 : 1, .62, 1.3); let t = sorteia(.7, 1.3); respondendo = true;
    for (let i = 0; i < n; i++) { daqui(t, () => { soa('batida', { ganho: sorteia(.40, .48), ritmo: .9, dentro: true }); sacode(-.05); apaga = 1; }); t += passo * sorteia(.93, 1.07); }
    daqui(t + .1, () => { respondendo = false; batidas = []; });
    if (!chegou) daqui(t + sorteia(1.2, 1.8), passaPapel);
  }
  function passaPapel() {
    if (chegou) return; chegou = true;
    if (semMovimento) { papel.position.z = .165; soa('raspa3', { ganho: .3 }); return; }
    trecho = [[-.165, -.095, .50, .70], [-.095, .015, .65, .55], [.015, .165, 1.05, .45]].map(([a, b, dura, pausa], i) => ({ a, b, dura, pausa, nome: `raspa${i + 1}`, t: 0 }));
  }
  function desliza(dt) {
    const e = trecho?.[0];
    if (e) {
      if (!e.t) soa(e.nome, { ganho: .3 });
      e.t += dt; const k = limita(e.t / e.dura); papel.position.z = e.a + (e.b - e.a) * (1 - (1 - k) ** 2.4) * suaviza(0, .12, k);
      if (e.t > e.dura + e.pausa) { trecho.shift(); if (!trecho.length) trecho = null; }
    }
  }
  // Quem abre o papel é o leitor: a dobra acompanha a aproximação e se fecha na volta.
  function desdobra(dt) {
    const quem = estado.aberto === folhaDele, antes = aberta; lendo = quem ? lendo + dt : 0;
    aberta = semMovimento ? +quem : limita(aberta + (quem ? (lendo > .6 ? dt / 1.1 : 0) : -dt / .7)); if (!antes && aberta) soa('dobra', { ganho: .2 });
    const z = papel.position.z, fechado = FECHADO + (SOLTO - FECHADO) * suaviza(.03, .165, z); aba.rotation.x = fechado + (ABERTO - fechado) * suaviza(0, 1, aberta);
    papelNaLuz.set(papel.position.x, z + .002, z > .02 ? L / 2 : 0, Math.max(.006, A * Math.cos(aba.rotation.x)));
  }

  function anda(dt, { x, meia, alvo, paraTela }) {
    const longe = Math.abs(x - QUARTO.x);
    if (!estado.aberto) { agora += dt; for (const a of agenda.filter(a => a.t <= agora).sort((a, b) => a.t - b.t)) if (agenda.includes(a)) { agenda.splice(agenda.indexOf(a), 1); a.faz(); } desliza(dt); }
    desdobra(dt);
    abafa(longe < 4 && !estado.aberto && (agora < sossega || !!trecho)); afasta(longe);
    for (let i = 0; i < 2; i++) { veloz += ((quer - angulo) * dureza - veloz * (dureza > 400 ? 34 : 9)) * dt / 2; angulo += veloz * dt / 2; } angulo = Math.max(angulo, -.62);
    empurrao += -empurrao * Math.min(1, dt * 30); treme = aproxima(treme, 0, dt, 16); apaga = aproxima(apaga, 0, dt, 9);
    folha.rotation.y = aproxima(folha.rotation.y, empurrao * .06, dt, 60); alavanca.rotation.z = angulo - (semMovimento ? 0 : Math.abs(treme) * .05 * Math.abs(Math.sin(agora * 60)));
    const naMao = Math.hypot(Math.max(partes.macaneta.min.x - alvo.x, 0, alvo.x - partes.macaneta.max.x), Math.max(partes.macaneta.min.y - alvo.y, 0, alvo.y - partes.macaneta.max.y)) < .05;
    for (const [nome, p] of Object.entries(partes)) {
      const ha = p.max.x > x - meia && p.min.x < x + meia && (nome !== 'papel' || chegou && !trecho), d = Math.hypot(Math.max(p.min.x - alvo.x, 0, alvo.x - p.max.x), Math.max(p.min.y - alvo.y, 0, alvo.y - p.max.y));
      const luz = !ha ? 0 : p.b.matches(':focus-visible') ? 1 : toque ? 1 - suaviza(.35, 1.1, longe) : nome === 'porta' && naMao ? 0 : 1 - suaviza(p.perto, p.longe, d);
      p.luz = aproxima(p.luz, luz, dt, 7); if (p.b.hidden === ha) p.b.hidden = !ha; if (!ha) continue;
      const [a, b] = paraTela(p.min.x, p.max.y), [c, e] = paraTela(p.max.x, p.min.y), w = Math.max(c - a, 44), h = Math.max(e - b, 44), X = (a + c - w) / 2, Y = (b + e - h) / 2, [rx, ry] = paraTela(...p.em);
      p.b.style.cssText = `transform: translate(${X.toFixed(1)}px, ${Y.toFixed(1)}px); width: ${w.toFixed(0)}px; height: ${h.toFixed(0)}px; --luz: ${p.luz.toFixed(3)}; --x: ${(rx - X).toFixed(1)}px; --y: ${(ry - Y).toFixed(1)}px`;
    }
    return { forca: 1 - .42 * apaga, perto: longe < 1 ? partes.porta : null };
  }
  return { anda, teste: () => ({ agora: +agora.toFixed(2), angulo: +angulo.toFixed(3), quer, batidas: batidas.length, respondendo, agenda: agenda.length, chegou, z: +papel.position.z.toFixed(3), x: papel.position.x, aba: +aba.rotation.x.toFixed(3), apaga: +apaga.toFixed(2) }) };
}
