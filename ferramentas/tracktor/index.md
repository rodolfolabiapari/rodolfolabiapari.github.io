---
title: Tracktor
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - databases
description: Tracktor para acompanhar veículos, abastecimentos, manutenção e documentos.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Tracktor]] é um aplicativo self-hosted para gerenciar veículos.
Uso para registrar abastecimentos, histórico de manutenção, despesas e vencimentos de documentos como seguro e certificado de poluição.

## Papel no Homelab

Roda em container Docker no [[Raspberry Pi 3B]], atrás do [[Traefik]].
Os dados ficam em um banco SQLite no volume persistente do container, coberto pelo [[Backup do Homelab]].

## Como Foi Configurado

A role `tracktor` do [[Ansible]] cria os diretórios, gera o `docker-compose` com a imagem oficial do projeto e normaliza as permissões para o usuário do host.
O container roda como usuário não privilegiado e não usa Docker Swarm nem banco externo.

## Como Eu Uso

Uso para acompanhar a manutenção dos veículos de casa: registro abastecimentos, anoto serviços feitos e acompanho lembretes de revisão e documentos.
Também mantenho notas relacionadas em <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Manutenção de Veículos</span>.

## Veja Também

- [[Projeto Homelab]]
- [[Raspberry Pi 3B]]
- [[Backup do Homelab]]
