# CTRL FREAK Studio

Produtos digitais, jogos e experiências interativas. **Ctrl + Create.**

## O que tem aqui

| Pasta | Conteúdo |
|---|---|
| `tokens` | Cores, espaços, letras e temas da marca |
| `src/pages` | As páginas do site |
| `src/components` | As peças em React |
| `.storybook` | Configuração do catálogo |
| `scripts` | Transforma os tokens em CSS |

## Como rodar

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run site
```

A página abre em http://localhost:5173.

## Outros comandos

| Comando | O que faz |
|---|---|
| `npm run catalogo` | Abre o catálogo em http://localhost:6006 |
| `npm run testes` | Testa cada exemplo do catálogo, com checagem de acessibilidade. Na primeira vez, rode antes `npx playwright install chromium` |
| `npm run prova -- arquivo.stories.tsx` | Confere se o teste falhava antes da mudança e passa agora |
| `npm run tipos` | Confere os tipos do código |
| `npm run build` | Gera a página e o catálogo para publicar |

## Regras

- O jeito de trabalhar, para pessoas e para a IA, está em [AGENTS.md](AGENTS.md).
- O componente usa a função da cor (`action-primary-background`), nunca o valor bruto.
- Todo componente nasce com exemplos no catálogo e passa na checagem de acessibilidade.
- Este repositório é público. Não coloque aqui senhas, chaves nem notas do cofre.
