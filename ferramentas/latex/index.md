---
title: LaTeX
created: 2026-05-20
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - latex
  - tipografia
  - computing
description: Por que gosto de LaTeX, o que uso no dia a dia e meus repositórios em LaTeX no GitHub.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/tex
  - ferramentas/bibtex
  - ferramentas/biblatex
---

Gosto de LaTeX.

Gosto da ideia de escrever texto puro, versionar em [[git|Git]] e deixar a forma por conta do compilador.
Também gosto do resultado: tipografia boa, equações bonitas e aquele ar de documento bem-acabado.
ALGORITMOS BONITOS!

TeX é o sistema de tipografia e o LaTeX, feito por <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Lesie Lamport</span>, é um conjunto de macros construído em cima dele para você pensar em capítulos, seções, listas, tabelas e referências em vez de posicionar letra por letra.

![[the-texbook-knuth.jpg]]
## Por que Usei

- **Texto puro:** o fonte é um `.tex`, legível em qualquer editor e fácil de versionar.
- **Conteúdo separado da forma:** você escreve `\section{...}` e o documento cuida da numeração e do sumário.
- **Matemática:** é onde o LaTeX brilha; frações, matrizes, integrais e símbolos saem consistentes.
- **Referências cruzadas:** `\label` e `\ref` apontam para figuras, tabelas, equações e seções sem depender de "página 12".
- **Bibliografia:** BibTeX/BibLaTeX com `natbib` ou `biblatex` gera citações e referências a partir de um `.bib`.
- **Comunidade:** pacotes para praticamente tudo — `beamer` para slides, `tikz` para desenhos, `wrapfig` para texto ao redor de figuras.

Tem dias que dá raiva. Tem dia que ele não compila por nada! Mas no fim, o resultado compensa.

## O básico

Um documento mínimo:

```latex
\documentclass{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}
\usepackage{hyperref}

\title{Meu primeiro documento}
\author{Rodolfo}
\date{\today}

\begin{document}
\maketitle

Olá, mundo! Uma equação para testar:
\[
  e^{i\pi} + 1 = 0
\]
\end{document}
```

![[pasted-image-20261223183052.jpg]]
## Matemática

Para mim, a maior vantagem é escrever equações como código. Um exemplo:

```latex
  \int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
```

Isso resulta em:

$$
  \int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
Além do modo matemático, o pacote `amsmath` traz ambientes como `align` para várias linhas alinhadas.

A foto abaixo é do tempo de faculdade, editando uma bibliografia em BibTeX:

![[bibliografia-latex-bibtex.jpg]]

O template que usei muito está em [template-minimal-slide](https://github.com/rodolfolabiapari/template-minimal-slide), com o tema `metropolis`.

O `wrapfig` faz o texto contornar uma figura. O exemplo mínimo está em [wrapfig-example](https://github.com/rodolfolabiapari/wrapfig-example).

Para listas de exercícios, tive o [modelo-lista-exercicios](https://github.com/rodolfolabiapari/modelo-lista-exercicios), com exemplos em cálculo no <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">DECOM</span>, prova e um template da <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">UFOP</span>.

> [!tip] O [[Obsidian]] tem suporte ao sistema matemático do LaTeX.

## Meus repositórios em LaTeX no GitHub

Estes são os que mais servem de referência:

- [dissertacao-mestrado](https://github.com/rodolfolabiapari/dissertacao-mestrado) — fontes em LaTeX da minha dissertação de mestrado, incluindo defesa e qualificação.
- [qualificacao-mestrado](https://github.com/rodolfolabiapari/qualificacao-mestrado) — documento de qualificação do mestrado, com classes, estilos e bibliografia.
- [monografia-ciencia-da-computacao](https://github.com/rodolfolabiapari/monografia-ciencia-da-computacao) — trabalho final de conclusão de curso em Ciência da Computação.
- [modelo-lista-exercicios](https://github.com/rodolfolabiapari/modelo-lista-exercicios) — modelo de lista de exercícios em LaTeX.
- [template-minimal-slide](https://github.com/rodolfolabiapari/template-minimal-slide) — template minimalista de slides em Beamer.
- [natbib-citations](https://github.com/rodolfolabiapari/natbib-citations) — exemplo mínimo de citações com `natbib`/BibTeX.
- [wrapfig-example](https://github.com/rodolfolabiapari/wrapfig-example) — exemplo mínimo de texto ao redor de figura com `wrapfig`.

Outros que também valem uma olhada:

- [relatorio-paa-caminhos-minimos](https://github.com/rodolfolabiapari/relatorio-paa-caminhos-minimos) — relatório de PAA sobre caminhos mínimos (Dijkstra, Bellman-Ford e Floyd-Warshall).
- [paa-alocacao-generalizada](https://github.com/rodolfolabiapari/paa-alocacao-generalizada) — relatório do problema de alocação generalizada.
- [apresentacao-coloracao-grafo-ai](https://github.com/rodolfolabiapari/apresentacao-coloracao-grafo-ai) — apresentação sobre coloração de grafos e IA.

São 34 repositórios com código TeX no total; dá para ver todos no [meu perfil no GitHub](https://github.com/rodolfolabiapari?tab=repositories).

## Está Relacionado com

- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Beamer</span>
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Overleaf</span>
- [[Meu Zettelkasten e a Computação]]
- [[Forgejo]]
