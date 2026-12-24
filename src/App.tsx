/**
 * 阿腾开源生态门户根组件。
 *
 * 统筹亮/暗主题同步、跨板块实时检索过滤、背景工程网格以及六大语义板块的布局编排。
 *
 * @author Ateng
 * @since 2026-10-10
 */
import { useEffect, useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import { ArchiveSection } from './components/ArchiveSection'
import { CatalogSection } from './components/CatalogSection'
import { FullStackSection } from './components/FullStackSection'
import { McpMatrixSection } from './components/McpMatrixSection'
import { OpenSourceHero } from './components/OpenSourceHero'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import {
  AI_PROJECTS,
  ARCHIVED_PROJECTS,
  DEVTOOLS_PROJECTS,
  DOCS_PROJECTS,
  FOUNDATIONS,
  MCP_DOMAINS,
  MCP_HUB,
  MCP_SERVERS,
  SOLID_SUITE,
} from './data/catalog'
import type { McpDomainId } from './data/types'
import { applyTheme, readCurrentTheme, subscribeThemeStorage, type ColorScheme } from './lib/theme'

const QUICK_SEARCH_SUGGESTIONS = ['ateng-boot', 'ateng-solid', 'MCP', 'Java', 'Vue 3', 'Linux']

const MCP_DOMAIN_LABEL_MAP = new Map(MCP_DOMAINS.map((domain) => [domain.id, domain.label]))

/**
 * 判断候选文本字段集合是否命中规范化搜索词（支持空格分词与多词交集匹配）。
 */
function matchesQuery(normalizedQuery: string, fields: Array<string | undefined>): boolean {
  if (!normalizedQuery) {
    return true
  }
  const haystack = fields
    .filter((value): value is string => Boolean(value))
    .join(' ')
    .toLowerCase()

  return normalizedQuery
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token))
}

