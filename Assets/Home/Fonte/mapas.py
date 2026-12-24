"""Gera as imagens de Assets/Home/Mapas a partir dos mapas originais.

Uso: python mapas.py [pasta dos originais]
Sem a pasta, baixa os originais para .cache/mapas. Precisa de numpy, pillow e ffmpeg.
"""
import gzip
import math
import subprocess
import sys
import urllib.request
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

AQUI = Path(__file__).resolve().parent
DESTINO = AQUI.parent / "Mapas"
ORIGINAIS = Path(sys.argv[1]) if len(sys.argv) > 1 else AQUI.parents[2] / ".cache" / "mapas"
Image.MAX_IMAGE_PIXELS = None

SSS = "https://www.solarsystemscope.com/textures/download"
NASA_NOITE = "https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/144000/144898"
GIBS = ("https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0"
        "&STYLES=&CRS=EPSG:4326&FORMAT=image/jpeg")
NUVENS = GIBS + "&LAYERS=VIIRS_SNPP_CorrectedReflectance_TrueColor&TIME=2024-06-20&WIDTH=3072&HEIGHT=3072&BBOX="
ORIGENS = {
    "noite_B2.jpg": f"{NASA_NOITE}/BlackMarble_2016_B2.jpg",
    "noite_3km.jpg": f"{NASA_NOITE}/BlackMarble_2016_3km.jpg",
    "dia_br.jpg": GIBS + "&LAYERS=BlueMarble_NextGeneration&BBOX=-36,-62,-4,-30&WIDTH=4096&HEIGHT=4096",
    "n00.jpg": NUVENS + "-20,-62,-4,-46",
    "n01.jpg": NUVENS + "-20,-46,-4,-30",
    "n10.jpg": NUVENS + "-36,-62,-20,-46",
    "n11.jpg": NUVENS + "-36,-46,-20,-30",
    "via4k.exr": "https://svs.gsfc.nasa.gov/vis/a000000/a004800/a004851/milkyway_2020_4k.exr",
    "bsc5.gz": "http://tdc-www.harvard.edu/catalogs/bsc5.dat.gz",
    "lua_alt.img": "https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/cylindrical/img/ldem_16.img",
    "marte_alt.img": "https://pds-geosciences.wustl.edu/mgs/mgs-m-mola-5-megdr-l3-v1/mgsl_300x/meg016/megt90n000eb.img",
    "dia.jpg": f"{SSS}/8k_earth_daymap.jpg",
    "nuvens.jpg": f"{SSS}/8k_earth_clouds.jpg",
    "lua.jpg": f"{SSS}/8k_moon.jpg",
    "marte.jpg": f"{SSS}/8k_mars.jpg",
    "jupiter.jpg": f"{SSS}/8k_jupiter.jpg",
    "saturno.jpg": f"{SSS}/8k_saturn.jpg",
    "anel.png": f"{SSS}/8k_saturn_ring_alpha.png",
    "urano.jpg": f"{SSS}/2k_uranus.jpg",
    "netuno.jpg": f"{SSS}/2k_neptune.jpg",
}


def baixa(nome):
    destino = ORIGINAIS / nome
    if destino.exists():
        return
    pedido = urllib.request.Request(ORIGENS[nome], headers={"User-Agent": "Mozilla/5.0", "Referer": "https://www.solarsystemscope.com/textures/"})
    with urllib.request.urlopen(pedido, timeout=180) as resposta:
        dados = resposta.read()
    if dados.lstrip()[:1] == b"<":
        raise RuntimeError(f"{nome}: o servidor respondeu uma página de erro no lugar do mapa. Rode de novo mais tarde.")
    destino.write_bytes(dados)


def abre(nome, modo="RGB"):
    return Image.open(ORIGINAIS / nome).convert(modo)


def imagem(matriz):
    return Image.fromarray((np.clip(matriz, 0, 1) * 255 + .5).astype("uint8"))


def grava(img, nome, qualidade, tamanho=None):
    if tamanho and img.size != tamanho:
        img = img.resize(tamanho, Image.LANCZOS)
    img.save(DESTINO / f"{nome}.webp", quality=qualidade, method=6)


