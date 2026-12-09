# Entregável 5 — React Router e SPA

[Entrega no GitHub](https://github.com/Darkzin41/minidesafios_techX/tree/main/React/05-react-router)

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

O catálogo tem início, listagem e detalhes em `/item/:id`. Escolha um livro para verificar o ID exibido por `useParams` e a rota ativa no menu. O `Outlet` mantém o layout comum às páginas.

## Reflexão

Na navegação tradicional, o navegador pede outro documento HTML e substitui a página inteira. Em uma SPA, o React Router atualiza a URL e troca os componentes renderizados mantendo o documento carregado. Ao abrir uma rota diretamente ou recarregar a página em produção, o servidor deve entregar o `index.html` para que o roteador reconheça o caminho.
