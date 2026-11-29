# GeoSphere 落地页：MasterGo MCP 接入与项目创建全过程

本文记录 `react-gis-saas` 从空仓库到可运行落地页的完整过程，重点包括：

- 如何连接 MasterGo MCP（Vibe MCP）
- 本次实际调用了哪些工具、遇到了什么问题、如何处理
- 如何把选中设计稿转成 React + TypeScript + Tailwind 工程
- 后续如何复现同一套流程

官方帮助文档：[Vibe MCP | MasterGo 帮助中心](https://mastergo.com/help/ai-features/vibe-mcp.html)

---

## 1. 项目目标

把 MasterGo 当前文件中的选中页面（GeoSphere 地理空间 SaaS 营销落地页）实现为本地前端工程。

| 项 | 内容 |
| --- | --- |
| 设计来源 | MasterGo 文件「新文件」，`documentId = 204262497455443` |
| 页面根节点 | `1:0`（`html2design page`，画布约 `1440 × 5867`） |
| 首次选中图层 | `1:9`（组 4，Hero 区） |
| 目标栈 | React 19 + TypeScript + Vite 7 + Tailwind CSS 3 + lucide-react |
| 本地预览 | `http://localhost:5173/` |

设计稿不是在 Cursor 里新画的，而是已有 MasterGo 画布。流程是 **读取选区 → 导出 React 代码 / 截图 → 重构为工程代码**，不走 `design_page` 生成新页面。

---

## 2. 整体架构：三层连接

MasterGo Vibe MCP 不是直接连云端设计稿，而是：

```text
Cursor IDE
    │  MCP 协议（stdio）
    ▼
@mastergo/vibe-mcp（本机 npx 进程，MCP Client 适配器）
    │  HTTP  --url=http://localhost:30678
    ▼
MasterGo 桌面客户端内的本地 MCP 服务
    │
    ▼
当前打开的 MasterGo 文件 / 选中图层
```

需要同时满足三件事：

1. Cursor 已配置并加载 `mastergo` MCP Server
2. MasterGo 桌面客户端已打开，本地服务在监听
3. 目标设计文件已打开，且文件内 **MasterGo MCP 显示在线**，画布上有选中图层

Vibe MCP **不需要**个人 AccessKey / Token。那是另一套 `@mastergo/magic-mcp`（Magic MCP）的用法，本项目没有使用。

---

## 3. 环境准备

### 3.1 必备软件

- MasterGo 桌面客户端（已登录）
- Cursor
- Node.js `>= 18`，npm `>= 8`（本次使用 npm 10.9.4）
- 设计文件放在可被 MCP 访问的位置（团队项目更稳妥；草稿箱在 Magic MCP 场景下会受限）

### 3.2 本机实际端口

本次环境探测结果：

| 端口 | 状态 | 说明 |
| --- | --- | --- |
| `127.0.0.1:30678` | LISTENING | Vibe MCP 默认地址，Cursor `mcp.json` 指向这里 |
| `127.0.0.1:50678` | LISTENING | MasterGo 可能同时占用的备用端口 |

如果 `30678` 被占用，MasterGo 会自动换端口。此时必须把 Cursor 配置里的 `--url=` 改成实际端口，否则表现为「MCP 已加载，但读图层超时」。

检查端口（PowerShell）：

```powershell
netstat -ano | findstr "30678 50678"
```

---

## 4. 如何连接 MasterGo MCP

### 4.1 在 Cursor 里配置 MCP

文件路径（Windows）：

```text
C:\Users\<用户名>\.cursor\mcp.json
```

本次实际配置：

```json
{
  "mcpServers": {
    "mastergo": {
      "command": "npx",
      "args": [
        "-y",
        "@mastergo/vibe-mcp@latest",
        "--url=http://localhost:30678"
      ]
    }
  }
}
```

说明：

- `command: npx` + `-y`：首次会自动拉取 `@mastergo/vibe-mcp`
- `@latest`：跟随 npm 最新版；本次运行时版本为 **1.0.30**
- `--url`：指向 MasterGo 桌面端本地服务，不是公网 API

配置完成后需要：

1. 保存 `mcp.json`
2. 重启 Cursor，或在 MCP 面板里 Reload
3. 确认 `mastergo` / `user-mastergo` 命名空间状态为 ready，而不是 `loading` / `needsAuth` / `error`

### 4.2 打开 MasterGo 并确认 MCP 在线

1. 启动 MasterGo 桌面客户端
2. 打开目标设计文件
3. 确认界面提示类似 **「MCP 服务端启动并已连接」** / MasterGo MCP 在线
4. 在画布中选中要还原的页面或图层（可以选根节点，也可以选 Hero 等局部）

没有选中图层时，`get_selection_node` / `get_frontend_code` 会失败。

### 4.3 会话内认证

Cursor 第一次调用该 MCP 时，可能只暴露 `mcp_auth`。本次流程是：

1. 发现命名空间 `user-mastergo` 仍在 `loading`
2. 调用 `mcp_auth`（无参数）
3. 返回：`Successfully authenticated MCP server: user-mastergo`
4. 再次拉取工具列表，状态变为 `ready`

认证成功后即可使用完整工具箱（约 20+ 个）。`get_version` 可用于探活，它不依赖当前选中图层。

### 4.4 验证连接是否真正打通

建议按「轻 → 重」探测：

| 顺序 | 工具 | 作用 | 本次结果 |
| --- | --- | --- | --- |
| 1 | `get_version` | 确认 vibe-mcp 进程可用 | 成功，版本 1.0.30 |
| 2 | `get_variables` | 确认已连上当前文件 | 成功，文件名「新文件」，变量为空 |
| 3 | `get_selection_node` | 读取选中图层 HTML | 首次 120s 超时，稍后成功 |
| 4 | `get_screenshot` | 导出视觉参考图 | 成功 |
| 5 | `get_frontend_code` | 导出前端代码 | 整页导出成功 |

`get_version` 成功 **不等于** 已经连上画布。本次就出现过：版本接口正常，但读选区超时。真正打通的标志是 `get_variables` 或 `get_selection_node` 能返回当前文件数据。

### 4.5 推荐的验证提示词

在 Cursor 对话框中可以直接说：

```text
使用 MasterGo MCP，获取我当前选中图层的代码。
```

按官方约定，Agent 应调用 `get_selection_node`（文档里有时写作 `get_selection_code`，当前工具名是 `get_selection_node`）。

如果要导出可运行前端代码，需要明确说「获取 / 导出前端代码」，并指定框架。未指定时必须先在 `html / vue / react / wxml / angular / android / json` 中选一个，不能默认 HTML。

---

## 5. MasterGo MCP 工具怎么选

MasterGo 服务端规则里有硬路由，本次严格按这个区分：

| 用户意图 | 该用的工具 | 不该用的工具 |
| --- | --- | --- |
| 读取当前选区、给后续改稿当上下文 | `get_selection_node` | `get_frontend_code` |
| 明确要「获取代码 / 导出前端 / 保存到项目」 | `get_frontend_code` | 不要只用选区快照交差 |
| 需要对照视觉还原 | `get_screenshot` | 不要用 QA 工具代替 |
| 在 MasterGo 里新设计一页 | `design_page` | 不要先去扫组件库 |
| 把本地 HTML 覆盖回画布 | `agent_sync_design` | 不要把 `.tsx` 业务代码直接同步 |

本次任务是「实现选中页面」，因此主路径是：

```text
mcp_auth
  → get_version（探活）
  → get_variables（确认文件）
  → get_selection_node（读 HTML 结构）
  → get_screenshot（视觉基准）
  → get_frontend_code(frontendFramework="react")
  → 本地重构为 Vite 工程
```

**没有**调用 `design_page` / `submit_page_to_canvas`，因为页面已经在 MasterGo 里画好了。

---

## 6. 本次实际执行时间线

### 阶段 A：第一次只「获取选中图层代码」

1. 认证 MasterGo MCP
2. 用户选择导出格式为 **React**
3. 调用 `get_frontend_code`：120s 超时
4. 再调 `get_selection_node`：超时 / 中断

原因分析：

- MCP 适配器进程是通的，但画布读取重、整页节点多
- 并行打 `get_frontend_code` + `get_screenshot` 更容易把本地服务拖死
- 超时文案是「请确认 MCP server 是否可达」，容易误判成 MCP 没启动；实际上 `30678` 在听，只是画布 RPC 太慢

处理：

- 先用 `get_version`、`get_variables` 做轻量探活
- 一次只打一个重请求
- 先读当前选中的 Hero（`1:9`），再按根节点 `1:0` 拉整页

### 阶段 B：「用 React + TS + UI 框架创建项目并实现选中页面」

工作区当时是空的（没有 `package.json`）。

1. `get_variables`  
   确认已连接文件 `204262497455443` / 「新文件」
2. `get_selection_node`（当前选中）  
   拿到 Hero「组 4」完整 HTML，文案、颜色、字号都在节点上
3. `get_selection_node(targetNodeId="1:0")`  
   拿到整页 1440×5867 结构：导航、Hero、Logo 墙、核心能力、Studio、开发者、定价、FAQ、CTA、页脚
4. `get_screenshot(targetNodeId="1:9")`  
   Hero 预览图。MasterGo 把 noise / grid 栅格化后噪声偏重，实现时按 HTML 语义做成 3% 噪点 + 60px 网格，而不是照搬过曝截图
5. `get_frontend_code`  
   - `projectDir`: `d:\git_files\react-gis-saas`  
   - `frontendFramework`: `react`  
   - `outDir`: `.mastergo/exported-code`  
   - `targetNodeId`: `1:0`  
   成功导出 `html2design-page.jsx`，以及 28 个 SVG 图标到 `.mastergo/exported-code/asset/icons/`
6. 按导出规则做 D2C 优化：绝对定位改 Flex/Grid、重复区块改循环、拆组件、颜色抽成 Tailwind token
7. 脚手架 Vite 工程并实现页面
8. 再截 `组 80 / 组 140 / 组 328 / 组 558`，核对能力卡片配色、定价「最受欢迎」徽章、导航结构

### 阶段 C：本地工程落地

- 手动写入 `package.json` / Vite / TS / Tailwind 配置（目录里已有 `.mastergo`，不便直接 `npm create vite` 覆盖）
- 首次 `npm install` 遇到 `ECONNRESET`
- 改用淘宝镜像成功：

```bash
npm install --registry=https://registry.npmmirror.com
```

- `npx tsc --noEmit` 通过
- `npm run dev`，首页 HTTP 200，标题含 GeoSphere

---

## 7. 从设计稿到代码：怎么还原的

### 7.1 设计稿里已经带了实现线索

节点 `data-name` 大量残留 Tailwind 类名，例如：

- `relative min-h-screen flex items-center pt-[72px] overflow-hidden noise-overlay`
- `text-geo-cyan`
- `w-5 h-5 text-geo-muted transition-transform group-open:rotate-180`

因此 UI 层选用 **Tailwind CSS**，而不是 Ant Design。后者会和这套深色营销页抢样式。

### 7.2 设计 token（与稿面一致）

| Token | 色值 | 用途 |
| --- | --- | --- |
| `geo-void` | `#0A0A0F` | 页面底色 |
| `geo-surface` | `#0F1117` | 区块底 |
| `geo-card` | `#161922` | 卡片 / 代码窗 |
| `geo-border` | `#1E2230` | 描边 |
| `geo-text` | `#E8ECF4` | 主文字 |
| `geo-muted` | `#8B92A8` | 次文字 |
| `geo-dim` | `#5A6078` | 更弱文字 |
| `geo-blue` | `#0066CC` | 主按钮 |
| `geo-cyan` | `#00D4AA` | 强调 / LIVE |
| `geo-sky` | `#00B4D8` | 辅助强调 |

字体：

- 正文 / 标题：DM Sans
- 代码 / 版本条：JetBrains Mono

### 7.3 D2C 导出不能直接当工程用

`get_frontend_code` 给出的是整页绝对定位 JSX（约 11 万字符），适合当结构与文案源，不适合直接跑业务。本次做了：

1. 消除页面级 `position: absolute`，改成文档流 + Flex/Grid
2. 导航、能力卡片、定价、FAQ、页脚用数组循环（见 `src/data/content.ts`）
3. 拆成 Header / Hero / Features 等组件
4. 行内 style 收到 Tailwind 语义类
5. Hero 右侧空 `canvas` 节点补成旋转地球；Studio 空白画板补成热力图
6. 全局 reset 写在 `src/index.css`（`box-sizing`、`body` margin、`p` margin）

导出文件保留在：

```text
.mastergo/exported-code/html2design-page.jsx
.mastergo/exported-code/asset/icons/*.svg
```

该 jsx 已改为指向 `src/App.tsx` 的说明性再导出，真正可运行代码在 `src/`。

### 7.4 截图怎么用

MasterGo 截图是视觉基准，但有两类情况不能 1:1 照搬像素：

1. **Hero 噪声网格过曝**：HTML 里 noise 图层 `opacity: 0.03`，grid SVG fill 只有 30% 透明；导出 PNG 却几乎盖住正文。实现按 HTML 语义，而不是过曝图。
2. **地球 / 热力图在稿里是空 canvas**：截图里是空白。按产品语义用 Canvas 补了动态地球和热力点。

能力卡片图标色、定价「最受欢迎」徽章、Starter 未包含项用 `X` 而不是减号，是对照后续截图改过的。

---

## 8. 最终工程结构

```text
react-gis-saas/
├── docs/
│   └── MasterGo-MCP接入与页面落地全过程.md   ← 本文
├── .mastergo/
│   └── exported-code/                      ← MCP 导出的 D2C 源
│       ├── html2design-page.jsx
│       └── asset/icons/*.svg
├── public/
│   ├── favicon.svg
│   └── asset/                              ← 从导出目录拷贝的静态资源
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── data/content.ts                     ← 文案与列表数据
│   └── components/
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── GlobeCanvas.tsx
│       ├── TrustedBy.tsx
│       ├── Features.tsx
│       ├── Studio.tsx
│       ├── HeatmapCanvas.tsx
│       ├── Developers.tsx
│       ├── Stats.tsx
│       ├── Pricing.tsx
│       ├── FAQ.tsx
│       ├── CTA.tsx
│       ├── Footer.tsx
│       └── Logo.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

页面模块与设计稿节点对应：

| 组件 | 设计节点（约） | 内容 |
| --- | --- | --- |
| `Header` | `1:07608` 组 558 | Logo、产品/解决方案/定价/文档/关于、登录、免费开始 |
| `Hero` | `1:9` 组 4 | 口号、CTA、指标、地球、实时数据流 |
| `TrustedBy` | `1:0213` 组 55 | Tesla / Alibaba 等 |
| `Features` | `1:0691` 组 80 | 四个核心能力卡片 |
| `Studio` | `1:2557` 组 140 | 分析能力 + Studio 窗口 |
| `Developers` | `1:4845` 组 208 | SDK 示例、安全合规、扩缩容 |
| `Pricing` | `1:00076` 组 328 | Starter / Professional / Enterprise |
| `FAQ` | `1:03530` 组 430 | 四条手风琴 |
| `CTA` + `Footer` | 组 459 及之后 | 收口转化与站点地图 |

FAQ 设计稿只有问题、没有展开答案。实现里补了与产品设定一致的说明文案，否则手风琴无法交互。

---

## 9. 本地运行

```bash
cd d:\git_files\react-gis-saas
npm install --registry=https://registry.npmmirror.com
npm run dev
```

浏览器打开 `http://localhost:5173/`。

其它脚本：

```bash
npx tsc --noEmit   # 类型检查
npm run build      # 生产构建
npm run preview    # 预览构建结果
```

---

## 10. 关键 MCP 调用参数备忘

### 10.1 读当前选中图层

```json
{
  "projectDir": "d:\\git_files\\react-gis-saas"
}
```

不传 `targetNodeId` 时读取当前选中。

### 10.2 读整页根节点

```json
{
  "projectDir": "d:\\git_files\\react-gis-saas",
  "targetNodeId": "1:0"
}
```

### 10.3 导出 React 代码

```json
{
  "projectDir": "d:\\git_files\\react-gis-saas",
  "frontendFramework": "react",
  "outDir": ".mastergo/exported-code",
  "targetNodeId": "1:0",
  "writeToFile": true
}
```

注意：

- `projectDir` 必填
- 非 JSON 默认会写文件；只要代码、不落盘时显式 `writeToFile: false`
- 用户没说框架时，必须先问，不能默认 `html`
- HTML 落盘后还要按截图和 `frontend-code-review` 修还原度；本次导的是 React，所以把可运行实现写进 `src/`，而不是继续覆盖 jsx 大文件

### 10.4 截图

```json
{
  "projectDir": "d:\\git_files\\react-gis-saas",
  "targetNodeId": "1:9"
}
```

截图由 Server 保存，本次落在：

```text
C:\Users\<用户>\.mgmcp\resources\screenshots\204262497455443\1-0\
```

不是项目里的 `.mastergo/.preview/`（那是文档描述的另一种路径约定；当前 vibe-mcp 1.0.30 实际写到用户目录 `.mgmcp/resources`）。

---

## 11. 踩坑与对策

### 11.1 MCP 显示 loading，只有 mcp_auth

先调用一次 `mcp_auth`，再重新拉工具列表。不要在 `loading` 时直接打业务工具。

### 11.2 读图层 120 秒超时

按下面排查：

1. MasterGo 客户端是否打开
2. 当前文件 MCP 是否在线
3. 画布是否有选中
4. `--url` 端口是否仍是 `30678`（被占用会变）
5. 是否一次并行了多个重请求（截图 + 整页代码）
6. 根节点是否过大；可先选局部 Frame，或先 `get_variables` 探活

### 11.3 「未找到 API 终结点或活跃连接」

IDE 里的 vibe-mcp 起来了，但没连上 MasterGo 本地服务。核对客户端、文件内 MCP 状态、端口。

### 11.4 npm install `ECONNRESET`

国内网络访问 npmjs 不稳定。改用：

```bash
npm install --registry=https://registry.npmmirror.com
```

### 11.5 目录非空无法 `npm create vite`

已有 `.mastergo/` 时，`create vite .` 会拒绝覆盖。本次改为手写 Vite 配置文件。

### 11.6 不要把 D2C 绝对定位 JSX 直接当页面

视觉能「看起来像」，但无法维护、也无法响应式。必须转成 Flex/Grid 组件。

### 11.7 空 canvas 节点

设计稿里的地球、热力图在 MCP HTML 里是空容器。需要按产品语义补实现，否则还原出来右侧是空白。

---

## 12. 以后如何复现「设计稿 → 代码」

1. 打开 MasterGo 客户端和目标文件，确认 MCP 在线，选中页面根节点
2. 确认 Cursor `~/.cursor/mcp.json` 指向实际端口
3. 在对话里说明目标框架（例如 React）和「实现选中页面」
4. Agent 应依次：`get_selection_node` → `get_screenshot` → `get_frontend_code`
5. 以截图为视觉基准、以 HTML/JSX 为结构与文案源，在 `src/` 里写工程代码
6. 不要在还原度反馈阶段再次调用 `get_frontend_code` 覆盖已改文件；需要重新看稿时只调用 `get_screenshot`

如果下次是「在 MasterGo 里新设计一页」而不是「实现已有稿」，第一个动作必须是 `design_page`，流程完全不同。

---

## 13. 本次未做 / 能力边界

- 没有浏览器 MCP，未能在自动化浏览器里逐页点选验收；用 `tsc`、Vite 首页 200、以及 MasterGo 分区截图对照完成校验
- 没有把业务 TSX 同步回 MasterGo 画布（那需要 `agent_sync_design` + 静态 HTML，且必须用户明确确认）
- 没有接入真实地图 SDK / 后端 API；地球和热力图是前端演示
- FAQ 答案为产品向补全，设计稿原文只有问题标题

---

## 14. 参考链接

- [Vibe MCP 帮助中心](https://mastergo.com/help/ai-features/vibe-mcp.html)
- npm 包：[`@mastergo/vibe-mcp`](https://www.npmjs.com/package/@mastergo/vibe-mcp)
- 另一套云端/Token 方案（本项目未用）：[`@mastergo/magic-mcp`](https://github.com/mastergo-design/mastergo-magic-mcp)
