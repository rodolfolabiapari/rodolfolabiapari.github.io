#!/usr/bin/env node
// Generate the favicon and the fallback Open Graph image from inline SVG.
//
// Usage: node scripts/make-brand-assets.mjs
import { join } from "node:path"
import sharp from "sharp"

const staticDir = join(process.cwd(), "quartz", "static")
const background = "#284b63"
const paper = "#faf8f8"
const ink = "#2b2b2b"
const muted = "#4e4e4e"
const accent = "#284b63"
const font = "'Liberation Sans', sans-serif"

function monogram(size, fontSize) {
  return `
    <rect width="${size}" height="${size}" rx="${size * 0.18}" fill="${background}" />
    <text x="${size / 2}" y="${size * 0.66}" text-anchor="middle"
      font-family="${font}" font-size="${fontSize}" font-weight="700" fill="${paper}">RL</text>
  `
}

async function writePng(name, width, height, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    ${body}
  </svg>`
  const target = join(staticDir, name)
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(target)
  console.log(`wrote ${target}`)
}

await writePng("icon.png", 512, 512, monogram(512, 220))

const og = `
  <rect width="1200" height="630" fill="${paper}" />
  <rect width="1200" height="14" fill="${accent}" />
  <g transform="translate(80 80)">${monogram(96, 42)}</g>
  <text x="80" y="310" font-family="${font}" font-size="76" font-weight="700" fill="${ink}">
    Rodolfo's Lab
  </text>
  <text x="80" y="398" font-family="${font}" font-size="76" font-weight="700" fill="${ink}">
    Micro Blog
  </text>
  <text x="80" y="468" font-family="${font}" font-size="32" fill="${muted}">
    Infraestrutura, ferramentas, leitura e vida.
  </text>
  <text x="80" y="560" font-family="${font}" font-size="28" fill="${accent}">
    rodolfolabiapari.github.io
  </text>
`
await writePng("og-image.png", 1200, 630, og)
