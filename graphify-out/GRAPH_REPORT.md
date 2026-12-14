# Graph Report - content  (2026-12-14)

## Corpus Check
- Corpus is ~25,026 words - fits in a single context window. You may not need a graph.

## Summary
- 336 nodes · 511 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 43 edges (avg confidence: 0.81)
- Token cost: 14,500 input · 9,600 output

## Community Hubs (Navigation)
- Carreira e certificações
- Homelab e dotfiles
- Viagens e shows
- Neovim e terminal
- Ensaios e filosofia
- Segurança e senhas
- Publicação e desktop
- Obsidian e workflow
- Leitura e vida pessoal
- Busca e regex
- Git e commits
- Home e sistema
- Template de post

## God Nodes (most connected - your core abstractions)
1. `Home page` - 32 edges
2. `Homelab Project` - 32 edges
3. `Conquistas, Feitos e Lembranças` - 26 edges
4. `Experiência Profissional` - 26 edges
5. `Neovim - Guia de Estudos` - 24 edges
6. `Obsidian` - 20 edges
7. `Omarchy` - 19 edges
8. `Shows That I have Been To` - 18 edges
9. `Leitura` - 17 edges
10. `Git - mv, stash, rebase e conflitos` - 16 edges

## Surprising Connections (you probably didn't know these)
- `RFCs (coleção de especificações)` --semantically_similar_to--> `ISO 8601`  [INFERRED] [semantically similar]
  ferramentas/rfcs.md → content/todos.md
- `Homebrew` --conceptually_related_to--> `macOS`  [INFERRED]
  content/ferramentas/macOS.md → ferramentas/brew.md
- `Rodolfo Labiapari Mansur Guimarães` --conceptually_related_to--> `Homelab`  [INFERRED]
  content/index.md → projetos/Homelab Project.md
- `Forgejo` --conceptually_related_to--> `Git`  [INFERRED]
  content/projetos/Homelab Project.md → ferramentas/git.md
- `Obsidian - Kanban, Plugins e Workflow` --references--> `Inteligência Artificial (filosofia de uso)`  [EXTRACTED]
  ferramentas/Obsidian.md → ensaios/ia-guerra-responsabilidade.md

## Hyperedges (group relationships)
- **Fluxo de Senhas e Criptografia** — content_ferramentas_gerando_senhas_fortes, content_ferramentas_gpg_gnupg, diceware_pwgen_pass, contato_gpg [EXTRACTED 0.90]
- **Stack de Publicacao do Blog** — content_ferramentas_hugo, content_ferramentas_quartz, content_ferramentas_hugo_github_pages, projetos_open_source [INFERRED 0.80]
- **Viagens e Lembranças do Autor** — conquistas_lembrancas, conquistas_guatemala, conquistas_chile, conquistas_machu_picchu [INFERRED 0.80]
- **Fluxo de Gerenciamento de Dotfiles** — content_ferramentas_chezmoi, content_ferramentas_stow_dotfiles, content_ferramentas_git, content_ferramentas_omarchy, homelab_project [INFERRED 0.85]
- **Stack do Homelab** — homelab_project, homelab_ansible, homelab_docker, homelab_home_assistant [INFERRED 0.85]
- **Ecossistema Neovim** — content_ferramentas_vim_vi_vim_e_nvim, guia_estudos_neovim, kickstart_nvim, content_ferramentas_vim_vim_fugitive, tmux [INFERRED 0.85]
- **Modelo de concorrência e geração de hardware em VHDL** — content_ensaios_vhdl_vhdl, content_ensaios_vhdl_concorrencia, content_ensaios_vhdl_process, content_ensaios_vhdl_for_generate, content_ensaios_vhdl_flip_flop [EXTRACTED 1.00]
- **Workflow de gestão do conhecimento pessoal no Obsidian** — content_ferramentas_obsidian_obsidian, content_ferramentas_obsidian_kanban, guia_neovim_obsidian_nvim, content_ferramentas_obsidian_kepano_model, content_ferramentas_git_git, content_todos_iso8601 [EXTRACTED 1.00]
- **Stack de serviços do Homelab** — content_projetos_homelab_project_homelab, homelab_ansible, homelab_forgejo, homelab_vaultwarden, homelab_home_assistant [EXTRACTED 1.00]

## Communities (13 total, 1 thin omitted)

### Community 0 - "Carreira e certificações"
Cohesion: 0.05
Nodes (49): Certificações, AWS, Cloud Architect, FPGA e Hardware Reconfigurável, Google Cloud (GCP), VHDL, Home page, CNPq (+41 more)

### Community 1 - "Homelab e dotfiles"
Cohesion: 0.06
Nodes (43): Chezmoi, Dotfiles, Configuração SSH, Equipamentos e Dispositivos, macOS, caffeinate, rsync, GNU Stow - Gerenciamento de Dotfiles (+35 more)

