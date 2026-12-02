# Cenários e escopo

**Sistema-alvo** — TaskLab, aplicação web didática local. A interface usa HTML, CSS e JavaScript e se comunica com uma API Node.js. O servidor mantém as listas e a ordem das tarefas em memória enquanto está em execução.

## CT01 — Fluxo principal: cadastrar e consultar uma tarefa válida

- Ação inicial: acessar a lista vazia pelo navegador.
- Percurso: preencher o título fictício `Revisar cenários E2E`, clicar em Adicionar tarefa, observar a confirmação e consultar a lista; recarregar a página.
- Resultado esperado: exibir `Tarefa cadastrada com sucesso.`, apresentar somente a tarefa informada e mantê-la após a recarga da página enquanto o servidor está ativo.
- Verificações: mensagem, título, quantidade de itens e contador, antes/depois da recarga.

## CT02 — Caso negativo: impedir o cadastro sem título

- Ação inicial: acessar uma nova lista vazia pelo navegador.
- Percurso: deixar o campo de título vazio e clicar em Adicionar tarefa; recarregar a página.
- Resultado esperado: exibir `Informe o título da tarefa.`, manter zero tarefas e continuar com a lista vazia após a recarga.
- Verificações: mensagem de validação, ausência de itens e contador zerado, antes/depois da recarga.

## CT03 — Organizar tarefas em listas separadas

- Partir da lista inicial vazia e criar a lista Estudos.
- Cadastrar uma tarefa em Estudos e recarregar a página.
- Verificar que somente Estudos contém a tarefa e que a lista inicial continua vazia.

## CT04 — Reordenar tarefas por arraste

- Cadastrar três tarefas na lista inicial.
- Arrastar a terceira tarefa para a primeira posição pela alça e conferir a ordem completa.
- Recarregar a página e conferir que as três tarefas continuam na mesma ordem.

## CT05 — Excluir uma tarefa

- Cadastrar duas tarefas, excluir uma delas e recarregar a página.
- Verificar que a outra tarefa continua na lista e que o contador indica uma tarefa.

## CT06 — Cancelar e confirmar a exclusão de uma lista

- Criar outra lista e cadastrar uma tarefa nela.
- Solicitar a exclusão, cancelar e verificar que a lista e a tarefa continuam disponíveis.
- Solicitar a exclusão novamente, confirmar e recarregar a página. Verificar que apenas a lista inicial permanece.

## Delimitação

Cucumber → definições JavaScript → Playwright → Chromium → interface web → API HTTP local → armazenamento em memória → resultado visual. O teste percorre a interação real pelo navegador; não intercepta nem simula as requisições da aplicação. As asserções são realizadas na interface, não diretamente no código da API.

Não permite afirmar que existe persistência em banco de dados, que a aplicação é segura, que suporta todos os navegadores, que tem desempenho adequado sob carga ou que outras entradas inválidas são rejeitadas. A lista de cada cenário é isolada por uma nova instância do servidor.
