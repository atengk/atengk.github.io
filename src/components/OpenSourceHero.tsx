/**
 * 现代开源生态门户工程化 Hero 首屏组件。
 *
 * 呈现开源品牌定位、核心标语、主次行动按钮及与四大活跃主力板块 1:1 对应的极简无框概览条。
 *
 * @author Ateng
 * @since 2026-12-20
 */
import { Fragment } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { ECOSYSTEM_METRICS, SITE_META } from '../data/catalog'
import type { AccentTone } from '../data/types'
import { cn } from '../lib/utils'
import { GithubMark } from './Icons'

const DOT_TONE: Record<AccentTone, string> = {
  indigo: 'bg-indigo-500 dark:bg-indigo-400',
  sky: 'bg-sky-500 dark:bg-sky-400',
  violet: 'bg-violet-500 dark:bg-violet-400',
  emerald: 'bg-emerald-500 dark:bg-emerald-400',
  amber: 'bg-amber-500 dark:bg-amber-400',
  rose: 'bg-rose-500 dark:bg-rose-400',
  teal: 'bg-teal-500 dark:bg-teal-400',
  slate: 'bg-slate-400 dark:bg-slate-500',
}

export function OpenSourceHero() {
  return (
    <section id="top" className="relative pt-8 sm:pt-12 lg:pt-14 pb-1">
      <div className="max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
        {/* 1. 开源协议与生态状态角标 */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-slate-700 border border-slate-900/[0.08] shadow-xs dark:bg-slate-900/80 dark:text-slate-300 dark:border-white/[0.1]">
          <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
          <span className="font-mono tracking-tight">{SITE_META.brand}</span>
          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-500 dark:text-slate-400">{SITE_META.license}</span>
        </div>

        {/* 2. 主标题与核心标语 */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12]">
            {SITE_META.zhBrand}
          </h1>
          <p className="text-base sm:text-xl md:text-[22px] font-semibold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-700 to-slate-800 dark:from-slate-100 dark:via-indigo-300 dark:to-sky-200 bg-clip-text text-transparent">
            {SITE_META.tagline}
          </p>
        </div>

        {/* 3. 一句话体系描述 */}
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {SITE_META.description}
        </p>

        {/* 4. 主次行动入口 */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href="#fullstack"
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
              'bg-slate-900 text-white hover:bg-slate-800 shadow-[0_6px_20px_-6px_rgba(15,23,42,0.35)]',
              'dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 dark:shadow-[0_6px_20px_-6px_rgba(255,255,255,0.2)]',
              'hover:-translate-y-0.5 active:scale-[0.98]',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
            )}
          >
            <span>探索全栈工程体系</span>
            <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={SITE_META.githubProfile}
            target="_blank"
            rel="noreferrer"
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200',
              'bg-white text-slate-800 border-slate-900/[0.1] hover:border-slate-900/25 hover:bg-slate-50',
              'dark:bg-slate-900/80 dark:text-slate-100 dark:border-white/[0.12] dark:hover:border-white/25 dark:hover:bg-slate-800/80',
              'hover:-translate-y-0.5 active:scale-[0.98]',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
            )}
          >
            <GithubMark className="w-4 h-4" />
            <span>GitHub @atengk</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          </a>
        </div>

        {/* 5. 极简无框一行生态概览条（与下方四大活跃主力板块 1:1 对齐，点击直达） */}
        <nav
          aria-label="核心生态板块概览"
          className="pt-3 sm:pt-4 flex flex-wrap items-center justify-center gap-x-1.5 sm:gap-x-2 gap-y-1.5"
        >
          {ECOSYSTEM_METRICS.map((item, index) => (
            <Fragment key={item.label}>
              {index > 0 && (
                <span
                  className="hidden sm:inline text-slate-300 dark:text-slate-700 select-none"
                  aria-hidden="true"
                >
                  ·
                </span>
              )}
              <a
                href={item.href}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs sm:text-[13px] transition-colors duration-150',
                  'text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.045]',
                  'dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/[0.06]',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
                )}
              >
                <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', DOT_TONE[item.accent])} aria-hidden="true" />
                <span className="font-medium">{item.label}</span>
                <span className="tabular-nums text-[11px] sm:text-xs text-slate-400 dark:text-slate-500">
                  {item.count} 仓
                </span>
              </a>
            </Fragment>
          ))}
        </nav>
      </div>
    </section>
  )
}
