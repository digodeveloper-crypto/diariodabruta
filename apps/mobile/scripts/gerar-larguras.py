"""Gera a tabela de larguras das letras das instâncias da Archivo (apps/mobile/src/tema/larguras.ts).

Uso, na raiz do repositório:  python -I apps/mobile/scripts/gerar-larguras.py
Precisa de fonttools (pip install fonttools).

O app mede a palavra mais larga de um texto para não deixar o texto quebrar no meio de uma palavra (DESIGN 9.2).
Para isso precisa da largura de cada letra em cada instância; esta tabela vem direto dos arquivos de
apps/mobile/assets/fontes/*.ttf, em milésimos de em (a fonte tem 1000 unidades por em).
"""
from pathlib import Path

from fontTools.ttLib import TTFont

RAIZ = Path(__file__).resolve().parents[3]
FONTES = RAIZ / "apps/mobile/assets/fontes"
SAIDA = RAIZ / "apps/mobile/src/tema/larguras.ts"

# Latin-1 inteiro (32 a 255) e a pontuação que aparece em textos do app.
EXTRAS = [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2192]
CODIGOS = list(range(32, 256)) + EXTRAS

linhas = [
    "// Gerado por apps/mobile/scripts/gerar-larguras.py a partir de assets/fontes/*.ttf. Não edite à mão.",
    "// Largura de cada letra, em milésimos de em, por instância da Archivo (nome do arquivo sem .ttf).",
    "",
    "export const CODIGOS_MEDIDOS: readonly number[] = [" + ", ".join(str(c) for c in CODIGOS) + "];",
    "",
    "export const LARGURAS: Record<string, readonly number[]> = {",
]
for arquivo in sorted(FONTES.glob("Archivo-*.ttf")):
    fonte = TTFont(arquivo)
    mapa = fonte.getBestCmap()
    hmtx = fonte["hmtx"]
    medias = []
    for codigo in CODIGOS:
        nome = mapa.get(codigo)
        medias.append(hmtx[nome][0] if nome else 0)
    linhas.append(f"  '{arquivo.stem}': [" + ", ".join(str(m) for m in medias) + "],")
linhas.append("};")
SAIDA.write_text("\n".join(linhas) + "\n", encoding="utf8", newline="\n")
print(f"{SAIDA.name}: {len(CODIGOS)} letras x {len(list(FONTES.glob('Archivo-*.ttf')))} instâncias")
