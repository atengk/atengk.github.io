/**
 * 板块 03：MCP 协议服务矩阵展示组件。
 *
 * 顶部常驻 Ateng-MCP 统一文档中枢头卡，下方提供 5 大能力域快捷入口与默认收起的服务端目录面板；
 * 支持按能力域一键展开、全局展开/收起、全局检索自动展开及原生 Ctrl+F 页内查找自动揭示。
 *
 * @author Ateng
 * @since 2026-12-20
 */
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { MCP_DOMAINS } from '../data/catalog'
import type { McpDomainId, McpHubInfo, McpServerItem } from '../data/types'
import { cn } from '../lib/utils'
import { CatalogIcon, GithubMark } from './Icons'

export interface McpMatrixSectionProps {
  /** MCP 文档中枢信息 */
  hub: McpHubInfo
  /** 是否展示文档中枢头卡（用于全局搜索过滤控制） */
  showHub: boolean
  /** 经过全局关键词筛选后的 MCP 服务端列表 */
  servers: McpServerItem[]
  /** 当前选中的能力域筛选条件 */
  activeDomain: McpDomainId | 'all'
  /** 切换能力域筛选回调 */
  onDomainChange: (domain: McpDomainId | 'all') => void
  /** 是否存在激活中的全局搜索词（有匹配服务端时强制展开） */
  forceOpen: boolean
}

const REGISTRY_STYLE: Record<McpServerItem['registry'], string> = {
  PyPI: 'bg-sky-50 text-sky-700 border-sky-200/70 dark:bg-sky-500/12 dark:text-sky-300 dark:border-sky-400/20',
  npm: 'bg-rose-50 text-rose-700 border-rose-200/70 dark:bg-rose-500/12 dark:text-rose-300 dark:border-rose-400/20',
  GHCR: 'bg-indigo-50 text-indigo-700 border-indigo-200/70 dark:bg-indigo-500/12 dark:text-indigo-300 dark:border-indigo-400/20',
}

/** 各 MCP 能力域对应的双色图标微衬样式 */
const DOMAIN_ICON_TILE: Record<McpDomainId, string> = {
  data: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-400/25',
  messaging:
    'bg-amber-500/10 text-amber-700 border-amber-500/20 dark:bg-amber-500/12 dark:text-amber-300 dark:border-amber-400/25',
  cloud: 'bg-sky-500/10 text-sky-700 border-sky-500/20 dark:bg-sky-500/12 dark:text-sky-300 dark:border-sky-400/25',
  network:
    'bg-violet-500/10 text-violet-700 border-violet-500/20 dark:bg-violet-500/12 dark:text-violet-300 dark:border-violet-400/25',
  'ai-tools':
    'bg-indigo-500/10 text-indigo-700 border-indigo-500/20 dark:bg-indigo-500/12 dark:text-indigo-300 dark:border-indigo-400/25',
}

