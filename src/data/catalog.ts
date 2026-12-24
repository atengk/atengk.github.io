/**
 * 阿腾开源生态全量静态元数据注册表（31 个活跃主力仓库 + 3 个早期技术沉淀文档 + 6 个历史归档仓库）。
 *
 * 所有分发渠道标识与生态规模指标均基于静态契约派生，避免运行时依赖外部 API。
 *
 * @author Ateng
 * @since 2026-12-20
 */
import type {
  ArchivedProject,
  CatalogProject,
  EcosystemMetric,
  FoundationItem,
  McpDomainMeta,
  McpHubInfo,
  McpServerItem,
  NavAnchor,
  PolyrepoSuite,
} from './types'

/** 站点基础元数据配置 */
export const SITE_META = {
  brand: 'Ateng Open Source',
  zhBrand: '阿腾开源生态',
  tagline: '生产级全栈工程底座 · 全域 MCP 协议矩阵 · AI 智能体实践',
  description:
    '围绕 Java / Vue 全栈基础设施底座、多仓上层应用框架、Model Context Protocol 协议矩阵与 AI 工程交付沉淀的开源技术体系。',
  license: 'Apache-2.0',
  author: 'Ateng',
  githubProfile: 'https://github.com/atengk',
  portalRepo: 'https://github.com/atengk/atengk.github.io',
  email: 'kongyu2385569970@gmail.com',
  qqGroup: 'https://qm.qq.com/q/aEeS4HY6GI',
} as const

/** 顶栏板块锚点列表 */
export const NAV_ANCHORS: NavAnchor[] = [
  { id: 'fullstack', label: '全栈体系' },
  { id: 'ai', label: 'AI 工程' },
  { id: 'mcp', label: 'MCP 矩阵' },
  { id: 'devtools', label: '模板工具' },
  { id: 'docs', label: '早期沉淀' },
  { id: 'archive', label: '历史归档' },
]

/** 板块 1 上层：三大基础设施底座 */
export const FOUNDATIONS: FoundationItem[] = [
  {
    id: 'ateng-boot',
    name: 'ateng-boot',
    subtitle: 'Spring Boot 3 企业级基础设施与中间件 Starter 套件',
    description:
      '基于 JDK 17~21+ 与 Spring Boot 3.3 纯原生实现，零重型工具包绑架；41 个正交模块开箱覆盖显式响应契约、多租户、加密脱敏、分布式协同与企业 AI 智能体。',
    repoUrl: 'https://github.com/atengk/ateng-boot',
    highlight: '41 Starters',
    badges: ['Maven Central', 'llms.txt'],
    tags: ['Spring Boot 3.3', 'JDK 17~21+', 'Virtual Threads'],
    icon: 'blocks',
    accent: 'emerald',
  },
  {
    id: 'ateng-cloud',
    name: 'ateng-cloud',
    subtitle: 'Spring Cloud 工业级微服务基础设施 Starter 套件',
    description:
      '单向消费 ateng-boot-bom，聚焦 WebFlux 响应式网关鉴权、Same-Token 内网防绕过、四维上下文透传与 Apache Dubbo 3.3 Triple 高可用微服务治理。',
    repoUrl: 'https://github.com/atengk/ateng-cloud',
    highlight: 'Cloud 2023',
    badges: ['Maven Central', 'llms.txt'],
    tags: ['Spring Cloud', 'Apache Dubbo 3.3', 'WebFlux Gateway'],
    icon: 'cloud',
    accent: 'sky',
  },
  {
    id: 'ateng-ui',
    name: 'ateng-ui',
    subtitle: 'Vue 3.5 + TypeScript 全链路前端基础设施 Monorepo',
    description:
      '严守四层洋葱单向拓扑（L3 ➔ L2 ➔ L1 ➔ L0），与后端 Result<T>、分页及雪花 ID 强类型对称闭环，内置 19 个正交子包与 1:1 可运行交互自验展厅。',
    repoUrl: 'https://github.com/atengk/ateng-ui',
    highlight: '19 Packages',
    badges: ['npm @atengk/*', 'llms.txt'],
    tags: ['Vue 3.5', 'TypeScript', 'Turborepo'],
    icon: 'layout',
    accent: 'indigo',
  },
]

