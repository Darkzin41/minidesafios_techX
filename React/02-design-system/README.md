# Entregável 2 — Design System com Tailwind

[Entrega no GitHub](https://github.com/Darkzin41/minidesafios_techX/tree/main/React/02-design-system)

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

A vitrine mostra `Card`, `Button`, `Badge`, `Input` e `Alert`. Use Registrar e Limpar para experimentar as variantes de botão. Os três alertas demonstram `success`, `error` e `warning`. O `tailwind.config.js` aponta para `src`, e `main.jsx` importa o CSS com as diretivas.

## Reflexão

As classes utilitárias aproximam a estilização do JSX, aceleram a montagem dos componentes e ajudam a manter cores e espaçamentos consistentes. As desvantagens incluem JSX mais longo e a curva de aprendizado das classes e do processo de build. CSS tradicional pode melhorar a leitura quando há muitas regras específicas, enquanto utilitários facilitam alterações localizadas. Variantes do Tailwind devem usar nomes completos de classes para o compilador encontrá-las.
