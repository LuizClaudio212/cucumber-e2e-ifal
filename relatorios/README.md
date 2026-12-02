# Evidências de execução

| Execução | Onde consultar |
|---|---|
| Windows, Node.js 22.21.0 | Os arquivos `cucumber.html` e `cucumber.json` desta pasta registram a execução local com seis cenários e 48 passos aprovados. |
| Ubuntu 24.04, Node.js 22.23.5 | A [execução da versão inicial no GitHub Actions](https://github.com/joaohenrique04/cucumber-e2e-ifal/actions/runs/46562111757) registrou os dois cenários que existiam na época. |

Para consultar uma execução mais recente no GitHub, abra o workflow **Testes E2E - Cucumber**, selecione a execução e baixe `relatorios-cucumber` em **Artifacts**. [Execuções do workflow](https://github.com/ZeNeto1/cucumber-e2e-ifal/actions/workflows/e2e.yml)

Para a apresentação, abra o arquivo HTML localmente no navegador e expanda um cenário para mostrar os passos e as capturas.

Cada execução local substitui os dois arquivos desta pasta. Após uma demonstração filtrada por tag, rode `npm test` sem filtro para gerar novamente o registro completo.
