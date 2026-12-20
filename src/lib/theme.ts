/**
 * 站点亮/暗主题状态管理与跨标签页同步工具。
 *
 * 严格同步 html.dark 类名、meta[name="color-scheme"] 提示与 localStorage 持久化，
 * 确保原生滚动条、表单控件与页面配色在亮暗切换及多标签页场景下保持一致。
 *
 * @author Ateng
 * @since 2026-12-20
 */

export type ColorScheme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'color-scheme'

/**
 * 读取当前持久化或文档激活的配色方案（默认亮色）。
 */
export function readCurrentTheme(): ColorScheme {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark'
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'dark' || stored === 'light') {
      return stored
    }
  } catch {
    // 隐私模式或存储受限时静默回退默认亮色
  }
  return 'light'
}

/**
 * 将指定配色方案应用至文档根元素与 color-scheme 元标签，并按需写入本地存储。
 *
 * @param scheme 目标配色方案
 * @param persist 是否持久化到 localStorage
 */
export function applyTheme(scheme: ColorScheme, persist = true): void {
  if (typeof document === 'undefined') {
    return
  }

  document.documentElement.classList.toggle('dark', scheme === 'dark')

  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (meta) {
    meta.content = scheme
  }

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, scheme)
    } catch {
      // 存储受限时仍保证当前页面主题生效
    }
  }
}

/**
 * 订阅其他浏览器标签页的主题变更事件。
 *
 * @param onChange 远端标签页主题变化回调
 * @returns 取消订阅清理函数
 */
export function subscribeThemeStorage(onChange: (scheme: ColorScheme) => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) {
      return
    }
    const nextScheme: ColorScheme = event.newValue === 'dark' ? 'dark' : 'light'
    applyTheme(nextScheme, false)
    onChange(nextScheme)
  }

  window.addEventListener('storage', handleStorage)
  return () => {
    window.removeEventListener('storage', handleStorage)
  }
}
