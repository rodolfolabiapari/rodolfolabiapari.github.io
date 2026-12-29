---
title: Artificial Intelligence
created: 2026-09-27
updated: 2026-09-27
draft: false
tags:
  - ensaio
description: Conceito de inteligência artificial, com links para machine learning, LLM e temas relacionados.
lang: pt-br
enableToc: true
aliases:
  - ensaios/inteligência-artificial
  - ensaios/ia
  - ensaios/ai
---

> Este é um documento referência para notas internas e estudos.

> [!info] Definicao de AI, <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Machine Learning</span> e <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Deep Learning</span>
> Segundo estudos no <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Google Cloud</span> para a certificacao de <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Professional Cloud Architect Certification</span>:
> - AI é uma disciplina da <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Ciência da Computação</span>
> - <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Machine Learning</span>: sistema que ensina um programa a reconhecer padroes sem codigo explicito
> - <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Deep Learning</span>: subgrupo de <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Machine Learning</span>
> - <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Generative AI</span>: subgrupo de <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Deep Learning</span>

![[pasted-image-20261223165835.jpg]]
## Hierarquia

```
Artificial Intelligence
  └── Machine Learning (subcampo que aprende padroes de dados)
       └── Deep Learning (usa redes neurais multicamada)
            ├── Generative AI (cria conteudo novo)
            └── LLM (modelos de linguagem, tipo especifico de GenAI)
```

## Abordagens

### AI Simbolica (Classica)

- Baseada em regras explicitas e logica
- Sistemas especialistas, arvores de decisao escritas a mao
- Limitada: nao escala com complexidade do mundo real

### AI Baseada em <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Machine Learning</span> (Moderna)

- O sistema aprende padroes a partir de dados
- Escala com mais dados e computacao
- Subdivide-se em <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Machine Learning</span>, <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">DL</span>, <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">GenAI</span>

## Tipos de AI por Capacidade

| Tipo                                                            | Descricao                              | Exemplo                                                                              |
|-----------------------------------------------------------------|----------------------------------------|--------------------------------------------------------------------------------------|
| **<span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">ANI</span> (Narrow AI)**         | Executa uma tarefa especifica          | <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">ChatGPT</span>, recomendacao Netflix, reconhecimento facial |
| **<span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">AGI</span> (General AI)**        | Inteligencia humana em qualquer tarefa | Nao existe ainda                                                                     |
| **<span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">ASI</span> (Superintelligence)** | Supera capacidade humana em tudo       | Hipotetico                                                                           |

Toda AI existente hoje é **<span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Artificial Narrow Inteligence</span>** (Narrow/Weak AI), inclusive os <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">LLMs</span> mais avancados.

## Aplicacoes

- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Visão Computacional</span> (classificacao de imagens, deteccao de objetos)
- Processamento de linguagem natural (traducao, sumarizacao, chatbot)
- Reconhecimento de fala
- Sistemas de recomendacao
- Veiculos autonomos
- Diagnosticos medicos

## AI no <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Google Cloud</span>

O <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">GCP</span> oferece uma gama completa de servicos de AI:

### ML Tradicional e Deep Learning

- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Google Gemini Enterprise Agent Platform</span>: plataforma unificada para treinar, deployar e gerenciar modelos
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">AutoML</span>: treino de modelos sem codigo
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">BigQuery ML</span>: criar modelos com SQL diretamente no BigQuery

### Generative AI

- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Generative AI Studio</span>: prototipar modelos generativos no console
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Model Garden</span>: catalogo de foundation models (Gemini, Claude, Llama, etc.)
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Vertex AI Agent Builder</span>: construir agentes com GenAI

### APIs Pre-treinadas

- Vision AI, Natural Language AI, Speech-to-Text, Translation AI, Video Intelligence AI

### Infraestrutura

- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">GPU</span>s (A100, H100, L4) e <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Cloud TPU</span>s para treino e inferencia
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Deep Learning VM Images</span>: VMs com drivers e frameworks pre-instalados

## Relacoes no Vault

Esta nota e o topo da hierarquia. A partir dela, a cadeia de conceitos se aprofunda em:
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Machine Learning</span> -> <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Deep Learning</span> -> <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Generative AI</span> / <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">LLM</span>
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Foundation Model</span> como base dos LLMs modernos
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Retrieval-Augmented Generation</span>: tecnica que melhora LLMs com dados externos
- <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">MCP Model Context Protocol</span>: padrao de conexao entre IAs e ferramentas
