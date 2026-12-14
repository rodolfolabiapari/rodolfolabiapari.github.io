# Graph Report - content  (2026-12-14)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 563 nodes · 696 edges · 26 communities (24 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a5b4943`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Projeto Homelab
- Conquistas, feitos e lembranças
- Omarchy
- Projetos mantidos
- Mapa do Jardim
- Encontre-me.md
- Now.md
- index.md
- Formação acadêmica em Ciência da Computação
- Jardim.base
- Projeto Homelab.md
- Seções
- Gerando senhas fortes
- RFCs legais
- rsync
- Guia de Estudos sobre Neovim.md
- Experiência Profissional.md
- Obsidian.md
- Omarchy.md
- Quartz.md
- git.md
- Guia rápido do gpg
- Shows.md
- Vi Vim e Neovim.md
- Mapa do Jardim.md
- Tricotilomania.md

## God Nodes (most connected - your core abstractions)
1. `Projeto Homelab` - 24 edges
2. `Conquistas, feitos e lembranças` - 17 edges
3. `Omarchy` - 12 edges
4. `Mapa do Jardim` - 12 edges
5. `Formação acadêmica em Ciência da Computação` - 12 edges
6. `Encontre-me` - 11 edges
7. `Obsidian - kanban, plugins e workflow` - 11 edges
8. `Pesquisas e Publicações Científicas` - 11 edges
9. `Shows que já fui` - 10 edges
10. `Início (index)` - 10 edges

## Surprising Connections (you probably didn't know these)
- `homelab` --semantically_similar_to--> `Projeto Homelab`  [INFERRED] [semantically similar]
  projetos/Projetos Open Source.md → Now.md
- `Obsidian e a ontologia cedo e em excesso` --semantically_similar_to--> `ISO 8601 no Obsidian`  [INFERRED] [semantically similar]
  ensaios/index.md → ferramentas/ISO 8601.md
- `FPGA` --semantically_similar_to--> `Raspberry Pi`  [INFERRED] [semantically similar]
  sobre/Formação Acadêmica.md → projetos/Projeto Homelab.md
- `Quartz` --conceptually_related_to--> `Omarchy`  [INFERRED]
  Now.md → index.md
- `Projeto Homelab` --references--> `Raspberry Pi`  [EXTRACTED]
  Now.md → projetos/Projeto Homelab.md

## Hyperedges (group relationships)
- **Geradores de site estático do blog** — repo::content_projetos_projetos_open_source_rodolfolabiapari_github_io, repo::content_now_quartz, repo::content_projetos_projetos_open_source_hugo, repo::content_projetos_projetos_open_source_jekyll [EXTRACTED 1.00]
- **Busca e texto no terminal e no Neovim** — repo::content_ferramentas_relembrar_glob, repo::content_ferramentas_relembrar_regex, repo::content_ferramentas_relembrar_rg, repo::content_ferramentas_relembrar_uso_de_cat_com_rg_e_xargs, repo::content_ferramentas_vim_vi_vim_e_neovim [EXTRACTED 1.00]
- **Ecossistema de referência e estudo do Neovim** — repo::content_ferramentas_vim_vi_vim_e_neovim, repo::content_ferramentas_vim_guia_de_estudos_sobre_neovim, repo::content_ferramentas_vim_kickstart_nvim_project [EXTRACTED 1.00]
- **Essays in Production Index** — repo::content_ensaios_index_ensaios, repo::content_ensaios_index_escravidao, repo::content_ensaios_index_ia_na_guerra_e_a_responsabilidade, repo::content_ensaios_index_p_vs_np, repo::content_ensaios_index_interface_homem_maquina, repo::content_ensaios_index_obsidian_e_ontologia, repo::content_ensaios_index_o_extraordinario_e_o_ordinario, repo::content_ensaios_index_excesso_e_falta [EXTRACTED 1.00]
- **Stack do Projeto Homelab** — repo::content_now_projeto_homelab, repo::content_ferramentas_chezmoi_ansible, repo::content_projetos_projeto_homelab_raspberry_pi, repo::content_projetos_projeto_homelab_home_assistant, repo::content_projetos_projeto_homelab_forgejo, repo::content_projetos_projeto_homelab_pihole, repo::content_projetos_projeto_homelab_traefik, repo::content_projetos_projeto_homelab_vaultwarden, repo::content_projetos_projeto_homelab_grafana, repo::content_projetos_projeto_homelab_victoria_metrics [EXTRACTED 1.00]
- **Jardim.base Section Views** — repo::content_sobre_index_jardim_base [EXTRACTED 1.00]
- **Navegação do jardim (index, Mapa do Jardim, Now)** — repo::content_index_inicio, repo::content_mapa_do_jardim_mapa_do_jardim, repo::content_now_now [EXTRACTED 1.00]
- **Notas em produção do jardim** — repo::content_mapa_do_jardim_mapa_do_jardim, repo::content_mapa_do_jardim_escravidao, repo::content_ensaios_index_ia_na_guerra_e_a_responsabilidade, repo::content_mapa_do_jardim_p_vs_np, repo::content_mapa_do_jardim_interface_homem_maquina, repo::content_mapa_do_jardim_obsidian_e_ontologia, repo::content_ensaios_index_o_extraordinario_e_o_ordinario, repo::content_mapa_do_jardim_excesso_e_falta [EXTRACTED 1.00]
- **Ecossistema Obsidian: método, IA e padrões** — repo::content_ferramentas_obsidian_obsidian_kanban_plugins_e_workflow, repo::content_ferramentas_iso_8601_iso_8601_no_obsidian, repo::content_ensaios_index_obsidian_e_ontologia, repo::content_now_inteligencia_artificial [EXTRACTED 1.00]
- **Academic and Professional Profile** — repo::content_sobre_index_rodolfo_labiapari_mansur_guimaraes, repo::content_sobre_index_ufop, repo::content_sobre_index_cnpq, repo::content_sobre_index_fpga, repo::content_sobre_index_devops, repo::content_sobre_index_kubernetes, repo::content_sobre_index_gitops [EXTRACTED 1.00]
- **Ambiente desktop, dotfiles e tmux** — repo::content_index_omarchy, repo::content_ferramentas_stow_dotfiles, repo::content_ferramentas_tmux [INFERRED 0.75]
- **Infraestrutura automatizada com Ansible** — repo::content_projetos_projetos_open_source_ansible_arch, repo::content_projetos_projetos_open_source_homelab, repo::content_projetos_projetos_open_source_ansible_install_packages [INFERRED 0.75]
- **Templates em LaTeX** — repo::content_projetos_projetos_open_source_modelo_lista_exercicios, repo::content_projetos_projetos_open_source_template_minimal_slide [INFERRED 0.75]
- **Saúde pessoal e hábitos de bem-estar** — repo::content_sobre_tricotilomania_tricotilomania, repo::content_sobre_hipoglic_mico_hipoglicemia, repo::content_sobre_shows_shows, repo::content_projetos_leitura_projeto_leitura [INFERRED 0.85]

