---
title: Hugo - Static Site Generator
created: 2026-12-17
updated: 2026-12-17
draft: false
tags:
  - ferramenta
  - compute
  - computing
description: Notas de uso do Hugo, o gerador estático avaliado para o blog.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/hugo
---

# Publicar no blog

Publicar é marcar `publish: true`. Não existem campos `blog_*`: o exportador
deriva tudo da própria nota.

| Campo do blog | Origem |
|---|---|
| Título | nome do arquivo (sentence case) |
| Pasta e nome | `type` + `categories` + nome do arquivo |
| Tags | `topics` + `categories` + pasta |
| Descrição | campo `description`, senão o primeiro parágrafo |
| `updated` | `date` (ou `created`) |
| `aliases` (redirect) | `aliases` da nota |
| TOC | derivado do corpo |

## Checklist

- [ ] Nota triada: fora de `Personal/`, `Journal/`, Inbox e `References/Books/`
- [ ] `private: false` e `type` preenchido
- [ ] Título é o nome do arquivo; renomeie se quiser outro título
- [ ] Nomes antigos em `aliases` (o blog transforma em redirect)
- [ ] `publish: true`

## Regras

- `publish: false` é o padrão; o merge no `master` dispara o pipeline.
- A URL nasce do nome da nota; ao renomear, mantenha o nome antigo em `aliases`.
- Sem draft: o gate é a revisão antes do merge.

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

Aí voltamos no [[Hugo - Static Site Generator#aplicando-temas]] e configuramos o novo tema.

---

## Executando o servidor local

Na raiz, executar:

```bash
hugo server
```

## Veja também

- [[Quartz]]
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Projetos Open Source</span>
