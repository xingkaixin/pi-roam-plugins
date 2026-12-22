export const maxLength = 200;
export const sans = '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';
export const mono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

// Accept local family names, never raw CSS. Preserve generic fallbacks and quote
// individual names so a comma-separated list also works in Pi's font shorthands.
const generic = /^(?:system-ui|sans-serif|serif|monospace|ui-(?:sans-serif|serif|monospace|rounded))$/i;

// WebKit may hide the named SF families even on a Mac that has them.
// Keep the name first for browsers that expose it, then use the matching
// system family on Apple devices, before any user-supplied fallback.
const appleSystem = new Map([
  ["sf pro", "-apple-system"],
  ["sf pro rounded", "ui-rounded"],
  ["sf mono", "ui-monospace"],
]);

export function family(input: string, fallback: string, platform = globalThis.navigator?.platform ?? ""): string {
  const names = input.split(/[,，]/).map(part => part.trim().replace(/^(["'])(.*)\1$/, "$2").trim());
  const stack = names.filter(name => name && !/[\p{Cc}"\\;{}()]/u.test(name))
    .map(name => {
      if (generic.test(name)) return name;
      const alias = /^(Mac|iPhone|iPad|iPod)/.test(platform) && appleSystem.get(name.toLowerCase());
      return alias ? `"${name}", ${alias}` : `"${name}"`;
    });
  return [...stack, fallback].join(", ");
}

export function fontVariables(ui: string, content: string, terminal: string) {
  return {
    "--xk-ui": family(ui, sans),
    "--xk-prose": family(content, sans),
    "--xk-code": family(content, mono),
    "--xk-terminal": family(terminal, mono),
  };
}