## Communities (26 total, 2 thin omitted)

### Community 0 - "Projeto Homelab"
Cohesion: 0.06
Nodes (40): Ansible, Chezmoi, Por que parei de usar Chezmoi (ADR), GNU Stow, FPGA, Zigbee, Projeto Homelab, Os Miseráveis (+32 more)

### Community 1 - "Conquistas, feitos e lembranças"
Cohesion: 0.06
Nodes (35): Vulcão Acatenango e Fuego, Conquistas, feitos e lembranças, Curaçau, Cusco, DakhaBrakha, Isla de Flores, Lago Titicaca, Machu Picchu (+27 more)

### Community 2 - "Omarchy"
Cohesion: 0.13
Nodes (25): brew (Homebrew), Git - mv, stash, rebase, difftool e conflitos, git difftool, git rebase, git stash, GPG (GnuPG), Confiança de chaves GPG, macOS (+17 more)

### Community 3 - "Projetos mantidos"
Cohesion: 0.09
Nodes (25): 3des, ansible-arch, ansible-install-packages, biblioteca, CNN-Face_Detector, Critério de manutenção de projetos, dissertacao-mestrado, dotfiles (+17 more)

### Community 4 - "Mapa do Jardim"
Cohesion: 0.05
Nodes (49): Eusébio de Queirós, Dessensibilização e responsabilidade em sistemas autônomos, Ensaios, Sobre a escravidão, Todo excesso esconde uma falta, Filosofia e Conceitos, IA na guerra e a responsabilidade, Por que os apps são ruins de usar (+41 more)

### Community 5 - "Encontre-me.md"
Cohesion: 0.18
Nodes (9): Contato de segurança e validações, Veja também, Idiomas, Jogos, Livros, Música, Redes sociais, Tecnologia (+1 more)

### Community 6 - "Now.md"
Cohesion: 0.20
Nodes (6): Estudos, Leitura e vida, Projetos, Trabalho, Descobertas interessantes, Meu desenvolvimento em idiomas

### Community 7 - "index.md"
Cohesion: 0.25
Nodes (5): Perguntas, Comece por aqui, Destaques, Navegar, Sobre mim

### Community 8 - "Formação acadêmica em Ciência da Computação"
Cohesion: 0.08
Nodes (36): AWS Certifications, Google Cloud Certifications, Linguagens de Descrição de Hardware (IFMG), LinuxPlace, LV Networks, FPGA, Laboratório iMobilis, FPGA como Acelerador em RISC-V Massivamente Paralelo (+28 more)

### Community 9 - "Jardim.base"
Cohesion: 0.11
Nodes (20): Carreira, Trajetória e pesquisa, Ferramentas, Neovim, Relembrar, Guia de Estudos sobre Neovim, Kickstart.nvim Project, Vi Vim e Neovim (Referência rápida) (+12 more)

