---
title: Erro fatal git upload-pack not our ref no Forgejo
created: 2026-10-09
updated: 2026-10-09
draft: false
tags:
  - ferramenta
  - computing
description: "Quando fui fazer um git pull ou git fetch, tive o seguinte erro:"
lang: pt-br
enableToc: true
aliases: []
---

# O Erro Que Eu Tive

Quando fui fazer um `git pull` ou `git fetch`, tive o seguinte erro:

```bash
git pull
fatal: git upload-pack: not our ref 0000000000000000000000000000000000000000
fatal: remote error: upload-pack: not our ref 0000000000000000000000000000000000000000
Forgejo: Failed to execute git command
```

Eu percebi que:
1. O meu laptop tava apontado para a branch `8d02b021` na *master*.
2. O Android tava apontado para 2 commits a frente de `8d02b021` *master*, além de arquivos alterados que nao foram commitados.
3. Entrei dentro do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Docker</span> <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Forgejo</span> e percebi que ele estava funcionado sem erros.

# O Que Eu Fiz Pra Ser Resolvido

## 1. Fiz O Commit Dos Arquivos No Android E Salvei O Hash Do Commit Gerado

Isso para que eu nao perca os dados.
Com isso entendi que a fonte da verdade oficial era o meu Android.

## Conversa Com <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">LLM</span> Para Ajudar a Entender O Erro

O problema foi resolvido corrigindo manualmente a referência [[git]] da branch `master` no repositório do Forgejo.
O commit não estava perdido: a referência que deveria apontar para ele é que estava inválida.

## 1. O Que Estava Errado

No Forgejo, cada branch é essencialmente uma referência que aponta para um commit.

Normalmente, o arquivo:

```
/data/git/repositories/obsidian/personal.git/refs/heads/master
```

contém um hash como:

```
8d02b021aa209cf433558751cc6279d04553aa3a
```

No seu caso, continha 40 zeros:

```
0000000000000000000000000000000000000000
```

Esse valor não identifica um commit válido. Por isso, o Forgejo conseguia listar a branch, mas falhava ao tentar enviar seus objetos durante o `git fetch`.

## 2. Como Diagnosticamos

Dentro do container do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Forgejo</span>:

| Comando                   | O que descobrimos                                       |
|---------------------------|---------------------------------------------------------|
| `git ls-remote origin`    | A branch `master` era anunciada com 40 zeros.           |
| `git show-ref`            | Confirmou que `master` era uma referência inválida.     |
| `git fsck --full`         | Reportou `invalid sha1 pointer` e `invalid HEAD`.       |
| `cat HEAD`                | Mostrou que o `HEAD` apontava para `refs/heads/master`. |
| `git cat-file -t 8d02...` | Confirmou que o commit correto já existia no servidor.  |

O erro de dubious ownership foi uma proteção adicional do Git contra repositórios pertencentes a outro usuário. Usamos `-c safe.directory=...` para autorizar a inspeção sem alterar a configuração global.

## 3. O Que Fizemos Para Corrigir

Primeiro, salvamos uma cópia do conteúdo da referência inválida:

```
cp refs/heads/master /tmp/master.ref.bak
```

Depois, substituímos os 40 zeros pelo hash do commit correto:

```
printf '%s\n' '8d02b021aa209cf433558751cc6279d04553aa3a' > refs/heads/master
```

Isso alterou o conteúdo de `refs/heads/master` para apontar novamente para um commit existente.

Por fim, validamos o repositório e executamos `git fetch` e `git pull` no computador.

## 5. O Que Pode Ter Causado Isso?

Não identificamos a causa original. Sabemos apenas que a referência ficou inválida enquanto o objeto do commit continuava armazenado no servidor.

As possibilidades incluem uma operação interrompida, uma ferramenta de sincronização ou alguma operação que tenha gravado incorretamente a referência. Não temos evidências suficientes para atribuir o problema a uma delas.

Como você usa o Forgejo para sincronizar o [[Obsidian]] entre computador e <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Android</span>, recomendo verificar se os dois commits adicionais do Android foram enviados. A correção de `master` não os incorporou automaticamente.