/** 板块 1 下层：ateng-solid 多仓聚合套件及其 3 个独立子仓 */
export const SOLID_SUITE: PolyrepoSuite = {
  id: 'ateng-solid',
  name: 'ateng-solid',
  subtitle: '企业级全栈上层应用框架与多仓聚合工作区（Polyrepo Workspace）',
  description:
    '严格构建于 ateng-boot、ateng-cloud 与 ateng-ui 三大正式底座之上，后端支持单体与微服务同源双装配，前端提供自研极简与 Vben 生态平行双轨管理后台，内置零依赖脚手架白标脱壳引擎与 Playwright 黑盒 E2E 全矩阵验收。',
  repoUrl: 'https://github.com/atengk/ateng-solid',
  badges: ['Polyrepo · 4 仓协同', '白标脱壳定制', 'Playwright E2E', 'llms.txt'],
  tags: ['JDK 21 LTS', 'Spring Boot 3.3', 'Vue 3.5', 'MySQL / PostgreSQL', '行级多租户'],
  subRepos: [
    {
      id: 'ateng-solid-server',
      name: 'ateng-solid-server',
      role: '后端核心服务',
      description:
        '5 模块共享业务与安全核 + 可插拔扩展，同源双装配单体壳与 Cloud 微服务三壳（21 个源码模块），对外提供完全对称的 /admin/** 强类型契约。',
      repoUrl: 'https://github.com/atengk/ateng-solid-server',
      tags: ['Java 21', '单体 + Cloud 双态', 'GHCR'],
      icon: 'server',
    },
    {
      id: 'ateng-solid-admin-web',
      name: 'ateng-solid-admin-web',
      role: '自研极简后台',
      description:
        '基于 @atengk/* 与 TailwindCSS v4（禁用 Preflight）打造的自研管理端，零外部业务包耦合，透明兼容单体与微服务双态后端。',
      repoUrl: 'https://github.com/atengk/ateng-solid-admin-web',
      tags: ['Vue 3.5', 'Element Plus', 'Tailwind v4'],
      icon: 'monitor',
    },
    {
      id: 'ateng-solid-admin-web-vben',
      name: 'ateng-solid-admin-web-vben',
      role: 'Vben 生态后台',
      description:
        '基于 Vue Vben Admin v5 + antdv-next + VxeTable 构建的生态版多租户管理后台，与自研端源码零共享、平行双轨演进。',
      repoUrl: 'https://github.com/atengk/ateng-solid-admin-web-vben',
      tags: ['Vben Admin v5', 'antdv-next', 'VxeTable'],
      icon: 'sparkles',
    },
  ],
}

/** 板块 3 头卡：MCP 统一文档中枢 */
export const MCP_HUB: McpHubInfo = {
  id: 'ateng-mcp',
  title: 'Ateng-MCP 统一协议文档中枢',
  subtitle: 'Model Context Protocol 生产级服务端矩阵与客户端接入指南',
  description:
    '覆盖数据库、分布式缓存、消息队列、云原生集群、网络流量与逆向取证等基础设施域，提供默认强只读门禁、Stdio / SSE / Streamable-HTTP 多模传输与主流 AI 客户端即插即用配置。',
  docsUrl: 'https://atengk.github.io/Ateng-MCP/',
  repoUrl: 'https://github.com/atengk/Ateng-MCP',
  badges: ['统一文档站', 'Stdio / SSE / HTTP', '默认安全门禁'],
}

/** MCP 能力域分组定义（5 域 × 3 服务 = 15 服务对称结构） */
export const MCP_DOMAINS: McpDomainMeta[] = [
  { id: 'data', label: '数据与存储' },
  { id: 'messaging', label: '消息队列' },
  { id: 'cloud', label: '云原生与主机' },
  { id: 'network', label: '网络与逆向' },
  { id: 'ai-tools', label: 'AI 与效率工具' },
]

