# Painel de Organizacao

Projeto em React + Vite criado para o desafio de dashboard responsivo.

## O que foi entregue

- `Header`, `Filtro` e `CardItem` como componentes separados
- lista dinamica com mais de 6 cards
- filtro por status com `useState`
- campo de busca por nome/categoria
- contador de cards por status
- botao para adicionar novo card
- modo claro/escuro
- layout responsivo com 3 colunas no desktop, 2 no tablet e 1 no celular
- animacao suave ao passar o mouse nos cards

## Responsividade

No computador, os cards aparecem em 3 colunas para aproveitar melhor a largura da tela. No tablet, a grade passa para 2 colunas para manter boa leitura. No celular, tudo fica em 1 coluna, com espacamentos e botoes ajustados para toque e leitura vertical.

## Respostas de reflexao

1. Um componente no React e uma parte reutilizavel da interface.
2. `useState` serve para controlar dados que mudam na tela.
3. Layout fixo mantem medidas iguais; layout responsivo se adapta ao tamanho da tela.
4. `@media` serve para aplicar regras CSS em larguras especificas.
5. Testar no celular e importante para garantir usabilidade em telas menores.

## Como rodar

```bash
npm install
npm run dev
```
