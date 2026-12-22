# Pi Roam Plugins

Small, independent plugins for Pi Roam. [中文说明](#中文说明)

## [IME Fix](./pi-roam-ime-fix/) · `xingkaixin.ime-fix`

When typing `roam` with Chinese Pinyin active, pressing Enter should commit the literal letters, not send a half-written message. IME Fix keeps that first Enter in the composer. Press Enter again to send.

## [Intelligent UI](./pi-roam-intelligent-ui/) · `xingkaixin.intelligent-ui`

Interactive charts, calculators, comparisons and checklists right in the conversation. Controls respond locally and save selections in the session without another model call. Pi can revise the original card, add diagrams and plot functions.

## [Theme & Fonts](./pi-roam-appearance/) · `xingkaixin.appearance`

GitHub Light and GitHub Dark, with Pi Roam’s Follow system option. Choose separate fonts for the interface, Markdown and code, and terminals under **your avatar → Theme & fonts**.

## [T3 Thread](./pi-roam-t3-thread/) · `xingkaixin.t3-thread`

Switch between a cross-project session inbox and the native project tree. Pin, snooze, settle or restore sessions, and see links to their GitHub pull requests.

## Install

### In the app (no CLI required)

1. As the Pi owner, open **Plugins → Add plugin**.
2. Paste `https://github.com/xingkaixin/pi-roam-plugins` and click **Look up**.
3. Verify the source and the plugin names in the preview, then click **Install**.
4. Under **Yours**, enable the plugins you want.

### From the CLI

If `pi-roam` is available in your terminal, run the following and confirm the installation:

```sh
pi-roam plugin install git:github.com/xingkaixin/pi-roam-plugins
```

Install once per Pi Roam instance. Each plugin can be disabled independently in Plugins. No browser extension or upstream patches required.

## Versions and updates

Each plugin has its own version, starting at **v0.1.0**. For a release, bump the changed plugin's `version` in both `plugin.json` and `package.json`. Leave unchanged plugins at their current version. A Git tag identifies a snapshot of the whole collection.

The GitHub source above follows the default branch. Check for updates in Plugins and update that source to fetch the latest commit. You don't need to reinstall each plugin.

## 中文说明

**IME Fix** 修复了在 Pi Roam 的 macOS 客户端使用中文拼音输入法时，按回车确认英文原文却误发消息的问题。例如输入 `roam`，第一次回车让英文上屏，第二次回车才发送。

**[Intelligent UI](./pi-roam-intelligent-ui/README.md)** 让 Pi 能在回答中显示可操作的图表、计算器、对比表和清单。滑块和选项在本地联动，选择保存在当前会话中，无需再次调用模型。Pi 可以在原卡片上补充示意图和函数曲线。

**[Theme & Fonts](./pi-roam-appearance/README.md)** 提供 GitHub Light 和 GitHub Dark 配色，支持跟随系统。点击**个人头像 → 主题与字体**，分别设置界面、内容（Markdown 和代码）及终端字体。

**[T3 Thread](./pi-roam-t3-thread/README.md)** 在侧栏切换「会话」和「项目」，跨项目查看待处理、进行中和已置顶的会话。支持定时唤醒、标记完成、归档恢复和 GitHub PR 链接。

### 应用内安装（无需命令行）

1. 用 Pi 所有者账号打开 **Plugins → Add plugin**。
2. 粘贴 `https://github.com/xingkaixin/pi-roam-plugins`，点击 **Look up** 预览。
3. 核对仓库来源和插件列表，点击 **Install**。
4. 在 **Yours** 分组下按需开启插件。

### 命令行安装

如果终端已能运行 `pi-roam`，也可以执行以下命令并确认安装：

```sh
pi-roam plugin install git:github.com/xingkaixin/pi-roam-plugins
```

两种方式任选其一。每个 Pi Roam 实例只需安装一次，无需另装浏览器扩展。可在插件管理页面分别停用插件。

### 版本与更新

各插件从 **v0.1.0** 起独立维护版本。发布时只需同步更新有改动的插件目录下 `plugin.json` 和 `package.json` 的 `version` 字段。Git 标签标记整个仓库的发布快照。

上述 GitHub 安装方式跟踪默认分支。推送后在 Plugins 中检查更新并更新该来源即可，不需要逐个重装插件。

## Development

Run `npm test` at the repository root with Node.js 24 and npm. The unit tests use only built-in Node.js modules.

## License

[MIT](./LICENSE) © xingkaixin