def suaviza(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def so_as_luzes(img):
    a = np.asarray(img, dtype="float32") / 255
    return imagem(np.clip((a[..., 0] - a[..., 2] * .55 - .03) / .62, 0, 1) ** .8)


# Recorte de 32 graus sobre o Brasil: longitude -62 a -30, latitude -36 a -4.
def terra_luzes():
    grau = 21600 / 90
    luzes = so_as_luzes(abre("noite_B2.jpg").crop(tuple(int(v * grau) for v in (28, 4, 60, 36))))
    grava(luzes, "terra_luzes", 66, (6144, 6144))
    grava(luzes, "terra_luzes_leve", 66, (3072, 3072))


def terra_nuvens():
    junto = Image.new("RGB", (6144, 6144))
    for y in (0, 1):
        for x in (0, 1):
            junto.paste(abre(f"n{y}{x}.jpg"), (x * 3072, y * 3072))
    nuvens = imagem(suaviza(.20, .92, np.asarray(junto, dtype="float32").min(2) / 255))
    grava(nuvens, "terra_nuvens", 45, (3072, 3072))
    grava(nuvens, "terra_nuvens_leve", 50, (2048, 2048))


def terra_solo():
    grava(abre("dia_br.jpg"), "terra_solo", 62, (2048, 2048))


def globo():
    grava(so_as_luzes(abre("noite_3km.jpg").resize((4096, 2048), Image.LANCZOS)), "globo_luzes", 62)
    grava(abre("dia.jpg"), "globo_solo", 62, (2048, 1024))
    grava(abre("nuvens.jpg", "L"), "globo_nuvens", 60, (2048, 1024))


def via_lactea():
    bruto = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ORIGINAIS / "via4k.exr"), "-f", "rawvideo", "-pix_fmt", "gbrpf32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(bruto, "<f4").reshape(3, 2048, 4096)[[2, 0, 1]].transpose(1, 2, 0)
    luz = a.max(2, keepdims=True)
    a = imagem(np.clip(a / luz.clip(1e-6) * (1 - np.exp(-luz / np.percentile(luz, 97) * .75)), 0, 1) ** (1 / 2.2))
    # O grão da foto vira mancha ao comprimir: as áreas escuras saem desfocadas e as claras mantêm o detalhe.
    a = a.filter(ImageFilter.GaussianBlur(.9))
    detalhe = a.convert("L").filter(ImageFilter.GaussianBlur(14)).point(lambda v: int(np.clip((v - 45) / 55, 0, 1) * 255))
    a = Image.composite(a, a.filter(ImageFilter.GaussianBlur(9)), detalhe)
    grava(a, "via_lactea", 84, (3072, 1536))
    grava(a, "via_lactea_leve", 84, (2048, 1024))


def estrelas():
    """Catálogo Yale: ascensão reta, declinação, magnitude e cor de cada estrela visível a olho nu."""
    linhas = []
    for l in gzip.open(ORIGINAIS / "bsc5.gz", "rt", encoding="latin1"):
        try:
            ra = (int(l[75:77]) + int(l[77:79]) / 60 + float(l[79:83]) / 3600) * 15
            dec = (1 if l[83] == "+" else -1) * (int(l[84:86]) + int(l[86:88]) / 60 + int(l[88:90]) / 3600)
            magnitude = float(l[102:107])
        except ValueError:
            continue
        try:
            cor = float(l[109:114])
        except ValueError:
            cor = .4
        linhas.append((math.radians(ra), math.radians(dec), magnitude, cor))
    (DESTINO / "estrelas.bin").write_bytes(np.array(linhas, "<f4").tobytes())


def relevo(nome, alturas, forca):
    """Inclinação leste na metade de cima e norte na de baixo, num canal só, para a compressão não misturar as duas."""
    alturas = np.asarray(Image.fromarray(np.roll(alturas.astype("float32"), 2880, 1)).resize((4096, 2048), Image.BICUBIC))
    latitude = (.5 - (np.arange(2048) + .5) / 2048) * np.pi
    leste = (np.roll(alturas, -1, 1) - np.roll(alturas, 1, 1)) / 2 / np.maximum(np.cos(latitude), .12)[:, None]
    a = np.concatenate([leste, -np.gradient(alturas, axis=0)]) * forca
    a = imagem(np.sign(a) * np.sqrt(np.abs(a)) * .5 + .5)
    grava(a, f"{nome}_relevo", 62)
    grava(a, f"{nome}_relevo_leve", 62, (2048, 2048))


def rochoso(nome, qualidade, tipo, escala, forca):
    cor = abre(f"{nome}.jpg")
    grava(cor, nome, qualidade, (4096, 2048))
    grava(cor, f"{nome}_leve", qualidade, (2048, 1024))
    relevo(nome, np.fromfile(ORIGINAIS / f"{nome}_alt.img", tipo).reshape(2880, 5760) * escala, forca)


def lua():
    rochoso("lua", 62, "<i2", .5, 1 / 2700)


def marte():
    rochoso("marte", 72, ">i2", 1, 1 / 2600)


def gasosos():
    jupiter = abre("jupiter.jpg")
    grava(jupiter, "jupiter", 82, (4096, 2048))
    grava(jupiter, "jupiter_leve", 82, (2048, 1024))
    grava(abre("saturno.jpg"), "saturno", 86, (2048, 1024))
    for nome in ("urano", "netuno"):
        grava(abre(f"{nome}.jpg"), nome, 90, (2048, 1024))
    faixa = np.asarray(abre("anel.png", "RGBA"), dtype="float32")[200:300].mean(0).reshape(4096, 2, 4).mean(1)
    Image.fromarray(np.repeat(faixa[None], 4, 0).astype("uint8")).save(DESTINO / "saturno_aneis.png", optimize=True)


if __name__ == "__main__":
    ORIGINAIS.mkdir(parents=True, exist_ok=True)
    DESTINO.mkdir(exist_ok=True)
    with ThreadPoolExecutor(6) as fila:
        list(fila.map(baixa, ORIGENS))
    with ProcessPoolExecutor(6) as fila:
        for tarefa in [fila.submit(f) for f in (terra_luzes, terra_nuvens, terra_solo, globo, via_lactea, estrelas, lua, marte, gasosos)]:
            tarefa.result()
