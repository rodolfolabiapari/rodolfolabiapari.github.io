---
title: Neovim
created: 2024-02-04
updated: 2026-12-17
draft: false
tags:
  - ferramenta
  - neovim
  - vim
description: Referência rápida de comandos do Vi, Vim e Neovim para o dia a dia.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/vi
  - ferramentas/vim
  - ferramentas/nvim
  - ferramentas/vi,-vim-e-nvim
  - ferramentas/vi-vim-e-neovim
  - ferramentas/vim-e-neovim
  - ferramentas/vim-e-neovim---referência-rápida
  - ferramentas/vi,-vim-e-neovim---minha-referência-rápida
  - ferramentas/vi-vim-e-neovim---minha-referência-rápida
  - ferramentas/apagar-várias-linhas-no-vim
  - ferramentas/formato-de-arquivo-do-vim-para-highlights
  - ferramentas/quickfix
  - ferramentas/vim/vi-vim-e-neovim
---

> Quer aprender na prática? Veja o meu [[Guia de Estudos sobre Neovim|Guia de Estudos]].
>
> Sempre relembrar do início, o [[Projeto Kickstart.nvim|Kickstart.nvim]]. A configuração que uso hoje fica no meu repositório de dotfiles, gerenciado com [[GNU Stow - Gerenciamento de Dotfiles|Stow Dotfiles]].
>
> Para Git dentro do editor, veja o [[vim-fugitive]]. Para os comandos Git no terminal, veja [[git]].

## Diferença entre modo normal e Ex command

- **Modo Normal:** não se insere texto, executar comandos. digita-se diretamente o comando como `d/padrao`, `dd`, `gg`. os comandos não aparecem na tela.
- **Modo Ex Command:** são iniciados por `:` no modo normal e aparece um vistor para digitar o texto. como por exemplo `:g/padrao/d`, `:w`.
- **Modo Insert:** i, a, o...
- **Modo Visual:** v.

## Atalhos essenciais (LazyVim)

O líder é `<space>`. Estes atalhos vêm da configuração LazyVim + `mine-*.lua` no meu dotfiles.

| O quê                              | Atalho                                     |
| ---------------------------------- | ------------------------------------------ |
| Salvar                             | `<space>w`                                 |
| Fechar buffer                      | `<space>q`                                 |
| Fechar todos                       | `<space>Q`                                 |
| Explorador de arquivos (neo-tree)  | `<space>e`                                 |
| Buscar arquivo                     | `<space>ff`                                |
| Buscar arquivo (hidden e ignored)  | `<space>fH`                                |
| Buscar texto (grep)                | `<space>sg`                                |
| Buscar palavra sob cursor          | `<space>sw`                                |
| Terminal                           | `<space>ft`                                |
| Git status (fugitive)              | `<space>gs`                                |
| Git diff vertical                  | `<space>gd`                                |
| Git diff 3-way (conflito)          | `<space>gD`                                |
| Git blame                          | `<space>gb`                                |
| Git log                            | `<space>gl`                                |
| Git commits (picker do Snacks)     | `<space>gc`                                |
| Git status (picker do Snacks)      | `<space>gt`                                |
| Lazygit (interface visual)         | `<space>gg`                                |
| Git commit all                     | `<space>gca`                               |
| Git add do buffer                  | `<space>ga`                                |
| Git add -A                         | `<space>gA`                                |
| Git commit (só staged)             | `<space>gC`                                |
| Git push / push nova branch        | `<space>gp` / `<space>gu`                  |
| Git pull (rebase) / ff-only        | `<space>gP` / `<space>gU`                  |
| Git rebase -i / continue           | `<space>grb` / `<space>grc`                |
| Format buffer/linha                | `<leader>cf`                               |
| Auto-format toggle (global/buffer) | `<leader>uf` / `<leader>uF`                |
| Zen mode / zoom / scratchpad       | `<space>zz` / `<space>zm` / `<space>zs`    |
| Rename arquivo (LSP)               | `<space>cR`                                |
| TreeSJ toggle / split / join       | `<leader>jt` / `<leader>js` / `<leader>jj` |
| Spell: próxima / anterior palavra  | `]s` / `[s`                                |
| Spell: sugestões / add dicionário  | `z=` / `zg`                                |
| Toggle spell                       | `<space>us`                                |
| Which-key                          | `<space>` (espere 1s)                      |
| Dividir tela horizontal / vertical | `<space>-` / `<space>\|`                   |
| Fechar janela                      | `<space>wd`                                |
| Navegar entre janelas              | `Ctrl+h/j/k/l`                             |
| Navegar entre Neovim e tmux        | `Ctrl+h/j/k/l` (vim-tmux-navigator)        |
| Próximo / diagnóstico anterior     | `]d` / `[d`                                |
| Listar diagnósticos                | `<space>le`                                |
| Line diagnostics                   | `<space>cd`                                |
| Code actions / renomear            | `<space>ca` / `<space>rn`                  |

