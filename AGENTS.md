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

Links to notes that do not exist yet (including drafts) are intentional digital-garden markers. Quartz adds the `broken` class and dims them; the build warns, but that is expected. Do not remove the link to "fix" the warning.

Templates live in `content/Templates/`: `blog-post-template.md`, `nota-curta.md`, `ensaio.md` and `ferramenta.md`. The folder is ignored by the site and by graphify.

Obsidian config (`content/.obsidian/`) is versioned (except `workspace.json` which is gitignored since it contains personal window state).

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

## Gotchas

- `.gitignore` excludes `.quartz/` (plugin installs) and `public/` (build output) — both are ephemeral

## Writing style

- Never use em-dashes (`--` / `—`). Use a regular hyphen (`-`) instead.
- Never use emojis unless explicitly requested by the user.
- Avoid other typographic characters that are not easily typed on a standard keyboard (e.g. fancy quotes, ellipsis characters, en-dashes).
- Write as the author would: direct, no flourishes, no artificial-sounding phrasing.

## Tags

- Tags usam o formato flat (sem prefixo hierárquico `/`): uma tag é uma palavra ou frase-chave simples, minúscula, sem espaços (hífen no lugar).
- Exceções mantidas como hierárquicas: `#autor/`, `#editora/` (catálogo de livros) e datas (`#YYYY-MM-DD`).
- Hashtags soltos (ex: `#FPGA`, `#IoT`) seguem a regra de minúsculo quando possível.

The content in `content/` has a knowledge graph built by [graphify](https://github.com/safishamsi/graphify). Use it to understand relationships between blog posts, tools, projects, and interests before answering questions or suggesting edits.

**Outputs:**

- `graphify-out/graph.json` — raw graph (372 nodes, 574 edges, 14 communities)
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
