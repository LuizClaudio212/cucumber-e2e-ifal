# TaskLab — testes E2E com Cucumber.js e Playwright

## Documentação Docs as Code

A documentação de **Luiz Claudio / Jose Gouveia** está em [`website/`](website/README.md), com guia do usuário, arquitetura, API e testes. Para abrir o site localmente, em outro terminal:

```bash
cd website
npm ci
npm run start -- --port 3001
```

Abra [http://localhost:3001/cucumber-e2e-ifal/](http://localhost:3001/cucumber-e2e-ifal/). A publicação automática no GitHub Pages está configurada em [deploy.yml](.github/workflows/deploy.yml). Para publicar, habilite Pages com a origem GitHub Actions e envie as alterações à branch `main`.

Consulte [a entrega e a reflexão](ENTREGA-DOCS-AS-CODE.md) e [o roteiro de commit e publicação](COMO-PUBLICAR.md).

IFAL — Campus Maceió | Bacharelado em Sistemas de Informação | Qualidade de Software

Projeto didático para demonstrar BDD e automação de testes de ponta a ponta em um quadro de tarefas local. O TaskLab permite criar listas, adicionar e excluir tarefas, reordená-las dentro de cada lista e excluir uma lista com confirmação. O Cucumber interpreta os cenários em Gherkin, o Playwright controla o Chromium e as verificações usam `node:assert/strict`.

## Ferramentas e versões

| Ferramenta | Versão para reproduzir os testes |
|---|---|
| Node.js | 22.x (com npm) |
| Cucumber.js (`@cucumber/cucumber`) | 12.2.0 |
| Playwright | 1.56.1 |
| Navegador | Chromium instalado pelo Playwright |

## Instalação e execução

Pré-requisitos: Node.js 22, npm, acesso à internet para instalar dependências e navegador. Git é opcional para rodar localmente. Não há credenciais, banco de dados externo ou arquivo `.env`.

Na raiz do projeto, execute:

```bash
npm ci
npx playwright install chromium
npm test
```

No Linux, se faltarem bibliotecas do sistema, use `npx playwright install --with-deps chromium`.

O servidor e o navegador são iniciados e encerrados automaticamente para cada cenário. Não é necessário rodar `npm start` antes dos testes. Para abrir o sistema manualmente, use `npm start` e visite <http://127.0.0.1:3000> (Ctrl+C encerra o servidor).

No PowerShell, os comandos abaixo abrem o navegador e desaceleram as ações do Playwright em um segundo.

```powershell
$env:BROWSER_VISIBLE = '1'
npm test
Remove-Item Env:BROWSER_VISIBLE
```

No Bash, use `BROWSER_VISIBLE=1 npm test`. Para filtrar os cenários por recurso, use `npm test -- --tags "@ordem"`, por exemplo. As outras tags são `@principal`, `@negativo`, `@listas` e `@exclusao`.

## Resumo dos cenários

| Cenário | Ação inicial e percurso | Resultado esperado |
|---|---|---|
| Fluxo principal | Abrir lista vazia, preencher título fictício, adicionar e recarregar página | Confirmação de sucesso, exatamente uma tarefa com o título e permanência após recarga. |
| Caso negativo | Abrir lista vazia, deixar o título vazio, adicionar e recarregar página | Mensagem de validação, zero tarefas e lista ainda vazia após recarga. |
| Listas separadas | Criar outra lista, adicionar uma tarefa e recarregar a página | A tarefa aparece somente na lista escolhida. |
| Reordenação | Arrastar a última tarefa para a primeira posição e recarregar a página | As três tarefas continuam na nova ordem. |
| Exclusão de tarefa | Excluir uma entre duas tarefas e recarregar a página | A outra tarefa permanece na lista. |
| Exclusão de lista | Cancelar a exclusão de uma lista com tarefa, depois confirmar e recarregar a página | O cancelamento preserva a lista. A confirmação remove a lista escolhida e suas tarefas. |

O percurso cobre navegador, interface, requisições HTTP reais à API local e armazenamento em memória do servidor. Não cobre persistência após reinício, banco de dados, autenticação, concorrência, desempenho ou segurança abrangente. Cada teste usa uma instância independente do sistema, com dados fictícios.

## Resultados e evidências

- `relatorios/cucumber.html`: relatório HTML com passos e capturas anexadas.
- `relatorios/cucumber.json`: resultado estruturado produzido pela ferramenta.
- GitHub Actions: executa os testes após push, pull request ou acionamento manual e publica os arquivos como artefato.

A execução registrada teve seis cenários e 48 passos aprovados. No caso negativo, a aprovação indica que o sistema recusou o cadastro sem título. Abra o relatório HTML para ver as capturas e consulte a [reflexão sobre a execução](docs/REFLEXAO.txt).

Cada execução substitui os dois relatórios locais, inclusive quando você filtra por uma tag. Para gerar novamente o registro completo, execute `npm test` sem filtro.

## Organização

- `app/`: aplicação web local de demonstração.
- `features/tarefas.feature`: especificação dos cenários em português.
- `features/step_definitions/`: ligação dos passos Gherkin ao Playwright.
- `features/support/`: preparação e limpeza dos ambientes de teste.
- `docs/`: cenários, reflexão e material de apoio para o seminário.
- `relatorios/`: evidências reais de execução.

Referências: [Gherkin](https://cucumber.io/docs/gherkin/reference/), [Cucumber.js](https://github.com/cucumber/cucumber-js/tree/v12.2.0), [Playwright](https://playwright.dev/docs/library), [Cypress](https://docs.cypress.io/app/get-started/why-cypress).
