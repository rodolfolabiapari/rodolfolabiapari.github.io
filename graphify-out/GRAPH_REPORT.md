# Graph Report - content  (2026-12-14)

## Corpus Check
- Corpus is ~25,844 words - fits in a single context window. You may not need a graph.

## Summary
- 235 nodes · 319 edges · 16 communities (14 shown, 2 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.7)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Ferramentas e desktop
- Homelab e leitura
- Início e mapa do jardim
- Viagens e idiomas
- Saúde, música e shows
- Ensaios e computação
- Carreira e formação
- Projetos open source
- Obsidian e workflow
- Formação e pesquisa
- Contato e perfis
- Projetos mantidos
- Neovim e plugins
- Senhas e criptografia
- RFCs
- rsync

## God Nodes (most connected - your core abstractions)
1. `Projeto Homelab` - 25 edges
2. `Conquistas, feitos e lembranças` - 18 edges
3. `Formação acadêmica em Ciência da Computação` - 13 edges
4. `Omarchy` - 13 edges
5. `Encontre-me` - 12 edges
6. `Pesquisas e Publicações Científicas` - 12 edges
7. `Obsidian - kanban, plugins e workflow` - 11 edges
8. `Ferramentas (índice)` - 10 edges
9. `Shows que já fui` - 10 edges
10. `Início (index)` - 10 edges

## Surprising Connections (you probably didn't know these)
- `homelab` --semantically_similar_to--> `Projeto Homelab`  [INFERRED] [semantically similar]
  projetos/Projetos Open Source.md → Now.md
- `Todo excesso esconde uma falta` --semantically_similar_to--> `O Extraordinário É o Ordinário`  [INFERRED] [semantically similar]
  ensaios/Excesso e Falta.md → Mapa do Jardim.md
- `FPGA` --semantically_similar_to--> `Raspberry Pi`  [INFERRED] [semantically similar]
  sobre/Formação Acadêmica.md → projetos/Projeto Homelab.md
- `Obsidian e a ontologia cedo e em excesso` --semantically_similar_to--> `ISO 8601 no Obsidian`  [INFERRED] [semantically similar]
  ensaios/Obsidian e Ontologia.md → ferramentas/ISO 8601.md
- `Projeto Homelab` --references--> `Raspberry Pi`  [EXTRACTED]
  Now.md → projetos/Projeto Homelab.md

