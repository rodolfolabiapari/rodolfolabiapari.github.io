# Graph Report - content  (2026-12-14)

## Corpus Check
- Corpus is ~25,008 words - fits in a single context window. You may not need a graph.

## Summary
- 372 nodes · 574 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Home e vida pessoal
- Carreira e certificações
- Homelab e dotfiles
- Viagens e shows
- Git e Neovim
- Ensaios e Obsidian
- Publicação e desktop
- Ferramentas e comandos
- Segurança e senhas
- Busca e regex
- VHDL e formação
- Homebrew e macOS
- Template de post
- Lista de TODOs

## God Nodes (most connected - your core abstractions)
1. `Home page` - 44 edges
2. `Homelab Project` - 31 edges
3. `Experiência Profissional` - 28 edges
4. `Conquistas, Feitos e Lembranças` - 26 edges
5. `Neovim - Guia de Estudos` - 24 edges
6. `Obsidian` - 20 edges
7. `Omarchy` - 19 edges
8. `Ferramentas (índice)` - 19 edges
9. `Shows That I have Been To` - 18 edges
10. `Leitura` - 17 edges

## Surprising Connections (you probably didn't know these)
- `RFCs (coleção de especificações)` --semantically_similar_to--> `ISO 8601`  [INFERRED] [semantically similar]
  ferramentas/rfcs.md → content/todos.md
- `IA na guerra e a responsabilidade` --conceptually_related_to--> `Inteligência Artificial (uso diário, sem hype)`  [INFERRED]
  ensaios/index.md → ferramentas/index.md
- `Experiência Profissional` --conceptually_related_to--> `Guia de Estudos sobre Neovim (foco SRE e YAML/Kubernetes)`  [INFERRED]
  content/carreira/Experiência Profissional.md → ferramentas/vim/index.md
- `Formação Acadêmica (UFOP)` --conceptually_related_to--> `Pesquisas e Publicações Científicas`  [INFERRED]
  carreira/index.md → content/carreira/Pesquisas e Publicações Científicas.md
- `Rodolfo Labiapari Mansur Guimarães` --conceptually_related_to--> `Homelab`  [INFERRED]
  content/index.md → projetos/Homelab Project.md

## Hyperedges (group relationships)
- **Fluxo de Senhas e Criptografia** — content_ferramentas_gerando_senhas_fortes, content_ferramentas_gpg_gnupg, diceware_pwgen_pass, contato_gpg [EXTRACTED 0.90]
- **Stack de serviços do Homelab** — content_projetos_homelab_project_homelab, homelab_ansible, homelab_forgejo, homelab_vaultwarden, homelab_home_assistant [EXTRACTED 1.00]
- **Workflow de gestão do conhecimento pessoal no Obsidian** — content_ferramentas_obsidian_obsidian, content_ferramentas_obsidian_kanban, guia_neovim_obsidian_nvim, content_ferramentas_obsidian_kepano_model, content_ferramentas_git_git, content_todos_iso8601 [EXTRACTED 1.00]
- **Modelo de concorrência e geração de hardware em VHDL** — content_ensaios_vhdl_vhdl, content_ensaios_vhdl_concorrencia, content_ensaios_vhdl_process, content_ensaios_vhdl_for_generate, content_ensaios_vhdl_flip_flop [EXTRACTED 1.00]
- **Stack de Publicacao do Blog** — content_ferramentas_hugo, content_ferramentas_quartz, content_ferramentas_hugo_github_pages, projetos_open_source [INFERRED 0.80]
- **Viagens e Lembranças do Autor** — conquistas_lembrancas, conquistas_guatemala, conquistas_chile, conquistas_machu_picchu [INFERRED 0.80]
- **Fluxo de Gerenciamento de Dotfiles** — content_ferramentas_chezmoi, content_ferramentas_stow_dotfiles, content_ferramentas_git, content_ferramentas_omarchy, homelab_project [INFERRED 0.85]
- **Stack do Homelab** — homelab_project, homelab_ansible, homelab_docker, homelab_home_assistant [INFERRED 0.85]
- **Ecossistema Neovim** — content_ferramentas_vim_vi_vim_e_nvim, guia_estudos_neovim, kickstart_nvim, content_ferramentas_vim_vim_fugitive, tmux [INFERRED 0.85]
- **Páginas de navegação do caderno público** — content_index, content_ferramentas_index, content_projetos_index, content_carreira_index, content_ensaios_index [EXTRACTED 1.00]
- **Ecossistema Neovim: referência, fugitive, estudo e kickstart** — content_ferramentas_vim_index, content_ferramentas_vim_index_vi_vim_nvim_referencia, content_ferramentas_vim_index_vim_fugitive, content_ferramentas_vim_index_guia_de_estudos, content_ferramentas_vim_index_kickstart_nvim [EXTRACTED 1.00]
- **Credenciais e segurança: GPG, geração de senhas e pass** — content_ferramentas_index_gpg, content_ferramentas_index_gerando_senhas_fortes, content_ferramentas_relembrar_index_diceware_pwgen_pass [INFERRED 0.85]

## Communities (14 total, 2 thin omitted)

