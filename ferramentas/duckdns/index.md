---
title: DuckDNS
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - networking
  - seguranca
  - cloud
description: "DuckDNS como provedor do domínio do homelab e do desafio DNS-01 para o Let's Encrypt."
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[DuckDNS]] fornece o domínio gratuito usado pelos serviços do [[Projeto Homelab]] e atua como provedor do desafio DNS-01 do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Let&#x27;s Encrypt</span> para o [[Traefik]].

> [!info] **Resumo:** o DuckDNS fornece o domínio e autentica o desafio DNS-01; o [[Pi-Hole]] resolve os nomes dos
> serviços localmente para o Traefik.

## Papel no Homelab

- O domínio do DuckDNS é a base dos nomes dos serviços, como `git`, `grafana`, `ha`, `vault` e `cal` como subdomínios.
- O Traefik usa a API do DuckDNS para criar o registro TXT do desafio DNS-01 e emitir um certificado wildcard para o
  domínio e todos os subdomínios.
- O token da API fica criptografado no Ansible Vault e é entregue ao container do Traefik pela role do [[Ansible]].
- O desafio é só de saída HTTPS: não precisa de port forwarding nem de porta 80/443 aberta para a internet.

No estado atual o DuckDNS **não** é usado como DDNS de IP público: não existe um updater de IP no Ansible.
O registro A do domínio aponta para um endereço privado da rede local, então o nome não resolve para o homelab fora da LAN.

## Como o DuckDNS Interage com o Pi-hole

O [[Pi-Hole]] é o DNS local da rede e publica registros para os nomes dos hosts e para os subdomínios dos serviços apontando para o [[Orange Pi 3]] e o [[Traefik]].
Assim, na rede local, `serviço.<domínio>` resolve pelo próprio Pi-hole para o Traefik, e o navegador recebe o certificado wildcard válido emitido via DuckDNS.

O registro A do domínio no DuckDNS também aponta para um endereço privado, então o nome não expõe o homelab na internet.
O acesso remoto continua sendo feito pela [[Tailscale VPN|Tailscale]].

## Decisões e Cuidados

- Um único certificado wildcard cobre o domínio e os subdomínios, evitando emitir certificado por serviço e mantendo os
  nomes de serviço fora de logs de Certificate Transparency.
- O certificado fica em volume persistente coberto pelo [[Backup do Homelab]]. Não convém apagá-lo sem necessidade: o
  Let's Encrypt limita certificados duplicados por semana.
- Escolhi um domínio do DuckDNS porque `home.arpa` é reservado por RFC e nenhuma CA pública emite certificado para ele.

## Veja Também

- [[Projeto Homelab]]
- [[Traefik]]
- [[Pi-Hole]]
