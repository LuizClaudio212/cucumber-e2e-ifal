# Reflexão sobre a execução

Os dois cenários passaram no Chromium, com sete passos aprovados em cada um. Os relatórios versionados na pasta `relatorios/` registram a execução original em Windows com Node.js 24.21.0. Repetimos os testes no GitHub Actions com Node.js 22.23.5 e Ubuntu 24.04. O resultado foi o mesmo. Os relatórios HTML e JSON dessa segunda execução estão no artefato `relatorios-cucumber`. [Abrir a execução no GitHub Actions](https://github.com/joaohenrique04/cucumber-e2e-ifal/actions/runs/46562111757)

| Cenário | O que observamos |
|---|---|
| CT01 — Cadastro válido | A mensagem confirmou o cadastro. A lista mostrou uma tarefa com o título informado e manteve o item após a recarga. |
| CT02 — Título vazio | A interface pediu o título e a lista continuou vazia, inclusive após a recarga. A rejeição do cadastro era o resultado esperado. |

O primeiro workflow parou na instalação do Chromium, antes de executar os cenários. O runner `ubuntu-latest` havia passado a usar Ubuntu 26.04, incompatível com a versão adotada do Playwright. Fixar o runner em Ubuntu 24.04 permitiu instalar o navegador e repetir os testes.

A aplicação guarda os dados na memória do servidor. Recarregar a página exercita uma nova consulta enquanto o servidor continua em execução. A permanência dos dados após reiniciar o servidor fica fora do escopo.
