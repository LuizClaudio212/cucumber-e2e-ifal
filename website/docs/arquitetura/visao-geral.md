---
sidebar_position: 1
title: Visão geral da arquitetura
description: Como a interface web, a API HTTP e os testes se conectam no TaskLab.
---

# Visão geral da arquitetura

O TaskLab usa HTML, CSS e JavaScript no navegador e um servidor HTTP escrito com módulos nativos do Node.js. O mesmo servidor entrega os arquivos da interface e responde às rotas da API. Não há framework de interface, banco de dados externo ou autenticação.

## Componentes e fluxo

```mermaid
flowchart TB
  U[Usuário] --> UI[Interface HTML, CSS e JavaScript]
  UI -->|fetch: JSON por HTTP| API[Servidor Node.js]
  API --> M[Listas e tarefas em memória]
  M --> API
  API -->|resposta JSON| UI
  G[Cenários Gherkin] --> C[Cucumber.js]
  C --> P[Playwright e Chromium]
  P --> UI
```

O diagrama representa a aplicação local. O site Docusaurus é outro projeto: ele gera páginas estáticas para o GitHub Pages e não executa a API Node.js.

| Arquivo ou pasta | Responsabilidade |
| --- | --- |
| `app/server.js` | Entrega os arquivos estáticos, valida entradas e mantém listas e tarefas. |
| `app/public/index.html` | Define formulários, templates das listas e diálogo de exclusão. |
| `app/public/app.js` | Consulta a API com `fetch`, renderiza listas e trata ações do usuário. |
| `app/public/style.css` | Define a aparência e a adaptação da aplicação para telas menores. |
| `features/tarefas.feature` | Escreve os cenários de comportamento em português. |
| `features/step_definitions/` | Liga os passos Gherkin às ações e verificações no navegador. |
| `features/support/hooks.js` | Inicia e encerra servidor e navegador por cenário. |

## Exemplo: cadastrar uma tarefa

1. O usuário envia o formulário da lista escolhida.
2. A interface faz um `POST` para a rota de tarefas daquela lista.
3. O servidor verifica a existência da lista e remove espaços nas extremidades do título.
4. Se o título for válido, o servidor gera um identificador e adiciona a tarefa à memória.
5. A interface busca novamente as listas e apresenta a confirmação.

```js title="Exemplo de requisição à API local" {2}
const resposta = await fetch('/api/listas/1/tarefas', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({titulo: 'Revisar a documentação'}),
});
const tarefa = await resposta.json();
```

Este exemplo deve ser executado no contexto da aplicação local. Consulte os [campos, rotas e respostas](./modelo-de-dados.md) antes de integrar outro cliente.

## Ciclo de vida dos dados

A função `createServer()` cria o array de listas e os contadores de identificadores. Cada instância recebe seu próprio estado. As tarefas continuam visíveis ao recarregar a página porque o servidor permanece em execução. Ao reiniciar o processo, o estado anterior é descartado.

:::info[Memória não é persistência durável]
O projeto não grava listas em arquivo, banco de dados ou armazenamento local do navegador. Não use o TaskLab para guardar informações que precisam sobreviver ao encerramento do processo.
:::

## Isolamento dos testes

Antes de cada cenário, os hooks abrem um servidor em uma porta disponível e criam um navegador e contexto novos. Depois, anexam uma captura ao relatório e encerram os recursos. Esse isolamento evita que as tarefas criadas em um cenário interfiram no seguinte.

Veja como reproduzir a execução em [Testes](../testes/execucao-e-cenarios.md).