/** 板块 3 矩阵：全部 15 个生产级 mcp-server-* 开源仓库 */
export const MCP_SERVERS: McpServerItem[] = [
  // 数据与存储（3）
  {
    id: 'mcp-server-rdbms',
    name: 'mcp-server-rdbms',
    label: '关系型数据库',
    description: '基于 SQLAlchemy 2.0 与 sqlglot AST 守卫，支持多库探查、安全采样、慢查询诊断与原子事务变更。',
    domain: 'data',
    runtime: 'Python · SQLAlchemy',
    registry: 'PyPI',
    repoUrl: 'https://github.com/atengk/mcp-server-rdbms',
    icon: 'database',
  },
  {
    id: 'mcp-server-redis',
    name: 'mcp-server-redis',
    label: 'Redis 分布式缓存',
    description: '双重写门禁与高危命令物理阻断，全结构切片防 OOM 读取，支持 Streamable-HTTP 流式传输。',
    domain: 'data',
    runtime: 'Python · FastMCP',
    registry: 'PyPI',
    repoUrl: 'https://github.com/atengk/mcp-server-redis',
    icon: 'zap',
  },
  {
    id: 'mcp-server-s3',
    name: 'mcp-server-s3',
    label: 'S3 对象存储',
    description: '兼容 RustFS / MinIO / AWS S3 / OSS / R2，内置只读门禁、工作区沙箱、前缀删除熔断与并发分段上传。',
    domain: 'data',
    runtime: 'TypeScript · Node',
    registry: 'npm',
    repoUrl: 'https://github.com/atengk/mcp-server-s3',
    icon: 'hard-drive',
  },

  // 消息队列（3）
  {
    id: 'mcp-server-rocketmq',
    name: 'mcp-server-rocketmq',
    label: 'RocketMQ 5 控制面',
    description: '基于 Spring AI 2 与 Spring Boot 4，支持集群拓扑巡检、Topic / 消费组治理与死信队列重投。',
    domain: 'messaging',
    runtime: 'Java 21 · Spring AI',
    registry: 'npm',
    repoUrl: 'https://github.com/atengk/mcp-server-rocketmq',
    icon: 'send',
  },
  {
    id: 'mcp-server-kafka',
    name: 'mcp-server-kafka',
    label: 'Kafka 消息流',
    description: '基于 FastMCP 与 aiokafka 异步架构，提供双重只读安全防线、零位移侵入采样与 Lag 堆积诊断。',
    domain: 'messaging',
    runtime: 'Python · FastMCP',
    registry: 'GHCR',
    repoUrl: 'https://github.com/atengk/mcp-server-kafka',
    icon: 'activity',
  },
  {
    id: 'mcp-server-rabbitmq',
    name: 'mcp-server-rabbitmq',
    label: 'RabbitMQ 队列',
    description: '打通 AMQP 0-9-1 与 Management API，提供安全拓扑声明、队列健康巡检与消息零损采样。',
    domain: 'messaging',
    runtime: 'Python · FastMCP',
    registry: 'GHCR',
    repoUrl: 'https://github.com/atengk/mcp-server-rabbitmq',
    icon: 'shuffle',
  },

  // 云原生与主机（3）
  {
    id: 'mcp-server-kubernetes',
    name: 'mcp-server-kubernetes',
    label: 'Kubernetes 智能运维',
    description: '基于官方 client-go 原生内核打造云原生 SRE 底座，支持 Pod 故障排查、容器日志流式读取与事件审计。',
    domain: 'cloud',
    runtime: 'Go · client-go',
    registry: 'GHCR',
    repoUrl: 'https://github.com/atengk/mcp-server-kubernetes',
    icon: 'container',
  },
  {
    id: 'mcp-server-ssh',
    name: 'mcp-server-ssh',
    label: 'OpenSSH 终端与 SFTP',
    description: '零侵入直连原生 OpenSSH，支持多主机受控并发执行、PTY 常驻会话、端口转发与 POSIX 文件同步。',
    domain: 'cloud',
    runtime: 'TypeScript · Node',
    registry: 'npm',
    repoUrl: 'https://github.com/atengk/mcp-server-ssh',
    icon: 'terminal',
  },
  {
    id: 'mcp-server-nacos',
    name: 'mcp-server-nacos',
    label: 'Nacos 3.0 控制面',
    description: '面向微服务注册与配置中心，支持命名空间治理、配置发布与原子回滚、服务实例动态调度。',
    domain: 'cloud',
    runtime: 'TypeScript · Node',
    registry: 'GHCR',
    repoUrl: 'https://github.com/atengk/mcp-server-nacos',
    icon: 'network',
  },

  // 网络与逆向（3）
  {
    id: 'mcp-server-tcp',
    name: 'mcp-server-tcp',
    label: 'TCP 协议代理与测试',
    description: '全双工读写分离、软超时定界半包保全，支持端口平滑扫描、Traffic Ring 审计与本地 Mock 仿真。',
    domain: 'network',
    runtime: 'Python · FastMCP',
    registry: 'PyPI',
    repoUrl: 'https://github.com/atengk/mcp-server-tcp',
    icon: 'radio',
  },
  {
    id: 'mcp-server-traffic-inspector',
    name: 'mcp-server-traffic-inspector',
    label: '全栈流量抓包诊断',
    description: 'L7 mitmproxy 与 L3/L4 tshark 双轨抓包，支持会话检索、TCP 流重组、请求重放与规则 Mock。',
    domain: 'network',
    runtime: 'Python · FastMCP',
    registry: 'PyPI',
    repoUrl: 'https://github.com/atengk/mcp-server-traffic-inspector',
    icon: 'radar',
  },
  {
    id: 'mcp-server-reverse',
    name: 'mcp-server-reverse',
    label: '二进制逆向与取证',
    description: '纯 Python 跨 PE / ELF / Mach-O 静态分析内核，支持跨样本 Diff、CFG 抽取、写时复制虚拟打补丁。',
    domain: 'network',
    runtime: 'Python · LIEF',
    registry: 'PyPI',
    repoUrl: 'https://github.com/atengk/mcp-server-reverse',
    icon: 'binary',
  },

  // AI 与效率工具（3）
  {
    id: 'mcp-server-rag',
    name: 'mcp-server-rag',
    label: 'RAG 检索增强服务',
    description: '基于 FastMCP 构建的工业级检索增强生成协议服务，为 AI Agent 提供可控的知识检索与上下文注入。',
    domain: 'ai-tools',
    runtime: 'Python · FastMCP',
    registry: 'PyPI',
    repoUrl: 'https://github.com/atengk/mcp-server-rag',
    icon: 'search-code',
  },
  {
    id: 'mcp-server-api-client',
    name: 'mcp-server-api-client',
    label: '通用 API 联调客户端',
    description: '零配置支持 HTTP / GraphQL、命名内存会话 ApiSession、SSE 流式响应与 WebSocket 全双工联调。',
    domain: 'ai-tools',
    runtime: 'Python · FastMCP',
    registry: 'PyPI',
    repoUrl: 'https://github.com/atengk/mcp-server-api-client',
    icon: 'webhook',
  },
  {
    id: 'mcp-server-email',
    name: 'mcp-server-email',
    label: 'Email 邮件通信底座',
    description: '支持多账户并发、RFC 会话回复保持、IMAP 复合检索、附件沙箱隔离与防灾软删除。',
    domain: 'ai-tools',
    runtime: 'TypeScript · Node',
    registry: 'npm',
    repoUrl: 'https://github.com/atengk/mcp-server-email',
    icon: 'mail',
  },
]

