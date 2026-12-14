---
title: Uso de cat com rg e xargs
created: 2026-07-01
updated: 2026-09-09
draft: false
tags:
  - ferramenta
  - dicas
  - rg
  - xargs
  - cat
  - cp
  - busca
  - shell
description: Pipe com xargs para copiar arquivos com espaços no nome.
lang: pt-br
enableToc: true
aliases: []
---

Não consigo decorar isso, então aqui está:

```bash
rg -i pattern -l --null | xargs -0 cp -t destination/
```

Ver também as páginas de [[Regex]], [[Glob]] e [[rg]].
