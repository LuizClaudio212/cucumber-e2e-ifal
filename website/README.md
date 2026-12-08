# Documentação do TaskLab

Site Docusaurus da atividade Docs as Code, de Luiz Claudio / Jose Gouveia.

## Executar

Use Node.js 22.x para manter o mesmo ambiente da aplicação. Dentro de `website/`:

```bash
npm ci
npm run start -- --port 3001
```

Abra [http://localhost:3001/cucumber-e2e-ifal/](http://localhost:3001/cucumber-e2e-ifal/).

## Conferir a versão de produção

```bash
npm run build
npm run serve -- --port 3001
```

O build verifica links quebrados. Não envie `node_modules/`, `.docusaurus/` ou `build/` ao Git.

## Publicar

No repositório `LuizClaudio212/cucumber-e2e-ifal`, selecione **Settings → Pages → Source → GitHub Actions**. O workflow `.github/workflows/deploy.yml` instala as dependências desta pasta e publica `website/build/` após push em `main`. Em pull requests, ele apenas valida o build. Também pode ser executado manualmente em `main`.

Endereço configurado: [https://luizclaudio212.github.io/cucumber-e2e-ifal/](https://luizclaudio212.github.io/cucumber-e2e-ifal/). Ele só estará disponível após uma publicação bem-sucedida.

O arquivo `docusaurus.config.js` contém o proprietário, repositório e `baseUrl`. Se publicar em um fork, ajuste os três campos e os links de edição antes do build.
