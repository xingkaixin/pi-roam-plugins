export function installGuard(doc: Document) {
  function onKeyDown(event: KeyboardEvent) {
    // Roam already ignores isComposing. WebKit may clear it before dispatching
    // the commit Enter, but still marks that key as IME-processed (229).
    if (event.key !== "Enter" || event.isComposing || event.keyCode !== 229) return;
    if (event.shiftKey || event.metaKey || event.ctrlKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    if (!event.target.closest("[data-composer-field] [data-message]")) return;
    // Keep the native IME default action; only bypass the app's send shortcut.
    event.stopPropagation();
  }
  doc.addEventListener("keydown", onKeyDown, { capture: true });
  return () => doc.removeEventListener("keydown", onKeyDown, { capture: true });
}
