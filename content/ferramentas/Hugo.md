---
title: Hugo
created: 2026-06-30
updated: 2026-09-09
draft: false
tags:
  - ferramenta
  - hugo
  - github
  - github-pages
  - jekyll
  - blog
description: Como iniciei o blog com Hugo antes de migrar para o Quartz.
lang: pt-br
enableToc: true
aliases:
  - Iniciando Blog com Hugo
---

## Instalação

> Disponível [aqui](https://github.com/gohugoio/hugo).

Instalando e iniciando o `hugo`:

```bash
# Instalação
apt install hugo
pacman -S hugo

# Certifique que você esteja usando o extended version
hugo version
# Saída esperada:
# hugo v0.161.1+extended+withdeploy linux/amd64 BuildDate=unknown

# Inicialização
hugo new site . --force --format yaml
```

---

## Aplicando temas

Temas são aplicados usando `git submodule`. Abaixo é exibido a aplicação do tema [PaperMod](https://github.com/adityatelange/hugo-PaperMod/tree/master).

```bash
git submodule add https://github.com/adityatelange/hugo-PaperMod.git themes/PaperMod
```

Depois precisa alterar o `./hugo.yaml` ou, caso esteja modularizado, o `config/_default/hugo.toml`

### Trocando de tema

Para trocar de tema, removemos o antigo e aplicamos o novo:

```bash
nomeDoTema="PaperMod"
git submodule deinit -f theme/${nomeDoTema}
git rm themes/${nomeDoTema}
rm -rf .git/modules/themes/${nomeDoTema}
```

Aí voltamos no [[Hugo#aplicando-temas]] e configuramos o novo tema.

---

## Executando o servidor local

Na raiz, executar:

```bash
hugo server
```

## Veja também

- [[Quartz]]
- [[Projetos Open Source]]
