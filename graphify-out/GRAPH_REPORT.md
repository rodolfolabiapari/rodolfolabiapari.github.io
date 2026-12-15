# Graph Report - content  (2026-12-15)

## Corpus Check
- Corpus is ~25,173 words - fits in a single context window. You may not need a graph.

## Summary
- 444 nodes · 679 edges · 28 communities (27 shown, 1 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 87 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Musica e shows
- Homelab e infraestrutura
- Viagens e conquistas
- Projetos open source e codigo
- Seguranca, GPG e contato
- Carreira em nuvem
- Indice e visao geral
- Pesquisa academica
- Complexidade e criptografia
- Certificacoes
- Leitura e vida pessoal
- Obsidian e plugins
- Agora e rotina
- Neovim
- Ensaios de cotidiano
- IA na guerra
- Interface homem-maquina
- macOS e dotfiles
- Git
- Ensaios em producao
- Omarchy e desktop
- Escravidao
- Senhas
- Quartz e publicacao
- RFCs e ISO 8601
- Regex e glob
- Obsidian e ontologia
- rsync

## God Nodes (most connected - your core abstractions)
1. `Shows que já fui` - 41 edges
2. `Conquistas, feitos e lembranças` - 31 edges
3. `Projeto Homelab` - 29 edges
4. `Neovim - guia de estudos` - 18 edges
5. `Omarchy` - 17 edges
6. `Encontre-me` - 17 edges
7. `Formação acadêmica em Ciência da Computação` - 16 edges
8. `Git - mv, stash, rebase, difftool e conflitos` - 15 edges
9. `Obsidian` - 14 edges
10. `Vi, vim e Neovim - minha referência rápida` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Chezmoi` --semantically_similar_to--> `GNU Stow - gerenciamento de dotfiles`  [INFERRED] [semantically similar]
  ferramentas/Chezmoi.md → ferramentas/Stow Dotfiles.md
- `Hugo` --semantically_similar_to--> `Quartz`  [INFERRED] [semantically similar]
  ferramentas/Hugo.md → ferramentas/Quartz.md
- `Encontre-me` --references--> `Projeto de leitura de livros`  [EXTRACTED]
  sobre/Encontre-me.md → projetos/Leitura.md
- `Encontre-me` --references--> `Projeto Homelab`  [EXTRACTED]
  sobre/Encontre-me.md → projetos/Projeto Homelab.md
- `Gaia Maria Ghanima Labiapari Mansur Rodrigues` --references--> `Projeto de leitura de livros`  [EXTRACTED]
  sobre/Mascota Gaia.md → projetos/Leitura.md

## Hyperedges (group relationships)
- **Notas em produção do jardim** — content_mapa_do_jardim_mapa_do_jardim, content_mapa_do_jardim_escravidao, content_mapa_do_jardim_ia_na_guerra_e_a_responsabilidade, content_mapa_do_jardim_p_vs_np, content_mapa_do_jardim_interface_homem_maquina, content_mapa_do_jardim_obsidian_e_ontologia, content_mapa_do_jardim_o_extraordinario_e_o_ordinario, content_mapa_do_jardim_excesso_e_falta [EXTRACTED 1.00]
- **Infraestrutura automatizada com Ansible** — content_projetos_projetos_open_source_ansible_arch, content_projetos_projetos_open_source_homelab, content_projetos_projetos_open_source_ansible_install_packages [INFERRED 0.75]
- **Geradores de site estático do blog** — content_projetos_projetos_open_source_rodolfolabiapari_github_io, content_projetos_projetos_open_source_quartz, content_projetos_projetos_open_source_hugo, content_projetos_projetos_open_source_jekyll [EXTRACTED 1.00]
- **Templates em LaTeX** — content_projetos_projetos_open_source_modelo_lista_exercicios, content_projetos_projetos_open_source_template_minimal_slide [INFERRED 0.75]
- **Ferramentas de gestão de dotfiles** — content_ferramentas_chezmoi, content_ferramentas_stow_dotfiles, content_ferramentas_stow_dotfiles_gnu_stow, content_ferramentas_omarchy, content_ferramentas_git [INFERRED 0.85]
- **Ecossistema de plugins do Neovim** — content_ferramentas_vim_guia_de_estudos_sobre_neovim, content_ferramentas_vim_vi_vim_e_neovim, content_ferramentas_vim_vim_fugitive, content_ferramentas_obsidian_obsidian_nvim, content_ferramentas_vim_guia_de_estudos_sobre_neovim_render_markdown_nvim, content_ferramentas_vim_guia_de_estudos_sobre_neovim_gitsigns, content_ferramentas_vim_guia_de_estudos_sobre_neovim_telescope, content_ferramentas_vim_guia_de_estudos_sobre_neovim_treesj, content_ferramentas_vim_guia_de_estudos_sobre_neovim_snacks_nvim [INFERRED 0.85]
- **Stack de blog estático** — content_ferramentas_hugo, content_ferramentas_quartz, content_ferramentas_catppuccin, content_ferramentas_quartz_quartz_themes_catppuccin, content_ferramentas_quartz_github_pages [INFERRED 0.85]
- **Homelab Core Stack** — content_projetos_projeto_homelab_ansible, content_projetos_projeto_homelab_docker, content_projetos_projeto_homelab_raspberry_pi, content_projetos_projeto_homelab_forgejo, content_projetos_projeto_homelab_pihole, content_projetos_projeto_homelab_traefik, content_projetos_projeto_homelab_tailscale, content_projetos_projeto_homelab_vaultwarden, content_projetos_projeto_homelab_grafana, content_projetos_projeto_homelab_victoria_metrics, content_projetos_projeto_homelab_home_assistant [INFERRED 0.85]
- **Homelab Architecture Decisions** — content_projetos_projeto_homelab_ansible, content_projetos_projeto_homelab_kubernetes, content_projetos_projeto_homelab_docker_swarm, content_projetos_projeto_homelab_raspberry_pi, content_projetos_projeto_homelab_filosofia_simples [INFERRED 0.85]
- **Catálogo de Leitura** — content_projetos_leitura, content_projetos_leitura_paginometro, content_projetos_leitura_os_miseraveis, content_projetos_leitura_colecao_para_ler [INFERRED 0.85]
- **Ensaios em produção do jardim** — content_ensaios_escravidão, content_ensaios_excesso_e_falta, content_ensaios_ia_na_guerra_e_a_responsabilidade, content_ensaios_interface_homem_máquina, content_ensaios_o_extraordinário_é_o_ordinário, content_ensaios_obsidian_e_ontologia, content_ensaios_p_vs_np [INFERRED 0.85]
- **Certificações de cloud (AWS e GCP)** — content_carreira_certificações_amazon_web_services_aws, content_carreira_certificações_google_cloud_gcp, content_carreira_certificações_aws_certified_cloud_practitioner, content_carreira_certificações_google_cloud_certified_cloud_digital_leader, content_carreira_certificações_google_cloud_certified_professional_cloud_developer, content_carreira_certificações_google_cloud_certified_professional_cloud_architect, content_carreira_certificações_google_cloud_certified_associate_cloud_engineer, content_carreira_certificações_google_cloud_sales_credential, content_carreira_certificações_google_cloud_skills_boost_for_partners [EXTRACTED 1.00]
- **Pesquisa em hardware reconfigurável e sistemas embarcados** — content_carreira_pesquisas_e_publicações_científicas_fpga, content_carreira_pesquisas_e_publicações_científicas_vhdl, content_carreira_pesquisas_e_publicações_científicas_risc_v, content_carreira_pesquisas_e_publicações_científicas_sistemas_embarcados, content_carreira_pesquisas_e_publicações_científicas_iot, content_carreira_pesquisas_e_publicações_científicas_laboratório_imobilis [INFERRED 0.85]

## Communities (28 total, 1 thin omitted)

### Community 0 - "Musica e shows"
Cohesion: 0.06
Nodes (42): Música, Escola de Música Santa Cecília, Flauta transversal, Leitura de partitura, Prefeitura Municipal de Cláudio, Shows que já fui, 2000 Rock Fest, Amon Amarth (+34 more)

### Community 1 - "Homelab e infraestrutura"
Cohesion: 0.10
Nodes (38): Projeto Homelab, Architecture Decision Record, Ansible, Arduino, arr-family, Docker, Docker Swarm, ESP32 (+30 more)

### Community 2 - "Viagens e conquistas"
Cohesion: 0.11
Nodes (29): Conquistas, feitos e lembranças, Vulcão Acatenango, Antígua Guatemala, Calakmul, Chile, Curaçau, Cusco, Vulcão Fuego (+21 more)

### Community 3 - "Projetos open source e codigo"
Cohesion: 0.09
Nodes (27): 3des, ansible-arch, ansible-install-packages, biblioteca, CNN-Face_Detector, Critério de manutenção de projetos, dissertacao-mestrado, dotfiles (+19 more)

### Community 4 - "Seguranca, GPG e contato"
Cohesion: 0.12
Nodes (24): Contato de segurança, Chave GPG, GPG, keys.openpgp.org, OpenPGP, Doações, Bitcoin, Médicos Sem Fronteiras (+16 more)

### Community 5 - "Carreira em nuvem"
Cohesion: 0.15
Nodes (22): AWS, Cloud Architect, DevOps, Docker, Flauta Transversal, FPGA, GCP, GitOps (+14 more)

### Community 6 - "Indice e visao geral"
Cohesion: 0.19
Nodes (19): Arquitetura de nuvem, AWS, CNPq, DevOps, Docker, FPGA, GCP, GitOps (+11 more)

### Community 7 - "Pesquisa academica"
Cohesion: 0.20
Nodes (17): CNPq, Componente Analisador de Sinais, Controle estatístico de processo, FPGA, FPGA - A Flexibilidade no Projeto de Hardware. Parte 2 de 3., FPGA Como Acelerador em RISC-V Massivamente Paralelo, FPGA - Linguagem de Descrição de Hardware (VHDL), IoT (+9 more)

### Community 8 - "Complexidade e criptografia"
Cohesion: 0.21
Nodes (16): Classe NP, Classe P, Clay Millennium Prize, Criptografia, Problema P vs NP, 3DES, C (linguagem de programação), Concorrência em VHDL (+8 more)

### Community 9 - "Certificacoes"
Cohesion: 0.21
Nodes (16): Amazon Web Services (AWS), AWS Certified Cloud Practitioner, Certified Kubernetes Administrator (CKA), FPGA, Google Cloud Certified Associate Cloud Engineer, Google Cloud Certified Cloud Digital Leader, Google Cloud Certified Professional Cloud Architect, Google Cloud Certified Professional Cloud Developer (+8 more)

### Community 10 - "Leitura e vida pessoal"
Cohesion: 0.17
Nodes (17): Projeto de leitura de livros, Coleção para ler, Os Miseráveis, Paginômetro, Victor Hugo, Calibre, Hipoglicemia, Diabetes (+9 more)

### Community 11 - "Obsidian e plugins"
Cohesion: 0.16
Nodes (16): Catppuccin, render-markdown.nvim, Tokyo Night, Obsidian, bookshelf plugin, Forgejo, Obsidian Kanban, Modelo Kepano de vault (+8 more)

### Community 12 - "Agora e rotina"
Cohesion: 0.18
Nodes (15): Arquitetura de nuvem, Automação, AWS, GCP, GitOps, Inteligência Artificial, Kubernetes, LazyVim (+7 more)

### Community 13 - "Neovim"
Cohesion: 0.14
Nodes (15): Neovim - guia de estudos, CodeCompanion.nvim, Fugitive, Gitsigns, Lazygit (via Snacks), LuaSnip, marksman, render-markdown.nvim (guia) (+7 more)

### Community 14 - "Ensaios de cotidiano"
Cohesion: 0.27
Nodes (11): Acumular coisas, Comida, Consumo, Redes sociais, Todo excesso esconde uma falta, Trabalho, Cotidiano, Estoicismo (+3 more)

### Community 15 - "IA na guerra"
Cohesion: 0.33
Nodes (11): Abismo tecnológico entre países, Comandante, Dessensibilização, Drones, Estado, IA na guerra, Inteligência Artificial, Programador (+3 more)

### Community 16 - "Interface homem-maquina"
Cohesion: 0.35
Nodes (10): Affordance, Dark patterns, Design centralizado, Gestos sem feedback, Heurísticas de Nielsen, Interface Homem-Máquina (IHC), Leis de Fitts, Menus escondidos (+2 more)

### Community 17 - "macOS e dotfiles"
Cohesion: 0.20
Nodes (11): brew (Homebrew), Chezmoi, Ansible, dotfiles-legacy, Equipamentos e Dispositivos, Home Assistant, RabbitMQ, Zigbee (+3 more)

### Community 18 - "Git"
Cohesion: 0.22
Nodes (10): Git - mv, stash, rebase, difftool e conflitos, diffview.nvim, git difftool, git mv, git rebase, git stash, GitSigns.nvim, git mergetool (+2 more)

### Community 19 - "Ensaios em producao"
Cohesion: 0.20
Nodes (10): Escravidão, Excesso e Falta, IA na Guerra e a Responsabilidade, Interface Homem-Máquina, Jardim.base, Mapa do Jardim, Now (Agora), O Extraordinário É o Ordinário (+2 more)

### Community 20 - "Omarchy e desktop"
Cohesion: 0.22
Nodes (9): Omarchy, Alacritty, btop, fastfetch, Hyprland, lazygit, Quickshell, Omarchy-Spotify (+1 more)

### Community 21 - "Escravidao"
Cohesion: 0.39
Nodes (7): 13 de maio de 1888, Américas, Brasil, Carta sobre escravidão, Escravidão, Eusébio de Queirós, Lei Áurea

### Community 22 - "Senhas"
Cohesion: 0.32
Nodes (8): Gerando Senhas Fortes, Bitwarden, Diceware, pass (password store), Proton Pass, pwgen, GPG (GnuPG), Comando diceware, pwgen e pass

### Community 23 - "Quartz e publicacao"
Cohesion: 0.25
Nodes (8): Hugo, PaperMod, Inteligência Artificial, OpenCode, Quartz, deploy.yaml (GitHub Actions), GitHub Pages, Tema Catppuccin para Quartz

### Community 24 - "RFCs e ISO 8601"
Cohesion: 0.25
Nodes (8): ISO 8601 no Obsidian, RFCs legais, RFC 1035 (DNS), RFC 1918, RFC 2119, RFC 5322 (e-mail), RFC 8446 (TLS 1.3), RFC 9110 (HTTP)

### Community 25 - "Regex e glob"
Cohesion: 0.39
Nodes (8): Glob, globstar (**), Regex - Rust (PCRE) para rg e Neovim, Regex PCRE (Rust), Regex POSIX do Vim, ripgrep (rg) - --vimgrep e :cfile, --vimgrep, Uso de cat com rg e xargs

### Community 26 - "Obsidian e ontologia"
Cohesion: 0.52
Nodes (6): Estrutura emergente, Obsidian, Ontologia em excesso, Pastas, Tags, Taxonomia

## Knowledge Gaps
- **137 isolated node(s):** `Jardim.base`, `Now (Agora)`, `Escravidão`, `IA na Guerra e a Responsabilidade`, `P vs NP` (+132 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 139 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Encontre-me` connect `Seguranca, GPG e contato` to `Musica e shows`, `Homelab e infraestrutura`, `Leitura e vida pessoal`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Why does `Shows que já fui` connect `Musica e shows` to `Viagens e conquistas`, `Leitura e vida pessoal`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `Conquistas, feitos e lembranças` connect `Viagens e conquistas` to `Musica e shows`, `Seguranca, GPG e contato`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `Jardim.base`, `Now (Agora)`, `Escravidão` to the rest of the system?**
  _137 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Musica e shows` be split into smaller, more focused modules?**
  _Cohesion score 0.05807200929152149 - nodes in this community are weakly interconnected._
- **Should `Homelab e infraestrutura` be split into smaller, more focused modules?**
  _Cohesion score 0.09672830725462304 - nodes in this community are weakly interconnected._
- **Should `Viagens e conquistas` be split into smaller, more focused modules?**
  _Cohesion score 0.10837438423645321 - nodes in this community are weakly interconnected._