/** 板块 2：AI 工程与实战知识库（3 项，首卡通栏 + 次行双列） */
export const AI_PROJECTS: CatalogProject[] = [
  {
    id: 'langchain-learning',
    title: 'LangChain Learning',
    repoName: 'langchain-learning',
    subtitle: 'LangChain / LangGraph 生产级 AI Agent 实战教程',
    description:
      '单仓一体式交互中文教程与 uv 管理的独立 Python 实验单元，聚焦工具调用、上下文工程、状态持久化、多智能体协作与评测可观测。',
    docsUrl: 'https://atengk.github.io/langchain-learning/',
    repoUrl: 'https://github.com/atengk/langchain-learning',
    badge: '实战教程',
    tags: ['LangChain', 'LangGraph', 'Python uv'],
    icon: 'brain',
    accent: 'indigo',
  },
  {
    id: 'dify-learning',
    title: 'Dify Learning',
    repoName: 'dify-learning',
    subtitle: 'Dify 深度学习知识库与工作流编排实战',
    description:
      '系统沉淀 Dify 架构拆解、Docker Compose 私有化部署、RAG 混合检索与重排调优、Workflow / Chatflow 编排及原生 MCP 集成案例。',
    docsUrl: 'https://atengk.github.io/dify-learning/',
    repoUrl: 'https://github.com/atengk/dify-learning',
    badge: '在线知识库',
    tags: ['Dify', 'RAG & Workflow', 'LLMOps'],
    icon: 'workflow',
    accent: 'violet',
  },
  {
    id: 'mattpocock-learning',
    title: 'Matt Pocock Learning',
    repoName: 'mattpocock-learning',
    subtitle: 'Matt Pocock Skills (v1.3.2) 27 技能工程化实战手册',
    description:
      '覆盖需求追问、领域建模、任务拆解、TDD 实施到评审重构全流程，含 6 套真实项目组合剧本与零依赖 Java 21 + Spring Boot 3 演练靶场。',
    docsUrl: 'https://atengk.github.io/mattpocock-learning/',
    repoUrl: 'https://github.com/atengk/mattpocock-learning',
    badge: '实战手册',
    tags: ['Agent Skills', 'TDD & 重构', 'Java 21 靶场'],
    icon: 'wand',
    accent: 'amber',
  },
]

