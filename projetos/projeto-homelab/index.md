---
title: Projeto Homelab
created: 2026-09-08
updated: 2026-12-17
draft: false
tags:
  - projeto
description: O homelab de casa com Ansible, Raspberry Pi e os serviços que mantenho.
lang: pt-br
enableToc: true
aliases:
  - projetos/homelab
  - projetos/homelab-project
---

## Introdução

Meu homelab é um conjunto de serviços que uso todos os dias e que mantenho perto de mim, rodando em placas de prototipagem que já tinha em casa.
A ideia não é montar uma infraestrutura corporativa em miniatura nem investir dinheiro pesado, mas ter controle sobre o meu próprio ambiente, aprender na prática e me divertir com novos projetos.

Ele começou como uma forma de estudar <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Ansible</span>, <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Docker</span>, backups, disponibilidade e segurança, e cresceu para hospedar desde meu servidor [[git]] (<span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">gitea</span> e depois o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Forgejo</span>) até <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Home Assistant</span>, finanças, DNS com o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Pi-Hole</span>, VPN e monitoramento da bagunça toda.

## Decisões de Arquitetura

> [!info] **Decisão:** Todo o projeto é descrito e aplicado com Ansible.
> **Por quê:** Eu já conhecia <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Terraform</span> e <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Terragrunt</span> e escolhi Ansible para aprender outra ferramenta de infraestrutura como código. Hoje os playbooks definem o que roda em cada máquina, e a execução fica simples de repetir e revisar.

> [!info] **Decisão:** Não uso <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Kubernetes</span>.
> **Por quê:** Meus dispositivos são pequenos e lentos. O Kubernetes consumiria recursos que prefiro deixar para as aplicações, e para o meu cenário ele adiciona mais complexidade do que benefício. Uso <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Docker Compose</span>  com Ansible e, se um dia precisar de algo além disso, avaliaria um <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Docker Swarm</span> antes de partir para um cluster.

> [!info] **Decisão:** Uso Raspberry Pi e Orange Pi em vez de computadores convencionais.
> **Por quê:** Desde a graduação e o mestrado (veja também as páginas de [[Formação Acadêmica em Ciência da Computação]] e [[Experiências Profissionais|Experiência Profissional]]) trabalho com dispositivos embarcados, como <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Arduino</span>, <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">ESP32</span>, [[FPGA]] e <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Raspberry Pi</span>. Gosto dessas placas pequenas, de baixo consumo e com GPIO, que facilitam experimentos com sensores e projetos de eletrônica. Também aproveito hardware antigo que já tinha em vez de comprar um servidor grande. Ainda tenho uma [[FPGA]] em casa a toa para tentar fazer alguma coisa 🫣.

## Arquitetura Geral

O homelab é dividido em três máquinas principais, cada uma com um papel diferente:

### <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Orange Pi 3</span>

Núcleo dos serviços de infraestrutura e dados. Roda o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Forgejo</span> (servidor [[git]] e pipelines), o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Traefi</span> como entrada HTTP/HTTPS, o Vaultwarden para senhas, o Firefly III para finanças pessoais, o Homer como painel de atalhos, o Radicale para calendários e contatos, o Syncthing para sincronização de backups e também os componentes de observabilidade, como VictoriaMetrics, Grafana e InfluxDB. O disco também guarda os dados persistentes e os snapshots locais.

### <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Raspberry Pi 3B</span>

Serviços ligados à casa e à rede, como <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Home Assistant</span> para dispositivos inteligentes (<span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Zigbee</span>, <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">ESP32</span>, sensores e afins), <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Pi-Hole</span> para DNS e bloqueio de anúncios, <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Uptime Kuma</span> para monitoramento das URLs internas, o bot de controle de ponto 🫥 e uma instância do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Syncthing</span> que recebe a cópia dos backups.
A configuração do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Home Assistant</span> é versionada automaticamente no <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Forgejo</span>.

### <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Raspberry Pi 1B+</span>

Por ser ARMv6 e ter uma Ethernet de 100 Mbps, é usado para cargas leves: uma segunda instância do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Pi-Hole</span> como redundância de DNS e o node exporter para métricas. Quando algum serviço precisa rodar nele, é necessário compilar imagens compatíveis com 32-bits, o que já rendeu uns bons problemas e desafio.

Os containers rodam com <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Docker Compose</span> e compartilham redes internas definidas pelo Ansible. O Traefik faz o roteamento dos serviços por nomes de host internos, sem depender de <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Docker Swarm</span> ou de uma malha de <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">containers</span>.

## Operação

- **Deploy e configuração:** cada máquina tem um playbook, e cada serviço tem um papel próprio no Ansible. Isso deixa claro o que está instalado em cada host e permite aplicar apenas um serviço com tags quando necessário.
- **Segurança:** os serviços ficam acessíveis pela rede local ou via Tailscale, sem expor portas diretamente para a internet. O firewall é configurado por <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">UFW</span> e os segredos são guardados em variáveis criptografadas com Ansible Vault. As senhas que uso no dia a dia ficam no Vaultwarden.
- **Backups:** uso três camadas complementares.
- **Observabilidade:** os hosts expõem métricas de sistema com node exporter. O Orange Pi guarda séries temporais no <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">VictoriaMetrics</span>, com armazenamento do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">InfluxDB</span> para dados de longo prazo, e os dashboards ficam no Grafana. Os dashboards são sincronizados com o repositório de configurações via Git Sync. Também há regras de alerta provisionadas para acompanhar sensores do Home Assistant, embora ainda sem notificação externa configurada.
- **Configuração versionada:** o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Forgejo</span> hospeda um monorepo com as configurações editáveis dos serviços. O <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Home Assistant</span> faz commits automáticos a cada hora, e o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Grafana</span> usa Git Sync bidirecional para os dashboards. Segredos e estado de execução ficam fora do Git. O objetivo é ter histórico e rollback cirúrgico de configuração, sem substituir os backups completos do restic.

## Segurança e Privacidade

O acesso remoto é feito por VPN em vez de abrir serviços diretamente na internet. Os containers rodam, sempre que possível, com o mesmo usuário não privilegiado do host, e as exceções ficam restritas a serviços que precisam de rede compartilhada ou acesso a dispositivos, como Home Assistant e Pi-hole.

Não publico aqui endereços, portas, domínios, caminhos internos, chaves ou qualquer outro detalhe de acesso do homelab. A ideia deste documento é registrar a arquitetura e as escolhas do projeto, não servir de manual de configuração.

## Futuro

- Melhorar o arr-family e a automação de mídia, incluindo a busca e organização de novos livros para a minha [[Projeto de Leitura de Livros|Leitura]].
- Trocar o hardware que hoje sofre com cargas de mídia em vídeo por algo mais capaz de rodar transcodificação e serviços mais pesados.
- Encontrar um bom substituto para o Calibre, tanto para gerenciar meus ebooks quanto para catalogar meus livros físicos. Veja mais em [[Projeto de Leitura de Livros|Leitura]]. Principalmente na parte de sincronismo com o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Kindle</span>.
- Continuar migrando os dispositivos wireless mais antigos e reduzir o trabalho de manter compatibilidade com ARMv6 e Raspberry Pi antigos.
- Explorar agentes e automações de IA rodando dentro do homelab, conectados ao meu fluxo de notas e tarefas, sem abrir mão do controle das minhas informações.

## Veja Também

- [[Equipamentos e Dispositivos]]
- [[Meus Projetos Open Source|Projetos Open Source]]
- [[Chezmoi]]
- [[Projeto de Leitura de Livros]]
