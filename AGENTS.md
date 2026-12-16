# AGENTS.md — rodolfolabiapari.github.io

Personal blog/digital garden built with [Quartz v5](https://quartz.jzhao.xyz/). Content is in Portuguese (`pt-BR`).

## Quick start

```bash
npm ci                    # install deps
npx quartz plugin install # install community plugins (auto-run by prebuild hook)
npx quartz build          # build site to public/
npx quartz build --serve  # build + local dev server
```

## Developer commands

| Command                    | What it does                                                 |
| -------------------------- | ------------------------------------------------------------ |
| `npm run check`            | `tsc --noEmit` + `prettier . --check`                        |
| `npm run format`           | `prettier . --write`                                         |
| `npm test`                 | `tsx --test` (Node test runner)                              |
| `npx quartz build`         | full build (runs `prebuild` → install-plugins automatically) |
| `npx quartz build --serve` | dev server with hot reload                                   |

## Content

`content/` é gerado a partir do vault e não é editado aqui. Locale é `pt-BR`.

### Origem das notas

As notas vivem no vault pessoal (Obsidian, privado no Forgejo). Um pipeline no
vault exporta o `content/`, builda este Quartz (motor em `obsidian/blog-engine`)
e publica o build em `gh-pages`. Detalhes em `docs/blog.md` e
`docs/blog-publish.md` no repo `home-repo`.

- `publish: true` no vault é o que coloca a nota no ar.
- Não existe draft aqui; o gate é a revisão antes do merge no vault.
- O vault não declara `blog_*`: título, pasta, tags, descrição, data e aliases
  são derivados da nota pelo exportador.
- `aliases` do vault viram páginas de redirect (`alias-redirects`); a migração
  das URLs legadas fica em `System/Blog redirects.csv` no vault.
- Wikilinks sem par no blog continuam como semente do jardim; não remover.
- Anexos do vault vão para `content/anexos/` com nome descritivo, nunca
  `Pasted image ...`.
- O frontmatter do vault (`categories`, `topics`) é traduzido para `tags`
  kebab-case; a origem não é registrada no arquivo.
- Anexos vêm do vault (`System/Attachments/`) para `content/anexos/` no build.
- Edição direta em `content/` será sobrescrita na próxima geração.

Links to notes that do not exist yet (including drafts) are intentional digital-garden markers. Quartz adds the `broken` class and dims them; the build warns, but that is expected. Do not remove the link to "fix" the warning.

Templates live in `content/templates/`: `blog-post-template.md`, `nota-curta.md`, `ensaio.md` and `ferramenta.md`. The folder is ignored by the site and by graphify.

Obsidian config (`content/.obsidian/`) is versioned (except `workspace.json` which is gitignored since it contains personal window state).

### Frontmatter

Every note, including folder indexes, uses the same nine fields in this order:

```yaml
---
title: Titulo em sentence case
created: 2026-09-08
updated: 2026-09-08
draft: false
tags:
  - ferramenta
description: Uma frase curta descrevendo a nota
lang: pt-br
enableToc: true
aliases: []
---
```

- `title` and `description` are required and must not be empty.
- `created` and `updated` use `YYYY-MM-DD`; do not use the legacy `date` field.
- `draft`, `enableToc`, `tags` and `aliases` are always present. `tags` and `aliases` are lists, even when empty.
- `lang` is always `pt-br`.
- `enableToc` is `true` when the note has enough structure to justify a table of contents, `false` for short notes and short indexes.

### Filenames and folders

- Note filenames use Title Case with spaces and no commas or parentheses: `Guia de Estudos sobre Neovim.md`.
- Note names must be globally unique: the same name cannot repeat in another folder, and a name cannot collide with another note's `title` or `alias`. Wikilinks resolve by shortest name in Obsidian, so a repeated `index.md` or a duplicate name silently points to the wrong note. Check for collisions before creating a note.
- Connectors stay lowercase (`de`, `da`, `do`, `das`, `dos`, `e`, `em`, `para`, `sobre`, `com`, `sem`).
- Acronyms and brands keep their official casing: `VHDL.md`, `macOS.md`, `ISO 8601.md`, `Neovim`.
- Single-word commands and tools keep their official lowercase form: `brew.md`, `git.md`, `gpg.md`, `rg.md`, `tmux.md`, `rsync.md`.
- Single-word concepts and personal notes use Title Case: `Glob.md`, `Regex.md`, `Idiomas.md`, `Hipoglicêmico.md`.
- Index files stay lowercase: `index.md`. Only the root `content/index.md` exists; do not create per-folder indexes, because their identical names collide. Folder navigation lives in `content/index.md` through `![[Jardim.base#...]]` embeds.
- Renaming a note requires updating wikilinks/embeds and adding the old filename to `aliases` for redirects.
- Content folders are lowercase: `anexos/`, `carreira/`, `ensaios/`, `ferramentas/`, `projetos/`, `sobre/`, `templates/`.

### Bases

- Bases do site ficam em `content/bases/`; a base compartilhada e `Jardim.base`.
- Views atuais: Recentes, Ferramentas, Projetos, Carreira, Ensaios e Sobre.
- Use `![[Jardim.base]]` para todas as views ou `![[Jardim.base#Ferramentas]]` para uma view.
- As views filtram com `file.inFolder(...)` e excluem `index.md`.
- Bases so veem paginas publicadas: drafts e paginas `unlisted` ficam de fora. Secoes "Em producao" continuam manuais enquanto os drafts nao forem publicados.
- Ao criar uma pasta ou hub novo, adicione a view correspondente em `Jardim.base` e embuta na home `content/index.md`.

### Attachments

- Images live in `content/anexos/` (configured as Obsidian's attachment folder).
- Attachment filenames use descriptive lowercase kebab-case ASCII, grouped by context: `guatemala-acatenango-fuego-acampamento.webp`.
- Rename pasted images as soon as they are added; do not keep `Pasted image ...` names.

## Tech stack

- **Node** >=22, **npm** >=10.9.2 (`engine-strict=true`)
- TypeScript + Preact (JSX, `jsxImportSource: preact`)
- Prettier: no semicolons, trailing commas, 100 print width
- SCSS via esbuild, CSS via LightningCSS
- Tests via `tsx --test` (Node native test runner)

## Deployment

O site sai pelo pipeline do vault (Forgejo Actions), que publica o build no
branch `gh-pages`. GitHub Pages está em modo branch (`build_type=legacy`, fonte
`gh-pages`). O workflow legado `deploy.yml` está desabilitado; `master` e `v5`
guardam histórico e rollback.

Para publicar: marcar `publish: true` no vault e mesclar no `master`; o CI faz o
resto. Detalhes em `docs/blog.md` (home-repo).

Remotes: `github` (build), `quartz` (fork), `upstream` (jackyzha0/quartz,
read-only). Quartz 5.5.0, tema Base; `@quartz-themes/core` instalado mas
desabilitado.

## No celular (Termux)

O blog não é mais editado no celular. Edita-se o vault pessoal, que já vive no
celular (`~/storage/shared/git/obsidian/personal`) com sync próprio
(`personal.sh` / `personal-vpn.sh`).

- Capturar ideias vai para o Inbox do vault; nunca criar nota no `content/` do blog.
- Os scripts de clone/sync do blog (`clone-blog.sh`, `sync-blog.sh`, `blog.sh`,
  `install-widgets.sh`) ficam como legado, sem uso.
- Anexo com PNG/JPEG de 200 KB ou mais, ou maior que 1600 px, reprova o deploy
  (`npm run images:check`); otimize com `npm run images` no desktop.

## Gotchas

- `.gitignore` excludes `.quartz/` (plugin installs) and `public/` (build output) — both are ephemeral.
- `graphify-out/` is tracked and generated; `.prettierignore` excludes it so `npm run format` and `npm run check` do not touch the graph outputs.
- `npm run check` runs Prettier; run `npm run format` before it after content edits.
- Standalone Obsidian image embeds (`![[...]]`) inside Markdown lists must be separated by blank lines and indented by two spaces; otherwise Prettier keeps re-indenting them on every run and `npm run check` fails.
- The knowledge graph is semantic: refresh it with `/graphify content/ --update` from the repo root. Do not run bare `graphify update` on the repo root, since it would scan the Quartz code tree and drop semantic nodes.
- `/graphify content/ --update` writes the semantic cache under `content/graphify-out/`; that path is gitignored and ignored by graphify and Prettier. Do not commit it. The tracked graph outputs live in root `graphify-out/`.

## Validation

After content or tooling changes, run:

```bash
npm run format
npm run check
npm test
npx quartz build
```

Then refresh the graph with `/graphify content/ --update`.

## Writing style

- Write in Portuguese (`pt-BR`). Keep code, commands, proper names, tool names, official link titles and established technical terms in English when translation is unnatural.
- Translate prose, headings, frontmatter titles and descriptions. Do not leave notes or headings in English.
- Titles and headings use sentence case (capitalize only the first word and proper nouns/acronyms): `O que é`, `Sobre a escravidão`.
- Never use em-dashes (`--` / `—`) or en-dashes (`–`). Use a regular hyphen (`-`) or simple punctuation instead.
- Never use emojis or checkmark symbols (`✓`, `✅`, `⚠`) unless explicitly requested. Use plain text or Markdown checkboxes (`- [x]`).
- Avoid typographic characters that are not easily typed on a standard keyboard: use `...` instead of `…`, `->` or words instead of `→`, and `-` or `/` instead of `·`.
- Fix typos, accents and agreement conservatively, preserving the author's voice. Do not rewrite clear sentences or restructure notes during standardization passes.
- Treat templates as guides for new notes; do not restructure existing notes or draft scaffolds without a content decision.

## Tags

- Tags use flat lowercase kebab-case (one word or simple key phrase, no spaces): `home-assistant`, `conversao`.
- The only hierarchical exceptions are the book catalog tags `#autor/` and `#editora/` (Title Case names with hyphens, e.g. `#autor/Agatha-Christie`, `#editora/Companhia-das-Letras`).
- Inline hashtags in the body are tags too: Quartz parses them and merges them into `frontmatter.tags`. Keep them lowercase kebab-case, never at the start of a line (Markdown would treat them as a heading), and remove any hierarchy outside `autor/` and `editora/`.
- Dates and series numbers are plain text, not tags: write dates as `2024-05-10` (ISO 8601) and series as `vol. 1` or similar. Do not use `#` for them.
- `frontmatter.tags` is the note's canonical tag set. Type tags are consistent: `ferramenta` on every note under `ferramentas/`, `ensaio` on every note under `ensaios/`, and `indice` on the root `content/index.md`.
- Canonical topic tags: `ia` (not `ai`), `certificacao` (not `certifications`), `conquistas` (not `achievements`), `viagens` (not `trips`), `livros` (not `books`), `gpg` (not `pgp`), `neovim` (not `nvim`), `rg` (not `ripgrep`).
- Do not use status tags such as `wip`; draft status lives in the `draft` field.

The content in `content/` has a knowledge graph built by [graphify](https://github.com/safishamsi/graphify). Use it to understand relationships between blog posts, tools, projects, and interests before answering questions or suggesting edits.

**Outputs:**

- `graphify-out/graph.json` — raw graph (238 nodes, 306 edges, 15 communities)
- `graphify-out/graph.html` — interactive visualization
- `graphify-out/GRAPH_REPORT.md` — full audit report with god nodes, surprising connections, community labels

**When to use the graph:**

- Before writing or editing a blog post — check which tools/concepts are already connected
- When asked about the author's interests, tools, or travel — the graph has community-labeled clusters
- To find non-obvious connections between posts (e.g. which tool appears across multiple areas)

**Commands:**

- `/graphify query "<pergunta>"` — answer a question from the graph (BFS traversal)
- `/graphify content/ --update` — re-extract only new/changed files after editing content
- `/graphify explain "<conceito>"` — explain what a node is and what connects to it
- `/graphify path "X" "Y"` — find shortest path between two concepts

**When adding or editing content in `content/`, always run `/graphify content/ --update` afterwards so the graph stays current.**