### Obsidian no Neovim

| Atalho          | Ação                                       |
| --------------- | ------------------------------------------ |
| `<leader>od`    | Nota de hoje                               |
| `<leader>oy`    | Nota de ontem                              |
| `<leader>om`    | Nota de amanhã                             |
| `<leader>oa`    | Dailies dos últimos 30 dias                |
| `<leader>ob`    | Backlinks                                  |
| `<leader>oc`    | Table of contents                          |
| `<leader>og`    | Tags                                       |
| `<leader>oq`    | Quick switch                               |
| `<leader>os`    | Buscar notas                               |
| `<leader>or`    | Renomear nota                              |
| `<leader>on`    | Nova nota a partir de template             |
| `<leader>ot`    | Template                                   |
| `<leader>ow`    | Workspace                                  |
| `<leader>oi`    | Inserir data `YYYY-MM-DD` no cursor        |
| `<leader>ol`    | Inserir link da daily no formato de wikilink |
| `<leader>oh`    | Inserir hora `HH:MM`                       |
| `Ctrl+d` (insert) | Atalho rápido para inserir data em markdown |

### Opções e integração

- Indentação de 2 espaços, `textwidth` e `colorcolumn` em 120, `relativenumber`, `wrap` com `linebreak`, `scrolloff` 10 e `list` para mostrar caracteres invisíveis.
- `autoformat = false`: a formatação é manual com `<leader>cf`; o conform usa `stylua`, `shfmt`, `terraform_fmt`, `ruff`, `prettier`, `yamlfmt` e `markdownlint-cli2`/`markdown-toc` conforme o filetype.
- Spell em português e inglês apenas em `markdown` e `gitcommit`.
- O clipboard combina o backend local (`pbcopy`, `wl-copy` ou `xclip`) com OSC 52, funcionando também dentro do [[Tmux]] e em SSH.
- O `obsidian.nvim` lê o caminho do vault de `lua/config/local.lua`; o `render-markdown.nvim` deixa negrito, itálico e código inline visuais no buffer.

### Modos

| Modo         | Entrar                                    | Sair             |
| ------------ | ----------------------------------------- | ---------------- |
| Normal       | `Esc`                                     | -                |
| Insert       | `i`, `a`, `o`                             | `Esc`            |
| Visual       | `v` (char), `V` (linha), `Ctrl+v` (bloco) | `Esc`            |
| Command-line | `:`                                       | `Enter` ou `Esc` |
| Replace      | `R`                                       | `Esc`            |

## Usando o `:help`

| Comando              | Ação                                 |
| -------------------- | ------------------------------------ |
| `:Tutor`             | Tutorial interativo (nvim)           |
| `:help usr_01.txt`   | Manual do usuário                    |
| `:help text-objects` | Sobre text objects                   |
| `:helpgrep word`     | Busca palavra no manual              |
| `K`                  | Busca manual para palavra sob cursor |
| `Ctrl+]`             | Avança no link do manual             |
| `Ctrl+O`             | Volta no manual                      |
| `:map`               | Lista atalhos e mapas                |

## Introdução

O formato geral dos comandos é `[número]comando[text object]`:

- **número** - opcional, repete o comando
- **comando** - ação (ex: `d` deleta, `c` altera, `y` copia)
- **text object** - alvo/alvo (ex: `w` palavra, `}` parágrafo, `t` até caractere)

> Dentro do vim/nvim, `:!column -t -s '\|' -o '\|'` formata tabelas.

## Modificação

