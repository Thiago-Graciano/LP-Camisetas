"""
Gera assinaturas manuscritas em traços de caneta (não contornos), prontas para "escrever" na tela.

Uso (na raiz do projeto):  python3 tools/gerar_assinaturas.py
Precisa de: pip install Hershey-Fonts
Saída: src/signatures.ts (arquivo gerado, não edite à mão: mude NOMES aqui e rode de novo).

Como funciona: a fonte Hershey "scripts" é cursiva de traço único, ou seja, cada letra é o caminho
que a caneta faz. O script inclina a escrita, aumenta as iniciais, aproxima as palavras, faz a linha
subir um pouco no fim, treme de leve o traço (seed fixa por nome) e acrescenta um sublinhado.
Cada traço (até a caneta levantar) vira um <path> separado, na ordem em que é escrito.
"""
import math
import random
from pathlib import Path

from HersheyFonts import HersheyFonts

SAIDA = Path(__file__).resolve().parent.parent / 'src/signatures.ts'

# chave no código: texto escrito
NOMES = {
    'titaRamos': 'Tita Ramos',
    'zeMuralha': 'Zé Muralha',
    'didaFreitas': 'Dida Freitas',
}

INCLINACAO = 0.32      # quanto a letra deita para a direita
SUBIDA = 0.07          # a linha sobe para a direita
ESCALA_INICIAL = 1.35  # tamanho das iniciais
ESPACO_PALAVRAS = 6    # em unidades da fonte (o normal é ~16)
TREMOR = 0.35          # amplitude do tremor da mão


# A fonte Hershey só tem ASCII: a letra acentuada é escrita sem acento e o acento vira um traço a mais.
ACENTOS = {'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u'}


def tracos_da_palavra(fonte: HersheyFonts, palavra: str):
    """Traços da palavra com a primeira letra ampliada a partir da linha de base."""
    base = ''.join(ACENTOS.get(c, c) for c in palavra)
    tracos = [list(t) for t in fonte.strokes_for_text(base)]
    for i, c in enumerate(palavra):
        if c not in ACENTOS:
            continue
        # Os traços da letra i são os que aparecem ao acrescentar essa letra ao prefixo.
        antes = len(list(fonte.strokes_for_text(base[:i])))
        letra = [p for t in list(fonte.strokes_for_text(base[: i + 1]))[antes:] for p in t]
        cx = (min(x for x, _ in letra) + max(x for x, _ in letra)) / 2
        topo = min(y for _, y in letra)
        tracos.append([(cx - 1, topo - 3), (cx + 1.5, topo - 5.5), (cx + 3, topo - 7)])
    n_inicial = len(list(fonte.strokes_for_text(base[0])))
    x0 = min(x for t in tracos[:n_inicial] for x, _ in t)
    for t in tracos[:n_inicial]:
        t[:] = [(x0 + (x - x0) * ESCALA_INICIAL, 9 + (y - 9) * ESCALA_INICIAL) for x, y in t]
    # O resto da palavra anda para a direita o que a inicial cresceu.
    larg_inicial = max(x for t in tracos[:n_inicial] for x, _ in t)
    desloc = max(0, larg_inicial - min(x for t in tracos[n_inicial:] for x, _ in t) - 1) if len(tracos) > n_inicial else 0
    for t in tracos[n_inicial:]:
        t[:] = [(x + desloc, y) for x, y in t]
    return tracos


def montar(texto: str, seed: int):
    fonte = HersheyFonts()
    fonte.load_default_font('scripts')
    rnd = random.Random(seed)
    tracos, cursor = [], 0.0
    for palavra in texto.split():
        ts = tracos_da_palavra(fonte, palavra)
        x_min = min(x for t in ts for x, _ in t)
        tracos += [[(x - x_min + cursor, y) for x, y in t] for t in ts]
        cursor = max(x for t in tracos for x, _ in t) + ESPACO_PALAVRAS

    # Inclina, faz subir e treme (o tremor é uma onda suave, não ruído pixel a pixel).
    fase = rnd.uniform(0, 6.28)
    def mao(x, y):
        x2 = x - y * INCLINACAO
        y2 = y - x * SUBIDA
        return (x2 + TREMOR * math.sin(y * 0.7 + fase), y2 + TREMOR * math.sin(x * 0.45 + fase * 1.7))
    tracos = [[mao(x, y) for x, y in t] for t in tracos]

    # Sublinhado: sai do fim do último traço e volta varrendo por baixo do nome, sempre abaixo
    # das letras daquele trecho (a linha sobe para a direita, então a altura muda ao longo dele).
    pontos = [p for t in tracos for p in t]
    fim = tracos[-1][-1]
    esq = min(x for x, _ in pontos)
    def chao(x):
        perto = [y for px, y in pontos if abs(px - x) < 12]
        return (max(perto) if perto else max(y for _, y in pontos)) + 4
    n = 32
    xs_curva = [fim[0] + 5 - (fim[0] + 5 - (esq - 3)) * (i / (n - 1)) ** 0.85 for i in range(n)]
    ys_curva = [chao(x) for x in xs_curva]
    ys_curva = [sum(ys_curva[max(0, i - 3):i + 4]) / len(ys_curva[max(0, i - 3):i + 4]) for i in range(n)]  # suaviza
    curva = []
    for i, (x, y) in enumerate(zip(xs_curva, ys_curva)):
        u = min(1, i / 5)  # os primeiros pontos descem do fim da letra até a linha
        curva.append((x, fim[1] + (y - fim[1]) * math.sin(u * math.pi / 2) - 3 * (i / (n - 1)) ** 4))
    tracos.append(curva)

    # Normaliza para começar em (4, 4).
    xs = [x for t in tracos for x, _ in t]
    ys = [y for t in tracos for _, y in t]
    mx, my = min(xs) - 4, min(ys) - 4
    tracos = [[(x - mx, y - my) for x, y in t] for t in tracos]
    largura = max(xs) - mx + 4
    altura = max(ys) - my + 4
    return tracos, largura, altura


def caminho_suave(pts) -> str:
    """Catmull-Rom → Bézier cúbica: passa por todos os pontos sem quinas."""
    if len(pts) < 3:
        return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)
    d = [f'M{pts[0][0]:.1f} {pts[0][1]:.1f}']
    for i in range(len(pts) - 1):
        p0 = pts[max(i - 1, 0)]
        p1, p2 = pts[i], pts[i + 1]
        p3 = pts[min(i + 2, len(pts) - 1)]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(f'C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}')
    return ''.join(d)


def main():
    linhas = [
        '// Arquivo gerado por tools/gerar_assinaturas.py. Não edite à mão: mude NOMES lá e rode de novo.',
        '// Cada string é um traço de caneta, na ordem em que é escrito.',
        "import type { SignatureData } from './lib/signature'",
        '',
    ]
    for chave, texto in NOMES.items():
        tracos, w, h = montar(texto, seed=sum(map(ord, texto)))
        assert len(tracos) >= 2 and w > h, f'{texto}: assinatura suspeita'
        linhas.append(f'export const {chave}: SignatureData = {{')
        linhas.append(f"  viewBox: '0 0 {w:.0f} {h:.0f}',")
        linhas.append('  strokes: [')
        linhas += [f"    '{caminho_suave(t)}'," for t in tracos]
        linhas += ['  ],', '}', '']
        print(f'{texto}: {len(tracos)} traços, {w:.0f}x{h:.0f}')
    SAIDA.write_text('\n'.join(linhas))


if __name__ == '__main__':
    main()
