"""
Prepara as fotos da camisa (frente e costas) para serem recoloridas no navegador.

Uso (na raiz do projeto):  python3 tools/preparar_camisa.py
Precisa de: pip install pillow numpy scipy

Para cada foto, gera um "mapa" (WebP sem perda, RGBA, 752 x 848, só a área da camisa) em
src/assets/images/camisa-<lado>-mapa.webp:
- R: sombra do tecido (dobras, costuras, textura), já sem a cor das listras.
  Valor 128 = luz normal; acima clareia, abaixo escurece.
- G: onde a foto tem a cor de detalhe (as listras vinho). É a listra "de verdade" da foto,
  usada na estampa listrada e para recolorir gola, punhos e escudo.
- B: regiões de acabamento (gola, punhos, carcela, escudo, pala das costas). Nelas a foto
  original é só recolorida; no resto do corpo entra a estampa escolhida.
- A: recorte da camisa (o fundo azul da foto vira transparente).

O navegador (src/lib/jersey/paint.ts) junta isso com a estampa e as cores escolhidas:
cor = mistura(principal, detalhe) × sombra. Assim a camisa continua sendo a foto, com as dobras
reais, mas em qualquer cor e estampa. Se trocar as fotos, ajuste os polígonos de ACABAMENTO.
"""
from pathlib import Path

import numpy as np
from matplotlib.path import Path as Poligono
from PIL import Image
from scipy import ndimage

PASTA = Path(__file__).resolve().parent.parent / 'src/assets/images'


# Regiões onde a foto é só recolorida (x, y em pixels da foto de 800 x 1000). Os punhos são
# achados sozinhos a partir da barra da manga (ver punhos()).
ACABAMENTO = {
    'frente': [
        [(290, 66), (510, 66), (518, 140), (503, 208), (455, 203), (405, 172), (395, 172), (345, 203), (297, 208), (282, 140)],  # gola
        [(370, 172), (428, 172), (428, 308), (370, 308)],                                                                          # carcela
        'escudo',
    ],
    'costas': [
        [(296, 90), (474, 90), (482, 130), (290, 130)],                                                   # gola
        [(300, 124), (470, 124), (600, 148), (612, 175), (600, 235), (200, 235), (188, 175), (200, 148)],  # pala (parte de cima, lisa)
    ],
}
ESPESSURA_PUNHO = 28  # da barra da manga até logo acima do segundo friso
# Recorte final (x0, y0, x1, y1): só a área da camisa, igual nas duas fotos para o giro frente/costas casar.
CORTE = (24, 60, 776, 908)


def punhos(camisa: np.ndarray):
    """Faixa do punho de cada manga: da barra da manga (achada no recorte) até ESPESSURA_PUNHO para dentro."""
    poligonos = []
    for espelhado in (False, True):
        m = camisa[:, ::-1] if espelhado else camisa
        ys, xs = np.nonzero(m[300:480, :200])
        ys = ys + 300
        a = np.array([xs.min(), ys[np.argmin(xs)]], float)                  # canto de fora da manga
        perto = xs <= a[0] + 128
        b = np.array([xs[perto][np.argmax(ys[perto])], ys[perto].max()], float)  # canto de dentro
        d = (b - a) / np.linalg.norm(b - a)
        n = np.array([d[1], -d[0]])  # perpendicular, para dentro da manga
        pol = [a - d * 6, b + d * 6, b + d * 6 + n * ESPESSURA_PUNHO, a - d * 6 + n * ESPESSURA_PUNHO]
        if espelhado:
            pol = [(m.shape[1] - 1 - x, y) for x, y in pol]
        poligonos.append([tuple(p) for p in pol])
    return poligonos


ESCUDO = (517, 300, 40)  # centro x, y e raio


def mapa(lado: str, arquivo: str):
    rgb = np.asarray(Image.open(PASTA / arquivo).convert('RGB'), dtype=float) / 255
    r, g, b = rgb.transpose(2, 0, 1)
    h, w = r.shape

    # Recorte: o fundo é azul-marinho (azul bem acima do vermelho); a camisa é creme ou vinho.
    fundo = (b > r * 1.25) & (b > g * 1.05)
    camisa = ndimage.binary_fill_holes(ndimage.binary_opening(~fundo, iterations=2))
    rot, n = ndimage.label(camisa)
    camisa = rot == (np.argmax(ndimage.sum(camisa, rot, range(1, n + 1))) + 1)
    alfa = ndimage.gaussian_filter(camisa.astype(float), 0.7)

    # Listra vinho: vermelho bem acima do verde. Transição suave para não serrilhar.
    razao = r / np.maximum(g, 0.02)
    vinho = np.clip((razao - 1.45) / 0.9, 0, 1)

    # Sombra: brilho dividido pelo brilho típico de cada cor (creme ou vinho) => só as dobras.
    lum = rgb @ np.array([0.299, 0.587, 0.114])
    ref_creme = np.median(lum[camisa & (vinho < 0.05)])
    ref_vinho = np.median(lum[camisa & (vinho > 0.95)])
    sombra = lum / (ref_creme * (1 - vinho) + ref_vinho * vinho)
    # Na divisa entre listras a conta erra (pixel meio creme, meio vinho) e sobraria uma linha:
    # ali a sombra é refeita com a média dos vizinhos que não são divisa.
    listra = vinho > 0.5
    divisa = ndimage.binary_dilation(listra, iterations=3) & ~ndimage.binary_erosion(listra, iterations=3)
    valido = (~divisa & camisa).astype(float)
    vizinhos = ndimage.gaussian_filter(sombra * valido, 4) / np.maximum(ndimage.gaussian_filter(valido, 4), 1e-3)
    sombra = np.where(divisa, vizinhos, sombra)
    # No vinho (escuro) a divisão amplia o ruído: suaviza um pouco mais ali.
    sombra = sombra * (1 - vinho * 0.6) + ndimage.gaussian_filter(sombra, 1.6) * vinho * 0.6

    # Acabamentos: polígonos + círculo do escudo.
    yy, xx = np.mgrid[0:h, 0:w]
    pts = np.column_stack([xx.ravel(), yy.ravel()])
    acab = np.zeros((h, w), bool)
    for item in ACABAMENTO[lado] + punhos(camisa):
        if item == 'escudo':
            cx, cy, raio = ESCUDO
            acab |= (xx - cx) ** 2 + (yy - cy) ** 2 < raio ** 2
        else:
            acab |= Poligono(item).contains_points(pts).reshape(h, w)
    acab = ndimage.gaussian_filter(acab.astype(float), 1.5)

    canais = [np.clip(sombra * 128, 0, 255), vinho * 255, acab * 255, alfa * 255]
    img = Image.fromarray(np.dstack(canais).round().astype(np.uint8), 'RGBA').crop(CORTE)
    img.save(PASTA / f'camisa-{lado}-mapa.webp', lossless=True, method=6)

    # Autoverificação: a camisa ocupa boa parte da foto e tem as duas cores.
    assert 0.3 < camisa.mean() < 0.8, f'{lado}: recorte suspeito'
    assert 0.15 < vinho[camisa].mean() < 0.6, f'{lado}: listras não encontradas'
    print(f'{lado}: ok ({(PASTA / f"camisa-{lado}-mapa.webp").stat().st_size // 1024} KB)')


if __name__ == '__main__':
    mapa('frente', 'camisa-frente.webp')
    mapa('costas', 'camisa-costas-lisa.webp')