/** 板块 4：交付基线与效率工具（5 项） */
export const DEVTOOLS_PROJECTS: CatalogProject[] = [
  {
    id: 'deploy-templates',
    title: 'Deploy Templates',
    repoName: 'deploy-templates',
    subtitle: '多技术栈、多载体可验证中文参考部署模板库',
    description:
      '覆盖 Docker、Compose、systemd、受限主机 Shell 与安全加固 Kubernetes，内置结构化 catalog.json 与一键导出脚本，原生适配人类运维与 AI Agent。',
    repoUrl: 'https://github.com/atengk/deploy-templates',
    badge: '交付基线',
    tags: ['Docker / K8s', 'systemd / Shell', '一键导出'],
    icon: 'rocket',
    accent: 'emerald',
  },
  {
    id: 'vitepress-zenith',
    title: 'VitePress Zenith',
    repoName: 'vitepress-zenith',
    subtitle: '旗舰级 Docs-as-Code 文档与知识库模板',
    description:
      '集成专注阅读模式、全局命令中心、高清灯箱、Twoslash 类型悬浮诊断、Mermaid / Markmap 可视化与轻量多架构容器镜像。',
    docsUrl: 'https://atengk.github.io/vitepress-zenith/',
    repoUrl: 'https://github.com/atengk/vitepress-zenith',
    badge: '文档模板',
    tags: ['VitePress', 'Twoslash', 'PWA & Docker'],
    icon: 'book-open',
    accent: 'indigo',
  },
  {
    id: 'oss-template',
    title: 'OSS Template',
    repoName: 'oss-template',
    subtitle: '工业级 GitHub 开源项目标准工程模板',
    description:
      '开箱集成 Conventional Commits、自动化 CI 质量门禁、语义化发版流水线、容器镜像构建及标准化开源社区治理基线。',
    repoUrl: 'https://github.com/atengk/oss-template',
    badge: '开源模板',
    tags: ['GitHub Template', 'CI/CD 发版', '工程规约'],
    icon: 'package-check',
    accent: 'sky',
  },
  {
    id: 'clip',
    title: 'clip',
    repoName: 'clip',
    subtitle: '极轻量跨平台系统级桌面剪贴板历史管理器',
    description:
      '基于 Tauri v2 + Rust + React 打造，常驻内存仅约 25MB，支持原生离线 OCR 识别、毫秒级全文检索与快捷键无感回填。',
    repoUrl: 'https://github.com/atengk/clip',
    badge: '桌面应用',
    tags: ['Tauri v2', 'Rust + React', '离线 OCR'],
    icon: 'clipboard',
    accent: 'amber',
  },
  {
    id: 'ateng-tools',
    title: 'Ateng-Tools',
    repoName: 'Ateng-Tools',
    subtitle: '纯前端离线安全开发者在线工具箱',
    description:
      '高频开发调试、编码加解密、散列校验、网络格式转换与图片/PDF 工具聚合，100% 浏览器本地离线运行不上传敏感数据。',
    docsUrl: 'https://atengk.github.io/Ateng-Tools/',
    repoUrl: 'https://github.com/atengk/Ateng-Tools',
    badge: '在线工具',
    tags: ['Vue 3 + TS', '纯前端离线', '开发辅助'],
    icon: 'wrench',
    accent: 'teal',
  },
]

