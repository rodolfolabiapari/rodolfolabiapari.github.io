#!/usr/bin/env node
// Convert large PNG/JPEG attachments to WebP and rewrite their references.
//
// Usage:
//   node scripts/optimize-images.mjs [--dry-run] [--check] [--keep-originals]
//     [--quality 80] [--max-width 1600] [--min-size 200]
//
// --check exits 1 when a large/oversized raster image still exists, so CI or a
// pre-commit hook can block it. Small images below --min-size are left alone.
import {
  existsSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs"
import { basename, extname, join, relative } from "node:path"
import sharp from "sharp"

const root = process.cwd()
const attachmentsDir = join(root, "content", "Anexos")
const contentDir = join(root, "content")
const textExtensions = new Set([".md", ".canvas", ".base"])
const rasterExtensions = new Set([".png", ".jpg", ".jpeg"])

const args = process.argv.slice(2)
const hasFlag = (flag) => args.includes(flag)
const valueOf = (flag, fallback) => {
  const index = args.indexOf(flag)
  if (index === -1) return fallback
  const value = Number(args[index + 1])
  return Number.isFinite(value) ? value : fallback
}

const dryRun = hasFlag("--dry-run")
const check = hasFlag("--check")
const keepOriginals = hasFlag("--keep-originals")
const quality = valueOf("--quality", 80)
const maxWidth = valueOf("--max-width", 1600)
const minSize = valueOf("--min-size", 200) * 1024

const formatMb = (bytes) => `${(bytes / 1048576).toFixed(2)} MB`

function walk(dir) {
  const files = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".obsidian" || entry.name === "graphify-out") continue
    const path = join(dir, entry.name)
    if (entry.isDirectory()) files.push(...walk(path))
    else files.push(path)
  }
  return files
}

function isCandidate(file, stat, metadata) {
  return (
    rasterExtensions.has(extname(file).toLowerCase()) &&
    (stat.size >= minSize || (metadata.width ?? 0) > maxWidth)
  )
}

async function inspect() {
  const candidates = []
  for (const name of readdirSync(attachmentsDir)) {
    const file = join(attachmentsDir, name)
    const stat = statSync(file)
    if (!stat.isFile()) continue
    if (!rasterExtensions.has(extname(name).toLowerCase())) continue
    const metadata = await sharp(file).metadata()
    if (!isCandidate(file, stat, metadata)) continue
    candidates.push({ file, name, stat, metadata })
  }
  return candidates
}

function rewriteReferences(map) {
  if (map.size === 0) return 0
  let changed = 0
  for (const file of walk(contentDir)) {
    if (!textExtensions.has(extname(file).toLowerCase())) continue
    const before = readFileSync(file, "utf8")
    let after = before
    for (const [oldName, newName] of map) {
      after = after.split(oldName).join(newName)
      after = after.split(encodeURIComponent(oldName)).join(encodeURIComponent(newName))
    }
    if (after !== before) {
      writeFileSync(file, after)
      changed++
      console.log(`  link: ${relative(root, file)}`)
    }
  }
  return changed
}

async function main() {
  if (!existsSync(attachmentsDir)) {
    console.error(`attachments directory not found: ${attachmentsDir}`)
    process.exit(1)
  }

  const candidates = await inspect()
  if (candidates.length === 0) {
    console.log("No large PNG/JPEG attachments found.")
    return
  }

  console.log(`Candidates: ${candidates.length}`)
  for (const candidate of candidates) {
    console.log(
      `  ${formatMb(candidate.stat.size)} ${candidate.metadata.width}x${candidate.metadata.height} ${candidate.name}`,
    )
  }

  if (check) {
    console.error(
      `\nUnoptimized images found. Run \`npm run images\` to convert them to WebP (min-size ${minSize / 1024} KB, max-width ${maxWidth}px).`,
    )
    process.exitCode = 1
    return
  }

  const planned = []
  for (const candidate of candidates) {
    const stem = basename(candidate.name, extname(candidate.name))
    let target = join(attachmentsDir, `${stem}.webp`)
    if (existsSync(target)) target = join(attachmentsDir, `${stem}-optimized.webp`)

    const temp = join(attachmentsDir, `.${stem}.tmp.webp`)
    let pipeline = sharp(candidate.file).rotate()
    if ((candidate.metadata.width ?? 0) > maxWidth) {
      pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true })
    }
    await pipeline.webp({ quality, effort: 4 }).toFile(temp)

    const outputSize = statSync(temp).size
    if (outputSize >= candidate.stat.size * 0.9) {
      rmSync(temp, { force: true })
      console.log(`  skip ${candidate.name}: WebP would be ${formatMb(outputSize)}`)
      continue
    }

    planned.push({ ...candidate, temp, target, outputSize })
  }

  if (planned.length === 0) {
    console.log("No image was worth converting.")
    return
  }

  const map = new Map(planned.map((item) => [item.name, basename(item.target)]))

  console.log(`\n${dryRun ? "Would convert" : "Converting"} ${planned.length} image(s):`)
  let saved = 0
  for (const item of planned) {
    console.log(
      `  ${item.name} -> ${basename(item.target)} (${formatMb(item.stat.size)} -> ${formatMb(item.outputSize)})`,
    )
    saved += item.stat.size - item.outputSize
  }
  console.log(`Estimated savings: ${formatMb(saved)}`)

  if (dryRun) {
    for (const item of planned) rmSync(item.temp, { force: true })
    console.log("Dry run: no references or files changed.")
    return
  }

  const changedFiles = rewriteReferences(map)
  for (const item of planned) {
    renameSync(item.temp, item.target)
    if (!keepOriginals) rmSync(item.file, { force: true })
  }

  console.log(
    `Done: ${planned.length} converted, ${changedFiles} file(s) with updated links, ${formatMb(saved)} saved.`,
  )
  if (keepOriginals) console.log("Originals kept (--keep-originals).")
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
