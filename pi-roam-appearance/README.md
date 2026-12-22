# Theme & Fonts

`xingkaixin.appearance` · v0.1.0 · Pi Roam 1.10

GitHub-inspired colors and personal fonts for Pi Roam. No browser extension, downloaded fonts or edits to the app.

Open **your avatar → Theme & fonts**. GitHub Light, GitHub Dark and Follow system use Pi Roam’s own Theme preference, so switching in either place works. Follow system displays the scheme reported by the browser or desktop web view. Selecting it also sets Pi Roam’s Theme to System. The settings follow Pi Roam’s language (English, German, Spanish, French, Japanese, Korean, Simplified or Traditional Chinese). Disable it in Plugins to return to Pi Roam’s colors and typography without losing your preferences.

| Font | Applies to | Default |
| --- | --- | --- |
| Interface | Menus, tabs, sidebars and controls | System sans |
| Content | Markdown, conversation text, code blocks and editors | System sans for prose, monospace for code |
| Terminal | Pi Roam terminal screens | System monospace |

Click a field to see suggestions and type to filter. Click a suggestion or use ↑/↓ and Enter. Suggestions are a shortlist checked locally against rendered page text, not an exhaustive list of installed fonts. WebKit can render a font in the page even when canvas measurements suggest otherwise. You can also enter family names in priority order, e.g. `JetBrains Mono, Menlo`. The sample updates as you type. Press Enter or leave the field to save, Escape to discard, or clear it to restore the default. A custom content family applies to **both** prose and code. Choose a monospaced font for aligned terminal columns.

On Apple devices, search for `SF` to find SF Pro, SF Pro Rounded and SF Mono. When WebKit hides the named families the plugin uses their system equivalents (`-apple-system`, `ui-rounded`, `ui-monospace`). SF Pro chooses its optical size automatically. A font installed in macOS is not necessarily exposed to web views.

Preferences are personal and sync within this Pi. Font files are not synced: missing families fall back locally. The plugin styles Pi Roam’s web UI, not native OS controls, embedded external pages or a shell’s own ANSI colors. It uses Pi Roam’s semantic CSS tokens and the terminal pane’s data attributes, tested against 1.10.0.

## 中文说明

启用后，点击**个人头像 → 主题与字体**，选择 GitHub Light、GitHub Dark 或跟随系统。这里和 Pi Roam 的主题设置共用同一个选项。选择「跟随系统」也会把原生设置改为 System，旁边会显示浏览器或桌面 WebView 报告的明暗模式。插件语言跟随 Pi Roam 的语言设置。

- **界面**：菜单、标签页、侧栏和控件。
- **内容**：对话正文、Markdown、代码块和编辑器共用此设置。留空时，正文默认使用系统字体，代码使用等宽字体。
- **终端**：单独设置 Pi Roam 终端的显示字体。建议使用等宽字体，例如 `Menlo`。

点击输入框查看字体建议，输入关键字筛选，点击或按 ↑/↓ 和回车选择。建议来自常用字体列表，按本机的网页实际排版检测，并非全部已安装字体。也可直接输入本机已安装的字体名，多个名称用逗号分隔，例如 `Maple Mono, PingFang SC`。输入时可以预览，按回车或移开焦点保存，按 Esc 取消编辑，清空后保存即可恢复默认。个人偏好在同一个 Pi 上同步，字体文件不会上传或下载。停用插件后恢复原生配色和字体。

在 Apple 设备上输入 `SF` 可搜索 SF Pro、SF Pro Rounded 和 SF Mono。若 WebKit 不开放字体原名，则使用对应的系统字体入口。SF Pro 的光学字号由系统自动选择。已安装的字体不一定对网页可见。

## Local development

From the repository root, with a running Pi:

```sh
pi-roam plugin install "$PWD/pi-roam-appearance"
```

Use `pi-roam apply` after edits. If switching to the GitHub collection, remove the local folder source first to avoid registering the same plugin twice.
