/**
 * 板块 06：历史归档折叠展示组件。
 *
 * 采用原生 HTML <details> / <summary> 承载归档内容，兼顾默认低视觉干扰、
 * 浏览器原生 Ctrl+F 页内检索自动展开及全局搜索命中自动展开，并提供新一代替代项目跳转指引。
 *
 * @author Ateng
 * @since 2026-12-20
 */
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import type { ArchivedProject } from '../data/types'
import { cn } from '../lib/utils'
import { CatalogIcon, GithubMark } from './Icons'

export interface ArchiveSectionProps {
  /** 筛选后的历史归档项目列表 */
  projects: ArchivedProject[]
  /** 是否存在激活中的全局搜索词（有匹配时强制展开） */
  forceOpen: boolean
}

export function ArchiveSection({ projects, forceOpen }: ArchiveSectionProps) {
  const [userOpen, setUserOpen] = useState(false)

  if (projects.length === 0) {
    return null
  }

  const isExpanded = forceOpen || userOpen

  return (
    <section id="archive" aria-label="历史归档项目" className="scroll-mt-20">
      <details
        open={isExpanded}
        onToggle={(event) => {
          if (!forceOpen) {
            setUserOpen(event.currentTarget.open)
          }
        }}
        className={cn(
          'group rounded-2xl border transition-colors duration-200',
          'bg-slate-100/65 border-slate-900/[0.07] dark:bg-slate-900/50 dark:border-white/[0.07]'
        )}
      >
        <summary
          className={cn(
            'list-none cursor-pointer select-none px-5 py-4 sm:px-6 sm:py-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
          )}
        >
          <div className="flex items-start sm:items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-slate-500/10 text-slate-600 border border-slate-500/20 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 flex items-center justify-center shrink-0">
              <CatalogIcon name="archive" className="w-4.5 h-4.5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  06 · Archive
                </span>
                <span className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-200">
                  历史归档项目
                </span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium tabular-nums bg-white/80 text-slate-500 border border-slate-900/[0.06] dark:bg-slate-800 dark:text-slate-400 dark:border-white/[0.07]">
                  {projects.length} 项
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                早期脚手架与阶段性实验项目，保留原外链可访问；新项目推荐优先使用上方新一代活跃体系
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0 self-end sm:self-center">
            <span>{isExpanded ? '收起归档' : '展开查看'}</span>
            <ChevronDown
              className={cn(
                'w-4 h-4 transition-transform duration-200',
                isExpanded && 'rotate-180'
              )}
              aria-hidden="true"
            />
          </span>
        </summary>

        <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-slate-200/70 dark:border-white/[0.06]">
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {projects.map((item) => {
              const primaryUrl = item.docsUrl ?? item.repoUrl
              const hasDualEntry = Boolean(item.docsUrl)

              return (
                <article
                  key={item.id}
                  className={cn(
                    'flex flex-col justify-between p-4 rounded-xl border transition-colors duration-150',
                    'bg-white/80 border-slate-900/[0.06] hover:bg-white hover:border-slate-900/15',
                    'dark:bg-slate-900/75 dark:border-white/[0.07] dark:hover:bg-slate-900 dark:hover:border-white/15'
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={primaryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-800 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 rounded"
                          >
                            <span>{item.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                          </a>
                          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                            {item.repoName}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {hasDualEntry && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`查看 ${item.title} GitHub 仓库`}
                          title="查看原 GitHub 仓库"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800 transition-colors shrink-0"
                        >
                          <GithubMark className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-white/[0.05] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400">{item.archiveReason}</span>

                    {item.successorName && item.successorAnchor && (
                      <a
                        href={item.successorAnchor}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono font-medium bg-indigo-50/90 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25 transition-colors"
                      >
                        <span>推荐</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        <span>{item.successorName}</span>
                      </a>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </details>
    </section>
  )
}
