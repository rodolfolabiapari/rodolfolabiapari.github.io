---
title: Uso de Cat com Rg e Xargs
created: 2026-07-01
updated: 2026-07-01
draft: false
tags:
  - ferramenta
description: Receita de cat, rg e xargs para copiar e filtrar arquivos no terminal.
lang: pt-br
enableToc: false
aliases:
  - ferramentas/relembrar/uso-de-cat-com-rg-e-xargs
---

Não consigo decorar isso, então aqui está:

```bash
rg -i pattern -l --null | xargs -0 cp -t destination/
```

Ver também as páginas de [[REGEX]], [[Glob - Padrões de Arquivo para Ls Rm e Rg]] e [[Ripgrep Rg]].
