# language: pt
Funcionalidade: Organização de tarefas em listas
  Como usuário da lista de tarefas
  Quero cadastrar e organizar minhas tarefas em listas
  Para organizar minhas atividades

  @principal
  Cenário: Cadastrar e consultar uma tarefa válida
    Dado que acesso a lista de tarefas vazia
    Quando informo o título "Revisar cenários E2E"
    E clico em adicionar tarefa
    Então vejo a mensagem de sucesso "Tarefa cadastrada com sucesso."
    E a lista contém apenas a tarefa "Revisar cenários E2E"
    Quando recarrego a página
    Então a lista contém apenas a tarefa "Revisar cenários E2E"

  @negativo
  Cenário: Impedir o cadastro de uma tarefa sem título
    Dado que acesso a lista de tarefas vazia
    Quando deixo o título em branco
    E clico em adicionar tarefa
    Então vejo a mensagem de erro "Informe o título da tarefa."
    E a lista permanece vazia
    Quando recarrego a página
    Então a lista permanece vazia

  @listas
  Cenário: Organizar tarefas em uma lista separada
    Dado que acesso a lista de tarefas vazia
    Quando crio a lista "Estudos"
    E adiciono a tarefa "Revisar Gherkin" à lista "Estudos"
    Então a lista "Estudos" contém as tarefas nesta ordem:
      | Revisar Gherkin |
    E a lista permanece vazia
    Quando recarrego a página
    Então a lista "Estudos" contém as tarefas nesta ordem:
      | Revisar Gherkin |
    E a lista permanece vazia

  @ordem
  Cenário: Reordenar tarefas arrastando dentro da mesma lista
    Dado que acesso a lista de tarefas vazia
    E adiciono a tarefa "Ler o enunciado" à lista "Minhas tarefas"
    E adiciono a tarefa "Escrever o cenário" à lista "Minhas tarefas"
    E adiciono a tarefa "Executar o teste" à lista "Minhas tarefas"
    Quando arrasto a tarefa "Executar o teste" até "Ler o enunciado" na lista "Minhas tarefas"
    Então a lista "Minhas tarefas" contém as tarefas nesta ordem:
      | Executar o teste   |
      | Ler o enunciado    |
      | Escrever o cenário |
    Quando recarrego a página
    Então a lista "Minhas tarefas" contém as tarefas nesta ordem:
      | Executar o teste   |
      | Ler o enunciado    |
      | Escrever o cenário |

  @exclusao
  Cenário: Excluir somente a tarefa escolhida
    Dado que acesso a lista de tarefas vazia
    E adiciono a tarefa "Rascunho" à lista "Minhas tarefas"
    E adiciono a tarefa "Revisão final" à lista "Minhas tarefas"
    Quando excluo a tarefa "Rascunho" da lista "Minhas tarefas"
    Então a lista contém apenas a tarefa "Revisão final"
    Quando recarrego a página
    Então a lista contém apenas a tarefa "Revisão final"

  @exclusao
  Cenário: Cancelar e confirmar a exclusão de uma lista com tarefas
    Dado que acesso a lista de tarefas vazia
    E crio a lista "Rascunhos"
    E adiciono a tarefa "Anotação temporária" à lista "Rascunhos"
    Quando solicito a exclusão da lista "Rascunhos"
    E cancelo a exclusão da lista
    Então a lista "Rascunhos" contém as tarefas nesta ordem:
      | Anotação temporária |
    Quando solicito a exclusão da lista "Rascunhos"
    E confirmo a exclusão da lista
    Então restam somente as listas:
      | Minhas tarefas |
    Quando recarrego a página
    Então restam somente as listas:
      | Minhas tarefas |
