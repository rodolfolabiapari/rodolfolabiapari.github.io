#!/usr/bin/env node
// Auditoria e limpeza de tags do blog.
//
// Uso:
//   node scripts/audit-tags.mjs                 relatorio geral
//   node scripts/audit-tags.mjs --check         valida e sai com 1 se houver erro
//   node scripts/audit-tags.mjs --catalog       converte #autor/ e #editora/ em texto
//   node scripts/audit-tags.mjs --inline        move tags inline para o frontmatter
//   node scripts/audit-tags.mjs --prune         remove tags de 1 uso pelo criterio
//   node scripts/audit-tags.mjs --clean         catalogo + inline + prune
//   node scripts/audit-tags.mjs --dry-run       mostra o que faria, sem gravar
//
// Regras (AGENTS.md do blog):
//   - tags no frontmatter, nunca inline;
//   - type tags: ferramenta, ensaio, indice, nota-curta, projeto, sobre, carreira;
//   - tag de 1 uso que nao e type, nao e alvo de wikilink e nao coincide com
//     nome de nota e removida.

import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs"
import { join, dirname, relative } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, "..")
const CONTENT = join(ROOT, "content")
const IGNORE_DIRS = new Set(["templates", "anexos", "bases", ".obsidian", "graphify-out"])

const TYPE_TAGS = ["ferramenta", "ensaio", "indice", "nota-curta", "projeto", "sobre", "carreira"]
const TYPE_SET = new Set(TYPE_TAGS)

const FM_RE = /^---\n([\s\S]*?)\n---\n/
const TAGS_RE = /^tags:[ \t]*\n((?:[ \t]*-[ \t]*.+\n?)*)/m
const DRAFT_RE = /^draft:.*$/m

// Mapa de expectativa de type tag por caminho relativo.
function expectedTypes(rel) {
  if (rel === "index.md" || rel === "Mapa do Jardim.md") return ["indice"]
  if (rel.startsWith("ferramentas/relembrar/")) return ["ferramenta", "nota-curta"]
  if (rel.startsWith("ferramentas/vim/")) return ["ferramenta"]
  if (rel.startsWith("ferramentas/")) return ["ferramenta"]
  if (rel.startsWith("ensaios/")) return ["ensaio"]
  if (rel.startsWith("projetos/")) return ["projeto"]
  if (rel.startsWith("sobre/")) return ["sobre"]
  if (rel.startsWith("carreira/")) return ["carreira"]
  if (rel === "Now.md") return ["sobre"]
  if (rel === "todo.md") return ["nota-curta"]
  return []
}

