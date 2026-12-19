---
title: Ripgrep Rg
created: 2026-09-15
updated: 2026-09-15
draft: false
tags:
  - ferramenta
description: Integração do ripgrep com editores, usando --vimgrep e o cfile.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/rg
  - ferramentas/ripgrep
---

O [ripgrep](https://github.com/BurntSushi/ripgrep) (`rg`) é uma ferramenta de busca recursiva ultra-rápida. Além da [[Glob - Padrões de Arquivo para Ls Rm e Rg|filtragem por glob]] e da engine [[REGEX|regex PCRE (Rust)]], o `rg` tem um modo específico para integração com editores: `--vimgrep`.

## `--vimgrep`

A flag `--vimgrep` formata a saída no padrão do [[Neovim|vim]]:

```
arquivo:linha:coluna:texto
```

Isso permite que o [[Neovim]] leia o resultado diretamente na janela **quickfix**.

## Workflow: rg + :cfile

```bash
# 1. buscar no terminal e salvar no formato vimgrep
rg "TODO|FIXME" --vimgrep > .quickfix
```

```vim
" 2. dentro do Neovim, carregar o arquivo no quickfix
:cfile .quickfix
```

Agora você pode navegar pelos resultados com `:cnext` (`:cn`), `:cprev` (`:cp`) e `:copen` para abrir a janela [[Neovim|quickfix]].

## Workflow completo (sem arquivo temporário)

No [[Neovim]], dá para usar o `rg` diretamente sem criar arquivo intermediário:

```vim
:set grepprg=rg\ --vimgrep
:grep TODO
:copen
```

O Neovim entende a saída do `rg` e popula o quickfix automaticamente.

## Atalhos úteis

| Comando            | Ação                              |
| ------------------ | --------------------------------- |
| `:copen`           | Abrir janela quickfix             |
| `:cclose`          | Fechar quickfix                   |
| `:cn`              | Próximo resultado                 |
| `:cp`              | Resultado anterior                |
| `:colder`          | Voltar para busca anterior        |
| `:cfile <arquivo>` | Carregar resultados de um arquivo |

## Relacionados

- [[Uso de Cat com Rg e Xargs|Uso de cat com rg e xargs]] - pipe do rg com xargs para copiar arquivos
- [[Glob - Padrões de Arquivo para Ls Rm e Rg|Glob]] - filtragem de arquivos com `-g`
- [[REGEX|Regex (Rust PCRE)]] - sintaxe regex para os padrões
- [[Neovim]] - referência do Neovim
