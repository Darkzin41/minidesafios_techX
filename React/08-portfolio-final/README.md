# Entregável 8 — Deploy e documentação do portfólio

[Entrega no GitHub](https://github.com/Darkzin41/minidesafios_techX/tree/main/React/08-portfolio-final)

[Portfólio publicado no Netlify](https://regal-quokka-2620cf.netlify.app)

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

O portfólio reúne atividades de React da TechX e lista repositórios públicos de Ariel Rabelo pela API do GitHub. A navegação tem três rotas (Início, Projetos e Sobre), com tema claro ou escuro salvo no navegador.

## Tecnologias

JavaScript, React, Vite, Tailwind CSS, React Router e API pública do GitHub.

## Capturas

### Desktop

![Página inicial do portfólio em desktop](docs/desktop.png)

### Mobile

![Página inicial do portfólio em um celular](docs/mobile.png)

## Publicação

O build grava `dist/`. O Netlify publica essa pasta e copia a regra `public/_redirects`, que envia rotas como `/sobre` ao `index.html` da SPA. O portfólio usa somente dados públicos e funciona sem configurar variáveis de ambiente.

## Reflexão

Publicar o projeto torna possível experimentar as páginas e conferir o comportamento em telas diferentes. Documentá-lo mostra como executar o código e entender a estrutura. O README aparece na página inicial do repositório e permite que um recrutador descubra rapidamente o objetivo do projeto, veja as tecnologias usadas e acesse a versão publicada.
