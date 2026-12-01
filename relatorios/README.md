# Evidências de execução

| Execução | Onde consultar |
|---|---|
| Windows, Node.js 24.21.0 | Os arquivos `cucumber.html` e `cucumber.json` desta pasta registram os dois cenários da execução original. |
| Ubuntu 24.04, Node.js 22.23.5 | Na [execução validada no GitHub Actions](https://github.com/joaohenrique04/cucumber-e2e-ifal/actions/runs/46562111757), abra **Artifacts** e baixe `relatorios-cucumber`. O ZIP contém o HTML e o JSON produzidos nessa execução. |

Para a apresentação, abra o arquivo HTML localmente no navegador e expanda um cenário para mostrar os passos e as capturas. Ambas as execuções registraram dois cenários e 14 passos aprovados.

Cada execução local substitui os dois arquivos desta pasta. Após uma demonstração filtrada por tag, rode `npm test` sem filtro para gerar novamente o registro completo.
