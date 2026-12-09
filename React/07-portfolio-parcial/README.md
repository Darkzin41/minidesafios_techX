# Entregável 7 — Entrega parcial do portfólio

[Entrega no GitHub](https://github.com/Darkzin41/minidesafios_techX/tree/main/React/07-portfolio-parcial)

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

## Escopo da entrega parcial

O portfólio acadêmico tem três páginas conectadas pelo menu. A página Projetos lista repositórios públicos do perfil pela API do GitHub. O cabeçalho permite alternar o tema de toda a aplicação e guarda a preferência no `localStorage`. A versão final acrescenta destaques dos exercícios, publicação e documentação visual.

| Pasta | Responsabilidade |
| --- | --- |
| `components` | Layout, cabeçalho, rodapé e componentes Button e Card |
| `pages` | Início, Projetos e Sobre |
| `services` | Função de consulta à API |
| `contexts` | Estado compartilhado do tema |
| `hooks` | Acesso ao contexto do tema |

## Reflexão

As páginas organizam o conteúdo de cada rota. Componentes reutilizáveis centralizam a aparência e permitem aproveitar a mesma interface em várias telas. O serviço concentra a URL e o tratamento HTTP da API. Assim, mudanças na navegação, no visual ou na integração ficam mais fáceis de localizar e de revisar.
