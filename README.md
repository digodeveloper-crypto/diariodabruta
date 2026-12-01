# Diário da Bruta

App de manutenção e upgrades para veículos 4x4: a gaveta do carro.

Os documentos do projeto (PRD, spec, split, decisões) estão em [`doc/`](doc/). As regras de trabalho de quem constrói estão em [`CLAUDE.md`](CLAUDE.md). O que mudou em cada versão está em [`CHANGELOG.md`](CHANGELOG.md).

## Preparar a máquina

Node 24 (veja `.nvmrc`) e pnpm 12.25.1, que vem pelo corepack:

```
corepack enable --install-directory "$APPDATA/npm"   # uma vez; no Windows, pasta do npm do usuário
pnpm install                                         # também liga os ganchos do git (.githooks)
```

## Comandos

| Comando | O que faz |
| --- | --- |
| `pnpm test` | Todos os testes unitários (Vitest). Passa mesmo sem testes. |
| `pnpm test:core` · `test:content` · `test:texts` | Testes de um pacote. |
| `pnpm typecheck` | Checagem de tipos de cada pacote que tiver. |
| `pnpm layout` | Confere as pastas da spec e que documento só mora em `doc/`. |
| `pnpm secrets` | Procura segredos em todos os arquivos versionáveis. |
| `pnpm secrets:selftest` | Prova que a verificação barra credencial falsa, num repositório temporário. |
| `pnpm check` | Estrutura, segredos, tipos e testes, tudo junto. |

A verificação de segredos também roda sozinha antes de cada commit (arquivos e mensagem). Os testes rodam na máquina local; a esteira do GitHub só roda em marca de versão.
