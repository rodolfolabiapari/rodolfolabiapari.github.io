---
title: Projeto Homelab
created: 2026-09-08
updated: 2026-12-23
draft: false
tags:
  - projeto
  - sre
  - linux
  - networking
  - storage
  - seguranca
description: O homelab de casa com Ansible, três placas ARM e os serviços que mantenho.
lang: pt-br
enableToc: true
aliases:
  - projetos/homelab
  - projetos/homelab-project
---

## Introdução

Meu homelab é um conjunto de serviços que uso todos os dias e que mantenho perto de mim, rodando em placas de
prototipagem que já tinha em casa.
A ideia não é montar uma infraestrutura corporativa em miniatura nem investir dinheiro pesado, mas ter controle sobre
o meu próprio ambiente, aprender na prática e me divertir com novos projetos.

Ele começou com um [[Raspberry Pi 1B+]], como uma forma de estudar [[Ansible]], [[Docker]], backups, disponibilidade e
segurança, e cresceu para hospedar desde meu servidor [[git]] (<span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">gitea</span> e depois o [[Forgejo]]) até
[[Home Assistant]], finanças, DNS com o [[Pi-Hole]], VPN e monitoramento da bagunça toda.

![[pasted-image-20261223181834.jpg]]

## Decisões de Arquitetura

> [!info] **Decisão:** Todo o projeto é descrito e aplicado com [[Ansible]].
> **Por quê:** Eu já conhecia <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Terraform</span> e <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Terragrunt</span> e escolhi Ansible para aprender outra ferramenta de
> infraestrutura como código. Hoje os playbooks definem o que roda em cada máquina, e a execução fica simples de
> repetir e revisar.

> [!info] **Decisão:** Não uso <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Kubernetes</span>.
> **Por quê:** Meus dispositivos são pequenos e lentos. O Kubernetes consumiria recursos que prefiro deixar para as
> aplicações, e para o meu cenário ele adiciona mais complexidade do que benefício. Uso [[Docker|Docker Compose]] com
> Ansible e, se um dia precisar de algo além disso, avaliaria um [[Docker|Docker Swarm]] antes de partir para um
> cluster.

> [!info] **Decisão:** Uso Raspberry Pi e Orange Pi em vez de computadores convencionais.
> **Por quê:** Desde a graduação e o mestrado (veja também as páginas de
> [[Formação Acadêmica em Ciência da Computação]] e [[Experiências Profissionais|Experiência Profissional]]) trabalho
> com dispositivos embarcados, como <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Arduino</span>, <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">ESP32</span>, [[FPGA]] e Raspberry Pi. Gosto dessas placas pequenas, de
> baixo consumo e com GPIO, que facilitam experimentos com sensores e projetos de eletrônica. Também aproveito
> hardware antigo que já tinha em vez de comprar um servidor grande. Ainda tenho uma [[FPGA]] em casa a toa para
> tentar fazer alguma coisa.

## Arquitetura Geral

O homelab é dividido em três máquinas principais, cada uma com um papel diferente:

| Máquina | Arquitetura | Papel principal |
|---|---|---|
| [[Orange Pi 3]] | ARM64 | Infraestrutura, dados e observabilidade |
| [[Raspberry Pi 3B]] | ARM64 | Casa, rede e automação |
| [[Raspberry Pi 1B+]] | ARMv6 | DNS secundário, métricas e backup off-host |

### [[Orange Pi 3]]

Núcleo dos serviços de infraestrutura e dados.
Roda o [[Forgejo]] (servidor [[git]] e pipelines), o [[Traefik]] como entrada HTTP/HTTPS, o [[Vaultwarden]] para
senhas, o [[Firefly III]] para finanças pessoais, o [[Homer]] como painel de atalhos, o [[Radicale]] para calendários
e tarefas, o [[Syncthing]] para sincronização de backups, o [[opencode|OpenCode]] para agentes de IA e os componentes
de observabilidade: [[Node Exporter]], [[cAdvisor]], [[VictoriaMetrics]], [[InfluxDB]] e [[Grafana]].
O disco externo também guarda os dados persistentes, os dumps e os snapshots locais usados pelo
[[Backup do Homelab]].

### [[Raspberry Pi 3B]]

Serviços ligados à casa e à rede, como o [[Home Assistant]] para dispositivos inteligentes (<span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Zigbee</span>, <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">ESP32</span>,
sensores e afins), o [[Pi-Hole]] para DNS e bloqueio de anúncios, o [[Tracktor]] para organizar a manutenção dos
veículos, o [[Ponto Bot]] para registrar o ponto, uma instância do [[Syncthing]] que recebe a cópia dos backups e o
[[Node Exporter]].
A configuração do [[Home Assistant]] é versionada automaticamente no [[Forgejo]].

### [[Raspberry Pi 1B+]]

Por ser ARMv6 e ter uma Ethernet de 100 Mbps, é usado para cargas leves: uma segunda instância do [[Pi-Hole]] como
redundância de DNS, o [[Node Exporter]] para métricas e uma cópia off-host dos snapshots do [[Backup do Homelab]].
Quando algum serviço precisa rodar nele, é necessário compilar imagens compatíveis com 32 bits, o que já rendeu uns
bons problemas e desafio.

Os containers rodam com [[Docker|Docker Compose]] e compartilham redes internas definidas pelo [[Ansible]].
O [[Traefik]] faz o roteamento dos serviços por nomes de host internos, sem depender de [[Docker|Docker Swarm]] ou de
uma malha de containers.

## Operação

- **Deploy e configuração:** cada máquina tem um playbook, e cada serviço tem um papel próprio no [[Ansible]]. Isso
  deixa claro o que está instalado em cada host e permite aplicar apenas um serviço com tags quando necessário.
- **Rede e acesso:** o [[Pi-Hole]] resolve os nomes internos e os subdomínios dos serviços na rede local. O
  [[DuckDNS]] fornece o domínio e o desafio DNS-01 para o [[Traefik]] emitir um certificado wildcard via Let's
  Encrypt, enquanto o registro A do domínio aponta para um endereço privado da rede local. O resultado é HTTPS válido
  na LAN sem expor portas para a internet. O acesso remoto é feito via [[Tailscale VPN|Tailscale]], e o firewall
  [[UFW]] restringe o que cada host aceita.
- **Segurança:** os serviços ficam acessíveis pela rede local ou via [[Tailscale VPN|Tailscale]], sem expor portas
  diretamente para a internet. Os segredos são guardados em variáveis criptografadas com Ansible Vault. As senhas que
  uso no dia a dia ficam no [[Vaultwarden]].
- **Backups:** uso três camadas complementares descritas em [[Backup do Homelab]]: dumps e snapshots locais com restic
  no Orange Pi, sincronização contínua via [[Syncthing]] para o Raspberry Pi 3B e cópia offsite no [[Backblaze B2]].
  A configuração versionada em [[git]] complementa os backups, mas não os substitui.
- **Configuração versionada:** o [[Forgejo]] hospeda um monorepo com as configurações editáveis dos serviços. O
  [[Home Assistant]] faz commits automáticos a cada hora, e o [[Grafana]] usa Git Sync bidirecional para os
  dashboards. Segredos e estado de execução ficam fora do Git. O objetivo é ter histórico e rollback cirúrgico de
  configuração, sem substituir os backups completos do restic.
- **Observabilidade:** os hosts expõem métricas de sistema com o [[Node Exporter]] e o Orange Pi expõe métricas de
  containers com o [[cAdvisor]]. O [[VictoriaMetrics]] guarda as séries Prometheus, o [[InfluxDB]] armazena o
  histórico de sensores do [[Home Assistant]], e os dashboards e regras de alerta ficam no [[Grafana]]. As regras de
  alerta provisionadas pelo Ansible já cobrem ausência de dados de temperatura e umidade, embora ainda sem um ponto de
  contato externo configurado.

## Segurança e Privacidade

O acesso remoto é feito por VPN em vez de abrir serviços diretamente na internet.
Os containers rodam, sempre que possível, com o mesmo usuário não privilegiado do host, e as exceções ficam restritas
a serviços que precisam de rede compartilhada ou acesso a dispositivos, como [[Home Assistant]] e [[Pi-Hole]].

> [!important] **Privacidade:** não publico aqui endereços, portas, domínios, caminhos internos, chaves ou qualquer
> outro detalhe de acesso do homelab.
> A ideia deste documento é registrar a arquitetura e as escolhas do projeto, não servir de manual de configuração.

## Futuro

- Melhorar o arr-family e a automação de mídia, incluindo a busca e organização de novos livros para a minha
  [[Projeto de Leitura de Livros|leitura]].
- Trocar o hardware que hoje sofre com cargas de mídia em vídeo por algo mais capaz de rodar transcodificação e
  serviços mais pesados.
- Encontrar um bom substituto para o Calibre, tanto para gerenciar meus ebooks quanto para catalogar meus livros
  físicos. Veja mais em [[Projeto de Leitura de Livros|Leitura de Livros]]. Principalmente na parte de sincronismo com
  o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Kindle</span>.
- Continuar migrando os dispositivos wireless mais antigos e reduzir o trabalho de manter compatibilidade com ARMv6 e
  Raspberry Pi antigos.
- Explorar agentes e automações de IA rodando dentro do homelab, conectados ao meu fluxo de notas e tarefas, sem abrir
  mão do controle das minhas informações. O [[opencode|OpenCode]] já roda em container no Orange Pi 3 para isso.

## Veja Também

- [[Equipamentos e Dispositivos]]
- [[Meus Projetos Open Source|Projetos Open Source]]
- [[Chezmoi]]
- [[Projeto de Leitura de Livros]]
- [[Backup do Homelab]]
- [[DuckDNS]]
