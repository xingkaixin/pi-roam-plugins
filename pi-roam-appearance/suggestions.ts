import { family, maxLength } from "./fonts.ts";

const ui = [
  "system-ui", "SF Pro", "SF Pro Text", "SF Pro Display", "SF Pro Rounded", "PingFang SC", "PingFang TC",
  "PingFang HK", "Hiragino Sans", "Apple SD Gothic Neo", "Inter", "Helvetica Neue", "Avenir Next", "Arial",
  "Segoe UI", "Microsoft YaHei", "Noto Sans SC", "Noto Sans TC", "Noto Sans JP", "Noto Sans KR", "Roboto",
  "Source Han Sans SC", "WenQuanYi Micro Hei", "Niphra Sans", "sans-serif",
];
const prose = [
  "LXGW WenKai", "Songti SC", "Songti TC", "Kaiti SC", "STSong", "STKaiti", "Hiragino Mincho ProN",
  "Noto Serif SC", "Source Han Serif SC", "Georgia", "Charter", "Palatino", "Times New Roman", "serif",
];
const code = [
  "ui-monospace", "SF Mono", "Menlo", "Monaco", "JetBrains Mono", "JetBrainsMono Nerd Font",
  "JetBrainsMono Nerd Font Mono", "JetBrainsMonoNL Nerd Font", "Maple Mono", "Maple Mono NF CN", "Maple Mono CN",
  "LXGW WenKai Mono", "Google Sans Code", "Ioskeley Mono", "Ioskeley Mono Term", "IoskeleyMono Nerd Font",
  "Hack", "Hack Nerd Font", "Hack NF", "Fira Code", "Fira Mono", "Cascadia Code", "Cascadia Mono", "Consolas",
  "Inconsolata", "Iosevka", "DejaVu Sans Mono", "Liberation Mono", "Courier New", "Ubuntu Mono", "Source Code Pro",
  "IBM Plex Mono", "Space Mono", "Roboto Mono", "Sarasa Mono SC", "Menlo for Powerline", "monospace",
];

export type FontChoices = Record<"ui" | "content" | "terminal", string[]>;

// Opening several local fonts for the first time can be slow in WebKit. Do
// small batches while settings are open, not in a focus or keystroke handler.
export function scanFonts(ready: (choices: FontChoices) => void): () => void {
  const pending = [...ui, ...prose, ...code];
  const found = new Set<string>();
  function next() {
    for (const name of renderedFonts(pending.splice(0, 4))) found.add(name);
    if (pending.length) {
      timer = window.setTimeout(next, 0);
      return;
    }
    ready({
      ui: [...found],
      content: [...prose, ...code, ...ui].filter(name => found.has(name)),
      terminal: code.filter(name => found.has(name)),
    });
  }
  let timer = window.setTimeout(next, 0);
  return () => window.clearTimeout(timer);
}

// WebKit can use installed families for page text while canvas.measureText
// silently uses the fallback. Measure in the same layout engine as the UI.
function renderedFonts(choices: string[]): string[] {
  const container = document.createElement("div");
  container.setAttribute("aria-hidden", "true");
  container.style.cssText = "position:fixed;inset:0 auto auto 0;width:0;height:0;overflow:hidden;visibility:hidden;contain:strict";
  function sample(stack: string) {
    const text = document.createElement("span");
    text.style.cssText = "display:block;width:max-content;white-space:pre;font-size:32px";
    text.style.fontFamily = stack;
    text.textContent = "WWii 0123 字形 あ한";
    container.append(text);
    return text;
  }

  // Build all samples before reading any widths, so each batch costs one layout.
  // A real face may match one fallback's metrics; compare to two baselines.
  const groups = ["monospace", "serif"].map(base => ({
    baseline: sample(base),
    samples: choices.map(name => sample(family(name, base))),
  }));
  document.body.append(container);
  try {
    const widths = groups.map(group => group.baseline.getBoundingClientRect().width);
    return choices.filter((_, i) => groups.some((group, j) =>
      group.samples[i].getBoundingClientRect().width !== widths[j]));
  } finally {
    container.remove();
  }
}

// Replace just the family at the caret. Keep any fallback names on either side.
export function suggestions(choices: string[], value: string, caret: number, filter: boolean) {
  const left = value.slice(0, caret);
  const start = Math.max(left.lastIndexOf(","), left.lastIndexOf("，")) + 1;
  const separator = value.slice(caret).search(/[,，]/);
  const end = separator < 0 ? value.length : caret + separator;
  const before = value.slice(0, start);
  const after = value.slice(end);
  const normalize = (part: string) => part.toLowerCase().replace(/[\s"'_-]/g, "");
  const query = filter ? normalize(value.slice(start, end)) : "";
  const used = (before + after).split(/[,，]/).map(normalize);
  return choices.filter(name => normalize(name).includes(query) && !used.includes(normalize(name)))
    .map(name => ({ name, value: `${before}${before ? " " : ""}${name}${after}` }))
    .filter(option => option.value.length <= maxLength);
}
