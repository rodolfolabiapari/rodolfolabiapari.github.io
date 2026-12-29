---
title: opencode
created: 2026-10-07
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - ia
description: OpenCode como agente de código, tanto no desktop quanto em container no Orange Pi 3.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/intercode
---

## O Que É

O [[opencode|OpenCode]] é um agente de código open source com interface de terminal, cliente desktop e servidor web.
Uso tanto no computador quanto em container no [[Projeto Homelab]].

> [!warning] **Privacidade:** o agente não lê `Personal/`, `Journal/`, notas `private: true`, chaves nem arquivos de
> segredo.
> Comandos de shell pedem confirmação, exceto comandos seguros do dia a dia.

## No Homelab

O OpenCode roda em container Docker no [[Orange Pi 3]], atrás do [[Traefik]], com uma imagem local derivada da imagem oficial:

- servidor `opencode serve` ouvindo dentro da rede do [[Docker]];
- execução como usuário não privilegiado do host, com limite de memória;
- workspace com clones dos repositórios do vault, do home-repo e do homelab, usando chaves de deploy do [[Forgejo]];
- modelo configurado via OpenCode Go;
- regras de permissão que negam leitura e edição de `Personal/`, `Journal/` e notas `private: true`, negam chaves e
  arquivos de segredo, pedem confirmação para `.env` e comandos de shell, e liberam apenas comandos seguros do dia a
  dia, como `git status`, `git diff` e `git log`;
- segredos do servidor, chave de API e token do Forgejo guardados no Ansible Vault.

## Como Eu Uso

Uso o OpenCode no desktop para editar repositórios e também acesso o servidor do Orange Pi pelo navegador na rede local ou pela [[Tailscale VPN|Tailscale]], inclusive pelo celular.
O agente trabalha em branches e pull requests; a revisão e o merge continuam sendo feitos por mim.

## Veja Também

- [[Projeto Homelab]]
- [[Orange Pi 3]]
- [[Ansible]]
- [[Forgejo]]
