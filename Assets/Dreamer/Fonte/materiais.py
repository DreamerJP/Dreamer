# Baixa os originais do Poly Haven (CC0) para .cache/dreamer e grava as versões reduzidas em Assets/Dreamer/Materiais.
# Uso: python Assets/Dreamer/Fonte/materiais.py   (precisa de Pillow 11.3 ou mais novo)
import concurrent.futures as cf, hashlib, json, pathlib, urllib.request
from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parents[3]
BRUTO, SAIDA = RAIZ / '.cache/dreamer', RAIZ / 'Assets/Dreamer/Materiais'
TEXTURAS = ['painted_plaster_wall', 'peeling_painted_wall', 'damaged_plaster', 'worn_mossy_plasterwall', 'rust_coarse_01', 'rusty_metal_04', 'wood_peeling_paint_weathered', 'concrete_floor_worn_001', 'concrete_floor_damaged_01']
MODELOS = ['industrial_caged_sconce', 'old_bed_frame', 'wheelchair_01', 'painted_wooden_chair_01', 'painted_wooden_nightstand', 'SchoolDesk_01', 'SchoolChair_01', 'clipboard', 'binder_notebook', 'korean_public_payphone_01', 'ornate_mirror_01']
GRANDES = {'old_bed_frame', 'korean_public_payphone_01'}
AMBIENTE, LADO = 'debris_basement_corridor', 1024

def pega(url): return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'asset-check/1.0'}), timeout=60).read()
def arquivos(nome): return json.loads(pega(f'https://api.polyhaven.com/files/{nome}'))
def baixa(item):
    f, destino = item
    if destino.exists() and hashlib.md5(destino.read_bytes()).hexdigest() == f['md5']: return
    dados = pega(f['url'])
    if hashlib.md5(dados).hexdigest() != f['md5']: raise SystemExit(f'{destino.name} chegou corrompido; rode de novo.')
    destino.parent.mkdir(parents=True, exist_ok=True); destino.write_bytes(dados)

def lista():
    for t in TEXTURAS:
        f = arquivos(t)
        for k in ('Diffuse', 'nor_gl', 'arm', 'Displacement'): yield f[k]['2k']['jpg'], BRUTO / 'texturas' / t / f'{k}.jpg'
    for m in MODELOS:
        g = arquivos(m)['gltf']['1k']['gltf']; yield g, BRUTO / 'modelos' / m / f'{m}.gltf'
        for nome, f in g['include'].items(): yield f, BRUTO / 'modelos' / m / nome
    yield arquivos(AMBIENTE)['hdri']['1k']['hdr'], BRUTO / 'ambiente.hdr'

def reduz(t):
    abre = lambda k: Image.open(BRUTO / 'texturas' / t / f'{k}.jpg')
    grava = lambda im, k, q: im.resize((LADO, LADO), Image.LANCZOS).save(SAIDA / f'{t}_{k}.avif', quality=q, subsampling='4:4:4', speed=4)
    grava(abre('Diffuse').convert('RGB'), 'c', 72); grava(abre('nor_gl').convert('RGB'), 'n', 74)
    o, r, _ = abre('arm').convert('RGB').split(); d = abre('Displacement')
    d = d.point(lambda v: v / 256).convert('L') if d.mode == 'I;16' else d.convert('L')
    grava(Image.merge('RGB', (o, r, d)), 'r', 68)

# Metade do lado, para tela de celular.
def reduz_leve(arquivo):
    k = arquivo.stem[-1]; destino = SAIDA / 'leve' / arquivo.name; destino.parent.mkdir(exist_ok=True)
    Image.open(arquivo).convert('RGB').resize((LADO // 2, LADO // 2), Image.LANCZOS).save(destino, quality={'c': 68, 'n': 70, 'r': 62}[k], subsampling='4:2:0' if k == 'c' else '4:4:4', speed=4)

def reduz_modelo(m):
    for f in (BRUTO / 'modelos' / m / 'textures').glob('*.jpg'):
        lado = 1024 if m in GRANDES else 512
        Image.open(f).convert('RGB').resize((lado, lado), Image.LANCZOS).save(f.with_suffix('.webp'), quality=80, method=6)

def reduz_ambiente(lado=256):
    b = (BRUTO / 'ambiente.hdr').read_bytes(); fim = b.index(b'\n\n') + 2; linha = b[fim:b.index(b'\n', fim)]; p = fim + len(linha) + 1
    h, w = int(linha.split()[1]), int(linha.split()[3]); pix = []
    for _ in range(h):
        p += 4; canais = []
        for _ in range(4):
            c = bytearray()
            while len(c) < w:
                n = b[p]; p += 1
                if n > 128: c += bytes([b[p]]) * (n - 128); p += 1
                else: c += b[p:p + n]; p += n
            canais.append(c)
        pix.append(canais)
    k, saida = w // lado, bytearray(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y %d +X %d\n' % (h * lado // w, lado))
    for y in range(0, h, k):
        for x in range(0, w, k):
            s = [0.0] * 3
            for j in range(k):
                r, g, a, e = pix[y + j]
                for i in range(x, x + k):
                    if e[i]:
                        f = 2.0 ** (e[i] - 136)
                        s[0] += r[i] * f; s[1] += g[i] * f; s[2] += a[i] * f
            s = [v / k / k for v in s]; m = max(s)
            if m < 1e-32: saida += bytes(4); continue
            ex = 0
            while m >= 2.0 ** ex: ex += 1
            while m < 2.0 ** (ex - 1): ex -= 1
            saida += bytes(min(255, int(v * 256 / 2.0 ** ex)) for v in s) + bytes([ex + 128])
    (SAIDA / 'ambiente.hdr').write_bytes(saida)

if __name__ == '__main__':
    SAIDA.mkdir(parents=True, exist_ok=True)
    with cf.ThreadPoolExecutor(8) as e: list(e.map(baixa, lista()))
    with cf.ThreadPoolExecutor(4) as e: list(e.map(reduz, TEXTURAS)); list(e.map(reduz_leve, [SAIDA / f'{t}_{k}.avif' for t in TEXTURAS for k in 'cnr'])); list(e.map(reduz_modelo, MODELOS))
    reduz_ambiente()
