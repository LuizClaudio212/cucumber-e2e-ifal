---
sidebar_position: 2
title: Primeiros passos
description: Crie listas, adicione atividades e reorganize suas tarefas no TaskLab.
---

# Primeiros passos

Com o servidor iniciado conforme a [instalação](./instalacao.mdx), abra o TaskLab em [http://127.0.0.1:3000](http://127.0.0.1:3000). A lista inicial **Minhas tarefas** aparece vazia.

## Criar uma lista

1. No campo **Nome da lista**, digite `Estudos`.
2. Selecione **Criar lista**.
3. Confira a mensagem **Lista criada com sucesso.** e a nova lista no quadro.

Use nomes que expliquem o contexto, como Estudos ou Trabalho. O nome precisa ter conteúdo além de espaços.

## Adicionar tarefas

1. Na lista **Estudos**, preencha **Título da tarefa** com `Ler o enunciado`.
2. Selecione **Adicionar tarefa**.
3. Confira **Tarefa cadastrada com sucesso.** e a tarefa na lista.
4. Repita com `Escrever o cenário` e `Executar o teste`.

![Exemplo real de duas listas do TaskLab](/img/tasklab-quadro.png)

:::tip[Cada lista tem seu próprio campo]
Adicione a tarefa pelo formulário da lista desejada. Uma tarefa criada em Estudos não aparece em Minhas tarefas.
:::

Se você tentar adicionar um título vazio ou somente espaços, o sistema exibirá **Informe o título da tarefa.** e não criará uma tarefa.

## Mudar a ordem

Arraste uma tarefa pela alça à esquerda até outra posição **dentro da mesma lista**. Você também pode usar os botões de seta para mover a tarefa uma posição para cima ou para baixo. As setas ficam desativadas nos limites da lista.

Para usar o teclado, navegue com `Tab` até o botão de seta e pressione `Enter` ou espaço. O sistema não oferece movimentação entre listas.

## Excluir uma tarefa ou lista

O botão **Excluir** na linha da tarefa a remove imediatamente. As outras tarefas permanecem na lista.

Para remover uma lista, selecione **Excluir lista** no cabeçalho. O diálogo informa o que será removido. Selecione **Cancelar** para preservar os dados ou **Excluir lista** para confirmar.

:::warning[Exclusão sem recuperação]
Confirmar a exclusão de uma lista remove também todas as suas tarefas. Não há lixeira ou opção de desfazer. A exclusão de uma tarefa individual não pede confirmação.
:::

## O que acontece ao recarregar

Recarregue a página: os dados continuam disponíveis porque são consultados novamente no servidor. Ao encerrar e reiniciar o processo Node.js, o quadro volta à lista inicial vazia.

Entenda essa diferença na [arquitetura](../arquitetura/visao-geral.md). Para conferir os comportamentos automaticamente, veja os [cenários de teste](../testes/execucao-e-cenarios.md).
