# Entregável 4 — Lifting State Up e useEffect

[Entrega no GitHub](https://github.com/Darkzin41/minidesafios_techX/tree/main/React/04-tarefas)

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

Adicione tarefas e marque-as como concluídas. O título da aba acompanha o número de tarefas pendentes. O tempo de página aberta é atualizado a cada segundo, com limpeza do intervalo quando o componente é desmontado.

## Reflexão

Omitir o array de dependências faz o efeito rodar após cada renderização confirmada. Se esse efeito atualizar o estado a cada execução, pode provocar um ciclo. Um array vazio vincula o efeito à montagem, com uma execução extra de montagem e limpeza em desenvolvimento com `StrictMode`. No lifting state up, o estado da lista foi elevado para o `App`. O pai repassa dados e funções por props, e os filhos acionam mudanças chamando essas funções.
