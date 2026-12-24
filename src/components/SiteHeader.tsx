/**
 * 开源生态门户吸顶导航栏组件。
 *
 * 提供品牌标识、六大板块锚点直达、Ctrl/⌘+K 快捷实时检索、亮暗主题切换与 GitHub 主页入口。
 *
 * @author Ateng
 * @since 2026-12-20
 */
import { useEffect, useRef } from 'react'
import { Moon, Search, Sun, X } from 'lucide-react'
import { NAV_ANCHORS, SITE_META } from '../data/catalog'
import type { ColorScheme } from '../lib/theme'
import { cn } from '../lib/utils'
import { BrandMark, GithubMark } from './Icons'

export interface SiteHeaderProps {
  /** 当前搜索词 */
  searchQuery: string
  /** 搜索词变更回调 */
  onSearchChange: (value: string) => void
  /** 当前激活配色方案 */
  theme: ColorScheme
  /** 切换亮/暗主题回调 */
  onToggleTheme: () => void
}

export function SiteHeader({ searchQuery, onSearchChange, theme, onToggleTheme }: SiteHeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // 全局注册 Ctrl/⌘+K 与 "/" 快捷键聚焦搜索框，避免打断表单或输入法组合态
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing) {
        return
      }
      const isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
      const target = event.target as HTMLElement | null
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable === true

      if (isCmdK || (event.key === '/' && !isEditable && !event.metaKey && !event.ctrlKey && !event.altKey)) {
        event.preventDefault()
        inputRef.current?.focus()
        inputRef.current?.select()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200',
        'bg-white/80 border-slate-900/[0.06] dark:bg-slate-950/80 dark:border-white/[0.08]'
      )}
    >
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 flex items-center justify-between gap-3">
        {/* 1. 左侧品牌标识 */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          <BrandMark className="w-7 h-7 transition-transform duration-200 group-hover:scale-105" />
          <span className="flex items-center gap-2">
            <span className="text-sm sm:text-base font-extrabold tracking-tight text-slate-950 dark:text-white">
              Ateng
            </span>
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full font-mono text-[10px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-600 border border-slate-200/90 dark:bg-slate-800/90 dark:text-slate-300 dark:border-slate-700">
              OSS
            </span>
          </span>
        </a>

        {/* 2. 中部板块锚点导航（宽屏展示） */}
        <nav aria-label="主导航" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {NAV_ANCHORS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                'px-2.5 xl:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150',
                'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80',
                'dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/80',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 3. 右侧搜索框、主题切换与 GitHub 主页直达 */}
        <div className="flex items-center gap-2 flex-1 lg:flex-initial justify-end min-w-0">
          <div role="search" className="relative flex-1 sm:flex-initial sm:w-56 md:w-64 lg:w-60 xl:w-68 max-w-xs">
            <label htmlFor="catalog-search" className="sr-only">
              检索开源仓库与技术栈
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
                  if (searchQuery) {
                    onSearchChange('')
                  } else {
                    inputRef.current?.blur()
                  }
                }
              }}
              placeholder="搜索仓库、技术栈"
              className={cn(
                'w-full h-9 pl-8.5 rounded-lg text-xs sm:text-[13px] transition-all duration-150',
                searchQuery ? 'pr-8' : 'pr-3 sm:pr-12',
                'bg-slate-100/80 text-slate-900 placeholder:text-slate-400 border border-slate-900/[0.06]',
                'focus:bg-white focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/15',
                'dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder:text-slate-500 dark:border-white/[0.08]',
                'dark:focus:bg-slate-900 dark:focus:border-indigo-400/60 dark:focus:ring-indigo-400/20'
              )}
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('')
                  inputRef.current?.focus()
                }}
                aria-label="清空搜索词"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="hidden sm:inline-flex items-center gap-0.5 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-white text-slate-400 border border-slate-200/90 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
              >
                ⌘K
              </kbd>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? '切换为亮色模式' : '切换为暗色模式'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? '切换为亮色模式' : '切换为暗色模式'}
            className={cn(
              'h-9 w-9 shrink-0 inline-flex items-center justify-center rounded-lg border transition-colors duration-150',
              'bg-white text-slate-600 border-slate-900/[0.08] hover:text-slate-950 hover:border-slate-900/20',
              'dark:bg-slate-900 dark:text-slate-300 dark:border-white/[0.09] dark:hover:text-white dark:hover:border-white/20',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
            )}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={SITE_META.githubProfile}
            target="_blank"
            rel="noreferrer"
            aria-label="访问 Ateng 的 GitHub 主页"
            className={cn(
              'h-9 px-3 shrink-0 inline-flex items-center gap-2 rounded-lg text-xs font-semibold border transition-all duration-150',
              'bg-slate-900 text-white border-slate-900 hover:bg-slate-800',
              'dark:bg-white dark:text-slate-950 dark:border-white dark:hover:bg-slate-200',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
            )}
          >
            <GithubMark className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  )
}
