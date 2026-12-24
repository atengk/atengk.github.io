<p align="center">
  <img src="./public/logo.svg" width="84" height="84" alt="Ateng Open Source Logo" />
</p>

<h1 align="center">Ateng Open Source（阿腾开源生态门户）</h1>

<p align="center">
  <strong>生产级全栈工程底座 · 全域 MCP 协议矩阵 · AI 智能体实践</strong>
</p>

<p align="center">
  <a href="https://atengk.github.io">
    <img src="https://img.shields.io/badge/GitHub%20Pages-在线主页-2563eb?style=flat-square&logo=github" alt="在线主页" />
  </a>
  <a href="https://github.com/atengk">
    <img src="https://img.shields.io/badge/GitHub-@atengk-181717?style=flat-square&logo=github" alt="GitHub 主页" />
  </a>
  <a href="https://react.dev">
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React 19" />
  </a>
  <a href="https://vite.dev">
    <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite" alt="Vite 6" />
  </a>
  <a href="https://tailwindcss.com">
    <img src="https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=flat-square&logo=tailwindcss" alt="Tailwind CSS v4" />
  </a>
  <a href="https://www.typescriptlang.org">
    <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript" alt="TypeScript 5.7" />
  </a>
  <a href="https://www.apache.org/licenses/LICENSE-2.0">
    <img src="https://img.shields.io/badge/License-Apache_2.0-blue.svg?style=flat-square" alt="Apache 2.0" />
  </a>
</p>

---

## 核心特性

- **现代开源生态总站排版**：吸顶玻璃态导航、工程化 Hero 与四大活跃主力板块一行直达概览、六大语义板块分层呈现与规范开源页脚。
- **底座 ➔ 框架拓扑表达**：直观呈现 `ateng-boot`、`ateng-cloud`、`ateng-ui` 三大基础设施底座单向支撑 `ateng-solid` 多仓聚合套件（含 3 个独立子仓一跳直达）。
- **全域 MCP 协议矩阵**：顶部常驻 `Ateng-MCP` 文档中枢，下方默认收起 15 个 `mcp-server-*` 服务端列表，支持按 5 大能力域一键展开、全局展开/收起及搜索命中自动展开。
- **早期技术沉淀独立保留**：将早年倾注心血整理的 `Ateng-Java`、`Ateng-Vue`、`Ateng-Linux` 三大专题文档站独立展示，保留原站供查阅留念。
- **零运行时外部 API 依赖**：全量 40 个开源仓库与分发渠道徽章（Maven Central / npm / PyPI / GHCR / `llms.txt`）均由纯静态 TypeScript 注册表驱动，加载零抖动、不惧限流与外链裂图。
- **轻量实用交互**：支持 `Ctrl/⌘ + K`（或 `/`）跨板块实时检索、原生 `<details>` 历史归档默认折叠与 `hidden="until-found"` 页内查找自动展开，以及防首屏闪烁的亮/暗双模切换与跨标签页同步。

---

## 全景生态板块（31 活跃主力 + 3 早期沉淀 + 6 归档）

### 01 · 全栈工程体系（7 仓库）