export function McpMatrixSection({
  hub,
  showHub,
  servers,
  activeDomain,
  onDomainChange,
  forceOpen,
}: McpMatrixSectionProps) {
  const [userExpanded, setUserExpanded] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  const isExpanded = forceOpen || userExpanded

  // React 将 JSX hidden 视为布尔属性，需在绘制前显式写入原生字符串值 "until-found" 以支持 Ctrl/⌘+F 自动展开
  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel) {
      return
    }
    if (isExpanded) {
      panel.removeAttribute('hidden')
    } else {
      panel.setAttribute('hidden', 'until-found')
    }
  }, [isExpanded])

  // 监听原生页内查找（Ctrl/⌘+F）触发的 beforematch 事件，同步展开状态与 ARIA 属性
  useEffect(() => {
    const panel = panelRef.current
    if (!panel) {
      return
    }
    const handleBeforeMatch = () => {
      onDomainChange('all')
      setUserExpanded(true)
    }
    panel.addEventListener('beforematch', handleBeforeMatch)
    return () => {
      panel.removeEventListener('beforematch', handleBeforeMatch)
    }
  }, [onDomainChange])

  if (!showHub && servers.length === 0) {
    return null
  }

  // 收起态下保留全部服务端节点于 hidden="until-found" 容器内，确保浏览器页内查找可命中所有域
  const displayedServers =
    !isExpanded || activeDomain === 'all'
      ? servers
      : servers.filter((server) => server.domain === activeDomain)

  const handleDomainSelect = (domain: McpDomainId | 'all') => {
    onDomainChange(domain)
    if (!forceOpen && !userExpanded) {
      setUserExpanded(true)
    }
  }

  const handleToggleExpand = () => {
    if (forceOpen) {
      return
    }
    setUserExpanded((prev) => !prev)
  }

  return (
    <section id="mcp" className="scroll-mt-20 space-y-5">
      {/* 板块标题头 */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <span>03</span>
            <span className="w-4 h-px bg-sky-400/60" aria-hidden="true" />
            <span>MCP Ecosystem</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            MCP 协议服务矩阵
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Model Context Protocol · 15 个生产级服务端覆盖数据库、消息流、云原生与逆向取证
        </p>
      </div>

      {/* 1. Ateng-MCP 文档中枢横幅卡 */}
      {showHub && (
        <article
          className={cn(
            'rounded-2xl border p-5 sm:p-6 transition-colors duration-200',
            'bg-gradient-to-br from-white via-white to-sky-50/50 border-sky-200/70 shadow-[0_4px_20px_-8px_rgba(14,165,233,0.14)]',
            'dark:from-slate-900/90 dark:via-slate-900/85 dark:to-sky-950/35 dark:border-sky-400/20 dark:shadow-[0_4px_20px_-8px_rgba(0,0,0,0.5)]'
          )}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="w-11 h-11 rounded-xl border bg-cyan-500/10 text-cyan-700 border-cyan-500/20 dark:bg-cyan-500/12 dark:text-cyan-300 dark:border-cyan-400/25 flex items-center justify-center shrink-0 mt-0.5">
                <CatalogIcon name="hub" className="w-5.5 h-5.5" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                    {hub.title}
                  </h3>
                  {hub.badges.map((badge) => (
                    <span
                      key={badge}
                      className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-sky-50/90 text-sky-700 border border-sky-200/70 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/25"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {hub.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={hub.docsUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-150',
                  'bg-sky-600 text-white border-sky-600 hover:bg-sky-700',
                  'dark:bg-sky-500 dark:text-slate-950 dark:border-sky-400 dark:hover:bg-sky-400',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                )}
              >
                <span>进入文档中心</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={hub.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="查看 Ateng-MCP 文档中心源码仓库"
                title="查看 GitHub 源码仓库"
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors duration-150',
                  'bg-white text-slate-700 border-slate-900/[0.08] hover:text-slate-950 hover:border-slate-900/20',
                  'dark:bg-slate-900 dark:text-slate-300 dark:border-white/[0.1] dark:hover:text-white dark:hover:border-white/25',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                )}
              >
                <GithubMark className="w-4 h-4" />
                <span>源码</span>
              </a>
            </div>
          </div>
        </article>
      )}

      {/* 2. 可折叠 MCP 服务端目录容器（常驻能力域入口 + 默认收起网格） */}
      {servers.length > 0 && (
        <div
          className={cn(
            'rounded-2xl border transition-colors duration-200',
            'bg-white/85 border-slate-900/[0.07] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)]',
            'dark:bg-slate-900/65 dark:border-white/[0.08] dark:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.35)]'
          )}
        >
          {/* 顶部能力域快捷入口与展开/收起控制条 */}
          <div className="px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="group" aria-label="按能力域筛选并查看 MCP 服务端">
              <button
                type="button"
                onClick={() => handleDomainSelect('all')}
                aria-pressed={isExpanded && activeDomain === 'all'}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 cursor-pointer',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500',
                  isExpanded && activeDomain === 'all'
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-950 dark:border-white'
                    : 'bg-slate-50/90 text-slate-600 border-slate-900/[0.08] hover:bg-white hover:border-slate-900/20 hover:text-slate-950 dark:bg-slate-950/60 dark:text-slate-300 dark:border-white/[0.08] dark:hover:bg-slate-800 dark:hover:border-white/20 dark:hover:text-white'
                )}
              >
                <span>全部能力域</span>
                <span className="font-mono text-[11px] opacity-75">{servers.length}</span>
              </button>

              {MCP_DOMAINS.map((domain) => {
                const count = servers.filter((server) => server.domain === domain.id).length
                if (count === 0) {
                  return null
                }
                const isSelected = isExpanded && activeDomain === domain.id
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => handleDomainSelect(domain.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 cursor-pointer',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500',
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-600 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-400'
                        : 'bg-slate-50/90 text-slate-600 border-slate-900/[0.08] hover:bg-white hover:border-sky-300/80 hover:text-sky-700 dark:bg-slate-950/60 dark:text-slate-300 dark:border-white/[0.08] dark:hover:bg-slate-800 dark:hover:border-sky-400/40 dark:hover:text-sky-300'
                    )}
                  >
                    <span>{domain.label}</span>
                    <span className="font-mono text-[11px] opacity-75">{count}</span>
                  </button>
                )
              })}
            </div>

            {forceOpen ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-sky-700 bg-sky-50/90 border border-sky-200/70 dark:text-sky-300 dark:bg-sky-500/15 dark:border-sky-400/25 shrink-0 self-end lg:self-center">
                已匹配 {displayedServers.length} 项服务
              </span>
            ) : (
              <button
                type="button"
                onClick={handleToggleExpand}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                className={cn(
                  'inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-150 shrink-0 self-end lg:self-center cursor-pointer',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500',
                  isExpanded
                    ? 'bg-slate-100/90 text-slate-700 border-slate-900/[0.08] hover:bg-slate-200/80 hover:text-slate-950 dark:bg-slate-800 dark:text-slate-200 dark:border-white/[0.1] dark:hover:bg-slate-700'
                    : 'bg-sky-50/90 text-sky-700 border-sky-200/80 hover:bg-sky-100/90 hover:border-sky-300 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30 dark:hover:bg-sky-500/25'
                )}
              >
                <span>{isExpanded ? '收起服务列表' : `展开服务列表（${servers.length}）`}</span>
                <ChevronDown
                  className={cn('w-3.5 h-3.5 transition-transform duration-200', isExpanded && 'rotate-180')}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          {/* 3. 可折叠紧凑 3 列服务端矩阵（采用 hidden="until-found" 保持页内搜索可发现性） */}
          <div id={panelId} ref={panelRef}>
            <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-4 border-t border-slate-900/[0.06] dark:border-white/[0.07] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {displayedServers.map((server) => (
                  <a
                    key={server.id}
                    href={server.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      'group flex flex-col justify-between p-4 rounded-xl border transition-all duration-200',
                      'bg-slate-50/60 border-slate-900/[0.07] hover:bg-white hover:border-sky-300/80 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(14,165,233,0.16)]',
                      'dark:bg-slate-950/55 dark:border-white/[0.08] dark:hover:bg-slate-900 dark:hover:border-sky-400/40 dark:hover:shadow-[0_10px_24px_-10px_rgba(14,165,233,0.18)]',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={cn(
                              'w-8.5 h-8.5 rounded-lg border flex items-center justify-center shrink-0',
                              DOMAIN_ICON_TILE[server.domain]
                            )}
                          >
                            <CatalogIcon name={server.icon} className="w-4.5 h-4.5" />
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-mono text-xs sm:text-[13px] font-bold text-slate-900 dark:text-slate-100 truncate">
                              {server.name}
                            </h3>
                            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                              {server.label}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                        {server.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-white/[0.06] flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {server.runtime}
                      </span>
                      <span
                        className={cn(
                          'px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold border shrink-0',
                          REGISTRY_STYLE[server.registry]
                        )}
                      >
                        {server.registry}
                      </span>
                    </div>
                  </a>
                ))}
              </div>

              {/* 展开项较多时提供底部快捷收起入口，避免长列表浏览后再回滚顶部 */}
              {!forceOpen && displayedServers.length > 6 && (
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={handleToggleExpand}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 cursor-pointer',
                      'bg-slate-50 text-slate-600 border-slate-900/[0.08] hover:bg-slate-100 hover:text-slate-950',
                      'dark:bg-slate-900 dark:text-slate-300 dark:border-white/[0.09] dark:hover:bg-slate-800 dark:hover:text-white',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                    )}
                  >
                    <span>收起 MCP 服务列表</span>
                    <ChevronDown className="w-3.5 h-3.5 rotate-180" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
