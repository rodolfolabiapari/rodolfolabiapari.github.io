#!/usr/bin/env node
// Static file server with clean URLs, for Quartz preview builds.
//
// Usage: node scripts/preview-server.mjs [root] [port]
// Defaults: /tmp/opencode/blog-preview-v5 and 8090.
import { createServer } from "node:http"
import { createReadStream, existsSync, statSync } from "node:fs"
import { extname, join, normalize, resolve } from "node:path"

const root = resolve(process.argv[2] ?? "/tmp/opencode/blog-preview-v5")
const port = Number(process.argv[3] ?? 8090)

const types = {
  ".avif": "image/avif",
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
}

function fileFor(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0])
  const target = normalize(join(root, decoded))
  if (!target.startsWith(root)) return null

  const candidates = []
  if (decoded.endsWith("/")) {
    candidates.push(join(target, "index.html"))
  } else {
    candidates.push(target)
    candidates.push(`${target}.html`)
    candidates.push(join(target, "index.html"))
  }

  return (
    candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile()) ?? null
  )
}

const server = createServer((req, res) => {
  const file = fileFor(req.url ?? "/")
  if (!file) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" })
    res.end("404\n")
    return
  }

  res.writeHead(200, {
    "content-type": types[extname(file).toLowerCase()] ?? "application/octet-stream",
    "cache-control": "no-store",
  })
  createReadStream(file).pipe(res)
})

server.listen(port, "0.0.0.0", () => {
  console.log(`preview: http://localhost:${port} (root: ${root})`)
})
