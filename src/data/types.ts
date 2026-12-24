/**
 * 开源生态门户核心领域类型定义。
 *
 * @author Ateng
 * @since 2026-12-20
 */

/** 支持的语义化图标标识 */
export type IconKey =
  | 'blocks'
  | 'cloud'
  | 'layout'
  | 'layers'
  | 'server'
  | 'monitor'
  | 'sparkles'
  | 'hub'
  | 'database'
  | 'zap'
  | 'hard-drive'
  | 'send'
  | 'activity'
  | 'shuffle'
  | 'container'
  | 'terminal'
  | 'network'
  | 'radio'
  | 'radar'
  | 'binary'
  | 'search-code'
  | 'webhook'
  | 'mail'
  | 'workflow'
  | 'brain'
  | 'wand'
  | 'bot'
  | 'rocket'
  | 'book-open'
  | 'package-check'
  | 'clipboard'
  | 'wrench'
  | 'java'
  | 'vue'
  | 'linux'
  | 'archive'

/** 视觉强调色板键名 */
export type AccentTone = 'emerald' | 'sky' | 'indigo' | 'violet' | 'amber' | 'rose' | 'teal' | 'slate'

/** MCP 服务端能力域枚举 */
export type McpDomainId = 'data' | 'messaging' | 'cloud' | 'network' | 'ai-tools'

/** 顶层导航锚点项 */
export interface NavAnchor {
  /** 目标板块 DOM ID */
  id: string
  /** 导航显示标题 */
  label: string
}

/** 基础设施底座条目（ateng-boot / ateng-cloud / ateng-ui） */
export interface FoundationItem {
  /** 唯一标识 */
  id: string
  /** 开源仓库名 */
  name: string
  /** 一句话核心定位 */
  subtitle: string
  /** 详细工程说明 */
  description: string
  /** GitHub 仓库地址 */
  repoUrl: string
  /** 核心规模指标微标（如 41 Starters / 19 Packages） */
  highlight: string
  /** 分发渠道或工程特性徽章（静态元数据） */
  badges: string[]
  /** 技术栈标签 */
  tags: string[]
  /** 语义图标标识 */
  icon: IconKey
  /** 语义色板 */
  accent: AccentTone
}

/** 聚合套件下辖的独立子仓 */
export interface SuiteSubRepo {
  /** 唯一标识 */
  id: string
  /** 子仓名称 */
  name: string
  /** 角色定位标签 */
  role: string
  /** 子仓职责说明 */
  description: string
  /** GitHub 仓库地址 */
  repoUrl: string
  /** 技术栈标签 */
  tags: string[]
  /** 语义图标标识 */
  icon: IconKey
}

/** 多仓聚合套件模型（ateng-solid） */
export interface PolyrepoSuite {
  /** 唯一标识 */
  id: string
  /** 套件根仓名称 */
  name: string
  /** 套件定位副标题 */
  subtitle: string
  /** 整体架构与特性描述 */
  description: string
  /** 根仓 GitHub 地址 */
  repoUrl: string
  /** 套件工程特性徽章 */
  badges: string[]
  /** 技术栈标签 */
  tags: string[]
  /** 下辖独立子仓列表 */
  subRepos: SuiteSubRepo[]
}

/** MCP 文档中枢定义 */
export interface McpHubInfo {
  /** 唯一标识 */
  id: string
  /** 展示标题 */
  title: string
  /** 一句话副标题 */
  subtitle: string
  /** 详细说明 */
  description: string
  /** 在线文档站主入口 */
  docsUrl: string
  /** 源码仓库次入口 */
  repoUrl: string
  /** 特性徽章 */
  badges: string[]
}

/** MCP 能力域分组元数据 */
export interface McpDomainMeta {
  /** 能力域 ID */
  id: McpDomainId
  /** 中文名称 */
  label: string
}

/** 独立 MCP 服务端条目 */
export interface McpServerItem {
  /** 唯一标识 */
  id: string
  /** 仓库名（mcp-server-*） */
  name: string
  /** 领域中文简名 */
  label: string
  /** 一句话核心能力描述 */
  description: string
  /** 所属能力域 */
  domain: McpDomainId
  /** 主语言与框架栈 */
  runtime: string
  /** 包分发渠道标识（PyPI / npm / GHCR） */
  registry: 'PyPI' | 'npm' | 'GHCR'
  /** GitHub 仓库地址 */
  repoUrl: string
  /** 语义图标标识 */
  icon: IconKey
}

/** 常规活跃开源项目条目（AI 知识库 / 模板与效率工具） */
export interface CatalogProject {
  /** 唯一标识 */
  id: string
  /** 展示标题 */
  title: string
  /** 仓库短名 */
  repoName: string
  /** 一句话副标题 */
  subtitle: string
  /** 详细简介 */
  description: string
  /** 在线站点地址（存在时作为卡片主跳转） */
  docsUrl?: string
  /** GitHub 仓库地址（无 docsUrl 时作为主跳转，否则作为源码次入口） */
  repoUrl: string
  /** 形态徽章（如 在线知识库 / 交付基线 / 桌面应用） */
  badge: string
  /** 技术栈或核心特性标签 */
  tags: string[]
  /** 语义图标标识 */
  icon: IconKey
  /** 语义色板 */
  accent: AccentTone
}

/** 历史归档资产条目 */
export interface ArchivedProject {
  /** 唯一标识 */
  id: string
  /** 展示标题 */
  title: string
  /** 原仓库名称 */
  repoName: string
  /** 简洁历史定位说明 */
  description: string
  /** 在线站点地址（如有） */
  docsUrl?: string
  /** GitHub 仓库地址 */
  repoUrl: string
  /** 归档分类说明 */
  archiveReason: string
  /** 推荐迁移的新一代活跃项目名称（可选） */
  successorName?: string
  /** 替代项目所在页面锚点（可选） */
  successorAnchor?: string
  /** 关键历史标签 */
  tags: string[]
}

/** Hero 四大活跃主力板块概览直达项 */
export interface EcosystemMetric {
  /** 板块名称 */
  label: string
  /** 静态派生的仓库数量 */
  count: number
  /** 对应页面板块锚点 */
  href: string
  /** 与目标板块序号对齐的语义色板 */
  accent: AccentTone
}