| Comando         | Efeito                                               |
| --------------- | ---------------------------------------------------- |
| `i`             | Insere antes do cursor                               |
| `a`             | Insere depois do cursor                              |
| `I`             | Insere no início da linha                            |
| `A`             | Insere no final da linha                             |
| `o` / `O`       | Abre linha abaixo / acima                            |
| `s`             | Substitui o caractere sob o cursor (deleta + insert) |
| `S`             | Substitui a linha inteira (deleta + insert)          |
| `r`             | Substitui um caractere (sem entrar em insert)        |
| `R`             | Entra em modo replace                                |
| `x`             | Deleta caractere sob o cursor                        |
| `X`             | Deleta caractere antes do cursor                     |
| `d` + movimento | Deleta                                               |
| `dd`            | Deleta linha inteira                                 |
| `D`             | Deleta do cursor ao fim da linha (`d$`)              |
| `c` + movimento | Altera (deleta + insert)                             |
| `cc`            | Altera linha inteira                                 |
| `C`             | Altera do cursor ao fim da linha                     |
| `y` + movimento | Copia (yank)                                         |
| `yy`            | Copia linha                                          |
| `p` / `P`       | Cola depois / antes do cursor                        |
| `gp` / `gP`     | Cola e deixa cursor no fim do colado                 |
| `J`             | Junta linha atual com a próxima                      |
| `ddp`           | Inverte posição de duas linhas                       |
| `~`             | Alterna maiúsculo/minúsculo                          |
| `g~w`           | Alterna case da palavra                              |
| `guw` / `gUw`   | Lowercase / uppercase da palavra                     |
| `gqq`           | Quebra linha na coluna definida (`textwidth`)        |
| `gqap`          | Quebra linha no parágrafo (formata)                  |
| `gv`            | Repete última seleção visual                         |
| `gi`            | Volta ao último local de inserção                    |
| `<` / `>`       | Recua / destaca (shift)                              |
| `.`             | Repete a última alteração                            |

## Movimentação

### Por texto

| Comando     | Vai para...                               |
| ----------- | ----------------------------------------- |
| `w` / `W`   | Próxima palavra (espaços / qualquer char) |
| `b` / `B`   | Palavra anterior                          |
| `e` / `E`   | Fim da palavra                            |
| `ge`        | Fim da palavra anterior                   |
| `(` / `)`   | Sentença anterior / próxima               |
| `{` / `}`   | Parágrafo anterior / próximo              |
| colchete duplo aberto/fechado (`[` `[` / `]` `]`) | Seção anterior / próxima                  |
| `%`         | Pareamento de `()`, `{}`, `[]`            |
| `*` / `#`   | Ocorrência atual para frente / trás       |

### Por linha

| Comando     | Vai para...                                  |
| ----------- | -------------------------------------------- |
| `0`         | Primeira coluna                              |
| `^`         | Primeiro caractere não espaço                |
| `$`         | Final da linha                               |
| `+` / `-`   | Primeiro char não espaço da próx / ant linha |
| `fx`        | Até o char `x` (inclusive)                   |
| `tx`        | Até antes do char `x`                        |
| `Fx` / `Tx` | O mesmo, para trás                           |
| `;` / `,`   | Repete `f`/`t` para frente / trás            |
| `\|`        | Coluna N (`N\|`)                             |

### Por tela

| Comando             | Efeito                              |
| ------------------- | ----------------------------------- |
| `H`                 | Topo da tela                        |
| `M`                 | Meio da tela                        |
| `L`                 | Final da tela                       |
| `Ctrl+E` / `Ctrl+Y` | Rola 1 linha para baixo / cima      |
| `Ctrl+D` / `Ctrl+U` | Rola meia tela para baixo / cima    |
| `Ctrl+F` / `Ctrl+B` | Rola tela inteira para baixo / cima |
| `zz`                | Centraliza cursor na tela           |
| `zt` / `zb`         | Cursor no topo / base da tela       |

### Por arquivo

| Comando             | Vai para...                     |
| ------------------- | ------------------------------- |
| `gg`                | Início do arquivo               |
| `G`                 | Final do arquivo                |
| `Ngg` / `NG`        | Linha N                         |
| `Ctrl+I` / `Ctrl+O` | Próximo / anterior no jump list |

## Marcações

| Comando  | Efeito                                       |
| -------- | -------------------------------------------- |
| `mx`     | Marca posição com a letra `x`                |
| `` `x `` | Vai para o caractere na marca `x`            |
| `'x`     | Vai para o início da linha na marca `x`      |
| `''`     | Volta ao início da linha da última marca     |
| ` `` `   | Volta ao caractere da última posição marcada |
| `'.`     | Última posição editada (início da linha)     |
| `` `. `` | Última posição editada (caractere exato)     |
| `'"`     | Última posição de salto                      |
| `'0`     | Última posição ao fechar o vim               |
| `:marks` | Lista todas as marcações                     |

## Fold (dobras)

