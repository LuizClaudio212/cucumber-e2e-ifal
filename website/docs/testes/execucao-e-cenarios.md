---
sidebar_position: 1
title: Execução e cenários
description: Reproduza os testes do TaskLab com Cucumber.js e Playwright e consulte os relatórios.
---

# Execução e cenários

Os testes usam **Cucumber.js 12.2.0**, **Playwright 1.56.1**, Chromium e as verificações de `node:assert/strict`. Os cenários são escritos em Gherkin em português e executam ações reais no navegador.

Prepare Node.js 22 e as dependências conforme a [instalação](../guia-do-usuario/instalacao.mdx). Todos os comandos desta página são executados na **raiz do repositório**, fora de `website/`.

## Executar a suíte

```bash title="Preparação e execução dos testes"
npm ci
npx playwright install chromium
npm test
```

Não é necessário iniciar o TaskLab manualmente antes dos testes. Os hooks iniciam e encerram uma instância independente para cada cenário.

:::tip[Executar somente um recurso]
Use `npm test -- --tags "@ordem"` para executar o cenário de reordenação. Uma execução filtrada substitui os relatórios locais: execute `npm test` sem filtros para gerar novamente o registro completo.
:::

Para ver as ações no Windows, no PowerShell:

```powershell title="Execução com navegador visível"
$env:BROWSER_VISIBLE = '1'
npm test
Remove-Item Env:BROWSER_VISIBLE
```

No Bash, use `BROWSER_VISIBLE=1 npm test`. O modo visível acrescenta uma pausa de um segundo às ações do Playwright.

## Cenários existentes

| Tag | Cenário | Resultado esperado |
| --- | --- | --- |
| `@principal` | Cadastrar tarefa válida | A tarefa aparece e permanece após recarregar a página. |
| `@negativo` | Cadastrar sem título | A validação aparece e nenhuma tarefa é criada. |
| `@listas` | Criar lista separada | A tarefa aparece somente na lista escolhida. |
| `@ordem` | Reordenar por arraste | A nova ordem continua após recarregar. |
| `@exclusao` | Excluir tarefa | Somente a tarefa escolhida é removida. |
| `@exclusao` | Cancelar e confirmar exclusão de lista | Cancelar preserva os dados. Confirmar remove a lista e suas tarefas. |

```gherkin title="Trecho de features/tarefas.feature"
# language: pt
Funcionalidade: Organização de tarefas em listas
  @negativo
  Cenário: Impedir o cadastro de uma tarefa sem título
    Dado que acesso a lista de tarefas vazia
    Quando deixo o título em branco
    E clico em adicionar tarefa
    Então vejo a mensagem de erro "Informe o título da tarefa."
    E a lista permanece vazia
```

Esse trecho ilustra o cenário. O arquivo do projeto também verifica o estado após a recarga.

## Ler os resultados

- `relatorios/cucumber.html`: relatório navegável com passos e capturas anexadas.
- `relatorios/cucumber.json`: resultado estruturado para processamento por ferramentas.
- Aba [Actions do repositório](https://github.com/LuizClaudio212/cucumber-e2e-ifal/actions): execução da suíte e artefatos de cada rodada.

Uma aprovação no caso negativo significa que o sistema **recusou corretamente** um título vazio. Em caso de falha, consulte o primeiro passo que falhou, a mensagem da verificação e a captura anexada.

:::info[O que os testes cobrem]
O percurso inclui navegador, interface, requisições HTTP e armazenamento em memória. Não cobre persistência após reinício, autenticação, desempenho ou segurança abrangente. Há botões de reordenação por teclado na aplicação, mas o cenário automatizado atual verifica o arraste.
:::

## Dois workflows com finalidades diferentes

O workflow `e2e.yml` executa os testes da aplicação e disponibiliza relatórios como artefatos. O workflow `deploy.yml` valida e publica o site Docusaurus. O sucesso da publicação da documentação não substitui a execução dos testes do sistema.

Consulte a [arquitetura](../arquitetura/visao-geral.md) para entender o isolamento de cada cenário e os [primeiros passos](../guia-do-usuario/primeiros-passos.md) para reproduzir as ações manualmente.
