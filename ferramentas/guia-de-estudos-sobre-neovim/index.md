---
title: Guia de Estudos sobre Neovim
created: 2026-09-09
updated: 2026-12-17
draft: false
tags:
  - ferramenta
  - neovim
  - lazyvim
description: Plano progressivo para aprender Neovim e LazyVim do zero.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/nvim-estudo
  - ferramentas/neovim---guia-de-estudos
  - ferramentas/vim/guia-de-estudos-sobre-neovim
---

> Precisa de um comando em específico? Consulte a [[Neovim|Minhas Referências Rápidas do Neovim]].

Este guia é o roteiro progressivo para aprender [[Neovim]] +  do zero, com foco
no dia a dia de SRE: YAML, Git, K8s e documentação. Cada fase constrói sobre a
anterior - pule fases só se já estiver confortável. A consulta de comandos avulsos
fica na [[Neovim|Referência Rápida]].

> Minha configuração atual fica em `~/.config/nvim/`, versionada no meu repositório de dotfiles com [[GNU Stow - Gerenciamento de Dotfiles|Stow Dotfiles]]. Ela usa LazyVim + lazy.nvim; o [rodolfolabiapari/kickstart.nvim](https://github.com/rodolfolabiapari/kickstart.nvim) foi meu ponto de partida e continua sendo uma boa referência de estudo (veja [[Projeto Kickstart.nvim|Kickstart.nvim]]).

---

## Fase 0 - fundação: conheça seu ambiente

**Objetivo:** entender a estrutura do Neovim e navegar com which-key.

### Estrutura do projeto

```
~/.config/nvim/
|-- init.lua                       -> ponto de entrada (carrega config.lazy)
|-- lazyvim.json                   -> extras do LazyVim (mini-surround, neo-tree, markdown)
|-- lua/config/
|   |-- lazy.lua                   -> bootstrap do lazy.nvim + LazyVim + plugins
|   |-- options.lua                -> opções globais (indentação, wrap, spell, diagnósticos)
|   |-- keymaps.lua                -> atalhos pessoais (Obsidian, TreeSJ, formatação)
|   |-- autocmds.lua               -> autocmds (spell em markdown, dashboard, win separator)
|   `-- remote_clipboard.lua       -> clipboard local + OSC 52 (tmux/SSH)
|-- lua/plugins/                   -> specs por plugin (mine-*.lua, tema, extras)
|-- lua/config/local.lua           -> opcional, não versionado (caminho do vault etc.)
`-- plugin/after/transparency.lua  -> ajustes de transparência carregados por último
```

O diretório é linkado por Stow para `~/.dotfiles/nvim/.config/nvim/`. O arquivo
`lua/config/local.lua` é ignorado pelo git e carregado com `pcall`, então cada
máquina pode definir o caminho do vault do Obsidian sem sujar o repositório.

### Which-key - seu melhor amigo

Pressione `<space>` e espere 1s. Aparece a paleta de comandos agrupados:

- `f` - find (arquivos, buffers, grep)
- `g` - git
- `s` - search
- `l` - LSP
- `w` - window (janelas)

### Prática

```
1. nvim                          -> abra o neovim
2. <space>                       -> veja o which-key
3. <space>e                      -> abra o neo-tree (explorador)
4. Navegue com j/k, Enter abre   -> explore arquivos
5. <space>-                      -> divida tela horizontal
6. Ctrl+l / Ctrl+h               -> navegue entre janelas
7. <space>bb                     -> liste buffers abertos
```

---

## Fase 1 - locomoção e edição de texto

**Objetivo:** navegar e editar YAML sem tirar as mãos do teclado.

### Movimento básico

| Tecla               | Vai para                                 |
| ------------------- | ---------------------------------------- |
| `h` `j` `k` `l`     | esquerda, baixo, cima, direita           |
| `w` `W`             | próxima palavra (espaço / qualquer char) |
| `b` `B`             | palavra anterior                         |
| `e` `E`             | final da palavra                         |
| `0` / `^` / `$`     | início / primeiro char / fim da linha    |
| `gg` / `G`          | início / fim do arquivo                  |
| `{` / `}`           | parágrafo anterior / próximo             |
| `%`                 | pareamento de `(){}[]`                   |
| `Ctrl+d` / `Ctrl+u` | meia tela para baixo / cima              |

> Pratique num YAML de deployment: navegue entre `kind:`, `metadata:`, `spec:`.

### Text objects - crítico para YAML

O formato é `ação + objeto`. Exemplos:

| Comando        | Efeito                          |
| -------------- | ------------------------------- |
| `ciw`          | Troca palavra sob o cursor      |
| `ci"`          | Troca conteúdo de aspas duplas  |
| `ca"`          | Troca aspas + conteúdo          |
| `ci'`          | Troca conteúdo de aspas simples |
| `ci(` ou `ci)` | Troca conteúdo de parênteses    |
| `ci[`          | Troca conteúdo de colchetes     |
| `ci{` ou `ciB` | Troca conteúdo de chaves        |
| `dip`          | Deleta o parágrafo inteiro      |
| `yiw`          | Copia palavra                   |
| `viw`          | Seleciona palavra visualmente   |

**Exemplo real:** em `image: "nginx:1.25"`, com o cursor em qualquer lugar dentro
das aspas, `ci"` + `"nginx:1.26"` troca a versão.

### Busca e replace

| Comando             | Efeito                             |
| ------------------- | ---------------------------------- |
| `/texto`            | Busca para frente                  |
| `?texto`            | Busca para trás                    |
| `n` / `N`           | Próximo / anterior                 |
| `*` / `#`           | Palavra sob cursor (frente / trás) |
| `:%s/velho/novo/g`  | Replace em todo arquivo            |
| `:%s/velho/novo/gc` | Replace com confirmação            |

### Macros

```
qa              -> começa a gravar na tecla a
(navega, edita)
q               -> para de gravar
@a              -> executa macro a
5@a             -> executa 5 vezes
@@              -> repete última macro
```

### Ponto (`.`)

O `.` repete a última alteração. É o comando mais subestimado do vim.
Depois de `ci"` + `"novo"`, basta apertar `.` para repetir em outra ocorrência.

### Exercício prático

```
1. gg -> /kind -> n -> n -> { -> }        navegue
2. /image -> ci" -> "nginx:1.26"       troque imagem
3. n -> .                              repita na próxima
4. /replicas -> ciW -> 5               troque réplicas
5. /namespace -> yiw -> p              copie e cole
6. qa -> j -> ci" -> "v2" -> Esc -> q     macro: desce e troca aspas
   5@a                                 executa 5 vezes
```

---

## Fase 2 - Git dentro do Neovim

**Objetivo:** fazer todo fluxo git sem sair do editor.

Os comandos completos do plugin ficam em [[vim-fugitive]];
aqui está o essencial para praticar o fluxo.

### Gitsigns (sinais na gutter)

| Comando                  | Efeito                  |
| ------------------------ | ----------------------- |
| `]c` / `[c`              | Próximo / anterior hunk |
| `<leader>hs`             | Stage hunk              |
| `<leader>hu`             | Undo hunk               |
| `<leader>hr`             | Reset hunk              |
| `:Gitsigns blame`        | Blame inline            |
| `:Gitsigns toggle_signs` | Mostra/esconde sinais   |

### Fugitive (git completo)

| Atalho        | Ação                                               |
| ------------- | -------------------------------------------------- |
| `<leader>gs`  | Git Status                                         |
| `<leader>gd`  | Git Diff vertical                                  |
| `<leader>gD`  | Git Diff 3-way (conflito)                          |
| `<leader>gb`  | Git Blame                                          |
| `<leader>gl`  | Git Log                                            |
| `<leader>ga`  | Git add do buffer atual (`Gwrite`)                 |
| `<leader>gA`  | Git add -A                                         |
| `<leader>gC`  | Git commit (só staged)                             |
| `<leader>gca` | Git Commit All                                     |
| `<leader>gp`  | Git push                                           |
| `<leader>gu`  | Git push -u origin HEAD (nova branch)              |
| `<leader>gP`  | Git pull (rebase)                                  |
| `<leader>gU`  | Git pull da branch atual (ff-only)                 |
| `<leader>grb` | Git rebase -i                                      |
| `<leader>grc` | Git rebase --continue                              |
| `<leader>gM`  | Merge de origin/master                             |

Na tela de Status (`<leader>gs`):

| Tecla       | Ação                     |
| ----------- | ------------------------ |
| `s` / `u`   | Stage / unstage arquivo  |
| `-`         | Stage/reverse toggle     |
| `=`         | Mostrar diff             |
| `cc`        | Commit                   |
| `ca` / `cA` | Amend (sem / com edição) |
| `D`         | Diff contra HEAD         |
| `q`         | Sair                     |

### Snacks picker e Lazygit

O Telescope está desabilitado na configuração atual; os pickers usam o `Snacks.picker`.

| Atalho       | Ação                                      |
| ------------ | ----------------------------------------- |
| `<leader>gc` | Buscar commits por mensagem              |
| `<leader>gt` | Ver arquivos modificados                  |
| `<leader>gg` | Abrir o Lazygit                           |
| `<leader>fH` | Buscar arquivos incluindo hidden/ignored  |

### Fluxo completo: diff -> stage -> commit -> rebase

Dois caminhos:

| Ferramenta           | Atalho       | Pra quê                                                 |
| -------------------- | ------------ | ------------------------------------------------------- |
| **Fugitive**         | `<leader>gs` | Git puro, via teclado                                   |
| **Lazygit** (Snacks) | `<leader>gg` | Interface visual (mais fácil p/ aprender diff e rebase) |

**Com Fugitive (`<leader>gs` -> tela de status):**

1. `=` sobre um arquivo -> vê o diff das mudanças
2. `s` -> stage (preparar) | `u` -> unstage | `-` -> alterna
3. `cc` -> escreve a mensagem, `:wq` -> commit
4. `:G rebase -i HEAD~N` -> rebase (r=reword, e=edit, s=squash, d=drop)

**Entendendo os diffs:**

| Comando       |                                      O que compara |
| ------------- | -------------------------------------------------: |
| `<leader>gd`  | Working tree vs HEAD (mudanças **não commitadas**) |
| `=` no status |                 Mudanças **não staged** (vs index) |
| `D` no status |                            Arquivo inteiro vs HEAD |

**Com Lazygit (`<leader>gg`):** use as setas, `space` para stage, `c` para commit, `Enter` no diff. A interface é tipo `tig`/`lazygit` original.

### Exercício prático

```
1. <leader>gs          -> veja status
    j/k navega, s stage, cc commit, :wq sai

2. <leader>gd          -> diff vertical
    ]c / [c             -> navegue entre hunks

3. <leader>gb          -> blame
    Enter em linha      -> veja commit completo

4. :G rebase -i HEAD~5 -> rebase interativo
    r = reword, e = edit, s = squash, d = drop

5. <leader>gg          -> lazygit visual
    space = stage, c = commit, setas navegam
```

---

## Fase 3 - LSP, YAML e K8s

**Objetivo:** autocomplete, diagnóstico e formatação para YAML K8s.

### LSP básico

| Comando     | Ação                              |
| ----------- | --------------------------------- |
| `gd`        | Go to Definition                  |
| `K`         | Hover (documentação do campo)     |
| `<space>ca` | Code Actions                      |
| `<space>rn` | Rename                            |
| `]d` / `[d` | Navega entre diagnósticos         |
| `<space>le` | Lista diagnósticos (trouble.nvim) |

### YAML + autocomplete K8s

O LSP (`jsonls` + SchemaStore.org) já entende schemas K8s:

- `Deployment` + Enter -> autocomplete sugere `apps/v1`
- `kind:` -> sugere tipos
- Campos específicos (`replicas`, `containers`, `selector`) têm autocomplete

### Telescope search

| Atalho      | Uso                                  |
| ----------- | ------------------------------------ |
| `<space>ff` | Buscar `deployment-prod.yaml`        |
| `<space>sg` | Buscar `ClusterIssuer` em todo repo  |
| `<space>sw` | Palavra sob cursor em todos arquivos |
| `<space>fp` | Buscar arquivos de plugins           |

### Exercício prático

```
1. Abra um deployment.yaml
   kind: -> autocomplete com apiVersion
   K sobre replicas -> documentação
   gd em referência -> vai para definição

2. <space>sg -> digite "Ingress" -> Enter

3. <space>le -> veja diagnósticos
   ]d / [d   -> navegue entre problemas
```

### Formatação (auto-format está desligado)

O LazyVim formata no save por padrão, mas na nossa config o **auto-format foi
desligado** (`vim.g.autoformat = false`). A formatação é manual, quando você quiser:

| Atalho            | Ação                               |
| ----------------- | ---------------------------------- |
| `<leader>cf`      | Formatar buffer/linha atual        |
| `<space>cF`       | Formatar languages injetadas       |
| `<leader>uf`      | Toggle auto-format global (save)   |
| `<leader>uF`      | Toggle auto-format só deste buffer |
| `:LazyFormat`     | Formatar buffer manualmente        |
| `:LazyFormatInfo` | Ver formatadores ativos e status   |

Formatadores configurados no conform: `stylua` (lua), `shfmt` (bash/sh/zsh),
`terraform_fmt` (terraform/hcl), `ruff_format` e `ruff_organize_imports` (python),
`prettier` e `yamlfmt` (json/yaml), e para markdown `prettier`, `markdownlint-cli2`
e `markdown-toc`. O `nvim-lint` usa `hadolint` (dockerfile), `markdownlint-cli2`
(markdown), `tflint` (terraform) e `yamllint` (yaml).

---

## Fase 4 - Markdown + Obsidian

**Objetivo:** escrever documentação técnica, runbooks e notas.

### Obsidian.nvim

O workspace é configurado em `lua/config/local.lua` (`obsidian_work_path`), com
fallback para o meu vault pessoal em `~/Documents/obsidian/personal/`.

Os comandos ficam no grupo `<leader>o`:

| Atalho         | Ação                                         |
| -------------- | -------------------------------------------- |
| `<leader>o`    | Menu do Obsidian                             |
| `<leader>od`   | Nota de hoje                                 |
| `<leader>oy`   | Nota de ontem                                |
| `<leader>om`   | Nota de amanhã                               |
| `<leader>oa`   | Dailies dos últimos 30 dias                  |
| `<leader>ob`   | Backlinks                                    |
| `<leader>oc`   | Table of contents                            |
| `<leader>og`   | Tags                                         |
| `<leader>oq`   | Quick switch                                 |
| `<leader>os`   | Buscar notas                                 |
| `<leader>or`   | Renomear nota                                |
| `<leader>on`   | Nova nota a partir de template               |
| `<leader>ot`   | Template                                     |
| `<leader>ow`   | Workspace                                    |
| `<leader>oi`   | Inserir data `YYYY-MM-DD` no cursor          |
| `<leader>ol`   | Inserir link da daily no formato de wikilink |
| `<leader>oh`   | Inserir hora `HH:MM`                         |

Em markdown, o spell check fica ligado em português e inglês
(`spelllang = { "pt", "en" }`). O `render-markdown.nvim` renderiza negrito,
itálico e código inline visualmente, e o `marksman` ajuda com links e headings.

### Markdown - entendendo os sinais e avisos

Três coisas diferentes aparecem ao mesmo tempo:

- **Spell check** - palavras erradas aparecem sublinhadas (vermelho/ondulado).
  `]s`/`[s` navega, `z=` vê sugestões, `zg` adiciona ao dicionário, `zug` desfaz.
- **Diagnósticos do LSP (marksman)** - links quebrados, avisos de formatação.
  `]d`/`[d` navega, `<space>le` lista todos, `<space>cd` ou `K` mostra detalhes.
- **Caracteres invisíveis (`list`)** - `·` para espaços, `$` para fim de linha.
  Desligue com `:set nolist`.

**Renderização inline** - o negrito/itálico/código aparecem visuais no markdown
graças ao `render-markdown.nvim`. Para ver o raw: `:set conceallevel=0`.
Toggle com `<space>um`.

### Markdown

````
# Título          -> cabeçalho h1
## Subtítulo      -> h2
- item            -> lista
**bold** *itálico* -> formatação
`code`            -> código inline
```yaml           -> bloco de código
[título](url)     -> link
````

Snippets: `code` + Tab -> bloco de código; `table` + Tab -> tabela.

### Exercício prático

````
1. <space>od            -> daily note de hoje
   ## Runbook: Incidente X

2. <space>on            -> cria uma nota a partir de template
   :Obsidian search "deployment"

3. ```yaml              -> bloco de código
   apiVersion: apps/v1
   kind: Deployment
````

---

## Fase 5 - Macros e snippets

**Objetivo:** automatizar tarefas repetitivas.

### Macros na prática

Exemplo: adicionar `env:` em containers de um YAML multi-deployment.

```
qa                          -> gravar
/containers                 -> buscar
j                           -> descer
oenv:                       -> nova linha com env:
Esc                         -> volta ao normal
q                           -> parar
10@a                        -> executar 10 vezes
```

### Snippets (friendly-snippets + LuaSnip)

| Trigger        | Expande para                 |
| -------------- | ---------------------------- |
| `deploy` + Tab | Esqueleto de Deployment YAML |
| `svc` + Tab    | Esqueleto de Service         |
| `ing` + Tab    | Esqueleto de Ingress         |
| `cm` + Tab     | Esqueleto de ConfigMap       |
| `code` + Tab   | Bloco de código Markdown     |
| `table` + Tab  | Tabela Markdown              |

> `:Inspect` mostra quais snippets estão disponíveis no contexto atual.

---

## Fase 6 - Plugins

Espaço vivo para registrar plugins que for testando e adotando.

### Instalados

| Plugin                                                                               | Pra quê                                                                                    |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| [LazyVim](https://github.com/LazyVim/LazyVim)                                        | Distribuição base do Neovim, com lazy.nvim e extras (mini-surround, neo-tree, markdown)   |
| [Snacks.nvim](https://github.com/folke/snacks.nvim)                                  | Dashboard, pickers, terminal, notifier, lazygit, zen, scratchpad e renomear arquivo       |
| [gitsigns.nvim](https://github.com/lewis6991/gitsigns.nvim)                          | Hunk changes na gutter, stage/undo/reset e blame                                            |
| [vim-fugitive](https://github.com/tpope/vim-fugitive)                                | Git completo dentro do editor (status, diff, blame, log, commit, rebase, push/pull)        |
| [conform.nvim](https://github.com/stevearc/conform.nvim)                             | Formatação manual com `stylua`, `shfmt`, `terraform_fmt`, `ruff`, `prettier`, `yamlfmt`    |
| [nvim-lint](https://github.com/mfussenegger/nvim-lint)                               | Linting com `hadolint`, `markdownlint-cli2`, `tflint` e `yamllint`                         |
| [nvim-lspconfig](https://github.com/neovim/nvim-lspconfig)                           | Clientes LSP (`yamlls`, `jsonls`, `marksman`, `terraformls`, `lua_ls`, `pyright` etc.)     |
| [mason.nvim](https://github.com/mason-org/mason.nvim)                                | Instalação automática de LSPs, linters e formatadores                                       |
| [blink.cmp](https://github.com/saghen/blink.cmp)                                     | Autocomplete com menu de sugestões e fonte de keywords                                      |
| [which-key.nvim](https://github.com/folke/which-key.nvim)                            | Paleta de atalhos e descrições dos grupos                                                   |
| [treesj](https://github.com/Wansmer/treesj)                                          | Join/split de objetos JSON/YAML                                                            |
| [obsidian.nvim](https://github.com/obsidian-nvim/obsidian.nvim)                      | Vault do Obsidian, daily notes, templates, links e busca                                   |
| [vim-tmux-navigator](https://github.com/christoomey/vim-tmux-navigator)              | Navegação integrada entre janelas do Neovim e painéis do tmux com `Ctrl+h/j/k/l`           |
| [render-markdown.nvim](https://github.com/MeanderingProgrammer/render-markdown.nvim) | Renderização inline do markdown                                                            |
| [nvim-treesitter](https://github.com/nvim-treesitter/nvim-treesitter)                | Parsing sintático e destaque de linguagens (YAML, Lua, Go, Terraform, Helm etc.)           |
| [vim-helm](https://github.com/towolf/vim-helm) e [vim-terraform](https://github.com/hashivim/vim-terraform) | Suporte a templates Helm e arquivos Terraform/HCL                                          |
| [keytrail.nvim](https://github.com/jfryy/keytrail.nvim)                              | Mostra os atalhos sendo digitados durante o aprendizado                                     |
| [deadcolumn.nvim](https://github.com/Bekaboo/deadcolumn.nvim)                        | Mostra a linha de limite de coluna de forma dinâmica                                        |
| [guess-indent.nvim](https://github.com/NMAC427/guess-indent.nvim)                    | Detecta automaticamente a indentação do arquivo                                             |
| [colorful-winsep.nvim](https://github.com/nvim-zh/colorful-winsep.nvim)              | Separador colorido entre splits                                                             |
| [bamboo](https://github.com/ribru17/bamboo.nvim), [catppuccin](https://github.com/catppuccin/nvim), [tokyonight](https://github.com/folke/tokyonight.nvim) e outros | Temas disponíveis para o Omarchy aplicar por hot-reload                                     |
| [auto-theme/symlink Omarchy](https://github.com/rodolfolabiapari/dotfiles/blob/master/nvim/.config/nvim/lua/plugins/theme.lua) | Tema ativo vem do symlink do Omarchy; fallback para Tokyo Night                             |

O `remote_clipboard.lua` também integra o clipboard com `pbcopy`/`wl-copy`/`xclip` e OSC 52, então copiar e colar funcionam em sessões locais, tmux e SSH.

> O `options.lua` liga `relativenumber`, `wrap`, `linebreak`, indentação de 2
> espaços, `textwidth` e `colorcolumn` em 120, `scrolloff` 10, `list` para
> caracteres invisíveis, spell pt+en em markdown/gitcommit e mantém
> `autoformat = false`. O `keymaps.lua` adiciona `<leader>oi/ol/oh` para
> inserir data, link de daily e hora, `<leader>jt/js/jj` para TreeSJ e
> `<leader>cf` para formatar manualmente.

### Para testar

| Plugin                                                     | Pra quê                                            | Status   |
| ---------------------------------------------------------- | -------------------------------------------------- | -------- |
| [harpoon](https://github.com/ThePrimeagen/harpoon)         | Marca arquivos para acesso rápido                  | Pendente |
| [undotree](https://github.com/mbbill/undotree)             | Visualiza histórico de alterações (árvore de undo) | Pendente |
| [diffview.nvim](https://github.com/sindrets/diffview.nvim) | Diff visual entre branches/commits                 | Pendente |
| [neogit](https://github.com/NeogitOrg/neogit)              | Interface git tipo lazygit dentro do nvim          | Pendente |

---

## Próximos passos

Conforme for evoluindo, este guia pode crescer com:

- Mais plugins com exemplos de uso real
- Workflows específicos de SRE (kubectl dentro do nvim, edição de ConfigMaps remotos)
- Configurações customizadas no `options.lua`
- Novos atalhos personalizados no which-key
- Ajustes na integração com o tmux e o Obsidian

Volte sempre à [[Neovim|Referência Rápida]] para consultar comandos avulsos.

## Veja também

- [[Neovim|Referência Rápida]]
- [[Obsidian]]
- [[vim-fugitive]]
- [[Tmux]]
- [[Projeto Kickstart.nvim|Kickstart.nvim]]
- [[GNU Stow - Gerenciamento de Dotfiles|Stow Dotfiles]]
