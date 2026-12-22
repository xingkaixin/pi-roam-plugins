# Pi Roam Plugins

Small, independent plugins for Pi Roam. [中文说明](#中文说明)

## [IME Fix](./pi-roam-ime-fix/) · `xingkaixin.ime-fix`

When typing `roam` with Chinese Pinyin active, pressing Enter should commit the literal letters, not send a half-written message. IME Fix keeps that first Enter in the composer. Press Enter again to send.

## Install

In Pi Roam, open **Plugins → Add plugin** and paste `https://github.com/xingkaixin/pi-roam-plugins`, or run:

```sh
pi-roam plugin install git:github.com/xingkaixin/pi-roam-plugins
```

Install once per Pi Roam instance. The web plugin runs locally in connected clients. Disable **IME Fix** in Plugins to restore the original behavior. No browser extension or upstream patches required.

See [IME Fix](./pi-roam-ime-fix/README.md) for compatibility, implementation details and manual checks.

## 中文说明

**IME Fix** 修复了在 Pi Roam 的 macOS 客户端使用中文拼音输入法时，按回车确认英文原文却误发消息的问题。例如输入 `roam`，第一次回车让英文上屏，第二次回车才发送。

在 Pi Roam 的 **Plugins → Add plugin** 中粘贴 `https://github.com/xingkaixin/pi-roam-plugins`，或执行上面的安装命令。每个 Pi Roam 实例只需安装一次，无需另装浏览器扩展。可在插件管理页面停用 **IME Fix**。

## Development

Run `npm test` at the repository root with Node.js 24 and npm. The unit tests use only built-in Node.js modules.

## License

[MIT](./LICENSE) © xingkaixin
