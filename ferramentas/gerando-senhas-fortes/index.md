---
title: Gerando Senhas Fortes
created: 2025-05-07
updated: 2025-05-07
draft: false
tags:
  - ferramenta
description: Método diceware para gerar senhas fortes e armazenar no pass.
lang: pt-br
enableToc: true
aliases: []
---

## Por quê?

> O **método diceware** ==é o método mais seguro para criar senhas fáceis de lembrar e difíceis de hackear==.

## Gerando novas senhas

Use diceware [(site do Diceware)](https://diceware.dmuth.org/) para combinar novas senhas.

Para senhas realmente aleatórias, use pwgen [(site do pwgen)](https://pwgen.io/en/). Também está disponível no Linux com `sudo apt install pwgen` ou `sudo pacman -S pwgen`.

![[diceware-pwgen.png]]

## Armazenando senhas

É possível memorizar senhas fortes e longas; [veja aqui](https://xkcd.com/936/) com este xkcd.

Veja também pass [(site do pass)](https://www.passwordstore.org/) para armazenar senhas com segurança nos seus computadores pessoais, usando [[GPG|GPG]] para criptografá-las.

### Armazenamento público

Ao usar armazenamento público como proton-pass ou Bitwarden (uma empresa privada que pode perder suas senhas), sempre adicione uma nova palavra depois da senha armazenada.

Por exemplo, se em um novo site `www.example.com` a senha gerada pelo Bitwarden for `CageBobbleQuartersRoutingRebalance`, adicione uma palavra única que só você conhece, como `vidiots`, e não a salve no Bitwarden.

O bitwarden vai guardar `CageBobbleQuartersRoutingRebalance`, mas a senha real é `CageBobbleQuartersRoutingRebalanceVidiots`. Você vai repetir isso para todas as senhas.

## Veja também

- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Diceware pwgen e pass</span>
- [[Contato de Segurança com GPG]]
- [[Doações]]
- [[Algumas Conquistas Feitos e Lembranças Inesquecíveis|Algumas Conquistas, Feitos e Lembranças Inesquecíveis]]
