// Comportamentos do jardim no cliente:
// - "O que mudou" na nota, com popover das últimas mudanças (+/- palavras)
// - selos NOVO / ATUALIZADO e delta nos "Recentes"
// - links internos já visitados ficam mais discretos
// - botão "Surpreenda-me" (abre uma nota publicada aleatória)
;(() => {
  if (window.__jardimVida) return
  window.__jardimVida = true

  const VISITED_KEY = "jardim-visitadas"
  const MAX_VISITED = 1200

  let visited = loadVisited()
  let modelPromise = null

  function loadVisited() {
    try {
      const raw = localStorage.getItem(VISITED_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      return new Set(Array.isArray(parsed) ? parsed : [])
    } catch {
      return new Set()
    }
  }

  function saveVisited() {
    try {
      const values = [...visited].slice(-MAX_VISITED)
      localStorage.setItem(VISITED_KEY, JSON.stringify(values))
    } catch {
      // armazenamento indisponível (modo privado etc.)
    }
  }

  function normalizeKey(value) {
    let s = String(value || "")
    try {
      s = decodeURIComponent(s)
    } catch {
      // mantém o valor original
    }
    return s
      .replace(/^https?:\/\/[^/]+/i, "")
      .replace(/^\/+|\/+$/g, "")
      .replace(/\.html$/i, "")
      .replace(/\/index$/i, "")
      .toLowerCase()
  }

  function currentPageKey() {
    const slug = document.body?.dataset?.slug
    if (slug) return normalizeKey(slug)
    const key = normalizeKey(location.pathname)
    return key === "" ? "index" : key
  }

  function linkKey(anchor) {
    const raw = anchor.getAttribute("href")
    if (!raw || raw.startsWith("#")) return null
    try {
      const url = new URL(raw, location.href)
      if (url.origin !== location.origin) return null
      const key = normalizeKey(url.pathname)
      return key === "" ? "index" : key
    } catch {
      return null
    }
  }

  function loadModel() {
    if (!modelPromise) {
      const base =
        typeof fetchData !== "undefined" && fetchData
          ? fetchData
          : fetch("/static/contentIndex.json").then((response) => response.json())
      modelPromise = Promise.resolve(base)
        .then((index) => {
          const entries = Object.values(index || {})
          const byKey = new Map()
          for (const entry of entries) {
            if (!entry || !entry.slug) continue
            byKey.set(normalizeKey(entry.slug), entry)
          }
          const candidates = entries.filter(
            (entry) =>
              entry &&
              entry.jardim &&
              /^(ferramentas|ensaios|projetos|carreira|sobre)\//.test(entry.filePath || ""),
          )
          return { entries, byKey, candidates }
        })
        .catch(() => ({ entries: [], byKey: new Map(), candidates: [] }))
    }
    return modelPromise
  }

  function dayMs(iso) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "")
    if (!match) return NaN
    return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  }

  function isNewNote(note) {
    if (!note || !note.generated || !note.created) return false
    const diff = Math.round((dayMs(note.generated) - dayMs(note.created)) / 86400000)
    const windowDays = Number.isFinite(note.newDays) ? note.newDays : 14
    return diff >= 0 && diff <= windowDays
  }

  function formatDate(iso) {
    const touched = dayMs(iso)
    if (!Number.isFinite(touched)) return iso || ""
    return new Intl.DateTimeFormat("pt-BR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(touched))
  }

  function formatNumber(value) {
    return new Intl.NumberFormat("pt-BR").format(Number(value) || 0)
  }

  function plural(count, one, many) {
    return count === 1 ? one : many
  }

  function formatDelta(added, removed) {
    const parts = []
    if (added > 0) parts.push("+" + formatNumber(added))
    if (removed > 0) parts.push("-" + formatNumber(removed))
    if (parts.length === 0) return "sem mudança de texto"
    const total = Math.max(added, removed)
    return parts.join(" / ") + " " + plural(total, "palavra", "palavras")
  }

  function summaryDelta(note, isNew) {
    if (isNew) return formatNumber(note.words) + " " + plural(note.words, "palavra", "palavras")
    const rev = (note.history || [])[0]
    if (!rev) return ""
    const parts = []
    if (rev.added > 0) parts.push("+" + formatNumber(rev.added))
    if (rev.removed > 0) parts.push("-" + formatNumber(rev.removed))
    if (parts.length === 0) return ""
    const total = Math.max(rev.added, rev.removed)
    return parts.join(" / ") + " " + plural(total, "palavra", "palavras")
  }

  function badgeFor(note, isNew) {
    const badge = document.createElement("span")
    badge.className = "jardim-badge " + (isNew ? "jardim-badge-novo" : "jardim-badge-atualizado")
    badge.textContent = isNew ? "NOVO" : "ATUALIZADO"
    if (isNew && note.created) {
      badge.title = "Criada em " + formatDate(note.created)
    } else if (note.updated) {
      badge.title = "Última mudança em " + formatDate(note.updated)
    }
    return badge
  }

  async function decorateRecentNotes() {
    if (!document.querySelector(".recent-notes .recent-li")) return
    const { byKey } = await loadModel()
    if (!byKey.size) return
    const items = Array.from(document.querySelectorAll(".recent-notes .recent-li"))
    for (const item of items) {
      if (item.dataset.jardim === "done") continue
      const link = item.querySelector("a.internal[href]")
      if (!link) continue
      const key = linkKey(link)
      const entry = key ? byKey.get(key) : null
      const note = entry && entry.jardim
      if (!note) {
        item.classList.add("jardim-recent-hidden")
        continue
      }
      item.dataset.jardim = "done"

      const isNew = isNewNote(note)
      const heading = item.querySelector(".desc h3") || link.parentElement
      if (heading && !heading.querySelector(".jardim-badge")) {
        heading.appendChild(document.createTextNode(" "))
        heading.appendChild(badgeFor(note, isNew))
      }
      const delta = summaryDelta(note, isNew)
      const meta = item.querySelector(".meta")
      if (meta && delta && !meta.querySelector(".jardim-delta")) {
        const span = document.createElement("span")
        span.className = "jardim-delta"
        span.textContent = delta
        meta.appendChild(span)
      }
    }
  }

  async function decoratePageHistory() {
    const key = currentPageKey()
    if (!key || key === "index") return
    const { byKey } = await loadModel()
    const entry = byKey.get(key)
    const note = entry && entry.jardim
    if (!note || !Array.isArray(note.history) || note.history.length === 0) return
    if (currentPageKey() !== key) return
    if (document.querySelector(".jardim-mudancas")) return

    const meta =
      document.querySelector(".page-header .content-meta") ||
      document.querySelector(".content-meta")
    if (!meta || !meta.parentElement) return

    const wrap = document.createElement("div")
    wrap.className = "jardim-mudancas-wrap"

    const details = document.createElement("details")
    details.className = "jardim-mudancas"
    const summary = document.createElement("summary")
    summary.textContent = "(Histórico de mudanças desta nota)"
    details.appendChild(summary)

    const panel = document.createElement("div")
    panel.className = "jardim-mudancas-painel"

    const title = document.createElement("p")
    title.className = "jardim-mudancas-titulo"
    title.textContent = "Últimas mudanças"
    panel.appendChild(title)

    const list = document.createElement("ul")
    list.className = "jardim-mudancas-lista"
    for (const rev of note.history) {
      const item = document.createElement("li")
      const time = document.createElement("time")
      time.dateTime = rev.date
      time.textContent = formatDate(rev.date)
      const delta = document.createElement("span")
      delta.className = "jardim-delta"
      delta.textContent = formatDelta(rev.added, rev.removed)
      item.append(time, delta)
      list.appendChild(item)
    }
    panel.appendChild(list)

    const footer = document.createElement("p")
    footer.className = "jardim-mudancas-rodape"
    const words = formatNumber(note.words) + " " + plural(note.words, "palavra", "palavras")
    footer.textContent = note.created ? words + " - criada em " + formatDate(note.created) : words
    panel.appendChild(footer)

    details.appendChild(panel)
    wrap.appendChild(details)
    meta.insertAdjacentElement("afterend", wrap)
  }

  function markVisitedLinks() {
    const links = document.querySelectorAll("a.internal[href]")
    for (const link of links) {
      if (link.classList.contains("broken")) continue
      const key = linkKey(link)
      if (!key) continue
      if (visited.has(key)) {
        link.dataset.visited = "true"
      } else if (link.dataset.visited) {
        delete link.dataset.visited
      }
    }
  }

  function markCurrentVisited() {
    const key = currentPageKey()
    if (key && !visited.has(key)) {
      visited.add(key)
      saveVisited()
    }
    markVisitedLinks()
  }

  async function openRandomNote() {
    const { candidates } = await loadModel()
    if (!candidates.length) return
    const current = currentPageKey()
    const pool = candidates.filter((entry) => normalizeKey(entry.slug) !== current)
    const choices = pool.length ? pool : candidates
    const pick = choices[Math.floor(Math.random() * choices.length)]
    if (!pick || !pick.slug) return
    const url = new URL("/" + String(pick.slug).replace(/^\/+/, ""), location.origin)
    if (typeof window.spaNavigate === "function") {
      window.spaNavigate(url, false)
    } else {
      location.href = url.href
    }
  }

  function syncBuscaQuery(bar) {
    const url = new URL(location.href)
    const value = bar.value.trim()
    if (value) url.searchParams.set("q", value)
    else url.searchParams.delete("q")
    history.replaceState(null, "", url)
  }

  function openSearchPage() {
    if (currentPageKey() !== "busca") return
    const query = new URLSearchParams(location.search).get("q") || ""
    let attempts = 0
    const tryOpen = () => {
      const container = document.querySelector(".search .search-container")
      const button = document.querySelector(".search .search-button")
      const bar = document.querySelector(".search .search-bar")
      if (!container || !button || !bar) {
        if (attempts++ < 25) setTimeout(tryOpen, 100)
        return
      }
      if (!container.classList.contains("active")) button.click()
      if (!container.classList.contains("active")) {
        if (attempts++ < 25) setTimeout(tryOpen, 100)
        return
      }
      if (query) {
        bar.value = query
        bar.dispatchEvent(new Event("input", { bubbles: true }))
      }
      if (!bar.dataset.jardimBuscaSync) {
        bar.dataset.jardimBuscaSync = "1"
        bar.addEventListener("input", () => syncBuscaQuery(bar))
      }
      bar.focus()
    }
    setTimeout(tryOpen, 60)
  }

  function refresh() {
    markCurrentVisited()
    decorateRecentNotes().catch(() => {})
    decoratePageHistory().catch(() => {})
    openSearchPage()
  }

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null
    if (!target) return

    const randomButton = target.closest("[data-jardim-random]")
    if (randomButton) {
      event.preventDefault()
      openRandomNote().catch(() => {})
      return
    }

    const searchButton = target.closest("[data-jardim-abrir-busca]")
    if (searchButton) {
      event.preventDefault()
      const button = document.querySelector(".search .search-button")
      if (button instanceof HTMLElement) button.click()
      return
    }

    const anchor = target.closest("a.internal[href]")
    if (
      anchor &&
      !anchor.classList.contains("broken") &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      const key = linkKey(anchor)
      if (key && !visited.has(key)) {
        visited.add(key)
        saveVisited()
        markVisitedLinks()
      }
    }

    for (const details of document.querySelectorAll(".jardim-mudancas[open]")) {
      if (!details.contains(target)) details.removeAttribute("open")
    }
  })

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return
    for (const details of document.querySelectorAll(".jardim-mudancas[open]")) {
      details.removeAttribute("open")
    }
  })

  document.addEventListener("nav", refresh)
  document.addEventListener("render", refresh)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refresh)
  } else {
    refresh()
  }
})()
