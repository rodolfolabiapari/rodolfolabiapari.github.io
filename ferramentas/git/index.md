---
title: git
created: 2026-11-26
updated: 2026-12-17
draft: false
tags:
  - ferramenta
  - git
  - rebase
description: Referência de comandos e fluxos de git usados no dia a dia.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/gitconfig
---

Referência dos comandos e fluxos de Git que uso no dia a dia. Para Git dentro do
editor, veja [[vim-fugitive]]; para o padrão de
mensagens de commit, veja [[Conventional Commits]].

# Comandos Importantes (para mim)
## `git mv`

Move ou renomeia um arquivo e já registra a operação no stage. Equivale a
`mv <origem> <destino> && git add <destino> && git rm <origem>`, mas em um
comando só e com o rastreamento de rename no log.

```bash
git mv caminho/antigo.md caminho/novo.md
```

A diferença prática para um `mv` manual é que o *`git mv` avisa o git de que se*
*trata de uma renomeação, preservando o histórico (`git log --follow` funciona*
*corretamente).*

Também funciona com diretórios inteiros:

```bash
git mv old-dir/ new-dir/
```

E com força (`-f`) se o destino já existir.

## `git stash`

Guarda modificações não commitadas em uma pilha temporária, restaurando o working
tree para o estado do HEAD. Ideal quando você precisa trocar de branch mas não
quer commitar trabalho incompleto.

```bash
git stash                  # stash de tudo (tracked files)
git stash -u               # inclui untracked files
git stash -a               # inclui untracked e ignored
git stash save "mensagem"  # com descrição
```

### Listar e recuperar

```bash
git stash list             # lista todos os stashes
git stash show -p stash@{0} # mostra o diff de um stash
git stash pop              # aplica o último stash e remove da pilha
git stash pop stash@{1}    # aplica stash específico e remove
git stash apply            # aplica sem remover da pilha
git stash drop stash@{0}   # descarta um stash
git stash clear            # limpa toda a pilha
```

### Stash parcial

```bash
git stash -p               # modo interativo: escolhe hunks para stash
git stash -- arquivo.txt   # stash apenas de arquivos específicos
```

## `git rebase`

Reescreve o histórico aplicando commits de uma branch sobre a ponta de outra, em
vez de criar um merge commit.

> [!tip] Mnemônico: **merge junta, rebase reescreve.**
> O merge cria um novo commit que
> une as duas linhagens; o rebase reaplica seus commits como se eles tivessem
> nascido depois da outra branch.

### Rebase da branch atual sobre `main`

```bash
git fetch origin
git rebase origin/main
```

Isso pega seus commits e os reaplica como se tivessem sido feitos depois do
último commit de `main`. O resultado é um histórico linear.

### Rebase interativo (`-i`)

Permite reordenar, juntar (squash), editar ou remover commits antes do push.

```bash
git rebase -i HEAD~4       # edita os últimos 4 commits
```

No editor que abre:

| Comando  | Efeito                                  |
| -------- | --------------------------------------- |
| `pick`   | mantém o commit como está               |
| `squash` | junta com o commit anterior             |
| `reword` | altera apenas a mensagem                |
| `edit`   | pausa para alterar o conteúdo do commit |
| `drop`   | remove o commit                         |
| `fixup`  | como o squash, mas descarta a mensagem  |

### Rebase vs merge - quando usar

| Rebase                                     | Merge                                 |
| ------------------------------------------ | ------------------------------------- |
| Histórico linear e limpo                   | Preserva o momento exato do merge     |
| Reescreve commits (muda SHAs)              | Não altera commits existentes         |
| **Nunca** faça rebase de branches públicas | Seguro em qualquer branch             |
| Ideal para branches locais antes do push   | Ideal para integrar branches públicas |

> Lembrar de nunca fazer rebase de uma branch que já foi pushada e compartilhada com
> outras pessoas. Reescrever commits públicos gera divergência nos SHAs e quebra
> o histórico de quem já fez pull.

## Resolvendo conflitos

Conflitos acontecem tanto em `rebase` quanto em `merge`. O processo é o mesmo.

### Quem é o `HEAD` em cada caso

`HEAD` é a sua branch atual, o ponto onde você está:

- No `git merge main` feito na sua branch: `HEAD` é a sua branch (o seu lado); a
  outra parte é a `main` que está chegando.
- No `git rebase main` feito na sua branch: o Git primeiro reposiciona seus
  commits em cima da `main`, então `HEAD` é a base nova (a `main`); a outra parte
  é o seu commit que está sendo reescrito.

Por isso a leitura do conflito parece invertida no rebase: **no merge, HEAD é
você; no rebase, HEAD é o destino.**

### Durante um rebase/merge conflituoso

O git pausa e marca os arquivos conflitantes. Dentro do arquivo você vê:

```
<<<<<<< HEAD
conteúdo do lado atual (no merge, a sua branch; no rebase, a base de destino)
=======
conteúdo que está chegando (no merge, a outra branch; no rebase, o seu commit)
>>>>>>> mensagem do commit
```

> [!fail] Toda vez que abro essa nota e vejo os sinais de conflito no próprio tutorial eu levo um *mini susto*...
> 

### Resolução prática

1. Edite os arquivos, remova os marcadores `<<<<<<< ======= >>>>>>>`,
   deixe o conteúdo desejado.

2. Marque como resolvido:

```bash
git add arquivo-resolvido.txt
```

3. Continue:

```bash
git rebase --continue    # se estiver em rebase
git merge --continue     # se estiver em merge
```

### Escolher um lado inteiro

Se não quiser editar o arquivo na mão, escolha diretamente a versão de um dos
lados:

```bash
git checkout --ours -- arquivo.txt    # fica com o HEAD
git checkout --theirs -- arquivo.txt  # fica com o outro lado
```

### Abortar se necessário

```bash
git rebase --abort       # volta ao estado antes do rebase
git merge --abort        # volta ao estado antes do merge
```

### Ferramentas visuais

Para conflitos mais complexos, um merge tool ajuda:

```bash
git mergetool             # abre ferramenta configurada (vimdiff, meld, etc.)
```

No [[Neovim]], plugins como `diffview.nvim` ou o `GitSigns.nvim` tornam a resolução bem mais visual.

### Dica: stash antes de merge/rebase

```bash
git stash                 # guarda trabalho sujo
git rebase origin/main    # rebase limpo
git stash pop             # recupera
```

Assim você lida com um conflito por vez, sem misturar trabalho em progresso com
divergências de histórico.

## `git difftool`

Abre um diff visual no lugar do `git diff`, usando a ferramenta configurada.
Útil para revisar mudanças grandes sem ler o diff no terminal.

```bash
git difftool                 # diff do working tree contra o index
git difftool --staged        # diff do index contra o HEAD
git difftool HEAD~1          # diff contra um commit específico
git difftool main..minha-branch
```

Pular a pergunta por arquivo e abrir tudo de uma vez:

```bash
git difftool --dir-diff       # abre o diretório inteiro no tool
git difftool -y               # não pergunta, abre direto
```

Configurar o Neovim como difftool:

```bash
git config --global diff.tool nvimdiff
git config --global difftool.prompt false
```

No [[Neovim]], o `diffview.nvim` é a alternativa
mais completa, com histórico e resolução de conflitos no mesmo lugar.

## Filtro git para o `vimMode` do Obsidian

Para manter o `vimMode` desligado no repositório e ligado localmente no
[[Obsidian]], uso um filtro no git:

```bash
# Localmente configura um filtro no git
git config filter.vimmode.clean  "sed 's/\"vimMode\": true/\"vimMode\": false/'"
git config filter.vimmode.smudge "sed 's/\"vimMode\": false/\"vimMode\": true/'"

# Associa o arquivo ao filtro
echo '.obsidian/app.json filter=vimmode' >> .gitattributes
git add .gitattributes
git commit -m "Add vimMode filter"

# Recria o arquivo para o filtro rodar
rm .obsidian/app.json
git checkout -- .obsidian/app.json
```

Refaça o passo 1 em cada computador que for usar Vim no Obsidian. Também uso o
plugin [Vimrc Support](https://community.obsidian.md/plugins/obsidian-vimrc-support),
com o `.vimrc` versionado.

## Veja também

- [[vim-fugitive]] - Git dentro do editor
- [[Conventional Commits]] - padrão de mensagens de commit
- [[Neovim|Vim e Neovim]] - comandos do editor
