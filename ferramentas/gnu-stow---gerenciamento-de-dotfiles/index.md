---
title: GNU Stow - Gerenciamento de Dotfiles
created: 2026-09-04
updated: 2026-12-17
draft: false
tags:
  - ferramenta
description: GNU Stow para versionar meus dotfiles com symlinks e pacotes por sistema operacional.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/stow-dotfiles
---

## O que é

[GNU Stow](https://www.gnu.org/software/stow/) é um gerenciador de symlinks que uso para versionar meus dotfiles. A abordagem é simples: os arquivos de configuração ficam no diretório que você espera (`~/.config/`, `~/.bashrc`, etc.), mas são **symlinks** apontando para o repositório git.

Sem templating, sem ferramentas mágicas. Você edita no lugar certo e o git já vê a mudança.

O repositório está no [GitHub](https://github.com/rodolfolabiapari/dotfiles).

> Já usei [[Chezmoi]], mas hoje prefiro a simplicidade do Stow.

## Como funciona

Cada pacote no repositório replica a estrutura de diretórios a partir da home. Por exemplo, `tmux/.config/tmux/tmux.conf` vira um symlink em `~/.config/tmux/tmux.conf`, e `nvim/.config/nvim/` vira `~/.config/nvim/`.

O Makefile usa `stow --no-folding -d ~/.dotfiles -t ~`, então os diretórios não são “dobrados” em um único symlink: cada arquivo fica linkado no lugar esperado, o que evita surpresas ao adicionar, remover ou versionar arquivos.

## Setup inicial (máquina nova)

```bash
git clone https://github.com/rodolfolabiapari/dotfiles ~/.dotfiles
cd ~/.dotfiles
./bootstrap.sh
```

O `bootstrap.sh` detecta o sistema operacional (Arch, baseado em Debian, ou macOS) e:

1. Instala o `stow` automaticamente, se não existir.
2. Pergunta se quero instalar os pacotes base (git, zsh, bash, starship, tmux, neovim, ripgrep, fd, eza, bat, fzf, zoxide).
3. Faz o stow dos pacotes adequados ao sistema operacional, criando os symlinks de `~` para `~/.dotfiles/`.
4. Configura os skills de agentes com `agents.sh`.

## O que é gerenciado

Os pacotes são separados em grupos no `Makefile`:

| Grupo                         | Pacotes                                                                          | Onde é aplicado                 |
| ----------------------------- | -------------------------------------------------------------------------------- | ------------------------------- |
| Comuns (`STOW_CROSS`)         | `bash`, `zsh`, `shellrc.d`, `scripts`, `starship`, `tmux`, `git`, `nvim`, `bat`, `mise`, `opencode`, `kitty` | Linux, Arch e macOS             |
| Arch/Omarchy (`STOW_OMARCHY_ONLY`) | `omarchy`, `hypr`                                                            | Apenas Arch/Omarchy             |
| Arch e macOS (`STOW_OMARCHY_MACOS`) | `flameshot`, `btop`                                                        | Arch/Omarchy e macOS            |
| Apenas macOS (`STOW_MACOS_ONLY`) | `kitty-macos`                                                                 | Apenas macOS                    |

Cada pacote aponta para seu destino na home:

| Pacote      | Caminho                                                        |
| ----------- | -------------------------------------------------------------- |
| `bash`      | `~/.bashrc`, `~/.bash_profile`, `~/.profile`, `~/.bashrc.d/`    |
| `zsh`       | `~/.zshrc`, `~/.zshrc.d/`                                      |
| `shellrc.d` | `~/.shellrc.d/` (trechos compartilhados entre shell)           |
| `scripts`   | `~/.local/bin/` (scripts pessoais)                             |
| `starship`  | `~/.config/starship.toml`                                      |
| `tmux`      | `~/.config/tmux/`                                              |
| `git`       | `~/.config/git/`                                               |
| `nvim`      | `~/.config/nvim/` (LazyVim + lazy.nvim)                        |
| `bat`       | `~/.config/bat/`                                               |
| `mise`      | `~/.config/mise/`                                              |
| `opencode`  | `~/.config/opencode/`                                          |
| `kitty`     | `~/.config/kitty/`                                             |
| `omarchy`   | `~/.config/omarchy/`                                           |
| `hypr`      | `~/.config/hypr/`                                              |
| `flameshot` | `~/.config/flameshot/`                                         |
| `btop`      | `~/.config/btop/`                                              |
| `kitty-macos` | configurações de kitty específicas do macOS                  |

Também existem pastas auxiliares no repositório, como `docs`, `newsboat`, `systemd` e `graphify-out`; elas não estão nos alvos padrão do `Makefile` acima.

## Fluxo do dia a dia

```bash
# Edita normal - o symlink já reflete no repositório
nvim ~/.config/tmux/tmux.conf

# Commit e push
cd ~/.dotfiles
git add -A
git commit -m "tmux: change prefix to C-a"
git push
```

## Atalhos do Makefile

```bash
make stow       # Reaplica o stow nos pacotes do SO atual (atualiza symlinks)
make stow-dry   # Simula o stow sem criar symlinks
make unstow     # Remove os symlinks
make rehome     # Unstow -> stow (refresh completo)
make restow     # Atalho para rehome
make list       # Lista os pacotes no diretório
make agents     # Configura skills de agentes
make export-lists # Emite os grupos de pacotes do Makefile
```

## Arquivos locais por máquina

Configurações que variam de máquina para máquina ficam ao lado dos arquivos versionados, mas são ignoradas pelo git. Cada uma tem um modelo `*.example` versionado ao lado:

| Arquivo local | Onde é carregado | Conteúdo típico |
| ------------- | ---------------- | --------------- |
| `git/.config/git/local` | incluído pelo `git config` (`[include] path = local`) | identidade, e-mail e chave de assinatura |
| `tmux/.config/tmux/local.conf` | `source-file -q` no `tmux.conf` | atalhos específicos da máquina |
| `nvim/.config/nvim/lua/config/local.lua` | `require("config.local")` com `pcall` | caminho do vault, tema local etc. |
| `shellrc.d/.shellrc.d/99-local.sh` | bash e shellrc | variáveis de ambiente e segredos |
| `bash/.bashrc.d/99-local.bashrc` | `.bashrc` | overrides do bash |
| `zsh/.zshrc.d/99-local.zsh` | `.zshrc` | overrides do zsh |

Para criar um arquivo local, copie o `.example` correspondente, por exemplo:

```bash
cp git/.config/git/local.example git/.config/git/local
cp tmux/.config/tmux/local.conf.example tmux/.config/tmux/local.conf
```

## Adicionar um novo pacote

```bash
# 1. Cria a estrutura espelhada dentro de dotfiles
mkdir -p ~/.dotfiles/newpkg/.config/newpkg

# 2. Move o config real para lá
mv ~/.config/newpkg/config.yml ~/.dotfiles/newpkg/.config/newpkg/

# 3. Adiciona o pacote ao grupo certo no Makefile e aplica o stow
stow --no-folding -d ~/.dotfiles -t ~ newpkg

# 4. Commit
cd ~/.dotfiles && git add newpkg/ && git commit -m "add newpkg config"
```

## Puxar mudanças em outra máquina

```bash
cd ~/.dotfiles
git pull
make stow   # recria ou atualiza os symlinks
```

## Veja também

- [[Chezmoi]]
- [[Projeto Homelab]]
- [[git]]
- [[Tmux|tmux]]
- [[Neovim]]
- [[Obsidian]]
