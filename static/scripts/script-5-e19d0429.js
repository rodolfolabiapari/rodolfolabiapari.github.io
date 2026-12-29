// Camada semântica (graphify): renderiza a constelação no Mapa do Jardim e
// o bloco "Relacionadas por assunto" nas notas. Dados em /static/constelacao.json.
;(() => {
  if (window.__jardimConstelacao) return
  window.__jardimConstelacao = true

  let modelPromise = null

  function staticUrl() {
    if (typeof window.quartzStaticUrl === "string") return window.quartzStaticUrl
    return new URL("/static/", location.href).href
  }

  function el(tag, className, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
  }

  function loadModel() {
    if (!modelPromise) {
      const base = staticUrl()
      const dataPromise = fetch(new URL("constelacao.json", base))
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null)
      const indexPromise =
        typeof fetchData !== "undefined" && fetchData
          ? fetchData
          : fetch(new URL("contentIndex.json", base)).then((response) => response.json())
      modelPromise = Promise.all([dataPromise, Promise.resolve(indexPromise).catch(() => ({}))])
        .then(([data, index]) => {
          if (!data) return null
          const entries = Object.values(index || {})
          const bySlug = new Map()
          const byPath = new Map()
          for (const entry of entries) {
            if (!entry || !entry.slug) continue
            bySlug.set(entry.slug, entry)
            if (entry.filePath) byPath.set(entry.filePath, entry)
          }
          const root = new URL("../", base).href
          return { data, bySlug, byPath, root }
        })
        .catch(() => null)
    }
    return modelPromise
  }

  function noteLink(filePath, title, model) {
    const entry = model.byPath.get(filePath)
    if (!entry) return el("span", "jardim-constelacao-sem-link", title || filePath)
    const link = document.createElement("a")
    link.className = "internal internal-link"
    link.href = new URL(entry.slug, model.root).href
    link.dataset.slug = entry.slug
    link.textContent = title || entry.title || filePath
    return link
  }

  function renderConstellation(container, model) {
    if (!container || container.dataset.pronto === "1") return
    const { data } = model
    container.dataset.pronto = "1"
    container.classList.add("jardim-constelacao")
    container.replaceChildren()

    container.append(
      el(
        "p",
        "jardim-constelacao-aviso",
        `Camada automática gerada pelo graphify: ${data.notes_count} notas agrupadas em ${data.communities.length} comunidades. Não substitui os wikilinks.`,
      ),
    )

    const indice = el("div", "jardim-constelacao-indice")
    data.communities.forEach((community, index) => {
      const group = el("section", "jardim-constelacao-grupo")
      group.dataset.cor = String(index % 8)

      const heading = el("h3")
      heading.append(el("i", "jardim-constelacao-marca"))
      heading.append(document.createTextNode(community.name))
      group.append(heading)

      const notes = el("p", "jardim-constelacao-notas")
      community.notes.forEach((note, noteIndex) => {
        if (noteIndex > 0) notes.append(document.createTextNode(", "))
        notes.append(noteLink(note.filePath, note.title, model))
      })
      group.append(notes)

      if (community.concepts.length > 0) {
        group.append(
          el("p", "jardim-constelacao-conceitos", `Conceitos: ${community.concepts.join(", ")}`),
        )
      }
      indice.append(group)
    })
    container.append(indice)

    if (data.surprising && data.surprising.length > 0) {
      const section = el("section", "jardim-constelacao-pontes")
      section.append(el("h3", "", "Pontes entre grupos"))
      const list = el("ul", "jardim-constelacao-pontes-lista")
      for (const item of data.surprising.slice(0, 6)) {
        const li = el("li")
        li.append(noteLink(item.from.filePath, item.from.title, model))
        li.append(el("span", "jardim-constelacao-seta", " -> "))
        li.append(noteLink(item.to.filePath, item.to.title, model))
        if (item.via.length > 0) {
          li.append(el("span", "jardim-constelacao-via", `via ${item.via.join(", ")}`))
        }
        list.append(li)
      }
      section.append(list)
      container.append(section)
    }
  }

  function renderRelated(article, entry, model) {
    if (!article || article.querySelector(".jardim-constelacao-nota")) return
    const items = model.data.related?.[entry.filePath]
    if (!Array.isArray(items) || items.length === 0) return

    const section = el("section", "jardim-constelacao-nota")
    section.append(el("h2", "", "Relacionadas por assunto"))
    section.append(
      el(
        "p",
        "jardim-constelacao-aviso",
        "Sugestões automáticas por proximidade de conteúdo (graphify). Não são links manuais.",
      ),
    )
    const list = el("ul", "jardim-constelacao-relacionadas")
    for (const item of items.slice(0, 5)) {
      const li = el("li")
      li.append(noteLink(item.filePath, item.title, model))
      if (item.via && item.via.length > 0) {
        li.append(el("span", "jardim-constelacao-via", `via ${item.via.join(", ")}`))
      }
      list.append(li)
    }
    section.append(list)
    article.append(section)
  }

  async function refresh() {
    const model = await loadModel()
    if (!model) return

    const container = document.querySelector("[data-jardim-constelacao]")
    if (container) renderConstellation(container, model)

    const slug = document.body?.dataset?.slug
    if (!slug) return
    const entry = model.bySlug.get(slug)
    if (!entry) return
    const article =
      document.querySelector("article .markdown-preview-view") || document.querySelector("article")
    if (article) renderRelated(article, entry, model)
  }

  document.addEventListener("nav", () => {
    refresh().catch(() => {})
  })
  document.addEventListener("render", () => {
    refresh().catch(() => {})
  })
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      refresh().catch(() => {})
    })
  } else {
    refresh().catch(() => {})
  }
})()