| 层级 | 仓库 | 核心定位 | 分发 / 特性 | 地址 |
| :--- | :--- | :--- | :--- | :--- |
| **基础设施底座** | `ateng-boot` | Spring Boot 3（3.3.13）41 模块全栈企业级 Starter 套件 | Maven Central · `llms.txt` | [GitHub](https://github.com/atengk/ateng-boot) |
| **基础设施底座** | `ateng-cloud` | Spring Cloud + Apache Dubbo 3.3 微服务治理 Starter 套件 | Maven Central · `llms.txt` | [GitHub](https://github.com/atengk/ateng-cloud) |
| **基础设施底座** | `ateng-ui` | Vue 3.5 + TypeScript 19 子包洋葱四层前端基础设施 Monorepo | npm `@atengk/*` · `llms.txt` | [GitHub](https://github.com/atengk/ateng-ui) |
| **聚合应用套件** | `ateng-solid` | 构建于三大底座之上的开源全栈应用框架与多仓工作区 | Polyrepo · 白标脱壳 · E2E | [GitHub](https://github.com/atengk/ateng-solid) |
| └ 后端子仓 | `ateng-solid-server` | 21 模块同源双装配（单体壳 + Cloud 微服务三壳）后端服务 | Java 21 · GHCR | [GitHub](https://github.com/atengk/ateng-solid-server) |
| └ 自研前端 | `ateng-solid-admin-web` | 基于 `@atengk/*` + Tailwind CSS v4 自研极简管理后台 | Vue 3.5 · Element Plus | [GitHub](https://github.com/atengk/ateng-solid-admin-web) |
| └ 生态前端 | `ateng-solid-admin-web-vben` | 基于 Vue Vben Admin v5 + antdv-next + VxeTable 管理后台 | Vben v5 · 平行双轨 | [GitHub](https://github.com/atengk/ateng-solid-admin-web-vben) |

### 02 · AI 工程与实战知识库（3 仓库）

| 项目 | 定位 | 入口 |
| :--- | :--- | :--- |
| **LangChain Learning** | LangChain / LangGraph 生产级 AI Agent 渐进式实战教程 | [在线教程](https://atengk.github.io/langchain-learning/) · [GitHub](https://github.com/atengk/langchain-learning) |
| **Dify Learning** | Dify 深度学习知识库、RAG 调优与工作流编排实战 | [在线知识库](https://atengk.github.io/dify-learning/) · [GitHub](https://github.com/atengk/dify-learning) |
| **Matt Pocock Learning** | Matt Pocock Skills (v1.3.2) 27 技能工程化实战手册与 Java 21 靶场 | [在线手册](https://atengk.github.io/mattpocock-learning/) · [GitHub](https://github.com/atengk/mattpocock-learning) |

### 03 · MCP 协议服务矩阵（1 文档中枢 + 15 服务端）

- **统一文档中枢**：[Ateng-MCP 在线文档](https://atengk.github.io/Ateng-MCP/) · [GitHub](https://github.com/atengk/Ateng-MCP)
- **数据与存储**：[`mcp-server-rdbms`](https://github.com/atengk/mcp-server-rdbms) · [`mcp-server-redis`](https://github.com/atengk/mcp-server-redis) · [`mcp-server-s3`](https://github.com/atengk/mcp-server-s3)
- **消息队列**：[`mcp-server-rocketmq`](https://github.com/atengk/mcp-server-rocketmq) · [`mcp-server-kafka`](https://github.com/atengk/mcp-server-kafka) · [`mcp-server-rabbitmq`](https://github.com/atengk/mcp-server-rabbitmq)
- **云原生与主机**：[`mcp-server-kubernetes`](https://github.com/atengk/mcp-server-kubernetes) · [`mcp-server-ssh`](https://github.com/atengk/mcp-server-ssh) · [`mcp-server-nacos`](https://github.com/atengk/mcp-server-nacos)
- **网络与逆向**：[`mcp-server-tcp`](https://github.com/atengk/mcp-server-tcp) · [`mcp-server-traffic-inspector`](https://github.com/atengk/mcp-server-traffic-inspector) · [`mcp-server-reverse`](https://github.com/atengk/mcp-server-reverse)
- **AI 与效率工具**：[`mcp-server-rag`](https://github.com/atengk/mcp-server-rag) · [`mcp-server-api-client`](https://github.com/atengk/mcp-server-api-client) · [`mcp-server-email`](https://github.com/atengk/mcp-server-email)

### 04 · 交付基线与效率工具（5 仓库）

| 项目 | 定位 | 入口 |
| :--- | :--- | :--- |
| **Deploy Templates** | 多技术栈、多载体（Docker / Compose / systemd / Shell / K8s）可验证参考部署模板库 | [GitHub](https://github.com/atengk/deploy-templates) |
| **VitePress Zenith** | 旗舰级 Docs-as-Code 文档与知识库模板 | [在线演示](https://atengk.github.io/vitepress-zenith/) · [GitHub](https://github.com/atengk/vitepress-zenith) |
| **OSS Template** | 工业级 GitHub 开源项目标准工程与 CI/CD 模板 | [GitHub](https://github.com/atengk/oss-template) |
| **clip** | 基于 Tauri v2 + Rust + React 的跨平台桌面剪贴板历史管理器 | [GitHub](https://github.com/atengk/clip) |
| **Ateng-Tools** | 纯前端离线安全开发者在线工具箱 | [在线工具](https://atengk.github.io/Ateng-Tools/) · [GitHub](https://github.com/atengk/Ateng-Tools) |

### 05 · 早期技术沉淀（3 仓库）

| 项目 | 定位 | 入口 |
| :--- | :--- | :--- |
| **Java 后端技术文档** (`Ateng-Java`) | 早年整理的 Spring Boot / Cloud、分布式中间件、大数据与 Spring AI 实践笔记站 | [在线文档](https://atengk.github.io/java/) · [GitHub](https://github.com/atengk/Ateng-Java) |
| **Vue 前端技术文档** (`Ateng-Vue`) | 早年整理的 Vue 3 + TypeScript 前端工程化与高频组件集成笔记站 | [在线文档](https://atengk.github.io/vue/) · [GitHub](https://github.com/atengk/Ateng-Vue) |
| **Linux 运维技术文档** (`Ateng-Linux`) | 早年整理的 Linux 运维调优、Docker 容器化与 Kubernetes 部署实操笔记站 | [在线文档](https://atengk.github.io/linux/) · [GitHub](https://github.com/atengk/Ateng-Linux) |

### 06 · 历史归档（6 仓库，默认折叠展示）

保留 `Ateng-Project`（推荐迁移至 `ateng-solid`）、`fullstack-matrix`、`ruankao-software-designer`、`sxd-bot`、`Ateng Skills` 与 `Ateng-Agent` 的历史访问外链。

---

## 工程目录结构

```text
atengk.github.io/
├── public/
│   ├── favicon.svg                 # 构架双翼（Tri-Arch）站点矢量 Favicon
│   └── logo.svg                    # 构架双翼（Tri-Arch）品牌矢量 Logo
├── src/
│   ├── components/
│   │   ├── Icons.tsx               # 构架双翼无框品牌主标与风格 A 双色几何 SVG 图标库
│   │   ├── SiteHeader.tsx          # 吸顶导航栏（锚点、Ctrl/⌘+K 检索、亮暗切换）
│   │   ├── OpenSourceHero.tsx      # 工程化 Hero 与静态派生生态规模指标
│   │   ├── FullStackSection.tsx    # 板块 01：三大底座 → ateng-solid 聚合套件
│   │   ├── McpMatrixSection.tsx    # 板块 03：Ateng-MCP 文档中枢与可折叠 15 服务端筛选矩阵
│   │   ├── CatalogSection.tsx      # 板块 02 / 04 / 05：双入口项目卡片通用板块
│   │   ├── ArchiveSection.tsx      # 板块 06：原生 <details> 历史归档折叠区
│   │   └── SiteFooter.tsx          # 开源许可证与社区页脚
│   ├── data/
│   │   ├── types.ts                # 强类型领域模型定义
│   │   └── catalog.ts              # 40 仓全量静态注册表与指标派生
│   ├── lib/
│   │   ├── theme.ts                # 亮暗主题切换、color-scheme 同步与跨标签监听
│   │   └── utils.ts                # Tailwind 类名合并工具 (cn)
│   ├── styles/
│   │   └── globals.css             # Tailwind v4、color-scheme 映射与微网格底纹
│   ├── App.tsx                     # 应用根编排层
│   └── main.tsx                    # React 根挂载入口
├── index.html                      # 防闪烁 color-scheme 模板入口
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 维护与扩展

后续新增或调整开源仓库仅需编辑 `./src/data/catalog.ts` 中的对应数组（`FOUNDATIONS`、`SOLID_SUITE.subRepos`、`MCP_SERVERS`、`AI_PROJECTS`、`DEVTOOLS_PROJECTS`、`DOCS_PROJECTS`、`ARCHIVED_PROJECTS`），Hero 规模指标与全局检索索引会自动联动更新。

---

## 本地开发与构建

```bash
# 安装依赖
pnpm install

# 启动本地开发服务（http://localhost:5173）
pnpm dev

# TypeScript 类型检查 + Vite 生产打包
pnpm build

# 本地预览生产产物
pnpm preview
```

---

## 开源许可证

本项目基于 [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) 开源协议分发与维护。