### Community 0 - "Home e vida pessoal"
Cohesion: 0.06
Nodes (46): Home page, CNPq, FPGA, Google Cloud Platform, IoT, Oathbringer, capítulo 9 (citação), Rodolfo Labiapari (arquiteto de nuvem), Shows (registro de shows) (+38 more)

### Community 1 - "Carreira e certificações"
Cohesion: 0.05
Nodes (45): Certificações, AWS, Cloud Architect, FPGA e Hardware Reconfigurável, Google Cloud (GCP), VHDL, Carreira, Formação Acadêmica (UFOP) (+37 more)

### Community 2 - "Homelab e dotfiles"
Cohesion: 0.06
Nodes (43): Chezmoi, Dotfiles, Configuração SSH, Equipamentos e Dispositivos, macOS, caffeinate, rsync, GNU Stow - Gerenciamento de Dotfiles (+35 more)

### Community 3 - "Viagens e shows"
Cohesion: 0.07
Nodes (39): Vulcão Acatenango, Chile, Gran Torre Costanera, Curaçau, Cusco, DakhaBrakha, Vulcão Fuego, Guatemala (+31 more)

### Community 4 - "Git e Neovim"
Cohesion: 0.08
Nodes (38): Git - mv, stash, rebase e conflitos, Resolução de Conflitos, Git, git difftool, GitSigns.nvim, git merge, git mv, Git - mv, stash, rebase, difftool e conflitos (+30 more)

### Community 5 - "Ensaios e Obsidian"
Cohesion: 0.08
Nodes (34): Eusébio de Queirós, Lei Áurea (13 de maio de 1888), Abismo tecnológico entre países, Dessensibilização por decisões automatizadas, Inteligência Artificial (filosofia de uso), Responsabilidade por sistemas autônomos letais, Ensaios (mapa de ensaios), Sobre a escravidão (+26 more)

### Community 6 - "Publicação e desktop"
Cohesion: 0.07
Nodes (34): Catppuccin, Tokyonight, Hugo, git submodule, GitHub Pages, PaperMod Theme, Obsidian, Kepano (How I use Obsidian) (+26 more)

### Community 7 - "Ferramentas e comandos"
Cohesion: 0.11
Nodes (28): Ferramentas (índice), Homebrew (brew), Catppuccin (paleta e tema), Chezmoi, Gerando Senhas Fortes (diceware, pass), Git, GNU Stow (Stow Dotfiles), GPG / GnuPG (security keys, assinatura de commits) (+20 more)

### Community 8 - "Segurança e senhas"
Cohesion: 0.10
Nodes (23): Contato via Criptografia GPG, Chave GPG E240754FEDFB405556D82A173A0990FAE12D319E, PGP, Gerando Senhas Fortes, GnuPG (gpg), Gerando Senhas Fortes, gpg (GnuPG), Comando diceware (+15 more)

### Community 9 - "Busca e regex"
Cohesion: 0.14
Nodes (18): Glob - Padrões de Arquivo para ls, rm, rg, Bash, ls, Padrões Glob (wildcards), rm, Regex - Rust (PCRE) para rg e Neovim, PCRE, Regex POSIX do Vim (+10 more)

### Community 10 - "VHDL e formação"
Cohesion: 0.18
Nodes (17): VHDL, concorrência e a implementação do for, Clay Millennium Prize, P = NP, Problema P vs NP, 3DES, C (linguagem de programação), Concorrência em VHDL, Flip-flop e hardware síncrono (+9 more)

### Community 11 - "Homebrew e macOS"
Cohesion: 0.70
Nodes (5): Homebrew, apt, macOS, brew (Homebrew), Omarchy

## Knowledge Gaps
- **196 isolated node(s):** `CNPq`, `FPGA`, `Google Cloud Platform`, `IoT`, `UFOP` (+191 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 196 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Home page` connect `Home e vida pessoal` to `Carreira e certificações`, `Homelab e dotfiles`, `Viagens e shows`, `Git e Neovim`, `Ensaios e Obsidian`, `Publicação e desktop`, `Ferramentas e comandos`, `Segurança e senhas`, `Busca e regex`, `VHDL e formação`?**
  _High betweenness centrality (0.606) - this node is a cross-community bridge._
- **Why does `Homelab Project` connect `Homelab e dotfiles` to `Home e vida pessoal`, `Carreira e certificações`, `Publicação e desktop`, `Ferramentas e comandos`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Why does `Conquistas, Feitos e Lembranças` connect `Viagens e shows` to `Home e vida pessoal`, `VHDL e formação`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **What connects `CNPq`, `FPGA`, `Google Cloud Platform` to the rest of the system?**
  _196 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home e vida pessoal` be split into smaller, more focused modules?**
  _Cohesion score 0.05507246376811594 - nodes in this community are weakly interconnected._
- **Should `Carreira e certificações` be split into smaller, more focused modules?**
  _Cohesion score 0.052525252525252523 - nodes in this community are weakly interconnected._
- **Should `Homelab e dotfiles` be split into smaller, more focused modules?**
  _Cohesion score 0.06201550387596899 - nodes in this community are weakly interconnected._