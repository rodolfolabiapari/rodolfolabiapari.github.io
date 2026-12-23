---
title: Obsidian e a Ontologia
created: 2026-09-25
updated: 2026-12-17
draft: false
tags:
  - ensaio
description: Reflexão sobre excesso de estrutura, métodos de organização e a ontologia prematura no Obsidian.
lang: pt-br
enableToc: true
aliases:
  - ensaios/obsidian-e-a-ontologia-prematura
  - ensaios/obsidian-e-overengineering
  - ensaios/obsidian-e-ontologia
---

## Introdução

Todo tutorial sobre [[Obsidian]] repete a mesma recomendação: não comece com 300 plugins, não tente montar o sistema perfeito antes de ter notas. O aviso existe por um motivo. Quem começa a organizar notas digitais logo se sente perdido em como continuar, mesmo com 3, 10, 50 ou 150 notas.

Eu vivi esse problema de excesso de abstração. Comecei com notas aleatórias, testei plugins demais e tentei aplicar métodos de organização que ainda não entendia. No fim, me perdi.

Neste texto uso "ontologia" no sentido de estrutura do vault: o conjunto de pastas, notas, tipos, tags e relações que define o que existe ali. Veja mais em <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Ontologia</span>. O problema é que essa estrutura costuma ser decidida cedo demais, antes de saber que tipo de nota você realmente escreve.

> [!seealso] Já ouviu falar do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">NVIDIA</span> Auto Ontology 
> Veja também essa ferramenta de [[Artificial Intelligence|IA]] chamada [NVIDIA Auto Ontology](https://github.com/NVIDIA/auto-ontology) que ajuda a buscar informações de documentos e bases de dados com confiabilidade. 

## Um Pouco da Minha Jornada

### Johnny Decimal

O primeiro método que tentei foi o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Johnny Decimal Method</span>. A ideia era organizar tudo em grupos numerados por domínio:

```text
00-Inbox
10-Life
20-Work
30-Knowledge
40-Interests
50-Content
80-System
90-Archive
```

Cada número representa um grupo lógico de informação. Dentro de `10-Life`, por exemplo, ficariam os assuntos da vida fora do trabalho:

```text
10-Health
11-Finance
12-Home
13-Relationships
```

Parece simples no papel, mas não consegui manter. Os números viravam uma decisão a mais a cada nota nova.

### Modelo Kepano

Depois encontrei o blog pessoal do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Kepano</span> e o texto [How I use Obsidian](https://stephango.com/vault). Foi o primeiro passo para eu não me perder de vez. Ele disponibilizou um modelo baseado no uso real dele, com templates prontos e uma visão prática de como enxerga o Obsidian funcionando.

### PARA Method

Daí descobri os livros do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Tiago Forte</span>, nos quais ele descreve o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">PARA Method</span>.

Não consegui manter bem por causa da manutenção de arquivos em pastas. Mover arquivos semanalmente é trabalhoso para mim, porque eu quero simplesmente escrever. Abaixo está uma das minhas reflexões sobre essa dor:

PARA Method

Foi quando percebi que talvez existisse outro caminho.

### Zettelkasten

Conheci então o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Zettelkasten</span>. Fiquei desanimado porque ele não serve para a maior parte das minhas notas, que são sobre eventos e objetos físicos. O método foi pensado para ideias atômicas, e a minha vida não é feita só de ideias atômicas.

No fim, nenhum método resolveu sozinho. Decidi refatorar o vault inteiro e ficar com o que deu mais certo na prática.

### Refatorando meu vault para um modelo próprio

Percebi que tentar aplicar o Zettelkasten em um vault que tem 90% de notas sobre coisas não ia funcionar, porque ele não foi feito para isso. Um pedaço do vault deveria ser para ideias e pensamentos; não o todo.

O resto continuou com uma estrutura inspirada no PARA, usando as categorias dos templates para direcionar cada nota para a pasta correta. No fim, meu sistema virou um pouco de cada coisa.

| Método                   | Ideia central                                | O que ficou                                     | Por que não ficou sozinho                          |
| ------------------------ | -------------------------------------------- | ----------------------------------------------- | -------------------------------------------------- |
| <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Johnny Decimal Method</span> | pastas numeradas por domínio                 | a ideia de grupos claros                        | números demais para decidir em cada nota            |
| Modelo Kepano            | templates e estrutura simples baseada no uso | o uso de templates como ponto de partida        | ainda precisava de adaptação para o meu jeito       |
| <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">PARA Method</span>          | separar projeto, área, recurso e arquivo      | as pastas de alto nível como referência         | movimentação manual de arquivos toda semana         |
| <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Zettelkasten</span>         | notas atômicas e conectadas                  | o hábito de linkar ideias e conceitos           | não cobre a maior parte das notas de coisas         |

## O modelo que ficou

Hoje meu vault funciona como um híbrido, com regras simples o suficiente para eu não pensar nelas a cada nota:

- **Pastas de alto nível como fronteira:** as pastas dizem se a nota é um projeto, uma área, uma referência, um registro de tempo, um arquivo morto ou algo pessoal. Elas também são a fronteira entre o que é público e o que é privado.
- **Captura rápida no Inbox:** qualquer ideia ou link entra sem estrutura. A classificação vem depois, na triagem, e não na hora de escrever.
- **Templates e categorias decidem o destino:** os campos `type` e `categories` fazem o roteamento da nota para a pasta correta, então eu não fico movendo arquivos manualmente.
- **Zettelkasten para ideias:** conceitos e pensamentos são notas mais atômicas, conectadas por links e embeds. O resto do vault não tenta ser zettelkasten.
- **Links como estrutura real:** a organização principal acontece pelas conexões entre notas, pelos links e pelos embeds, não por uma árvore de pastas perfeita.

## O que aprendi

- Comece com o mínimo: captura, uma forma de triar e os templates essenciais. Estrutura demais no início só atrapalha.
- Não escolha um método inteiro de uma vez. Pegue emprestado o que resolve o seu problema de agora.
- A ontologia do vault deve emergir do uso. Observar como você escreve por um tempo é mais útil do que adivinhar a estrutura final.
- O excesso faz mal: plugins demais, tags demais, refatorações demais. A melhor estrutura é a que você consegue manter sem parar de escrever.
- Minha base de conhecimento completa é concentrada no meu vault. Informações e direcionamentos do [[Projeto Homelab]] por exemplo são todas concentradas primeiro em arquivos de projetos com descrições, modelando o que eu quero e vejo de futuro, para depois implementar (muitas vezes com a ajuda da [[Artificial Intelligence|IA]]).

## Conclusão

Meu sistema perfeito é uma mentira. Recomendar um método único também não resolve o problema, porque cada vault tem necessidades diferentes. A ontologia do vault será sempre uma armadilha no início, já que passamos por tópicos como estrutura, taxonomia, pastas, tags, plugins e agora a [[Artificial Intelligence|IA]]. Em termos de [[Obsidian]], aprendi que o excesso faz mal.

## Veja também

- [[Aprendizado de Novos Idiomas]]
- [[Conventional Commits]]
- [[ASD-STE100 Manual de Aviação|ASD-STE100]]
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Extended Date Time Format Specification</span>
- [[Meu Zettelkasten e a Computação]]
