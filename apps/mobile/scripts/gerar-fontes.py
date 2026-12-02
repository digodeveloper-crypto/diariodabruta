"""Gera as instâncias fixas da Archivo usadas pelo app (doc/DESIGN.md, seção 3.1).

Uso, na raiz do repositório:  python -I apps/mobile/scripts/gerar-fontes.py
Precisa de fonttools e brotli (pip install fonttools brotli).

Lê a Archivo variável do repositório (doc/identidade/fontes/archivo/Archivo-var.woff2,
licença OFL em OFL.txt) e escreve um TTF por combinação de peso e largura que a escala
tipográfica usa, em apps/mobile/assets/fontes/. O React Native não aplica o eixo de largura
da fonte variável de forma igual no Android e no iPhone; instância fixa não tem esse problema.
"""
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

RAIZ = Path(__file__).resolve().parents[3]
FONTE = RAIZ / "doc/identidade/fontes/archivo/Archivo-var.woff2"
SAIDA = RAIZ / "apps/mobile/assets/fontes"

# (peso, largura): as combinações de apps/mobile/src/tema/tipografia.ts.
COMBINACOES = [
    (400, 100),
    (500, 100),
    (600, 100),
    (700, 100),
    (800, 100),
    (800, 112),
    (800, 125),
    (700, 75),
    (800, 75),
]


def nome(peso: int, largura: int) -> str:
    return f"Archivo-{peso}-{largura}"


SAIDA.mkdir(parents=True, exist_ok=True)
for peso, largura in COMBINACOES:
    fonte = TTFont(FONTE)
    instancia = instancer.instantiateVariableFont(fonte, {"wght": peso, "wdth": largura}, inplace=False)
    instancia.flavor = None
    ps = nome(peso, largura)
    for registro in instancia["name"].names:
        if registro.nameID in (1, 16):
            registro.string = ps
        elif registro.nameID in (2, 17):
            registro.string = "Regular"
        elif registro.nameID in (4, 6):
            registro.string = ps
    instancia["OS/2"].usWeightClass = peso
    destino = SAIDA / f"{ps}.ttf"
    instancia.save(destino)
    print(f"{destino.name}  {destino.stat().st_size // 1024} KiB")
