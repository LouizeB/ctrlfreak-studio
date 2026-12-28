# Como trabalhamos aqui

Siga a ordem, mesmo em trabalhos pequenos. Escreva para a Louize em português simples: ela decide e está aprendendo.

1. **Isolar.** Crie uma branch a partir da `main` atualizada. Nunca envie nada direto para a `main`.
2. **Construir.** Antes de começar, combine o que está errado, o que se quer e qual será a prova. Uma mudança por pull request, com cerca de 100 linhas. Se passar disso, sugira como dividir.
3. **Provar.** Todo comportamento novo ganha um exemplo em `*.stories.tsx`. Rode `npm run prova -- <arquivo de exemplos>`: ele confirma que o teste falha no código antigo e passa no novo. Para peça nova, acrescente `--peca-nova`. Leia o motivo da falha: erro de digitação também falha. Mudou a aparência? Mostre a imagem.
4. **Entregar.** Abra o pull request com: o que muda, a prova, o que não foi testado e como desfazer. Quem junta à `main` é a Louize, ou a IA depois do "sim" dela para aquele pull request.

## O que conta como prova

`npm run testes` e `npm run build` sem erros. O GitHub repete os dois em todo pull request.

O teste automático de acessibilidade não substitui teclado, leitor de tela e celular de verdade. Diga o que ficou sem testar.

## Regras do design system

- Componente usa a função da cor (`--cf-theme-*`), nunca o valor bruto.
- Mudar algo em `tokens/` afeta todas as peças: confira o catálogo inteiro, nos dois temas.
- Ação na própria tela é `Button`. Ir a outro lugar é `Link`.

## Pare e pergunte quando

- o pedido não estiver claro, ou exigir mexer em algo que ele não cita
- a mesma falha aparecer duas vezes, ou depois de três tentativas
- envolver dinheiro, login, dados de pessoas, domínio ou configuração do Vercel e do GitHub
- a mudança tornar algo público que ainda não era

## Nunca

- apagar ou afrouxar um teste para ele passar
- colocar aqui senhas, chaves, dados de pessoas ou notas do cofre: este repositório é público
- tratar a `main` como rascunho: o que entra nela aparece na hora em https://ctrlfreakstudio.vercel.app, sem login
