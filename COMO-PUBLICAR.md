# Commit e publicação da documentação

## Conferir os arquivos

As alterações acrescentam `website/`, `.github/workflows/deploy.yml`, este guia e o arquivo de entrega. O README da raiz recebe links para a documentação. Aplicação, testes e relatórios anteriores são preservados.

Use sua cópia Git do repositório. Se recebeu um ZIP de alterações, extraia seu conteúdo **dentro da raiz da cópia existente**, preservando a pasta `.git`. Se houver alterações locais no README, compare e combine os trechos antes de substituir o arquivo.

```bash
git status
git diff -- README.md
```

## Testar na sua máquina

Use Node.js 22.x. Na raiz:

```bash
npm ci
npx playwright install chromium
npm test
```

Para a documentação:

```bash
cd website
npm ci
npm run build
npm run serve -- --port 3001
```

Abra [http://localhost:3001/cucumber-e2e-ifal/](http://localhost:3001/cucumber-e2e-ifal/), confira as páginas e encerre com `Ctrl+C`. Execute os comandos seguintes a partir da raiz do repositório.

## Fazer os commits pela conta LuizClaudio212

Confira `git config user.name` e `git config user.email`. O e-mail deve estar vinculado à sua conta GitHub. A autenticação usada no push também precisa dar acesso ao repositório. O repositório de publicação pertence à conta `LuizClaudio212`, que pode configurar o Pages diretamente em Settings.

Não use o nome ou e-mail de outro integrante. O Git deve registrar o autor real de cada contribuição.

Sugestão de commits por conjunto de arquivos:

```bash
git add website
git commit -m "Documenta o TaskLab com Docusaurus, guias e identidade própria"
git add README.md ENTREGA-DOCS-AS-CODE.md COMO-PUBLICAR.md
git commit -m "Prepara entrega e orientações da atividade Docs as Code"
git add .github/workflows/deploy.yml
git commit -m "Configura build e publicação da documentação no GitHub Pages"
git push origin main
```

O `.gitignore` do site já exclui `node_modules/`, `.docusaurus/` e `build/`. Essas pastas não devem entrar no commit. Se o push indicar alterações remotas, sincronize com o colega e resolva os conflitos antes de tentar novamente. Se `main` for protegida, envie uma branch e abra um pull request.

## Habilitar Pages

Uma pessoa com permissão de administração no repositório deve abrir **Settings → Pages → Build and deployment → Source → GitHub Actions**. Se você não enxergar essa opção, peça ao proprietário para configurá-la.

Depois, acompanhe o workflow **Documentação - GitHub Pages** na aba [Actions](https://github.com/LuizClaudio212/cucumber-e2e-ifal/actions). Se o primeiro deploy falhou antes de habilitar Pages, reexecute o workflow. Também é possível iniciá-lo por **Run workflow**, na branch `main`.

O endereço configurado é [https://luizclaudio212.github.io/cucumber-e2e-ifal/](https://luizclaudio212.github.io/cucumber-e2e-ifal/). Somente considere publicado depois de os jobs de build e deploy passarem e o endereço abrir.

## Conferência final

- Abra o site e confira estilos e imagem em uma janela privada.
- Teste as abas Windows/Linux e veja o diagrama Mermaid.
- Abra Sobre, Novidades e os índices das categorias.
- Confira que “Editar esta página” abre o arquivo correto em `website/docs/` ou `website/blog/`.
- Confirme seu commit na conta `LuizClaudio212` e a participação real do colega no histórico.
- Revise a reflexão em `ENTREGA-DOCS-AS-CODE.md` com Jose Gouveia e envie os dois links e nomes.
