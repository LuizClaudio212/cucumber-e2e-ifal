---
sidebar_position: 1
sidebar_label: Visão geral
title: Conheça o TaskLab
description: Um quadro de tarefas local para aprender organização em listas, APIs e testes de ponta a ponta.
---

# Conheça o TaskLab

O **TaskLab** é uma aplicação web didática para organizar tarefas em listas. Você pode criar uma lista de estudos, adicionar atividades, mudar a ordem das tarefas e excluir o que não precisa mais. O projeto também demonstra testes de ponta a ponta com Cucumber.js e Playwright.

## Por onde começar

- **Quero usar o sistema:** siga a [instalação](./guia-do-usuario/instalacao.mdx) e os [primeiros passos](./guia-do-usuario/primeiros-passos.md).
- **Quero entender o código:** veja a [arquitetura](./arquitetura/visao-geral.md) e o [modelo de dados e API](./arquitetura/modelo-de-dados.md).
- **Quero executar os testes:** consulte [execução e cenários](./testes/execucao-e-cenarios.md).

## O que o sistema faz

| Recurso | Comportamento |
| --- | --- |
| Listas | Cria listas com nome e mantém as tarefas separadas por lista. |
| Cadastro | Adiciona uma tarefa com título e rejeita títulos vazios. |
| Reordenação | Move tarefas dentro da mesma lista por arraste ou botões de seta. |
| Exclusão | Remove uma tarefa ou uma lista inteira. Antes de excluir uma lista, pede confirmação. |
| Testes E2E | Verifica fluxos completos no Chromium, da interface à API local. |

![Quadro real do TaskLab com listas e tarefas de exemplo](/img/tasklab-quadro.png)

## Escopo e limitações

:::info[Aplicação para estudo]
O TaskLab roda localmente e não exige conta, senha, arquivo `.env` ou serviço externo de banco de dados. Os exemplos usam dados fictícios.
:::

:::warning[Os dados são temporários]
Listas e tarefas ficam na memória do servidor. Recarregar a página preserva os dados enquanto o servidor continua aberto. Encerrar ou reiniciar o servidor apaga os dados daquela instância.
:::

O sistema não implementa autenticação, edição de títulos, conclusão de tarefas ou movimentação entre listas. Os testes existentes não representam uma avaliação abrangente de segurança, desempenho ou concorrência.

## Sobre esta documentação

Produzida por **Luiz Claudio / Jose Gouveia**, na disciplina Tópicos Especiais em Sistemas de Informação, IFAL Campus Maceió. Usamos como base a aplicação desenvolvida para o projeto de Qualidade de Software. Veja [Sobre o projeto](/sobre).

O site publicado contém documentação estática. Para executar a aplicação Node.js, siga as instruções de instalação no seu computador.
