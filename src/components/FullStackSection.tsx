/**
 * 板块 01：全栈工程体系展示组件。
 *
 * 采用上下两层拓扑排版：上层 3 列呈现三大基础设施底座（ateng-boot / ateng-cloud / ateng-ui），
 * 中间以依赖方向引导带衔接下层通栏 ateng-solid 聚合套件复合卡及其 3 个独立子仓直达入口。
 *
 * @author Ateng
 * @since 2026-12-20
 */
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { FoundationItem, PolyrepoSuite, SuiteSubRepo } from '../data/types'
import { cn } from '../lib/utils'
import { ACCENT_STYLES, CatalogIcon, GithubMark } from './Icons'

export interface FullStackSectionProps {
  /** 筛选后可见的基础设施底座列表 */
  foundations: FoundationItem[]
  /** 筛选后是否展示 ateng-solid 套件 */
  showSuite: boolean
  /** ateng-solid 套件元数据 */
  suite: PolyrepoSuite
  /** 筛选后可见的子仓列表 */
  visibleSubRepos: SuiteSubRepo[]
}

export function FullStackSection({
  foundations,
  showSuite,
  suite,
  visibleSubRepos,
}: FullStackSectionProps) {
  if (foundations.length === 0 && !showSuite) {
    return null
  }

  return (
    <section id="fullstack" className="scroll-mt-20 space-y-5">
      {/* 板块标题头 */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <span>01</span>
            <span className="w-4 h-px bg-indigo-400/60" aria-hidden="true" />
            <span>Full-Stack Core &amp; Framework</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            全栈工程体系
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          独立通用的基础设施底座，单向支撑同源双装配企业级全栈应用框架
        </p>
      </div>

      {/* 上层：三大基础设施底座（3 列网格） */}
      {foundations.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              基础设施底座 · Foundations
            </span>
            <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              零臃肿纯原生 · 强类型显式契约
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {foundations.map((item) => {
              const accent = ACCENT_STYLES[item.accent]
              return (
                <a
                  key={item.id}
                  href={item.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    'group flex flex-col justify-between p-5 sm:p-6 rounded-2xl border transition-all duration-200',
                    'bg-white border-slate-900/[0.07] shadow-[0_2px_10px_-3px_rgba(15,23,42,0.05)]',
                    'dark:bg-slate-900/80 dark:border-white/[0.08] dark:shadow-[0_2px_12px_-3px_rgba(0,0,0,0.4)]',
                    'hover:-translate-y-0.5 active:scale-[0.99]',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
                    accent.cardHover
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={cn(
                          'w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105',
                          accent.iconTile
                        )}
                      >
                        <CatalogIcon name={item.icon} className="w-5 h-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold border',
                            accent.badge
                          )}
                        >
                          {item.highlight}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <h3 className="font-mono text-base sm:text-lg font-bold text-slate-950 dark:text-white tracking-tight">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                      {item.subtitle}
                    </p>
                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-white/[0.06] space-y-2.5">
                    {/* 分发渠道与 AI-Ready 静态徽章 */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.badges.map((badge) => (
                        <span
                          key={badge}
                          className="inline-flex items-center px-2 py-0.5 rounded-md font-mono text-[11px] font-medium bg-slate-900/[0.04] text-slate-700 border border-slate-900/[0.06] dark:bg-white/[0.06] dark:text-slate-300 dark:border-white/[0.08]"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    {/* 技术栈胶囊 */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium text-slate-500 bg-slate-100/80 dark:text-slate-400 dark:bg-slate-800/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      )}

      {/* 架构依赖连接带：清晰表达“三大底座 → ateng-solid”单向消费关系 */}
      {foundations.length > 0 && showSuite && (
        <div className="flex items-center justify-center gap-3 py-0.5" aria-hidden="true">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300/80 to-slate-300/80 dark:via-slate-700 dark:to-slate-700" />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-slate-100/90 text-slate-600 border border-slate-200/80 dark:bg-slate-900 dark:text-slate-400 dark:border-white/[0.08]">
            <ArrowDown className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
            <span>单向消费三大正式底座 · 构筑企业级上层全栈应用</span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-300/80 to-slate-300/80 dark:via-slate-700 dark:to-slate-700" />
        </div>
      )}

      {/* 下层：ateng-solid 聚合套件通栏复合卡（内嵌 3 个独立子仓入口） */}
      {showSuite && (
        <article
          className={cn(
            'relative overflow-hidden rounded-2xl border p-5 sm:p-6 lg:p-7 transition-colors duration-200',
            'bg-white border-slate-900/[0.08] shadow-[0_6px_24px_-8px_rgba(15,23,42,0.07)]',
            'dark:bg-slate-900/85 dark:border-white/[0.09] dark:shadow-[0_6px_24px_-8px_rgba(0,0,0,0.5)]'
          )}
        >
          {/* 顶部三色底座融合细光带 */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald-500/75 via-sky-500/75 to-indigo-500/75"
            aria-hidden="true"
          />

          {/* 套件头部：根仓信息与 GitHub 直达按钮 */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="w-11 h-11 rounded-xl border bg-violet-500/10 text-violet-700 border-violet-500/20 dark:bg-violet-500/12 dark:text-violet-300 dark:border-violet-400/25 flex items-center justify-center shrink-0">
                  <CatalogIcon name="layers" className="w-5.5 h-5.5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-mono text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {suite.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25">
                      全栈应用框架
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                    {suite.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {suite.description}
              </p>

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {suite.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center px-2 py-0.5 rounded-md font-mono text-[11px] font-medium bg-slate-900/[0.04] text-slate-700 border border-slate-900/[0.06] dark:bg-white/[0.06] dark:text-slate-300 dark:border-white/[0.08]"
                  >
                    {badge}
                  </span>
                ))}
                {suite.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium text-slate-500 bg-slate-100/80 dark:text-slate-400 dark:bg-slate-800/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={suite.repoUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(
                'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shrink-0 border transition-all duration-150',
                'bg-slate-900 text-white border-slate-900 hover:bg-slate-800',
                'dark:bg-white dark:text-slate-950 dark:border-white dark:hover:bg-slate-200',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
              )}
            >
              <GithubMark className="w-4 h-4" />
              <span>工作区根仓</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* 套件内嵌 3 个独立子仓网格 */}
          {visibleSubRepos.length > 0 && (
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/[0.07]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  聚合工作区下辖独立子仓（{visibleSubRepos.length}）
                </span>
                <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  独立仓库 · 契约对称解耦
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5">
                {visibleSubRepos.map((sub) => (
                  <a
                    key={sub.id}
                    href={sub.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      'group flex flex-col justify-between p-4 rounded-xl border transition-all duration-200',
                      'bg-slate-50/75 border-slate-900/[0.06] hover:bg-white hover:border-indigo-300/80 hover:shadow-sm',
                      'dark:bg-slate-950/60 dark:border-white/[0.07] dark:hover:bg-slate-900 dark:hover:border-indigo-400/40',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="inline-flex items-center gap-2 min-w-0">
                          <span className="w-7.5 h-7.5 rounded-lg bg-indigo-500/10 text-indigo-700 border border-indigo-500/20 dark:bg-indigo-500/12 dark:text-indigo-300 dark:border-indigo-400/25 flex items-center justify-center shrink-0">
                            <CatalogIcon name={sub.icon} className="w-4 h-4" />
                          </span>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50/90 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                            {sub.role}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h4 className="font-mono text-xs sm:text-[13px] font-bold text-slate-900 dark:text-slate-100 break-all">
                        {sub.name}
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {sub.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                      {sub.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2 py-0.5 rounded-md font-mono text-[10px] font-medium text-slate-600 bg-white border border-slate-900/[0.05] dark:text-slate-400 dark:bg-slate-900 dark:border-white/[0.06]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      )}
    </section>
  )
}