export default function App() {
  const [theme, setTheme] = useState<ColorScheme>(() => readCurrentTheme())
  const [searchQuery, setSearchQuery] = useState('')
  const [activeMcpDomain, setActiveMcpDomain] = useState<McpDomainId | 'all'>('all')

  // 监听跨标签页主题变更以保持状态一致
  useEffect(() => {
    return subscribeThemeStorage(setTheme)
  }, [])

  const handleToggleTheme = () => {
    const nextTheme: ColorScheme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(nextTheme, true)
    setTheme(nextTheme)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    // 输入检索词时切回全部能力域，防止命中项被先前的局部筛选隐藏
    if (value.trim() && activeMcpDomain !== 'all') {
      setActiveMcpDomain('all')
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const isSearching = normalizedQuery.length > 0

  // 统一计算六大板块筛选结果与总命中数
  const filtered = useMemo(() => {
    const foundations = FOUNDATIONS.filter((item) =>
      matchesQuery(normalizedQuery, [
        item.name,
        item.subtitle,
        item.description,
        item.highlight,
        ...item.badges,
        ...item.tags,
      ])
    )

    const suiteRootMatched = matchesQuery(normalizedQuery, [
      SOLID_SUITE.name,
      SOLID_SUITE.subtitle,
      SOLID_SUITE.description,
      ...SOLID_SUITE.badges,
      ...SOLID_SUITE.tags,
    ])

    const matchedSubRepos = SOLID_SUITE.subRepos.filter((sub) =>
      matchesQuery(normalizedQuery, [sub.name, sub.role, sub.description, ...sub.tags])
    )

    const showSuite = suiteRootMatched || matchedSubRepos.length > 0
    // 命中根仓本身时保留展示全部 3 个子仓，仅命中特定子仓时精准收敛子仓列表
    const visibleSubRepos =
      !isSearching || suiteRootMatched ? SOLID_SUITE.subRepos : matchedSubRepos

    const showMcpHub = matchesQuery(normalizedQuery, [
      MCP_HUB.title,
      MCP_HUB.subtitle,
      MCP_HUB.description,
      'Ateng-MCP',
      ...MCP_HUB.badges,
    ])

    const mcpServers = MCP_SERVERS.filter((server) =>
      matchesQuery(normalizedQuery, [
        server.name,
        server.label,
        server.description,
        server.runtime,
        server.registry,
        MCP_DOMAIN_LABEL_MAP.get(server.domain),
      ])
    )

    const aiProjects = AI_PROJECTS.filter((project) =>
      matchesQuery(normalizedQuery, [
        project.title,
        project.repoName,
        project.subtitle,
        project.description,
        project.badge,
        ...project.tags,
      ])
    )

    const devtoolsProjects = DEVTOOLS_PROJECTS.filter((project) =>
      matchesQuery(normalizedQuery, [
        project.title,
        project.repoName,
        project.subtitle,
        project.description,
        project.badge,
        ...project.tags,
      ])
    )

    const docsProjects = DOCS_PROJECTS.filter((project) =>
      matchesQuery(normalizedQuery, [
        project.title,
        project.repoName,
        project.subtitle,
        project.description,
        project.badge,
        ...project.tags,
      ])
    )

    const archivedProjects = ARCHIVED_PROJECTS.filter((project) =>
      matchesQuery(normalizedQuery, [
        project.title,
        project.repoName,
        project.description,
        project.archiveReason,
        project.successorName,
        ...project.tags,
      ])
    )

    const totalMatches =
      foundations.length +
      (showSuite ? 1 + (suiteRootMatched ? SOLID_SUITE.subRepos.length : matchedSubRepos.length) : 0) +
      (showMcpHub ? 1 : 0) +
      mcpServers.length +
      aiProjects.length +
      devtoolsProjects.length +
      docsProjects.length +
      archivedProjects.length

    return {
      foundations,
      showSuite,
      visibleSubRepos,
      showMcpHub,
      mcpServers,
      aiProjects,
      devtoolsProjects,
      docsProjects,
      archivedProjects,
      totalMatches,
    }
  }, [isSearching, normalizedQuery])

  return (
    <div className="relative min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 selection:bg-indigo-500/20 selection:text-indigo-700 dark:selection:text-indigo-200 overflow-x-clip transition-colors duration-200">
      {/* 1. 工程微网格背景（顶部向下方径向柔和渐隐） */}
      <div
        className="pointer-events-none fixed inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_35%,transparent_100%)] opacity-80"
        aria-hidden="true"
      />

      {/* 2. 顶部轻柔氛围漫射光晕 */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(99,102,241,0.08),transparent_75%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(99,102,241,0.16),transparent_75%)]"
        aria-hidden="true"
      />

      {/* 3. 吸顶导航栏 */}
      <SiteHeader
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* 4. 主视口内容 */}
      <main className="relative z-10 flex-1 max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 w-full space-y-12 sm:space-y-16">
        {!isSearching && <OpenSourceHero />}

        {/* 检索态状态提示栏 */}
        {isSearching && (
          <div
            role="status"
            aria-live="polite"
            className="pt-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/[0.06] dark:border-white/[0.08] pb-4"
          >
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              关键词{' '}
              <span className="font-mono font-semibold text-slate-950 dark:text-white">
                “{searchQuery.trim()}”
              </span>{' '}
              命中{' '}
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                {filtered.totalMatches}
              </span>{' '}
              项开源资产
              {filtered.mcpServers.length > 0 && filtered.archivedProjects.length > 0
                ? '（已自动展开匹配的 MCP 服务与历史归档）'
                : filtered.mcpServers.length > 0
                  ? '（已自动展开匹配的 MCP 服务）'
                  : filtered.archivedProjects.length > 0
                    ? '（已自动展开匹配的历史归档）'
                    : null}
            </p>
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 bg-white border border-slate-900/[0.08] hover:text-slate-950 hover:border-slate-900/20 dark:bg-slate-900 dark:text-slate-300 dark:border-white/[0.1] dark:hover:text-white transition-colors"
            >
              清空检索
            </button>
          </div>
        )}

        {/* 空结果兜底视图 */}
        {isSearching && filtered.totalMatches === 0 ? (
          <div className="py-16 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-100 text-slate-500 border border-slate-900/[0.06] dark:bg-slate-900 dark:text-slate-400 dark:border-white/[0.08] flex items-center justify-center">
              <SearchX className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                未找到匹配的开源仓库
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                尝试使用更短的仓库前缀或技术栈关键字，或点击下方常用检索词：
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {QUICK_SEARCH_SUGGESTIONS.map((keyword) => (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => handleSearchChange(keyword)}
                  className="px-3 py-1 rounded-full font-mono text-xs font-medium bg-white text-slate-700 border border-slate-900/[0.08] hover:border-indigo-400 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-300 dark:border-white/[0.1] dark:hover:border-indigo-400 dark:hover:text-indigo-300 transition-colors"
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-14 sm:space-y-18">
            {/* 板块 01：全栈工程体系 */}
            <FullStackSection
              foundations={filtered.foundations}
              showSuite={filtered.showSuite}
              suite={SOLID_SUITE}
              visibleSubRepos={filtered.visibleSubRepos}
            />

            {/* 板块 02：AI 工程与实战知识库 */}
            <CatalogSection
              id="ai"
              indexLabel="02"
              eyebrow="AI Engineering & Learning"
              title="AI 工程与实战知识库"
              subtitle="从 LangChain / Dify 工作流实战到 Matt Pocock 技能工程化实践"
              eyebrowToneClass="text-violet-600 dark:text-violet-400"
              projects={filtered.aiProjects}
              columns={2}
              featuredFirst={!isSearching}
            />

            {/* 板块 03：MCP 协议服务矩阵 */}
            <McpMatrixSection
              hub={MCP_HUB}
              showHub={filtered.showMcpHub}
              servers={filtered.mcpServers}
              activeDomain={activeMcpDomain}
              onDomainChange={setActiveMcpDomain}
              forceOpen={isSearching && filtered.mcpServers.length > 0}
            />

            {/* 板块 04：交付基线与效率工具 */}
            <CatalogSection
              id="devtools"
              indexLabel="04"
              eyebrow="Templates & DevTools"
              title="交付基线与效率工具"
              subtitle="面向生产交付的多载体部署模板、文档/开源工程基座与开发生产力工具"
              eyebrowToneClass="text-emerald-600 dark:text-emerald-400"
              projects={filtered.devtoolsProjects}
              columns={3}
              featuredFirst={!isSearching}
            />

            {/* 板块 05：早期技术沉淀 */}
            <CatalogSection
              id="docs"
              indexLabel="05"
              eyebrow="Early Works & Notes"
              title="早期技术沉淀"
              subtitle="早年倾注心血整理的 Java / Vue / Linux 专题文档站，虽已淡出主力，仍独立保留供查阅留念"
              eyebrowToneClass="text-amber-600 dark:text-amber-400"
              projects={filtered.docsProjects}
              columns={3}
            />

            {/* 板块 06：历史归档 */}
            <ArchiveSection
              projects={filtered.archivedProjects}
              forceOpen={isSearching && filtered.archivedProjects.length > 0}
            />
          </div>
        )}
      </main>

      {/* 5. 开源页脚 */}
      <SiteFooter />
    </div>
  )
}