## Hyperedges (group relationships)
- **Geradores de site estático do blog** — content_projetos_projetos_open_source_rodolfolabiapari_github_io, content_now_quartz, content_projetos_projetos_open_source_hugo, content_projetos_projetos_open_source_jekyll [EXTRACTED 1.00]
- **Busca e texto no terminal e no Neovim** — content_ferramentas_relembrar_glob, content_ferramentas_relembrar_regex, content_ferramentas_relembrar_rg, content_ferramentas_relembrar_uso_de_cat_com_rg_e_xargs, content_ferramentas_vim_vi_vim_e_neovim [EXTRACTED 1.00]
- **Carreira: trajetória, certificações e pesquisa** — content_carreira_index_carreira, content_sobre_encontre_me_experiencia_profissional, content_sobre_encontre_me_certificacoes, content_sobre_forma_ao_acad_mica_pesquisas [EXTRACTED 1.00]
- **Ecossistema de referência e estudo do Neovim** — content_ferramentas_vim_vi_vim_e_neovim, content_ferramentas_vim_guia_de_estudos_sobre_neovim, content_ferramentas_vim_kickstart_nvim_project [EXTRACTED 1.00]
- **Mapa de ensaios em produção** — content_ensaios_index_ensaios, content_ensaios_escravid_o_sobre_a_escravid_o, content_ensaios_excesso_e_falta_todo_excesso_esconde_uma_falta, content_mapa_do_jardim_ia_na_guerra_e_a_responsabilidade, content_ensaios_interface_homem_m_quina_por_que_os_apps_s_o_ruins_de_usar, content_mapa_do_jardim_o_extraordinario_e_o_ordinario, content_ensaios_obsidian_e_ontologia_obsidian_e_a_ontologia_cedo_e_em_excesso, content_ensaios_p_vs_np_p_np, content_ensaios_vhdl_vhdl_concorr_ncia_e_a_implementa_o_do_for [EXTRACTED 1.00]
- **Stack do Projeto Homelab** — content_now_projeto_homelab, content_ferramentas_chezmoi_ansible, content_projetos_projeto_homelab_raspberry_pi, content_projetos_projeto_homelab_home_assistant, content_projetos_projeto_homelab_forgejo, content_projetos_projeto_homelab_pihole, content_projetos_projeto_homelab_traefik, content_projetos_projeto_homelab_vaultwarden, content_projetos_projeto_homelab_grafana, content_projetos_projeto_homelab_victoria_metrics [EXTRACTED 1.00]
- **Ecossistema Obsidian: método, IA e padrões** — content_ferramentas_obsidian_obsidian_kanban_plugins_e_workflow, content_ferramentas_iso_8601_iso_8601_no_obsidian, content_ensaios_obsidian_e_ontologia_obsidian_e_a_ontologia_cedo_e_em_excesso, content_now_inteligencia_artificial [EXTRACTED 1.00]
- **Índice Sobre e páginas pessoais** — content_sobre_index_sobre, content_sobre_encontre_me_encontre_me, content_sobre_forma_ao_acad_mica_formacao_academica, content_sobre_idiomas_idiomas, content_sobre_conquistas_e_lembrancas_conquistas [EXTRACTED 1.00]
- **Ambiente desktop, dotfiles e tmux** — content_index_omarchy, content_ferramentas_stow_dotfiles, content_ferramentas_tmux [INFERRED 0.75]
- **Infraestrutura automatizada com Ansible** — content_projetos_projetos_open_source_ansible_arch, content_projetos_projetos_open_source_homelab, content_projetos_projetos_open_source_ansible_install_packages [INFERRED 0.75]
- **Templates em LaTeX** — content_projetos_projetos_open_source_modelo_lista_exercicios, content_projetos_projetos_open_source_template_minimal_slide [INFERRED 0.75]
- **Saúde pessoal e hábitos de bem-estar** — content_sobre_tricotilomania_tricotilomania, content_sobre_hipoglic_mico_hipoglicemia, content_sobre_shows_shows, content_projetos_leitura_projeto_leitura [INFERRED 0.85]
- **Navegação do jardim (index, Mapa do Jardim, Now)** — content_index_inicio, content_mapa_do_jardim_mapa_do_jardim, content_now_now [EXTRACTED 1.00]
- **Notas em produção mapeadas** — content_mapa_do_jardim_escravidao, content_mapa_do_jardim_ia_na_guerra_e_a_responsabilidade, content_mapa_do_jardim_p_vs_np, content_mapa_do_jardim_interface_homem_maquina, content_mapa_do_jardim_obsidian_e_ontologia, content_mapa_do_jardim_o_extraordinario_e_o_ordinario, content_mapa_do_jardim_excesso_e_falta [EXTRACTED 1.00]

## Communities (16 total, 2 thin omitted)

### Community 0 - "Ferramentas e desktop"
Cohesion: 0.12
Nodes (30): brew (Homebrew), Git - mv, stash, rebase, difftool e conflitos, git difftool, git rebase, git stash, GPG (GnuPG), Confiança de chaves GPG, Hugo (+22 more)

### Community 1 - "Homelab e leitura"
Cohesion: 0.08
Nodes (28): Ansible, Chezmoi, Por que parei de usar Chezmoi (ADR), GNU Stow, FPGA, Zigbee, Projeto Homelab, Projetos (+20 more)

### Community 2 - "Início e mapa do jardim"
Cohesion: 0.10
Nodes (26): Dessensibilização e responsabilidade em sistemas autônomos, Catppuccin, Tokyo Night, IA como acelerador, não substituto, OpenCode, Caderno público, Encontre-me (Contato), Início (index) (+18 more)

### Community 3 - "Viagens e idiomas"
Cohesion: 0.08
Nodes (25): Vulcão Acatenango e Fuego, Conquistas, feitos e lembranças, Curaçau, Cusco, DakhaBrakha, Isla de Flores, Lago Titicaca, Machu Picchu (+17 more)

### Community 4 - "Saúde, música e shows"
Cohesion: 0.10
Nodes (20): Diabetes, Glicose (limiar de 70 mg/dL), Hipoglicemia, Escola de Música Santa Cecília, Experiência Profissional (Prefeitura Municipal de Cláudio), Flauta transversal, Música, Leitura de partitura (+12 more)