| Comando          | Efeito                      |
| ---------------- | --------------------------- |
| `zf` + movimento | Cria dobra                  |
| `zf%`            | Dobra até pareamento        |
| `Nzf`            | Cria dobra de N linhas      |
| `zo` / `zc`      | Abre / fecha uma dobra      |
| `zO` / `zC`      | Abre / fecha recursivamente |
| `za`             | Alterna dobra               |
| `zA`             | Alterna recursivamente      |
| `zD`             | Deleta dobra                |
| `zE`             | Elimina todas as dobras     |
| `zj` / `zk`      | Navega entre dobras         |

## Comandos `ex` (modo command-line)

O padrão é `:[endereço]comando[opções]`.

### `:set`

| Comando               | Efeito                                           |
| --------------------- | ------------------------------------------------ |
| `:set`                | Mostra opções alteradas                          |
| `:set all`            | Mostra todas as opções                           |
| `:set x?`             | Mostra valor de `x`                              |
| `:set x`              | Ativa opção booleana                             |
| `:set nox`            | Desativa opção booleana                          |
| `:set x=valor`        | Define valor                                     |
| `:set number`         | Mostra números de linha                          |
| `:set relativenumber` | Números relativos                                |
| `:set hlsearch`       | Destaca buscas                                   |
| `:e!`                 | Recarrega arquivo original (descarta alterações) |

### Endereços

| Símbolo     | Significado               |
| ----------- | ------------------------- |
| `.`         | Linha atual               |
| `$`         | Última linha              |
| `%`         | Arquivo inteiro (`1,$`)   |
| `'m`        | Linha da marca `m`        |
| `+N` / `-N` | N linhas à frente / atrás |

| Exemplo        | Efeito                                          |
| -------------- | ----------------------------------------------- |
| `:10`          | Vai para linha 10                               |
| `:.,$d`        | Deleta da atual ao fim                          |
| `:.,.+20d`     | Deleta atual + 20 linhas                        |
| `:%d`          | Deleta tudo                                     |
| `:%y`          | Copia todo o arquivo                            |
| `:160,224m23`  | Move linhas 160-224 para após linha 23          |
| `:160,224co23` | Copia linhas 160-224 para após linha 23         |
| `:20,.m$`      | Move da linha 20 até atual para o fim           |
| `:%t$`         | Duplica tudo no final                           |
| `:-,+t0`       | Copia 3 linhas ao redor do cursor para o início |
| `:100;+5p`     | `;` redefine a base para o endereço anterior    |

### Pesquisas com `:g` (global)

| Comando             | Efeito                                |
| ------------------- | ------------------------------------- |
| `:g/padrao`         | Lista linhas com o padrão             |
| `:g!/padrao`        | Lista linhas **sem** o padrão         |
| `:60,125g/padrao/p` | Lista ocorrências entre linhas 60-125 |

### Pesquisas (modo normal)

| Comando   | Efeito                                |
| --------- | ------------------------------------- |
| `/padrao` | Busca para frente                     |
| `?padrao` | Busca para trás                       |
| `n` / `N` | Próxima / anterior ocorrência         |
| `*` / `#` | Palavra sob cursor para frente / trás |

### Substituições

| Comando                       | Efeito                               |
| ----------------------------- | ------------------------------------ |
| `:s/velho/novo/`              | Primeira ocorrência na linha         |
| `:s/velho/novo/g`             | Todas na linha                       |
| `:50,100 s/velho/novo/g`      | Intervalo de linhas                  |
| `:%s/velho/novo/g`            | Arquivo inteiro                      |
| `:%s/velho/novo/gc`           | Com confirmação                      |
| `:g/padrao1/ s/velho/novo/gc` | Só em linhas com `padrao1`           |
| `:%s/padrao1/&, padrao2/`     | `&` reusa a pesquisa na substituição |

### Deletes e remoções

O padrão `d/padrao` no modo normal da o `d` delete + `/padrao` (movimento até o padrão).
Ou seja, deleta do cursor **até o padrão**.
O `d` precisa de um movimento e `/padrao` é o movimento, ou seja operador + busca.

Para deletar a linha inteira que contém o padrão via Ex command é `:g/padrao/d`.

O comando `:d` deleta a linha atual.

### Apagar várias linhas com padrão

| Comando         | Efeito                                              |
| --------------- | --------------------------------------------------- |
| `:g/padrao/d`   | Apaga todas as linhas que casam com o padrão        |
| `:g!/padrao/d`  | Apaga as linhas que **não** casam com o padrão      |
| `:%s/padrao//g` | Remove as ocorrências do padrão e mantém as linhas |
| `:g/^$/d`       | Apaga as linhas vazias                              |

