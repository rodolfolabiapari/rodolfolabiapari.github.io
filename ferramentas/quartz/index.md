---
title: Quartz
created: 2026-07-01
updated: 2026-07-01
draft: false
tags:
  - ferramenta
  - networking
  - cloud
description: Por que o blog usa Quartz, com os requisitos e os passos de configuração.
lang: pt-br
enableToc: true
aliases: []
---

## #adr

> [!info] **Decisão:** Por que Quartz?
> Eu queria muito usar #wikilinks e o [[Hugo - Static Site Generator]] não tem (e não terá) suporte por enquanto.

---

## Requisitos

- #node
- conta no #github

---

## Começando

### Configurando

Para o #quartz funcionar, eu fiz:

1. Fiz fork do projeto [jackyzha0/quartz](https://github.com/jackyzha0/quartz);
2. Clonei;
3. Opcional: adicionei o remote do meu [[Projeto Homelab|Forgejo (servidor Git local)]] e ficou assim:

```bash
git remote -v
origin	ssh://git@git.arpa:2222/rodolfolabiapari.github.io.git (fetch)
origin	ssh://git@git.arpa:2222/rodolfolabiapari.github.io.git (push)
quartz	git@github.com:rodolfolabiapari/quartz.git (fetch)
quartz	git@github.com:rodolfolabiapari/quartz.git (push)
upstream	https://github.com/jackyzha0/quartz.git (fetch)
upstream	https://github.com/jackyzha0/quartz.git (push)
```

Depois, dentro do projeto:

```bash
npm i
npx quartz create

# blog -> new -> baseurl -> shortest.

npx quartz plugin install --from-config
```

Isso configura o arquivo `quartz.config.yaml` e

```bash
npx quartz build --serve
```

### Publicando

No GitHub:

1. Configure o remote `origin` para ser o seu repositório no GitHub;
2. In github settings page:
   1. Configure o GitHub Actions;
   2. Vá até a página `Environment` e remova a policy;

Adicione o `deploy.yaml` em `.github/workflows/deploy.yaml` como a [documentação oficial pede](https://quartz.jzhao.xyz/hosting#github-pages).

O YAML abaixo já tem o tema #catppuccin do [repositório saberzero1](https://github.com/saberzero1/quartz-themes).

```yaml
name: Deploy Quartz site to GitHub Pages

on:
  push:
    branches:
      - v5
env:
  THEME_NAME: catppuccin.macchiato

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 0 # Fetch all history for git info
      - uses: actions/setup-node@v6
        with:
          node-version: 24
      - name: Cache dependencies
        uses: actions/cache@v5
        with:
          path: ~/.npm
          key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
          restore-keys: |
            ${{ runner.os }}-node-
      - name: Cache Quartz plugins
        uses: actions/cache@v5
        with:
          path: .quartz/plugins
          key: ${{ runner.os }}-plugins-${{ hashFiles('quartz.lock.json') }}
          restore-keys: |
            ${{ runner.os }}-plugins-
      - name: Install Dependencies
        run: npm ci
      - name: Fetch Quartz Theme
        run: curl -s -S https://raw.githubusercontent.com/saberzero1/quartz-themes/master/action.sh | bash -s -- $THEME_NAME
      - name: Install Quartz plugins
        run: npx quartz plugin install
      - name: Build Quartz
        run: npx quartz build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: public

  deploy:
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

```bash
npx quartz sync
```

Mas prefiro meu próprio `git push` para a branch `v5`. Também funciona.

## Veja também

- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Projetos Open Source</span>