### Community 2 - "Viagens e shows"
Cohesion: 0.07
Nodes (39): Vulcão Acatenango, Chile, Gran Torre Costanera, Curaçau, Cusco, DakhaBrakha, Vulcão Fuego, Guatemala (+31 more)

### Community 3 - "Neovim e terminal"
Cohesion: 0.08
Nodes (30): FDMA / TDMA / CDMA / OFDMA, Terminal Multiplexer, Kickstart.nvim, vi, vim, Neovim - Minha Referência Rápida, LazyVim (referência de atalhos), LSP no Neovim, Snacks, vim-fugitive - Comandos Úteis (+22 more)

### Community 4 - "Ensaios e filosofia"
Cohesion: 0.10
Nodes (29): Sobre a escravidão, Eusébio de Queirós, Lei Áurea (13 de maio de 1888), Todo excesso esconde uma falta, O extraordinário é o ordinário, Abismo tecnológico entre países, Dessensibilização por decisões automatizadas, IA na guerra e a responsabilidade (+21 more)

### Community 5 - "Segurança e senhas"
Cohesion: 0.08
Nodes (28): Contato via Criptografia GPG, Chave GPG E240754FEDFB405556D82A173A0990FAE12D319E, PGP, Gerando Senhas Fortes, GnuPG (gpg), Gerando Senhas Fortes, gpg (GnuPG), Comando diceware (+20 more)

### Community 6 - "Publicação e desktop"
Cohesion: 0.08
Nodes (28): Catppuccin, Tokyonight, Hugo, git submodule, GitHub Pages, PaperMod Theme, Omarchy, Alacritty (+20 more)

### Community 7 - "Obsidian e workflow"
Cohesion: 0.11
Nodes (25): Obsidian e a ontologia cedo e em excesso, Ontologia cedo e em excesso, ISO 8601 no Obsidian, Obsidian, Fronteira privado/público por pasta, Kanban, Kepano (How I use Obsidian), Modelo Kepano de vault (+17 more)

### Community 8 - "Leitura e vida pessoal"
Cohesion: 0.09
Nodes (23): Agatha Christie, Brandon Sanderson, Carl Sagan, Dan Brown, Fiódor Dostoiévski, Frank Herbert, George R.R. Martin, Isaac Asimov (+15 more)

### Community 9 - "Busca e regex"
Cohesion: 0.14
Nodes (18): Glob - Padrões de Arquivo para ls, rm, rg, Bash, ls, Padrões Glob (wildcards), rm, Regex - Rust (PCRE) para rg e Neovim, PCRE, Regex POSIX do Vim (+10 more)

### Community 10 - "Git e commits"
Cohesion: 0.36
Nodes (12): Git - mv, stash, rebase e conflitos, Resolução de Conflitos, Git, git difftool, GitSigns.nvim, git merge, git mv, Git - mv, stash, rebase, difftool e conflitos (+4 more)

### Community 11 - "Home e sistema"
Cohesion: 0.25
Nodes (11): Homebrew, apt, macOS, brew (Homebrew), Omarchy, Home (caderno público), Leitura (projeto de leitura), Rodolfo Labiapari Mansur Guimarães (+3 more)

## Knowledge Gaps
- **194 isolated node(s):** `Vulcão Acatenango`, `Chile`, `Gran Torre Costanera`, `Curaçau`, `Cusco` (+189 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 194 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Home page` connect `Carreira e certificações` to `Homelab e dotfiles`, `Viagens e shows`, `Neovim e terminal`, `Segurança e senhas`, `Publicação e desktop`, `Leitura e vida pessoal`, `Busca e regex`, `Git e commits`, `Home e sistema`?**
  _High betweenness centrality (0.485) - this node is a cross-community bridge._
- **Why does `Homelab Project` connect `Homelab e dotfiles` to `Carreira e certificações`, `Segurança e senhas`, `Publicação e desktop`, `Obsidian e workflow`, `Leitura e vida pessoal`, `Home e sistema`?**
  _High betweenness centrality (0.198) - this node is a cross-community bridge._
- **Why does `Obsidian` connect `Obsidian e workflow` to `Homelab e dotfiles`, `Neovim e terminal`, `Segurança e senhas`, `Publicação e desktop`, `Leitura e vida pessoal`, `Busca e regex`, `Git e commits`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **What connects `Vulcão Acatenango`, `Chile`, `Gran Torre Costanera` to the rest of the system?**
  _194 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Carreira e certificações` be split into smaller, more focused modules?**
  _Cohesion score 0.04931972789115646 - nodes in this community are weakly interconnected._
- **Should `Homelab e dotfiles` be split into smaller, more focused modules?**
  _Cohesion score 0.06090808416389812 - nodes in this community are weakly interconnected._
- **Should `Viagens e shows` be split into smaller, more focused modules?**
  _Cohesion score 0.06612685560053981 - nodes in this community are weakly interconnected._