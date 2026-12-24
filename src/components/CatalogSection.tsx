/**
 * 通用项目目录板块组件（复用于板块 02 AI 工程知识库、板块 04 交付基线及效率工具与板块 05 早期技术沉淀）。
 *
 * 采用无障碍双入口卡片设计：存在在线站点时整卡主跳 GitHub Pages，右上角提供独立 GitHub 源码入口；
 * 纯代码仓库卡片则直接跳转 GitHub 仓库，避免非法嵌套链接。
 *
 * @author Ateng
 * @since 2026-12-20
 */
import { ArrowUpRight } from 'lucide-react'
import type { CatalogProject } from '../data/types'
import { cn } from '../lib/utils'
import { ACCENT_STYLES, CatalogIcon, GithubMark } from './Icons'

export interface CatalogSectionProps {
  /** 板块 DOM 锚点 ID */
  id: string
  /** 序号标识（如 02 / 04） */
  indexLabel: string
  /** 英文领域副标签 */
  eyebrow: string
  /** 板块中文标题 */
  title: string
  /** 板块副标题描述 */
  subtitle: string
  /** 序号强调色类名 */
  eyebrowToneClass: string
  /** 待展示的开源项目列表 */
  projects: CatalogProject[]
  /** 桌面端网格列数形态 */
  columns: 2 | 3
  /** 是否在未筛选态下让首卡占满多余列宽（3 列 5 卡占 2 列，2 列 3 卡通栏）以消除尾行空洞 */
  featuredFirst?: boolean
}

export function CatalogSection({
  id,
  indexLabel,
  eyebrow,
  title,
  subtitle,
  eyebrowToneClass,
  projects,
  columns,
  featuredFirst = false,
}: CatalogSectionProps) {
  if (projects.length === 0) {
    return null
  }

  const shouldSpanFirst =
    featuredFirst &&
    ((columns === 3 && projects.length === 5) || (columns === 2 && projects.length === 3))

  return (
    <section id={id} className="scroll-mt-20 space-y-5">
      {/* 板块标题头 */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <div
            className={cn(
              'inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider',
              eyebrowToneClass
            )}
          >
            <span>{indexLabel}</span>
            <span className="w-4 h-px bg-current opacity-50" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            {title}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>

      {/* 自适应卡片网格 */}
      <div
        className={cn(
          'grid grid-cols-1 gap-4 sm:gap-5',
          columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
        )}
      >
        {projects.map((project, index) => {
          const accent = ACCENT_STYLES[project.accent]
          const primaryUrl = project.docsUrl ?? project.repoUrl
          const hasDualEntry = Boolean(project.docsUrl)
          const isFeaturedLead = shouldSpanFirst && index === 0

          return (
            <article
              key={project.id}
              className={cn(
                'group relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl border transition-all duration-200',
                'bg-white border-slate-900/[0.07] shadow-[0_2px_10px_-3px_rgba(15,23,42,0.05)]',
                'dark:bg-slate-900/80 dark:border-white/[0.08] dark:shadow-[0_2px_12px_-3px_rgba(0,0,0,0.4)]',
                'hover:-translate-y-0.5',
                accent.cardHover,
                isFeaturedLead && 'md:col-span-2 lg:col-span-2'
              )}
            >
              <div>
                {/* 卡片顶部：图标 + 状态微标 + 可选源码次入口 */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={cn(
                        'w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105',
                        accent.iconTile
                      )}
                    >
                      <CatalogIcon name={project.icon} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white tracking-tight truncate">
                        <a
                          href={primaryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-indigo-500 focus-visible:after:rounded-2xl"
                        >
                          {project.title}
                        </a>
                      </h3>
                      <p className="font-mono text-[11px] text-slate-400 dark:text-slate-500 truncate">
                        atengk/{project.repoName}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center gap-1.5 shrink-0">
                    <span
                      className={cn(
                        'px-2.5 py-0.5 rounded-full text-[11px] font-semibold border',
                        accent.badge
                      )}
                    >
                      {project.badge}
                    </span>

                    {hasDualEntry && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`查看 ${project.title} GitHub 源码仓库`}
                        title="查看 GitHub 源码"
                        className={cn(
                          'w-7 h-7 rounded-lg border inline-flex items-center justify-center transition-colors duration-150',
                          'bg-slate-50 text-slate-500 border-slate-900/[0.06] hover:bg-slate-900 hover:text-white hover:border-slate-900',
                          'dark:bg-slate-800/80 dark:text-slate-400 dark:border-white/[0.08] dark:hover:bg-white dark:hover:text-slate-950',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
                        )}
                      >
                        <GithubMark className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* 中部：定位副标题与详细说明 */}
                <p className="text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                  {project.subtitle}
                </p>
                <p className="mt-1.5 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* 底部：技术标签与外链指示 */}
              <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium text-slate-600 bg-slate-100/85 dark:text-slate-300 dark:bg-slate-800/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white shrink-0 transition-colors"
                >
                  <span className="hidden sm:inline">{hasDualEntry ? '在线访问' : '查看仓库'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
