import { plugin, str } from "@earendil-works/pi-roam/v1";
import { maxLength } from "./fonts.ts";

export const appearance = plugin("xingkaixin.appearance");

function font(name: string) {
  return appearance.preference<string>(name, { version: 1, schema: str({ max: maxLength }), default: "" });
}

export const fonts = {
  ui: font("ui-font"),
  content: font("content-font"),
  terminal: font("terminal-font"),
};
