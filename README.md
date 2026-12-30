# dsh-topbar-tasks

A slim task bar for the [DeepSeek Harness](https://github.com/deepseek-ai) Web GUI that keeps every session worth watching in view — across all workspaces, without opening the sidebar.

![Task bar above the conversation header](assets/screenshot-1.png)

## What it does

The bar sits above the conversation header and shows one chip per session that needs attention:

- **Workspace tag + session title** on every chip, so you always know where a task lives.
- **Sidebar-style status dots**:
  - 🔵 pulsing blue — the session is running;
  - 🟠 amber — an approval, plan review, or question is waiting for you;
  - 🟢 green — a completed reply you haven't read yet;
  - 🔴 red — the last reply ended in an error.
- **Click a chip** to jump straight to that session.
- **Pin a task** with the 📌 button at the chip's right edge, or by **right-clicking the session in the sidebar (or its header menu)** and choosing "Add to top task bar": a pinned task stays in the bar even after it completes and you open it (shown with a gray idle dot). Click the pin again — or choose "Remove from top task bar" — to release it. Pins persist across reloads and are cleaned up when their session is deleted.
- Running sessions sort first; up to 24 chips are shown. When the chips overflow the bar, scroll it with the mouse wheel (vertical wheel is mapped to horizontal scrolling). When nothing needs attention and nothing is pinned, the bar hides itself and the header returns to its normal position.

## Floating corner card (non-conversation pages)

On pages that have no conversation header — Plugins, Plugin Market, Skills, Context Insights, Sync, settings — the same task list appears as a small floating card docked in the bottom-right corner:

- Collapsed by default into a slim badge (`任务` + live count); hover or keyboard-focus expands the card.
- Vertical list, one row per task: status dot, workspace tag, title, pin button — click a row to jump into that session, click the pin to keep/remove it.
- At most **4 rows visible**; more tasks scroll with the mouse wheel inside the card.
- Hidden automatically while a conversation page is open (the top bar owns that view), and hidden entirely when there is nothing to show.

## Install

From GitHub source:

```sh
dsh plugin --profile web add github:zjh19921008/dsh-topbar-tasks
```

Enable the bundle in **Settings → Plugins**; the bar appears automatically.

## Notes and limits

- The red error dot borrows existing chat-stream bindings: a session shows its error state once its chat has been opened somewhere. The watcher never opens one live stream per session, keeping the bar cheap.
- Archived, blank, and subagent sessions are excluded.
- Client-only plugin: the host entry does no work; all logic runs in the browser. No data leaves your machine.

## 中文简介

在会话头部上方加一条细任务栏，横列展示所有工作空间中值得关注的会话：工作空间标签 + 会话标题 + 与侧边栏一致的状态点（运行中蓝色呼吸、待审批琥珀、未读完成绿色、末条回复出错红色）。点击胶囊即跳转对应会话；点击胶囊右侧的钉子、或在侧边栏/会话头部右键菜单选「加入顶部任务栏」即可钉住任务——完成后点击查看也不会从任务栏移除（灰色空闲点），再点钉子或选「移出顶部任务栏」取消。钉子状态保存在浏览器本地，刷新不丢，会话删除自动清理。运行中排最前，最多 24 个；胶囊超出栏宽时可用鼠标滚轮横向滚动；无状态且无钉子时自动隐藏。纯前端插件，宿主端零开销，不上传任何数据。

在非会话页面（插件、插件市场、技能、上下文洞察、同步、设置等）没有头部任务栏，改由右下角一个竖列悬浮小卡片接管同一份任务列表：平时收起为一枚「任务 + 数量」角标，悬停或键盘聚焦展开卡片；每行状态点 + 工作空间标签 + 标题 + 钉子按钮，点击行即跳转会话；最多显示 4 行，更多任务在卡片内用滚轮滚动；打开任意会话页时悬浮框自动隐藏（该页面归顶部任务栏管），无任务时整体隐藏。

## License

MIT