/** 板块 5：早期技术沉淀（Java / Vue / Linux 三大过往专题文档站） */
export const DOCS_PROJECTS: CatalogProject[] = [
  {
    id: 'ateng-java',
    title: 'Java 后端技术文档',
    repoName: 'Ateng-Java',
    subtitle: 'Spring Boot / Cloud 与企业级 Java 生态笔记站',
    description:
      '早年持续整理的 Java 后端专题手册，涵盖 Spring Boot / Cloud 微服务、分布式中间件、大数据组件与 Spring AI 实践记录，保留原站供查阅。',
    docsUrl: 'https://atengk.github.io/java/',
    repoUrl: 'https://github.com/atengk/Ateng-Java',
    badge: 'Java 笔记',
    tags: ['Spring Boot', '分布式中间件', 'Spring AI'],
    icon: 'java',
    accent: 'amber',
  },
  {
    id: 'ateng-vue',
    title: 'Vue 前端技术文档',
    repoName: 'Ateng-Vue',
    subtitle: 'Vue 3 + TypeScript 前端工程化实践笔记站',
    description:
      '记录早年搭建现代前端体系时的实战心得，覆盖 Vue 3 组合式 API、TypeScript 类型工程、构建配置、样式方案与高频组件集成笔记。',
    docsUrl: 'https://atengk.github.io/vue/',
    repoUrl: 'https://github.com/atengk/Ateng-Vue',
    badge: 'Vue 笔记',
    tags: ['Vue 3', 'TypeScript', '前端工程化'],
    icon: 'vue',
    accent: 'emerald',
  },
  {
    id: 'ateng-linux',
    title: 'Linux 运维技术文档',
    repoName: 'Ateng-Linux',
    subtitle: 'Linux 系统运维、Docker 容器化与 K8s 实践笔记站',
    description:
      '汇总早年一线服务器运维与部署积累，包括 Linux 常用调优、Shell 脚本、网络排错、Docker 容器编排与 Kubernetes 集群部署实操记录。',
    docsUrl: 'https://atengk.github.io/linux/',
    repoUrl: 'https://github.com/atengk/Ateng-Linux',
    badge: 'Linux 笔记',
    tags: ['Linux 运维', 'Docker', 'Kubernetes'],
    icon: 'linux',
    accent: 'sky',
  },
]