// Nomes canonicos do catalogo de livros (autores e editoras).
const AUTOR = {
  "Agatha-Christie": "Agatha Christie",
  "Ailton-Krenak": "Ailton Krenak",
  "Aldous-Huxley": "Aldous Huxley",
  "Alexandre-Dumas": "Alexandre Dumas",
  "Alfredo-Saad-Filho": "Alfredo Saad Filho",
  "Alice-Walker": "Alice Walker",
  "Aluisio-Azevedo": "Aluísio Azevedo",
  "Alvares-de-Azevedo": "Álvares de Azevedo",
  "Andrew-Pyper": "Andrew Pyper",
  "Anne-Frank": "Anne Frank",
  "Anthony-Burgess": "Anthony Burgess",
  "Antoine-de-Saint-Exupery": "Antoine de Saint-Exupéry",
  "Apostolos-Doxiadis": "Apostolos Doxiadis",
  "Arnold-Robbins": "Arnold Robbins",
  "Art-Spiegelman": "Art Spiegelman",
  "Artem-Lajko": "Artem Lajko",
  "Arthur-C-Clarke": "Arthur C. Clarke",
  "Ben-Fine": "Ben Fine",
  "Ben-Straub": "Ben Straub",
  "Blaine-Harden": "Blaine Harden",
  "Bram-Stoker": "Bram Stoker",
  "Brandon-Sanderson": "Brandon Sanderson",
  "Brendan-Burns": "Brendan Burns",
  "C-S-Lewis": "C. S. Lewis",
  "Carissa-Veliz": "Carissa Veliz",
  "Carl-Sagan": "Carl Sagan",
  "Charles-Bukowski": "Charles Bukowski",
  "Chen-Zhongshi": "Chen Zhongshi",
  "Chuck-Palahniuk": "Chuck Palahniuk",
  "Cixin-Liu": "Cixin Liu",
  "Clarice-Lispector": "Clarice Lispector",
  "Craig-Thompson": "Craig Thompson",
  "Dan-Brown": "Dan Brown",
  "Daniel-Diehl": "Daniel Diehl",
  "Daniel-Kahneman": "Daniel Kahneman",
  "Daniel-Keyes": "Daniel Keyes",
  "Dante-Alighieri": "Dante Alighieri",
  "Deborah-Curtis": "Deborah Curtis",
  "Drauzio-Varella": "Drauzio Varella",
  "Duncan-Pritchard": "Duncan Pritchard",
  "Eddy-De-Wind": "Eddy De Wind",
  "Edgar-Allan-Poe": "Edgar Allan Poe",
  "Elbert-Hannah": "Elbert Hannah",
  "Emily-Bronte": "Emily Brontë",
  "Fabio-Kerche": "Fábio Kerche",
  "Fiodor-Dostoievski": "Fiódor Dostoiévski",
  "Franck-Thilliez": "Franck Thilliez",
  "Frank-Herbert": "Frank Herbert",
  "Franz-Kafka": "Franz Kafka",
  "Gabriel-Garcia-Marquez": "Gabriel García Márquez",
  "George-Lucas": "George Lucas",
  "George-R-R-Martin": "George R. R. Martin",
  "Gil-Vicente": "Gil Vicente",
  "Grant-Morrison-e-Frank-Quitely": "Grant Morrison e Frank Quitely",
  "H-G-Wells": "H. G. Wells",
  "H-P-Lovecraft": "H. P. Lovecraft",
  "Heather-Morris": "Heather Morris",
  "Helton-Ribeiro": "Helton Ribeiro",
  "Hermann-Hesse": "Hermann Hesse",
  "Ievgueni-Zamiatin": "Ievgueni Zamiatin",
  "Isaac-Asimov": "Isaac Asimov",
  "Isabel-Wilkerson": "Isabel Wilkerson",
  "Itamar-Vieira-Junior": "Itamar Vieira Junior",
  "Ivan-Turgueniev": "Ivan Turgueniev",
  "J-K-Rowling": "J. K. Rowling",
  "JRR-Tolkien": "J. R. R. Tolkien",
  "James-Joyce": "James Joyce",
  "James-Meek": "James Meek",
  "Jane-Austen": "Jane Austen",
  "Jared-Diamond": "Jared Diamond",
  "Jason-Stanley": "Jason Stanley",
  "Jean-Paul-Sartre": "Jean-Paul Sartre",
  "Jo-Soares": "Jo Soares",
  "Joao-Feres-Junior": "João Feres Junior",
  "Joao-Guimaraes-Rosa": "João Guimarães Rosa",
  "Joao-Ubaldo-Ribeiro": "João Ubaldo Ribeiro",
  "Joe-Beda": "Joe Beda",
  "Jones-Manoel-da-Silva": "Jones Manoel da Silva",
  "Jorge-Amado": "Jorge Amado",
  "Jose-Saramago": "José Saramago",
  "Jose-de-Alencar": "José de Alencar",
  "Joseph-Conrad": "Joseph Conrad",
  "Jostein-Gaarder": "Jostein Gaarder",
  "Julio-Verne": "Júlio Verne",
  Kelsey: "Kelsey",
  "Khaled-Hosseini": "Khaled Hosseini",
  "Khalil-Gibran": "Khalil Gibran",
  "L-M-Montgomery": "L. M. Montgomery",
  "Lachlan-Evenson-Hightower": "Lachlan Evenson-Hightower",
  "Linda-Lamb": "Linda Lamb",
  "Liudmila-Ulitskaia": "Liudmila Ulitskaia",
  "Luis-Giffoni": "Luis Giffoni",
  "Machado-de-Assis": "Machado de Assis",
  "Malcolm-X": "Malcolm X",
  "Marc-Orens": "Marc Orens",
  "Margaret-Atwood": "Margaret Atwood",
  "Marques-Rebelo": "Marques Rebelo",
  "Marques-de-Sade": "Marquês de Sade",
  "Mary-Shelley": "Mary Shelley",
  "Matthew-Chrisman": "Matthew Chrisman",
  Maujor: "Maujor",
  "Maurice-Druon": "Maurice Druon",
  "Mo-Yan": "Mo Yan",
  "Murillo-Pocci": "Murillo Pocci",
  "Nicolau-Maquiavel": "Nicolau Maquiavel",
  "Nigel-Poulton": "Nigel Poulton",
  "Nigel-Warburton": "Nigel Warburton",
  "Oscar-Wilde": "Oscar Wilde",
  "Padre-Marcelo-Rossi": "Padre Marcelo Rossi",
  "Paulo-Coelho": "Paulo Coelho",
  "Philip-K-Dick": "Philip K. Dick",
  "Philip-Roth": "Philip Roth",
  "Pierluigi-Piazzi": "Pierluigi Piazzi",
  "Pietro-Libro": "Pietro Libro",
  "Racionais-MCs": "Racionais MC's",
  "Ray-Bradbury": "Ray Bradbury",
  "Reginaldo-Nasser": "Reginaldo Nasser",
  "Robert-Louis-Stevenson": "Robert Louis Stevenson",
  "Rogerio-Menezes": "Rogério Menezes",
  "Scott-Chacon": "Scott Chacon",
  "Shel-Silverstein": "Shel Silverstein",
  Sofocles: "Sófocles",
  "Stella-Carr": "Stella Carr",
  "Stephen-Hawking": "Stephen Hawking",
  "Stephen-King": "Stephen King",
  "Steven-Johnson": "Steven Johnson",
  "Sun-Tzu": "Sun Tzu",
  "Svetlana-Aleksievitch": "Svetlana Aleksievitch",
  "Takeshi-Obata": "Takeshi Obata",
  "Taylor-Jenkins-Reid": "Taylor Jenkins Reid",
  "Thomas-Bulfinch": "Thomas Bulfinch",
  "Thomas-Mann": "Thomas Mann",
  "Tiago-Forte": "Tiago Forte",
  "Tsugumi-Ohba": "Tsugumi Ohba",
  "Umberto-Eco": "Umberto Eco",
  "Vassili-Grossman": "Vassili Grossman",
  "Victor-Hugo": "Victor Hugo",
  "Vijay-Prashad": "Vijay Prashad",
  "William-Golding": "William Golding",
  "William-P-Young": "William P. Young",
  "Yasmina-Khadra": "Yasmina Khadra",
  "Yuval-Noah-Harari": "Yuval Noah Harari",
  "Zygmunt-Bauman": "Zygmunt Bauman",
}

