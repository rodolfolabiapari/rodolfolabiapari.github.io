---
title: Omarchy
created: 2026-05-27
updated: 2026-05-27
draft: false
tags:
  - ferramenta
description: Omarchy, a distribuição Arch opinada que uso no desktop, com Hyprland.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/omarch-arch-linux
---

> [!info] Se diz *omáky* e não *omáRRchi*. Eu me recuso.
> Parece muito com a briga da pronúncia de [[Gif vs. Jif|gif vs. jif]].

## O que é

> O <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">GNU-Linux</span> não precisa ser feio, difícil e desagradável de usar. [[Omarchy]] consegue ser excelente e tudo integrado ao conceito de _mouse free_.

Omarchy é uma distribuição #arch #gnu-linux _"opinada"_, construída sobre #hyprland, com
uma shell própria (barra de status, notificações, launcher) baseada em #quickshell. Veja a documentação [aqui](https://omarchy.org/).

É meu sistema operacional principal e onde passo a maior parte do meu tempo
codando, escrevendo e administrando o [[Projeto Homelab]].

Utilizo desde a versão `3.4.algumacoisa`.

## Destaques

- **wm**: Hyprland - Wayland, suave, animações fluidas
- **shell**: barra própria com plugins modularizados
- **temas**: sistema de temas integrado com hot-reload
- **hooks**: automação disparada por eventos do sistema
- **capture**: screenshots, gravação de tela e OCR

## Modificações (#ricing)

Já alterei bastante coisa, mas precisava encontrar uma forma de salvar essas alterações em [[git]].

Ainda não pensei numa forma. Talvez juntar isso com o [[Chezmoi]] seria uma excelente opção, talvez?

## Ferramentas do ecossistema

| Ferramenta | Uso                    |
| ---------- | ---------------------- |
| Hyprland   | gerenciador de janelas |
| alacritty  | terminal               |
| starship   | prompt                 |
| btop       | monitor de recursos    |
| fastfetch  | informações do sistema |
| lazygit    | interface TUI do git   |

Relacionado: [[Neovim]], [[Tmux|tmux]].

## Plugins que eu estou utilizando/testando

> Plugins só estão disponíveis depois do Omarchy versão 4.

- <https://github.com/stappmus/Omarchy-Spotify>

## Veja também

- [[Catppuccin]]
