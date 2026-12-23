
if (!window.__quartzSearchSlash) {
  window.__quartzSearchSlash = true

  // Mostra "/" dentro do campo de busca (lado direito) como dica do atalho.
  const addHint = () => {
    document.querySelectorAll(".search .search-button").forEach((button) => {
      button.setAttribute("aria-keyshortcuts", "/")
      const label = button.querySelector("p")
      if (!label || label.querySelector(".search-slash-key")) return
      const key = document.createElement("kbd")
      key.className = "search-slash-key"
      key.textContent = "/"
      key.setAttribute("aria-hidden", "true")
      label.append(" ", key)
    })
  }
  addHint()
  document.addEventListener("nav", addHint)
  document.addEventListener("render", addHint)

  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.isComposing) return
    const target = e.target
    const active = document.activeElement
    const isTextInput = (el) =>
      el instanceof HTMLElement &&
      (el.isContentEditable || el.matches("input, textarea, select"))
    if (isTextInput(target) || isTextInput(active)) return
    const button = document.querySelector(".search .search-button")
    if (!button) return
    e.preventDefault()
    button.click()
  })
}