const EDITORA = {
  Agir: "Agir",
  Aleph: "Aleph",
  Alfaguara: "Alfaguara",
  Amazon: "Amazon",
  "America-do-Sul": "América do Sul",
  "Apress-Open": "Apress Open",
  Arqueiro: "Arqueiro",
  "Biblioteca-Azul": "Biblioteca Azul",
  Boitempo: "Boitempo",
  "Circulo-do-Livro": "Círculo do Livro",
  "Companhia-das-Letras": "Companhia das Letras",
  "Companhia-das-Letrinhas": "Companhia das Letrinhas",
  "Companhia-de-Bolso": "Companhia de Bolso",
  Contracorrente: "Contracorrente",
  DC: "DC",
  "DarkSide-Books": "DarkSide Books",
  "Edicoes-Ideal": "Edições Ideal",
  "Editora-34": "Editora 34",
  "Editora-America-do-Sul": "Editora América do Sul",
  "Editora-Contracorrente": "Editora Contracorrente",
  "Editora-Globo": "Editora Globo",
  "Editora-Pandorga": "Editora Pandorga",
  "Editora-Planeta": "Editora Planeta",
  "Estacao-Liberdade": "Estação Liberdade",
  "Expressao-Popular": "Expressão Popular",
  "HarperCollins-Brasil": "HarperCollins Brasil",
  Hedra: "Hedra",
  "Hunter-Books": "Hunter Books",
  Imaginaribooks: "Imaginaribooks",
  "Independently-published": "Publicação independente",
  Intrinseca: "Intrínseca",
  JBC: "JBC",
  "Jose-Olympio": "José Olympio",
  LPM: "L&PM",
  "LPM-Pocket": "L&PM Pocket",
  Leitura: "Leitura",
  Leya: "Leya",
  "Martin-Claret": "Martin Claret",
  "Martins-Fontes": "Martins Fontes",
  Melhoramentos: "Melhoramentos",
  "Murillo-Pocci-Editora-Skull": "Murillo Pocci Editora Skull",
  "Nova-Fronteira": "Nova Fronteira",
  Novatec: "Novatec",
  "OReilly-Media": "O'Reilly Media",
  Objetiva: "Objetiva",
  "Otto-Pierre-Editores": "Otto Pierre Editores",
  "Packt-Publishing": "Packt Publishing",
  "Panini-Books": "Panini Books",
  Paralela: "Paralela",
  "Pe-da-Letra": "Pé da Letra",
  "Penguin-Companhia": "Penguin Companhia",
  Penkal: "Penkal",
  Pioneira: "Pioneira",
  Principis: "Principis",
  "Principium-Editorial": "Principium Editorial",
  "Quadrinhos-na-Cia": "Quadrinhos na Cia",
  Record: "Record",
  Rocco: "Rocco",
  "Rodrigo-Moncks": "Rodrigo Moncks",
  Sa: "Sa",
  Sextante: "Sextante",
  "Simon-and-Schuster": "Simon & Schuster",
  Sol90: "Sol 90",
  Suma: "Suma",
  "Thomas-Nelson-Brasil": "Thomas Nelson Brasil",
  Todavia: "Todavia",
  "Tor-Books": "Tor Books",
  "Tor-Fantasy": "Tor Fantasy",
  Trama: "Trama",
  Ubu: "Ubu",
  "WMF-Martins-Fontes": "WMF Martins Fontes",
  Zahar: "Zahar",
}