### Community 5 - "Ensaios e computação"
Cohesion: 0.15
Nodes (17): Eusébio de Queirós, Sobre a escravidão, Todo excesso esconde uma falta, Ensaios, Interface Homem-Máquina (IHC), Por que os apps são ruins de usar, Classes P e NP, Clay Millennium Prize (+9 more)

### Community 6 - "Carreira e formação"
Cohesion: 0.18
Nodes (16): AWS Certifications, Google Cloud Certifications, Linguagens de Descrição de Hardware (IFMG), LinuxPlace, LV Networks, Carreira, Formação Acadêmica, FPGA (+8 more)

### Community 7 - "Projetos open source"
Cohesion: 0.14
Nodes (15): 3des, CNN-Face_Detector, Critério de manutenção de projetos, dissertacao-mestrado, FPGA-display-mtl, Generalized-Assignment-Problem, GitHub, Meus projetos open source (+7 more)

### Community 8 - "Obsidian e workflow"
Cohesion: 0.20
Nodes (11): Obsidian e a ontologia cedo e em excesso, Ontologia de notas cedo e em excesso, ISO 8601 no Obsidian, RFCs, Backup das notas com git e Forgejo, Fronteira privado/público por pasta, Integração de IA no vault Obsidian, Kanban no Obsidian (+3 more)

### Community 9 - "Formação e pesquisa"
Cohesion: 0.27
Nodes (11): Raspberry Pi, CNPq, Experiência Profissional (página), Formação acadêmica em Ciência da Computação, FPGA, Bacharelado em Ciência da Computação, Instituto Federal de Educação, Ciência e Tecnologia de Minas Gerais (IFMG), Mestrado em Ciência da Computação (+3 more)

### Community 10 - "Contato e perfis"
Cohesion: 0.20
Nodes (11): Chave GPG de Rodolfo Labiapari (E240754FEDFB405556D82A173A0990FAE12D319E), Contato via Criptografia GPG, Página gpg, Bitcoin, Doações, Médicos Sem Fronteiras, Encontre-me, Last.fm (+3 more)

### Community 11 - "Projetos mantidos"
Cohesion: 0.24
Nodes (10): ansible-arch, ansible-install-packages, biblioteca, dotfiles, homelab, Hugo, Jekyll, Projetos mantidos (+2 more)

### Community 12 - "Neovim e plugins"
Cohesion: 0.33
Nodes (7): Guia de Estudos sobre Neovim, Kickstart.nvim Project, Neovim, Vi Vim e Neovim (Referência rápida), Guia de Git, Símbolo % no Fugitive, vim-fugitive - comandos úteis

### Community 13 - "Senhas e criptografia"
Cohesion: 0.40
Nodes (6): Bitwarden, Método Diceware, Gerando senhas fortes, GPG, pass, pwgen

## Knowledge Gaps
- **125 isolated node(s):** `git difftool`, `Confiança de chaves GPG`, `Hugo PaperMod`, `Hyprland`, `Quickshell` (+120 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 132 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Projeto Homelab` connect `Homelab e leitura` to `Início e mapa do jardim`, `Carreira e formação`, `Projetos open source`, `Formação e pesquisa`, `Contato e perfis`, `Projetos mantidos`?**
  _High betweenness centrality (0.502) - this node is a cross-community bridge._
- **Why does `Encontre-me` connect `Contato e perfis` to `Homelab e leitura`, `Viagens e idiomas`, `Carreira e formação`?**
  _High betweenness centrality (0.203) - this node is a cross-community bridge._
- **Why does `Omarchy` connect `Ferramentas e desktop` to `Homelab e leitura`, `Início e mapa do jardim`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **What connects `git difftool`, `Confiança de chaves GPG`, `Hugo PaperMod` to the rest of the system?**
  _125 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Ferramentas e desktop` be split into smaller, more focused modules?**
  _Cohesion score 0.12413793103448276 - nodes in this community are weakly interconnected._
- **Should `Homelab e leitura` be split into smaller, more focused modules?**
  _Cohesion score 0.082010582010582 - nodes in this community are weakly interconnected._
- **Should `Início e mapa do jardim` be split into smaller, more focused modules?**
  _Cohesion score 0.09846153846153846 - nodes in this community are weakly interconnected._