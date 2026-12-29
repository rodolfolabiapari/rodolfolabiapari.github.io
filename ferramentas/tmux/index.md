---
title: Tmux
created: 2026-09-04
updated: 2026-12-17
draft: false
tags:
  - ferramenta
description: Referência do tmux, o multiplexador de terminal, com comandos e hábitos.
lang: pt-br
enableToc: true
aliases: []
---

## O que é

O tmux é um terminal multiplexer. Permite gerenciar múltiplas sessões, janelas e
painéis dentro de um único terminal, persistindo processos mesmo após desconexão.

> A palavra multiplexador é muito legal. Lembra das minhas aulas da graduação de Redes Móveis, falando sobre fdma, tdma, cdma ofdma, espectivamente sendo Redes 1G, 2G (GSM), 3G, 4 e 5G.

## Conceitos

- **session**: agrupamento de janelas, sobrevive a desconexão
- **window**: equivalente a uma aba do terminal
- **pane**: subdivisão de uma janela

## Atalhos essenciais

Prefixo principal: `Ctrl+Space`. O `Ctrl+b` continua funcionando como prefixo alternativo.

### Painéis e janelas

| Atalho                  | Ação                                                |
| ----------------------- | --------------------------------------------------- |
| `Alt+Enter`             | divide o painel horizontalmente (novo painel abaixo) |
| `Alt+Shift+Enter`       | divide o painel verticalmente (novo painel à direita) |
| `prefix + "`            | divide o painel horizontalmente                     |
| `prefix + %`            | divide o painel verticalmente                       |
| `prefix + c`            | nova janela no diretório atual                      |
| `prefix + r`            | renomeia a janela                                   |
| `prefix + q`            | recarrega a configuração                            |
| `prefix + [`            | entra no modo de cópia/scroll                       |
| `prefix + S`            | liga/desliga sincronização entre painéis            |
| `prefix + J`            | puxa um painel de outra janela para a atual         |
| `prefix + Ctrl+j`       | envia o painel atual para outra janela              |

### Navegação e redimensionamento

| Atalho                          | Ação                                                |
| ------------------------------- | --------------------------------------------------- |
| `Ctrl+Alt+h/j/k/l` ou setas     | move o foco entre painéis                           |
| `Ctrl+Alt+Shift+h/j/k/l` | redimensiona o painel em 5 células                  |
| `prefix + Alt+h/j/k/l`          | redimensiona o painel em 5 células                  |
| `Ctrl+h/j/k/l`                  | navega entre painéis do tmux e janelas do Neovim    |
| `Alt+1` a `Alt+9`               | seleciona a janela pelo número                      |
| `Alt+h` / `Alt+l`               | janela anterior / próxima                           |
| `Alt+Shift+Left/Right`          | troca a ordem da janela                             |
| `Alt+Up` / `Alt+Down`           | sessão anterior / próxima                           |

### Sessões

| Atalho          | Ação                   |
| --------------- | ---------------------- |
| `prefix + C`    | nova sessão            |
| `prefix + R`    | renomeia a sessão      |
| `prefix + P`    | sessão anterior        |
| `prefix + N`    | próxima sessão         |
| `prefix + d`    | detach da sessão       |

## Painéis flutuantes e atalhos pessoais

A configuração usa `new-pane` para painéis flutuantes temporários:

- `prefix + Ctrl+b`: abre o `.bashrc` no Neovim em um painel flutuante.
- `prefix + Ctrl+t`: abre um shell bash temporário.
- `prefix + Ctrl+o`: abre um painel para consultar as notas do Obsidian.
- `prefix + Ctrl+g`: abre um painel de atalhos com busca interativa.
- `prefix + O`: abre o agente de código em um painel à direita, no workspace de agentes.

## Gerenciando sessões

```bash
tmux new -s nome         # nova sessão com nome
tmux attach -t nome      # reanexar a uma sessão
tmux ls                  # listar sessões ativas
tmux kill-session -t nome # encerrar sessão
```

## Dicas

- Mapeei `Caps Lock` para `Ctrl` para facilitar o uso do prefixo.
- Uso `set -g mouse on` para navegação com mouse.
- O `base-index` e o `pane-base-index` começam em 1, então a primeira janela/painel é o número 1.
- A barra de status mostra quando estou no modo de cópia, com o prefixo pressionado ou com a janela em zoom.
- O histórico de scroll é de 50 mil linhas, e o clipboard usa OSC 52 para funcionar também em sessões remotas.
- O `tmux-resurrect` e o `tmux-continuum` salvam as sessões a cada 15 minutos e restauram o ambiente no primeiro start do servidor. O `prefix + I` instala plugins pelo TPM e o `prefix + U` atualiza.

## Minhas configurações

As configurações ficam em `~/.config/tmux/tmux.conf` no meu [repositório de dotfiles](https://github.com/rodolfolabiapari/dotfiles/blob/master/tmux/.config/tmux/tmux.conf), gerenciado com [[GNU Stow - Gerenciamento de Dotfiles|Stow Dotfiles]].

O arquivo `local.conf` não é versionado e é carregado com `source-file -q` para ajustes por máquina. O `tmux.conf` também integra o Neovim e o tmux com o `vim-tmux-navigator`, usando as mesmas teclas `Ctrl+h/j/k/l` nos dois lados.

## Veja também

- [[Neovim|Vi Vim e Neovim]]
- [[Guia de Estudos sobre Neovim]]
- [[Omarchy|Omarchy]]