### Community 10 - "Projeto Homelab.md"
Cohesion: 0.25
Nodes (6): Perguntas, Arquitetura geral, Decisão de arquitetura (ADR)[^1] - #adr, Futuro, Introdução, Veja também

### Community 11 - "Seções"
Cohesion: 0.33
Nodes (6): Carreira, Ensaios, Ferramentas, Projetos, Seções, Sobre

### Community 12 - "Gerando senhas fortes"
Cohesion: 0.40
Nodes (6): Bitwarden, Método Diceware, Gerando senhas fortes, GPG, pass, pwgen

### Community 15 - "Guia de Estudos sobre Neovim.md"
Cohesion: 0.07
Nodes (28): Busca e replace, Estrutura do projeto, Exercício prático, Exercício prático, Exercício prático, Fase 0 - fundação: conheça seu ambiente, Fase 1 - locomoção e edição de texto, Fase 2 - Git dentro do Neovim (+20 more)

### Community 16 - "Experiência Profissional.md"
Cohesion: 0.18
Nodes (10): Veja também, Laboratório iMobilis - UFOP, LinuxPlace, LV Networks, Prefeitura Municipal de Cláudio, Teia Virtual, Contexto, Publicações (+2 more)

### Community 17 - "Obsidian.md"
Cohesion: 0.07
Nodes (24): Veja também, Backup das notas, Biblioteca de livros, Integração com [[Inteligência Artificial|inteligência artificial]], Integração com [[Vi Vim e Neovim|Neovim]], Kanban, Plugins essenciais, Veja também (+16 more)

### Community 18 - "Omarchy.md"
Cohesion: 0.12
Nodes (15): Motivador, O que utilizo agora, O que é, Por que parei de usar atualmente #adr, Casa conectada, internet das coisas #iot, Dispositivos de processamento, Itens que uso no meu dia a dia, Veja também (+7 more)

### Community 19 - "Quartz.md"
Cohesion: 0.08
Nodes (20): Perguntas, Aplicando temas, Executando o servidor local, Instalação, Trocando de tema, Veja também, Filosofia, Meu uso (+12 more)

### Community 20 - "git.md"
Cohesion: 0.07
Nodes (24): Abortar se necessário, Dica: stash antes de merge/rebase, Durante um rebase/merge conflituoso, Ferramentas visuais, `git difftool`, `git mv`, `git rebase`, `git stash` (+16 more)

### Community 21 - "Guia rápido do gpg"
Cohesion: 0.11
Nodes (16): Armazenamento público, Armazenando senhas, Gerando novas senhas, Por quê?, Veja também, Criar ou verificar assinatura, Criptografia, Descriptografia (+8 more)

### Community 22 - "Shows.md"
Cohesion: 0.05
Nodes (42): Apresentação da banda ucraniana DakhaBrakha no Teatro de Ouro Preto, Chile (outubro de 2022), Curaçau (2024), Cusco e Puno - Peru (outubro de 2024), Cusco gastronômico, Foto com todos os integrantes do Sepultura (formação de 2015), Fraturei meu braço fazendo corrida na rua (2023), Guatemala (janeiro de 2026) (+34 more)

### Community 23 - "Vi Vim e Neovim.md"
Cohesion: 0.05
Nodes (43): Glob com diretórios, Padrões básicos, Uso com ls e rm, Uso com rg, Veja também, Conjuntos e classes, Diferenças: Vim regex vs Rust regex, Exemplos para Neovim (+35 more)

### Community 25 - "Mapa do Jardim.md"
Cohesion: 0.15
Nodes (7): Perguntas, Perguntas, Perguntas, Perguntas, Perguntas, Em produção, Seções

### Community 26 - "Tricotilomania.md"
Cohesion: 0.20
Nodes (8): O que é hipoglicemia?, Prevenção, Principais causas, Sintomas mais comuns, Consequências, O que é tricotilomania?, Principais características, Tratamento

## Knowledge Gaps
- **372 isolated node(s):** `3des`, `biblioteca`, `CNN-Face_Detector`, `dissertacao-mestrado`, `FPGA-display-mtl` (+367 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 380 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Projeto Homelab` connect `Projeto Homelab` to `Formação acadêmica em Ciência da Computação`, `Jardim.base`, `Projetos mantidos`, `Mapa do Jardim`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Why does `Início (index)` connect `Mapa do Jardim` to `Projeto Homelab`, `Omarchy`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `Omarchy` connect `Omarchy` to `Projeto Homelab`, `Mapa do Jardim`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Mapa do Jardim` (e.g. with `Caderno público` and `Início (index)`) actually correct?**
  _`Mapa do Jardim` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `3des`, `biblioteca`, `CNN-Face_Detector` to the rest of the system?**
  _372 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Projeto Homelab` be split into smaller, more focused modules?**
  _Cohesion score 0.057692307692307696 - nodes in this community are weakly interconnected._
- **Should `Conquistas, feitos e lembranças` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._