```vim
" apaga todas as linhas que contêm TODO
:g/TODO/d

" apaga as linhas vazias de um arquivo
:g/^$/d

" remove a palavra velho de todas as linhas
:%s/velho//g
```

### Salvando e saindo

| Comando             | Efeito                        |
| ------------------- | ----------------------------- |
| `:w`                | Salva                         |
| `:w filename`       | Salva como                    |
| `:230,$ w filename` | Salva trecho em outro arquivo |
| `:10,20 w >> file`  | Append em arquivo             |
| `:q`                | Fecha buffer                  |
| `:q!`               | Fecha sem salvar              |
| `:wq` / `:x`        | Salva e fecha                 |
| `:qa`               | Fecha todos                   |
| `:e filename`       | Abre arquivo                  |

Histórico da command-line: `Ctrl+F`.

## Buffers, janelas e abas

| Comando              | Efeito                                |
| -------------------- | ------------------------------------- |
| `:ls`                | Lista buffers                         |
| `:bn` / `:bp`        | Próximo / anterior buffer             |
| `:bd`                | Fecha buffer                          |
| `Ctrl+^`             | Alterna entre os dois últimos buffers |
| `:new` / `:new file` | Nova janela horizontal                |
| `:sp` / `:vsp`       | Split horizontal / vertical           |
| `:clo`               | Fecha janela                          |
| `:res N`             | Redimensiona janela para N linhas     |
| `Ctrl+w h/j/k/l`     | Navega entre janelas                  |
| `:tabnew`            | Nova aba                              |
| `gt` / `gT`          | Próxima / anterior aba                |
| `:mksession my.vim`  | Salva sessão                          |
| `:source my.vim`     | Restaura sessão                       |
| `:help usr_32.txt`   | Sobre undo                            |

### Bufferline (navegação visual de buffers)

| Atalho       | Ação                         |
| ------------ | ---------------------------- |
| `<S-h>`      | Buffer anterior              |
| `<S-l>`      | Próximo buffer               |
| `[b` / `]b`  | Buffer anterior / próximo    |
| `[B` / `]B`  | Move buffer para trás/frente |
| `<leader>bp` | Fixa/desfixa buffer          |
| `<leader>bP` | Fecha todos não fixados      |
| `<leader>br` | Fecha buffers à direita      |
| `<leader>bl` | Fecha buffers à esquerda     |
| `<leader>bj` | Picker visual de buffers     |

## Comandos úteis

| Comando               | Ação                                  |
| --------------------- | ------------------------------------- |
| `:Lazy`               | Gerenciador de plugins (LazyVim)      |
| `:Lazy sync`          | Atualiza plugins                      |
| `:Mason`              | Gerenciar LSPs, linters, formatadores |
| `:checkhealth`        | Diagnóstico do Neovim                 |
| `:messages`           | Mensagens de erro/log                 |
| `<leader>n`           | Histórico de notificações (Snacks)    |
| `:LazyFormat`         | Formatar buffer manualmente           |
| `:LazyFormatInfo`     | Status dos formatadores               |
| `:ConformInfo`        | Detalhes do conform (formatador)      |
| `:set`                | Opções atuais (diferentes do padrão)  |
| `:marks`              | Lista marcações                       |
| `:reg`                | Lista registradores                   |
| `:!comando`           | Executa comando do shell              |
| `:r!comando`          | Lê saída do comando para o buffer     |
| `:Inspect`            | Inspeciona token/syntax sob cursor    |
| `vi +50 arquivo`      | Abre na linha 50                      |
| `vi +/padrao arquivo` | Abre na primeira ocorrência           |

> Os registradores precedem o comando: `"dyy` copia para o registrador `d`; `"dP` cola dele.

## Formato de arquivo (filetype)

Ao abrir um arquivo novo sem extensão (ou com extensão não reconhecida), defina
o formato manualmente:

```vim
:set ft=markdown
:set filetype=sh
```

`ft` é a abreviação de `filetype`. Para consultar o valor atual use `:set ft?`.

## Veja também

- [[Guia de Estudos sobre Neovim|Guia de Estudos]]
- [[Projeto Kickstart.nvim|Kickstart.nvim]]
- [[vim-fugitive]]
- [[git]]
- [[Obsidian]]
- [[Tmux]]
- [[GNU Stow - Gerenciamento de Dotfiles|Stow Dotfiles]]