function catalogName(tag) {
  const [kind, ...rest] = tag.split("/")
  const slug = rest.join("/")
  const map = kind === "autor" ? AUTOR : kind === "editora" ? EDITORA : null
  if (!map) return tag
  if (Object.prototype.hasOwnProperty.call(map, slug)) return map[slug]
  // fallback: deslugifica simples
  return slug.replace(/-/g, " ")
}

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const st = statSync(full)
    if (st.isDirectory()) {
      if (IGNORE_DIRS.has(entry)) continue
      out.push(...walk(full))
    } else if (entry.endsWith(".md")) {
      if (entry === "todo.md") continue
      out.push(full)
    }
  }
  return out.sort()
}

function parse(raw) {
  const m = raw.match(FM_RE)
  if (!m) return { hasFrontmatter: false, fm: "", body: raw }
  return { hasFrontmatter: true, fm: m[1], body: raw.slice(m[0].length) }
}

function extractTags(fm) {
  const m = fm.match(TAGS_RE)
  if (!m) return []
  return m[1]
    .split("\n")
    .map((l) => l.replace(/^[ \t]*-[ \t]*/, "").trim())
    .filter(Boolean)
}

function extractTitle(fm) {
  const m = fm.match(/^title:[ \t]*(.+)$/m)
  return m ? m[1].trim().replace(/^["']|["']$/g, "") : ""
}

function setTags(fm, tags) {
  const block = ["tags:", ...tags.map((t) => `  - ${t}`)].join("\n")
  if (fm.match(TAGS_RE)) return fm.replace(TAGS_RE, block + "\n")
  const draft = fm.match(DRAFT_RE)
  if (draft) {
    const idx = fm.indexOf(draft[0]) + draft[0].length
    return fm.slice(0, idx) + "\n" + block + fm.slice(idx)
  }
  return block + "\n" + fm
}

function extractInline(body) {
  const found = new Set()
  const lines = body.split("\n")
  let inFence = false
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    if (/^\s*#/.test(line)) continue
    const cleaned = line
      .split(/(\[\[[^\]]*\]\])/g)
      .map((seg) => (seg.startsWith("[[") ? "" : seg))
      .join("")
    for (const m of cleaned.matchAll(/(?<!`)#([A-Za-z][\w/-]*)/g)) found.add(m[1])
  }
  return [...found]
}

function stripInline(body, { catalog = false, inline = false } = {}) {
  const lines = body.split("\n")
  const out = []
  const collected = new Set()
  let inFence = false
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence
      out.push(line)
      continue
    }
    if (inFence || /^\s*#/.test(line)) {
      out.push(line)
      continue
    }
    const newline = line
      .split(/(\[\[[^\]]*\]\])/g)
      .map((seg) => {
        if (seg.startsWith("[[")) return seg
        return seg.replace(/(`[^`]*`)|(#[A-Za-z][\w/-]*)/g, (m, code, tag) => {
          if (code) return code
          const t = tag.slice(1)
          if (t.startsWith("autor/") || t.startsWith("editora/")) {
            if (!catalog) return m
            const name = catalogName(t)
            return name === t ? m : name
          }
          if (!inline) return m
          if (TYPE_SET.has(t)) return t
          collected.add(t)
          return t
        })
      })
      .join("")
    out.push(newline)
  }
  return { body: out.join("\n"), collected: [...collected] }
}

function extractWikilinks(text) {
  const out = new Set()
  for (const m of text.matchAll(/!?\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)) {
    out.add(m[1].trim())
  }
  return [...out]
}

const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")

function loadDocs() {
  return walk(CONTENT).map((abs) => {
    const rel = relative(CONTENT, abs).split("\\").join("/")
    const raw = readFileSync(abs, "utf8")
    const { hasFrontmatter, fm, body } = parse(raw)
    return {
      abs,
      rel,
      raw,
      hasFrontmatter,
      fm,
      body,
      title: extractTitle(fm),
      tags: extractTags(fm),
      inline: extractInline(body),
      links: extractWikilinks(raw),
    }
  })
}

function writeDoc(doc) {
  writeFileSync(doc.abs, doc.raw)
}

const args = new Set(process.argv.slice(2))
const DRY = args.has("--dry-run")
const MODE_CHECK = args.has("--check")
const MODE_CATALOG = args.has("--catalog")
const MODE_INLINE = args.has("--inline")
const MODE_PRUNE = args.has("--prune")
const MODE_TYPES = args.has("--types")
const MODE_CLEAN = args.has("--clean")

const docs = loadDocs()

// ── relatorio ────────────────────────────────────────────────────
function report() {
  const count = new Map()
  for (const d of docs) for (const t of d.tags) count.set(t, (count.get(t) || 0) + 1)

  console.log(`# Auditoria de tags\n`)
  console.log(`Notas: ${docs.length}`)
  console.log(`Tags em frontmatter: ${count.size}`)
  console.log(`Notas com inline: ${docs.filter((d) => d.inline.length).length}`)
  console.log(`Tags inline distintas: ${new Set(docs.flatMap((d) => d.inline)).size}\n`)

  const invalid = []
  for (const d of docs) {
    const exp = expectedTypes(d.rel)
    for (const t of d.tags) if (TYPE_SET.has(t) && !exp.includes(t)) invalid.push([d.rel, t])
  }
  console.log(`## Type tags fora da pasta (${invalid.length})`)
  for (const [rel, t] of invalid) console.log(`  ${rel}: ${t}`)
  const missing = []
  for (const d of docs) {
    for (const t of expectedTypes(d.rel)) if (!d.tags.includes(t)) missing.push([d.rel, t])
  }
  console.log(`\n## Type tags faltando (${missing.length})`)
  for (const [rel, t] of missing) console.log(`  ${rel}: ${t}`)

  const singles = [...count.entries()]
    .filter(([, c]) => c === 1)
    .map(([t]) => t)
    .sort()
  console.log(`\n## Tags com 1 nota (${singles.length})`)
  console.log("  " + singles.join(", "))

  console.log(`\n## Inline por nota`)
  for (const d of docs) if (d.inline.length) console.log(`  ${d.rel}: ${d.inline.join(", ")}`)

  const noteNames = new Set(docs.map((d) => norm(d.rel.split("/").pop().replace(/\.md$/, ""))))
  const titleNames = new Set(docs.map((d) => norm(d.title)))
  const prunable = [...count.entries()].filter(([t, c]) => {
    if (c !== 1) return false
    if (TYPE_SET.has(t)) return false
    if (noteNames.has(norm(t)) || titleNames.has(norm(t))) return false
    if (docs.some((d) => d.links.includes(t))) return false
    return true
  })
  console.log(`\n## Candidatas a remocao pelo criterio (${prunable.length})`)
  console.log(
    "  " +
      prunable
        .map(([t]) => t)
        .sort()
        .join(", "),
  )
}

// ── check ────────────────────────────────────────────────────────
function check() {
  const errors = []
  const warnings = []
  for (const d of docs) {
    if (d.inline.length) errors.push(`${d.rel}: inline ${d.inline.join(", ")}`)
    const exp = expectedTypes(d.rel)
    for (const t of d.tags) {
      if (TYPE_SET.has(t) && !exp.includes(t))
        errors.push(`${d.rel}: type tag '${t}' fora da pasta`)
    }
    for (const t of exp) if (!d.tags.includes(t)) warnings.push(`${d.rel}: falta type tag '${t}'`)
    const seen = new Set()
    for (const t of d.tags) {
      if (seen.has(t)) errors.push(`${d.rel}: tag duplicada '${t}'`)
      seen.add(t)
    }
  }
  const count = new Map()
  for (const d of docs) for (const t of d.tags) count.set(t, (count.get(t) || 0) + 1)
  for (const [t, c] of count) if (c === 1) warnings.push(`tag de 1 nota: ${t}`)
  if (errors.length) {
    console.log(`ERROS (${errors.length})`)
    for (const e of errors) console.log(`  ${e}`)
  }
  if (warnings.length) {
    console.log(`AVISOS (${warnings.length})`)
    for (const w of warnings) console.log(`  ${w}`)
  }
  if (!errors.length && !warnings.length) console.log("ok: sem problemas")
  return errors.length
}

// ── transformacoes ───────────────────────────────────────────────
function applyCatalog() {
  let n = 0
  for (const d of docs) {
    const { body } = stripInline(d.body, { catalog: true })
    if (body !== d.body) {
      d.body = body
      d.raw = d.hasFrontmatter ? `---\n${d.fm}\n---\n${d.body}` : d.body
      n++
      if (!DRY) writeDoc(d)
    }
  }
  console.log(`catalog: ${n} arquivo(s) alterado(s)`)
}

function applyInline() {
  const vocab = new Set()
  for (const d of docs) for (const t of d.tags) vocab.add(t)
  let n = 0
  for (const d of docs) {
    const { body, collected } = stripInline(d.body, { inline: true })
    if (!collected.length && body === d.body) continue
    d.body = body
    const merged = [...d.tags]
    for (const t of collected) if (vocab.has(t) && !merged.includes(t)) merged.push(t)
    d.tags = merged
    d.fm = setTags(d.fm, merged)
    d.raw = d.hasFrontmatter ? `---\n${d.fm}\n---\n${d.body}` : d.body
    n++
    if (!DRY) writeDoc(d)
  }
  console.log(`inline: ${n} arquivo(s) alterado(s)`)
}

function applyTypes() {
  let n = 0
  for (const d of docs) {
    const exp = expectedTypes(d.rel)
    const others = d.tags.filter((t) => !TYPE_SET.has(t))
    const merged = [...exp, ...others.filter((t) => !exp.includes(t))]
    if (merged.length === d.tags.length && merged.every((t, i) => t === d.tags[i])) continue
    d.tags = merged
    d.fm = setTags(d.fm, merged)
    d.raw = d.hasFrontmatter ? `---\n${d.fm}\n---\n${d.body}` : d.raw
    n++
    if (!DRY) writeDoc(d)
  }
  console.log(`types: ${n} arquivo(s) alterado(s)`)
}

function applyPrune() {
  const count = new Map()
  for (const d of docs) for (const t of d.tags) count.set(t, (count.get(t) || 0) + 1)
  const noteNames = new Set(docs.map((d) => norm(d.rel.split("/").pop().replace(/\.md$/, ""))))
  const titleNames = new Set(docs.map((d) => norm(d.title)))
  const linked = new Set(docs.flatMap((d) => d.links))
  let n = 0
  for (const d of docs) {
    const kept = d.tags.filter((t) => {
      if (count.get(t) !== 1) return true
      if (TYPE_SET.has(t)) return true
      if (noteNames.has(norm(t)) || titleNames.has(norm(t))) return true
      if (linked.has(t)) return true
      return false
    })
    if (kept.length === d.tags.length) continue
    d.tags = kept
    d.fm = setTags(d.fm, kept)
    d.raw = `---\n${d.fm}\n---\n${d.body}`
    n++
    if (!DRY) writeDoc(d)
  }
  console.log(`prune: ${n} arquivo(s) alterado(s)`)
}

if (MODE_CHECK) process.exit(check())
if (MODE_CLEAN) {
  applyCatalog()
  docs.forEach((d) => {
    d.tags = extractTags(d.fm)
    d.inline = extractInline(d.body)
  })
  applyInline()
  docs.forEach((d) => {
    d.tags = extractTags(d.fm)
    d.links = extractWikilinks(d.raw)
  })
  applyPrune()
  applyTypes()
} else {
  if (MODE_CATALOG) applyCatalog()
  if (MODE_INLINE) applyInline()
  if (MODE_PRUNE) applyPrune()
  if (MODE_TYPES) applyTypes()
  if (!MODE_CATALOG && !MODE_INLINE && !MODE_PRUNE && !MODE_TYPES) report()
}
