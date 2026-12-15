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

All content lives in `content/` as Markdown files with Obsidian-style frontmatter and `[[wiki-links]]`. Locale is `pt-BR`.

### Origem das notas

Notas podem vir do vault pessoal (Obsidian, privado no Forgejo) pela skill
`publicar-nota` do repo `home-repo`. O export usa `./Scripts/vault.py
publish-plan` do vault e só aceita nota pública marcada com `publish: true`.

- A nota chega sempre como `draft: true`; publicar é um segundo commit, revisado.
- `draft: true` não é privado: o arquivo existe neste repositório público. O
  blog nunca é estágio de texto que não pode ser lido.
- Wikilinks sem par no blog continuam como semente do jardim; não remover.
- Anexos do vault vão para `content/anexos/` com nome descritivo, nunca
  `Pasted image ...`.
- O frontmatter do vault (`categories`, `topics`) é traduzido para `tags`
  kebab-case; a origem não é registrada no arquivo. O exportador sinaliza tags
  que seriam novas e de uso único (regra dos 2); a pessoa decide antes de
  publicar.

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

GitHub Pages, deployed from the `v5` branch via `.github/workflows/deploy.yml`. Only that workflow is active here; CI workflows for the upstream repo (`jackyzha0/quartz`) won't run. Quartz is v5.5.0. The site uses the Quartz base theme: `@quartz-themes/core` is installed but disabled in `quartz.config.yaml`, and the deploy does not fetch a theme.

To publish:

1. `git add` and `git commit` the changes
2. `git push github v5` (the `github` remote triggers the pipeline)
3. Watch the run at https://github.com/rodolfolabiapari/rodolfolabiapari.github.io/actions

Remotes: `github` (publish target), `quartz` (your fork), `upstream` (jackyzha0/quartz, read-only). The Forgejo `origin` was removed on 2026-12-14 because the repository returned 404; a pull mirror is the planned backup if it comes back.

## No celular (Termux)

The blog vault also lives on the phone: `content/` of this repo, opened in Obsidian for Android. The clone and sync scripts are versioned in `scripts/android/`.

- `clone-blog.sh` — sparse/partial clone (only `content/`), with the `.git` moved out of the shared folder (Android corrupts `.git` under `storage/shared`).
- `sync-blog.sh` — backup, stash, `fetch` + `reset --hard origin/v5`, `stash pop`, commit `sync(android): ...`, then `git push origin v5`. On conflict, `.md`/`.yaml` keep the phone version and the rest keep the server version; the original state goes to `backup/android/conflito-<data>`.
- `blog.sh` — entry point called by the Termux widget wrapper; calls `sync-blog.sh`.
- `install-widgets.sh` — creates `~/.shortcuts/tasks/blog.sh`, a one-line wrapper that calls `blog.sh` in this repo. The wrapper is local; the script stays versioned here, so a `git pull` on the phone updates it.

Rules:

- Publishing is a push to `v5` (automatic deploy). The `draft` frontmatter field controls what goes live; `draft: true` stays in the repo but off the site.
- `content/.obsidian/` does not version: the sync discards the phone's local config.
- `.gitattributes` uses `merge=union` for `.md`, like the personal vault.
- The wrapper must keep the shebang `#!/data/data/com.termux/files/usr/bin/bash`; the Termux:Widget plugin does not load the Termux environment (`termux-exec`).
- A PNG/JPEG of 200 KB or more, or wider than 1600 px, fails the deploy (`npm run images:check`). The sync only warns; optimize with `npm run images` on the desktop.
- Notes coming from the personal vault still enter through the `publicar-nota` skill on the desktop; the phone is direct blog editing.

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

Tags live in the frontmatter. Never use inline `#tags` in the body: Quartz merges
them into `frontmatter.tags`, but the canonical source becomes ambiguous and
auditing breaks. Inline hashtags are removed by the cleanup script.

Three axes, not one:

| Axis    | Where                                        | Rule                                                                                       |
| ------- | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Type    | `tags` in the frontmatter                    | closed set: `ferramenta`, `ensaio`, `indice`, `nota-curta`, `projeto`, `sobre`, `carreira` |
| Topic   | `tags` in the frontmatter                    | recurring concepts                                                                         |
| Catalog | plain text in the body, or a dedicated field | author, publisher and place are not tags                                                   |

- Every note carries the type tag of its folder. `ferramentas/relembrar/` also
  carries `nota-curta`; `index.md` and `Mapa do Jardim.md` carry `indice`.
- Topic tags use flat lowercase kebab-case: `home-assistant`, `conversao`.
- Canonical topic spelling: `ia` (not `ai`), `certificacao` (not
  `certifications`), `gpg` (not `pgp`), `neovim` (not `nvim`), `rg` (not
  `ripgrep`).
- A new topic tag is only added when another note already uses it (rule of 2).
- A tag used by one note that is not a type tag, is not the target of a
  `[[wikilink]]` and does not match a note name is removed.
  `node scripts/audit-tags.mjs --prune` applies this.
- Tag-to-note promotion: a tag with 3+ notes, or already the target of a
  wikilink, becomes a note candidate. Create the note, remove the tag from the
  frontmatter, and the link starts resolving to the note.
- Do not use status tags such as `wip`; draft status lives in the `draft` field.

## Wikilinks

- A wikilink is the relation axis; a tag is the classification axis. They are not
  stages of the same path.
- `[[#section]]` points to a section of the current note. It is not a tag and
  must not be stripped.
- Links to notes that do not exist are garden seeds; list them in
  `Mapa do Jardim`.

## Tag audit

`scripts/audit-tags.mjs` reads `content/**/*.md` and reports tag health.

- no argument: report (tags per note, single-use tags, missing type tags, inline).
- `--check`: exit 1 on inline hashtags, type tags outside their folder or duplicate tags.
- `--catalog`: convert `#autor/` and `#editora/` into canonical text.
- `--inline`: move inline tags into the frontmatter.
- `--prune`: remove single-use tags by the rule above.
- `--types`: enforce the folder type tag.
- `--clean`: catalog, inline, prune and types, in that order.
- `--dry-run`: print without writing.

Run `node scripts/audit-tags.mjs --check` before committing new content.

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
