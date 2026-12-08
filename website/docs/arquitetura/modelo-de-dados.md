---
sidebar_position: 2
title: Modelo de dados e API
description: Estruturas em memória, rotas HTTP e validações implementadas no TaskLab.
---

# Modelo de dados e API

O modelo é composto por **listas**, cada uma contendo um array ordenado de **tarefas**. Os dados pertencem a uma instância do servidor e não são gravados em banco de dados.

## Estruturas

| Estrutura | Campo | Tipo | Regra |
| --- | --- | --- | --- |
| Lista | `id` | número inteiro | Gerado pelo servidor. A lista inicial tem ID 1. |
| Lista | `nome` | texto | Obrigatório, com remoção dos espaços nas extremidades. |
| Lista | `tarefas` | array de tarefas | A posição no array representa a ordem exibida. |
| Tarefa | `id` | número inteiro | Gerado por um contador compartilhado entre as listas da instância. |
| Tarefa | `titulo` | texto | Obrigatório, com remoção dos espaços nas extremidades. |

```json title="Estado ilustrativo de uma instância"
[
  {
    "id": 1,
    "nome": "Minhas tarefas",
    "tarefas": [
      {"id": 1, "titulo": "Ler o enunciado"},
      {"id": 2, "titulo": "Revisar a documentação"}
    ]
  }
]
```

Os identificadores crescem durante a execução e não são reaproveitados após exclusões. Ao reiniciar o servidor, os contadores recomeçam. O código permite repetir nomes de listas e títulos de tarefas.

## Rotas HTTP

As rotas abaixo são relativas a `http://127.0.0.1:3000`. Requisições com corpo devem enviar JSON e o cabeçalho `Content-Type: application/json`.

| Método | Rota | Corpo | Sucesso |
| --- | --- | --- | --- |
| GET | `/api/listas` | — | 200: todas as listas com tarefas |
| POST | `/api/listas` | `{"nome":"Estudos"}` | 201: lista criada |
| DELETE | `/api/listas/:id` | — | 200: `{"ok":true}` |
| GET | `/api/listas/:id/tarefas` | — | 200: tarefas da lista |
| POST | `/api/listas/:id/tarefas` | `{"titulo":"Ler"}` | 201: tarefa criada |
| DELETE | `/api/listas/:id/tarefas/:tarefaId` | — | 200: `{"ok":true}` |
| PUT | `/api/listas/:id/tarefas/ordem` | `{"ordem":[2,1]}` | 200: tarefas na nova ordem |

A rota legada `/api/tarefas` aceita GET e POST e usa a primeira lista ainda existente. A interface atual usa as rotas com identificador de lista.

## Reordenação

O campo `ordem` precisa conter **todos os IDs das tarefas da lista, uma única vez**, como números. Não é possível reordenar somente uma parte ou incluir uma tarefa de outra lista. Uma ordem inválida retorna 400.

## Respostas de erro

| Status | Situação | Exemplo de mensagem |
| --- | --- | --- |
| 400 | Nome ou título vazio | `Informe o título da tarefa.` |
| 400 | JSON inválido | `Dados inválidos.` |
| 400 | IDs inválidos na reordenação | `A ordem deve incluir todas as tarefas da lista uma única vez.` |
| 404 | Lista inexistente | `Lista não encontrada.` |
| 404 | Tarefa inexistente | `Tarefa não encontrada.` |
| 404 | Rota ou operação não atendida | `Página não encontrada.` |
| 500 | Erro interno inesperado | `Não foi possível concluir a operação.` |

O corpo dos erros tem o formato `{"erro":"mensagem"}`.

:::warning[API local sem autenticação]
O servidor se vincula a `127.0.0.1` e foi criado para demonstração local. Não há controle de usuários ou autorização. Publicar a documentação no GitHub Pages não publica nem protege esta API.
:::

O comportamento está implementado em [app/server.js](https://github.com/LuizClaudio212/cucumber-e2e-ifal/blob/main/app/server.js). Para acompanhar o percurso de uma chamada, consulte a [arquitetura](./visao-geral.md). Os [testes](../testes/execucao-e-cenarios.md) mostram como verificar os fluxos pela interface.
