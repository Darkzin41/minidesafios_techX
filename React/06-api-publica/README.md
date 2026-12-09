# Entregável 6 — Consumo de API pública

[Entrega no GitHub](https://github.com/Darkzin41/minidesafios_techX/tree/main/React/06-api-publica)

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

A aplicação carrega Pikachu ao abrir e consulta a [PokéAPI](https://pokeapi.co/docs/v2) quando o formulário é enviado. Busque por `bulbasaur` ou `1`, experimente um nome inexistente e use Limpar para voltar ao estado inicial. A interface informa carregamento, sucesso, erro de conexão ou HTTP e resultado ausente.

## Reflexão

`useEffect` permite sincronizar a interface com uma API quando o componente é montado ou uma dependência muda. Na busca disparada por botão, a chamada fica no evento de envio. `try/catch` captura falhas de rede e erros lançados pelo código. `fetch` pode resolver normalmente com HTTP 404 ou 500, então o app trata 404 como resultado ausente e verifica `response.ok` para os demais erros.
