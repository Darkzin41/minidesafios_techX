# Entregável 3 — Interatividade com useState

[Entrega no GitHub](https://github.com/Darkzin41/minidesafios_techX/tree/main/React/03-carrinho)

## Execução local

Use uma versão do Node.js compatível com o Vite, como 22.12+ ou 24 LTS. Execute os comandos na pasta deste entregável.

```sh
npm ci
npm run dev
```

Confira o código, compile e sirva o build localmente com estes comandos.

```sh
npm run lint
npm run build
npm run preview
```

Clique no contador, adicione duas unidades de um produto e remova uma. O total é recalculado a cada mudança. Ao finalizar com o nome em branco, o checkout exibe a borda vermelha e a mensagem de erro. Com nome e itens preenchidos, a interface confirma o pedido de demonstração.

## Reflexão

`carrinho.push(item)` altera o array existente. Se a referência for reutilizada, o React pode considerar que o estado continua igual e pular a atualização. `[...carrinho, item]` cria um novo array e preserva o anterior. Para remover, o spread reúne as partes do array antes e depois do item escolhido. A função atualizadora recebe o valor mais recente do estado, inclusive quando o React agrupa atualizações.
