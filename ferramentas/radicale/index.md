---
title: Radicale
created: 2026-12-14
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - linux
  - storage
description: Radicale como servidor CalDAV do homelab para tarefas do Tasks.org e espelho no Forgejo.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/caldav
---

## O Que É

O [[Radicale]] é o servidor **CalDAV** do [[Projeto Homelab]].
É onde o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Tasks.org</span> guarda as tarefas do dia a dia e de onde elas sincronizam com o celular.

## Como Foi Configurado

Roda em container Docker no [[Orange Pi 3]], atrás do [[Traefik]], com a imagem `tomsquest/docker-radicale`.
A configuração é gerada pela role `radicale` do [[Ansible]]:

- autenticação `htpasswd` com bcrypt e permissão restrita ao dono de cada coleção;
- armazenamento `multifilesystem`, com uma tarefa por arquivo `.ics`;
- um hook de Git que faz `git add` e commit a cada alteração;
- um cron que empurra o histórico das coleções para um repositório no [[Forgejo]], usado como espelho **somente
  leitura**.

As coleções são separadas por contexto, como as listas de tarefas do Tasks.org no celular.

## Como Eu Uso

Uso o Tasks.org no celular apontando para o Radicale via CalDAV.
Cada lista vira uma coleção, e cada tarefa vira um `.ics`.
> [!warning] **Edição pelo CalDAV:** editar o `.ics` direto no servidor ou no espelho quebra o controle de
> sincronização.

## Operação e Backup

Os dados ficam no disco externo do Orange Pi 3 e entram nos snapshots restic do [[Backup do Homelab]].
O espelho no Forgejo dá histórico e uma cópia extra das coleções, mas não substitui o restic.

## Veja Também

- [[Projeto Homelab]]
- [[Forgejo]]
- [[Orange Pi 3]]
- [[Backup do Homelab]]
