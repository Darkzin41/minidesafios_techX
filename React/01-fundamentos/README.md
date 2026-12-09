# Entregável 1 — Fundamentos de React e componentes

[Entrega no GitHub](https://github.com/Darkzin41/minidesafios_techX/tree/main/React/01-fundamentos)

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

O `App` reúne `Header`, `Card`, `Lista` e `Footer` em um fragmento JSX. O cartão recebe título e descrição por props, e a lista transforma um array de textos em elementos `li` com `map` e chaves únicas.

## Reflexão

Na abordagem imperativa, o código executa os passos da mudança, como localizar um elemento e alterar seu texto. No React, o componente descreve a interface esperada para as props e o estado atuais. A reconciliação compara as árvores de elementos renderizadas e aplica ao DOM as mudanças necessárias. Isso pode evitar operações desnecessárias no navegador. O Virtual DOM também tem um custo de comparação, por isso os ganhos variam com a aplicação.
