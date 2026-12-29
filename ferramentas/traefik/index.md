---
title: Traefik
created: 2026-04-03
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - networking
  - seguranca
  - computing
description: Traefik como reverse proxy e entrada HTTPS dos serviços do homelab.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/traefik-ingress
---

## O Que É

O [[Traefik]] é o reverse proxy e ponto de entrada HTTP/HTTPS dos serviços do [[Projeto Homelab]].
Ele roda em container no [[Orange Pi 3]] e encaminha cada nome de host para o container ou host correto.

> [!info] **Ponto de entrada:** os serviços web ficam atrás do Traefik com HTTPS via certificado wildcard do
> [[DuckDNS]].

## Papel no Homelab

- Publica os serviços que rodam no Orange Pi 3 pela rede Docker compartilhada `traefik`, resolvendo os containers pelo
  nome.
- Encaminha os serviços do [[Raspberry Pi 3B]] e do [[Raspberry Pi 1B+]] pela rede local.
- Serve o dashboard próprio com autenticação básica.
- Redireciona HTTP para HTTPS e usa um certificado wildcard emitido por Let's Encrypt.

Quase todos os serviços web aparecem atrás dele: [[Forgejo]], [[Vaultwarden]], [[Firefly III]], [[Homer]], [[Radicale]], [[Grafana]], [[InfluxDB]], [[VictoriaMetrics]], [[opencode|OpenCode]], [[Syncthing]], [[Home Assistant]], [[Pi-Hole]] e [[Tracktor]].

## Como Foi Configurado

A role `traefik` do [[Ansible]] gera a configuração estática, a configuração dinâmica e o `docker-compose`.
Uso o **file provider** com um arquivo dinâmico versionado como template, e não labels do Docker.

- **TLS:** o desafio ACME é DNS-01 via [[DuckDNS]], então não é necessário abrir portas para a internet. Um único
  certificado wildcard cobre o domínio e todos os subdomínios de serviço, e o certificado fica em um volume persistente
  coberto pelo [[Backup do Homelab]].
- **Docker:** o socket é montado somente leitura; a rede `traefik` é externa e compartilhada entre os serviços.
- **Healthcheck:** usa o entrypoint de ping do próprio Traefik.

## Como Eu Uso

Os nomes dos serviços são resolvidos pelo [[Pi-Hole]] na rede local e apontam para o Traefik.
Fora de casa, o acesso chega pela [[Tailscale VPN|Tailscale]].
Assim os serviços ficam disponíveis por HTTPS com certificado válido sem ficar expostos na internet.

## Veja Também

- [[Projeto Homelab]]
- [[DuckDNS]]
- [[Pi-Hole]]
- [[Backup do Homelab]]
