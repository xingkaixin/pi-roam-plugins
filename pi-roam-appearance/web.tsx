import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { ErrorLine, pageHold, PluginTexts, RowHeading, TitleIcon, useAction, useMessages } from "@earendil-works/pi-roam/v1/web";
import { Theme } from "@earendil-works/pi-roam/v1/web/chrome";
import { preferenceSection, usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { useEffect, useId, useLayoutEffect, useState } from "react";
import { family, fontVariables, maxLength, mono, sans } from "./fonts.ts";
import { catalogs, messages } from "./messages.ts";
import { fonts } from "./plugin.ts";
import { type FontChoices, scanFonts, suggestions } from "./suggestions.ts";
import palette from "./github.module.css";
import s from "./settings.module.css";

export default defineFacet((_host, self) => {
  self.contribute(Translations, messages.translations);
  self.contribute(PluginTexts, Object.entries(catalogs).map(([locale, { title, description }]) => ({
    locale, plugins: { "xingkaixin.appearance": { title, description } },
  })));
  pageHold(self, Appearance);
  preferenceSection(self, {
    name: "theme-fonts",
    title: messages.message("title"),
    icon: TitleIcon,
    component: Settings,
  });
});

function Appearance() {
  const [ui] = usePreference(fonts.ui);
  const [content] = usePreference(fonts.content);
  const [terminal] = usePreference(fonts.terminal);
  useLayoutEffect(() => {
    const root = document.documentElement;
    const variables = fontVariables(ui, content, terminal);
    for (const [name, value] of Object.entries(variables)) root.style.setProperty(name, value);
    root.classList.add(palette.github);
    return () => {
      root.classList.remove(palette.github);
      for (const name of Object.keys(variables)) root.style.removeProperty(name);
    };
  }, [ui, content, terminal]);
  return null;
}

function Settings() {
  const { t } = useMessages(messages);
  const [theme, setTheme] = usePreference(Theme);
  const action = useAction();
  const group = useId();
  const [choices, setChoices] = useState<FontChoices>();
  useEffect(() => scanFonts(setChoices), []);
  return <div className={s.settings}>
    <fieldset className={s.themes}>
      <legend>{t("theme")}</legend>
      {(["light", "dark", "system"] as const).map(mode => (
        <label key={mode} className={mode === "system" ? s.system : s.option}>
          {mode !== "system" && <span className={s.preview} style={{ colorScheme: mode }} aria-hidden="true">
            <span><b>const</b> pi = <i>3.14</i></span>
          </span>}
          <span className={s.caption}>
            <input type="radio" name={group} checked={theme === mode} disabled={action.pending}
              onChange={() => void action.run(ctx => setTheme(mode, ctx))} />
            {mode === "system" ? t("system") : mode === "light" ? "GitHub Light" : "GitHub Dark"}
            {mode === "system" && theme === mode && <span className={s.resolved}>
              <span className={s.light}>GitHub Light</span><span className={s.dark}>GitHub Dark</span>
            </span>}
          </span>
        </label>
      ))}
    </fieldset>
    <ErrorLine text={action.error} />
    <RowHeading>{t("fonts")}</RowHeading>
    <p className={s.help}>{t("help")}</p>
    <FontField role="ui" choices={choices?.ui} placeholder="system-ui" />
    <FontField role="content" choices={choices?.content} placeholder="system-ui / ui-monospace" />
    <FontField role="terminal" choices={choices?.terminal} placeholder="ui-monospace" />
  </div>;
}

function FontField({ role, placeholder, choices }: {
  role: keyof typeof fonts;
  placeholder: string;
  choices: string[] | undefined;
}) {
  const { t } = useMessages(messages);
  const [value, set] = usePreference(fonts[role]);
  const action = useAction();
  const id = useId();
  const [draft, edit] = useState<string>();
  const [error, setError] = useState<string>();
  const current = draft ?? value;
  const [menu, setMenu] = useState<{ caret: number; filter: boolean; above: boolean }>();
  const [active, highlight] = useState(-1);
  const options = menu && choices ? suggestions(choices, current, menu.caret, menu.filter) : [];
  function open(input: HTMLInputElement, filter: boolean) {
    if (action.pending) return;
    const box = input.getBoundingClientRect();
    const above = box.bottom + 220 > window.innerHeight && box.top > 200;
    const caret = input.selectionStart ?? input.value.length;
    setMenu({ caret, filter, above });
    highlight(-1);
  }
  async function save(text: string | undefined) {
    setMenu(undefined);
    if (text === undefined || action.pending) return;
    const next = text.trim();
    setError(undefined);
    if (next === value) return edit(undefined);
    edit(next);
    const result = await action.run(ctx => set(next, ctx));
    if (result.kind === "failed") setError(result.error);
    if (result.kind === "done") edit(undefined);
  }
  return <div className={s.field}>
    <div>
      <label htmlFor={id}>{t(role)}</label>
      <div className={s.sample} style={{ fontFamily: family(current, role === "terminal" ? mono : sans) }}>
        {role === "terminal" ? "$ git status  0O 1Il" : t(`${role}Sample` as const)}
      </div>
    </div>
    <div className={s.picker}>
      <input id={id} role="combobox" aria-autocomplete="list" aria-expanded={!!menu}
        aria-controls={menu ? `${id}-list` : undefined}
        aria-activedescendant={menu && options[active] ? `${id}-${active}` : undefined}
        value={current} placeholder={placeholder} maxLength={maxLength} autoComplete="off"
        spellCheck={false} autoCapitalize="none" readOnly={action.pending} aria-invalid={!!error}
        onFocus={event => open(event.currentTarget, false)}
        onClick={event => open(event.currentTarget, menu?.filter ?? false)}
        onChange={event => {
          edit(event.currentTarget.value);
          setError(undefined);
          open(event.currentTarget, true);
        }}
        onBlur={() => void save(draft)} onKeyDown={event => {
          if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (!menu) return open(event.currentTarget, false);
            if (!options.length) return;
            const next = event.key === "ArrowDown" ? (active + 1) % options.length
              : active <= 0 ? options.length - 1 : active - 1;
            highlight(next);
            document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: "nearest" });
          }
          if (event.key === "Enter") {
            event.preventDefault();
            if (menu && options[active]) void save(options[active].value);
            else event.currentTarget.blur();
          }
          if (event.key === "Escape" && (menu || draft !== undefined)) {
            event.stopPropagation();
            setMenu(undefined);
            if (!action.pending) { edit(undefined); setError(undefined); }
          }
        }} />
      {menu && <div className={s.choices} data-above={menu.above} role="listbox" id={`${id}-list`}
        aria-label={t(role)} onMouseDown={event => event.preventDefault()}>
        {options.map(({ name, value }, index) => (
          <div key={name} role="option" id={`${id}-${index}`} aria-selected={index === active}
            onClick={() => void save(value)} style={{ fontFamily: family(name, sans) }}>{name}</div>
        ))}
        {!options.length && <div role="status">{choices ? t("noMatch") : "…"}</div>}
      </div>}
    </div>
    {error && <div className={s.failure}><ErrorLine text={error} /></div>}
  </div>;
}