/** 板块 6：历史归档资产（6 项，默认折叠并附迁移指引） */
export const ARCHIVED_PROJECTS: ArchivedProject[] = [
  {
    id: 'archive-project',
    title: '工程化脚手架实践',
    repoName: 'Ateng-Project',
    description: '早期基于 RuoYi-Vue-Plus / Cloud-Plus 体系的企业级中后台架构笔记与实践文档。',
    docsUrl: 'https://atengk.github.io/project/',
    repoUrl: 'https://github.com/atengk/Ateng-Project',
    archiveReason: '已由新一代全栈框架演进替代',
    successorName: 'ateng-solid',
    successorAnchor: '#fullstack',
    tags: ['RuoYi-Plus', '中后台脚手架'],
  },
  {
    id: 'archive-fullstack-matrix',
    title: '全栈技术选型矩阵',
    repoName: 'fullstack-matrix',
    description: '覆盖 34 个垂直领域的全端全栈技术选型全景对比与架构权衡参考蓝图。',
    docsUrl: 'https://atengk.github.io/fullstack-matrix/',
    repoUrl: 'https://github.com/atengk/fullstack-matrix',
    archiveReason: '阶段性技术选型参考知识库',
    tags: ['技术选型', '架构决策'],
  },
  {
    id: 'archive-ruankao',
    title: '软件设计师备考指南',
    repoName: 'ruankao-software-designer',
    description: '软考中级软件设计师 9 大考纲考点精要、历年真题排错与 Java 21 设计模式实操库。',
    docsUrl: 'https://atengk.github.io/ruankao-software-designer/',
    repoUrl: 'https://github.com/atengk/ruankao-software-designer',
    archiveReason: '阶段性专业认证备考知识库',
    tags: ['软考中级', '设计模式'],
  },
  {
    id: 'archive-sxd-bot',
    title: 'sxd-bot 神仙道助手',
    repoName: 'sxd-bot',
    description: '基于逆向二进制长连接协议的无头脱机自动化工具与 Web 控制台实验项目。',
    repoUrl: 'https://github.com/atengk/sxd-bot',
    archiveReason: '独立个人实验项目归档',
    tags: ['Python + FastAPI', '长连接协议'],
  },
  {
    id: 'archive-skills',
    title: 'Ateng Skills',
    repoName: 'skills',
    description:
      '遵循 Open Agent Skills 开放标准，内置 31 项微内核工程技能、30 篇伴随手册与 5 大实战配方，赋能 Antigravity / Claude Code / Cursor。',
    repoUrl: 'https://github.com/atengk/skills',
    archiveReason: '阶段性 Agent 技能库归档',
    tags: ['Open Agent Skills', 'SDD 规范驱动'],
  },
  {
    id: 'archive-ateng-agent',
    title: 'Ateng-Agent',
    repoName: 'Ateng-Agent',
    description:
      '面向 Google Antigravity、Codex、Claude Code 等自主编程 Harness，系统记录工具链配置、工程协作规约、MCP 与技能编排实践。',
    docsUrl: 'https://atengk.github.io/Ateng-Agent/',
    repoUrl: 'https://github.com/atengk/Ateng-Agent',
    archiveReason: '阶段性编程智能体实战手册归档',
    tags: ['Coding Agent', 'Harness 工作流'],
  },
]

/** 活跃主力开源仓库总数（静态派生：3 底座 + 1 套件 + 3 子仓 + 3 AI + 1 MCP 中枢 + 15 MCP 服务 + 5 工具模板 = 31） */
export const ACTIVE_REPO_COUNT =
  FOUNDATIONS.length +
  1 +
  SOLID_SUITE.subRepos.length +
  AI_PROJECTS.length +
  1 +
  MCP_SERVERS.length +
  DEVTOOLS_PROJECTS.length

/** 全站索引开源仓库总数（31 活跃主力 + 3 早期沉淀 + 6 历史归档 = 40） */
export const TOTAL_REPO_COUNT = ACTIVE_REPO_COUNT + DOCS_PROJECTS.length + ARCHIVED_PROJECTS.length

/** Hero 一行生态概览项（与下方四大活跃主力板块 1:1 严格对齐，仓库数由注册表自动派生） */
export const ECOSYSTEM_METRICS: EcosystemMetric[] = [
  {
    label: '全栈工程体系',
    count: FOUNDATIONS.length + 1 + SOLID_SUITE.subRepos.length,
    href: '#fullstack',
    accent: 'indigo',
  },
  {
    label: 'AI 工程与知识库',
    count: AI_PROJECTS.length,
    href: '#ai',
    accent: 'violet',
  },
  {
    label: 'MCP 协议矩阵',
    count: 1 + MCP_SERVERS.length,
    href: '#mcp',
    accent: 'sky',
  },
  {
    label: '交付基线与工具',
    count: DEVTOOLS_PROJECTS.length,
    href: '#devtools',
    accent: 'emerald',
  },
]
