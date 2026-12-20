/**
 * 开源生态门户页脚组件。
 *
 * 收敛开源许可证声明、门户自身源码入口、GitHub 主页、公开联系邮箱与交流群链接。
 *
 * @author Ateng
 * @since 2026-12-20
 */
import { ArrowUpRight, Mail, MessageSquareCode } from 'lucide-react'
import { SITE_META } from '../data/catalog'
import { BrandMark, GithubMark } from './Icons'

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-slate-900/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm">
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-[max(1.75rem,env(safe-area-inset-bottom))] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <BrandMark className="w-5 h-5 rounded-md" />
          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
            {SITE_META.brand}
          </span>
          <span aria-hidden="true">·</span>
          <span>{SITE_META.license} License</span>
          <span aria-hidden="true">·</span>
          <span>© 2026 {SITE_META.author}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a
            href={SITE_META.githubProfile}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <GithubMark className="w-3.5 h-3.5" />
            <span>GitHub @atengk</span>
          </a>

          <a
            href={SITE_META.portalRepo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <span>本站源码</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${SITE_META.email}`}
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={SITE_META.qqGroup}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <MessageSquareCode className="w-3.5 h-3.5" aria-hidden="true" />
            <span>交流群</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
