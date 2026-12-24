/**
 * 门户品牌标识（构架双翼 Tri-Arch 无框矢量标）与风格 A 定制双色几何 SVG 图标体系。
 *
 * 所有领域图标严格遵循统一 24×24 几何网格、1.75px 锐利描边与半透明双色实面规范，
 * 通过 currentColor 原生适配亮/暗双模，兼顾高品牌辨识度与极低运行时体积。
 *
 * @author Ateng
 * @since 2026-12-20
 */
import { useId, type ReactNode } from 'react'
import type { AccentTone, IconKey } from '../data/types'
import { cn } from '../lib/utils'

/**
 * 构架双翼（Tri-Arch）无框品牌主标组件。
 *
 * 由左脊主翼（深墨/雪白）、靛蓝右翼与中部天青→翠绿协议锁扣三元咬合构成，
 * 呼应全栈三大底座与 MCP 生态拓扑；采用实例隔离渐变 ID 防止导航栏与页脚同屏冲突。
 *
 * @param props.className 尺寸与过渡样式类名
 */
export function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  const bridgeGradientId = `ateng-brand-bridge-${useId().replace(/:/g, '')}`

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn('shrink-0', className)}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={bridgeGradientId}
          x1="25"
          y1="44"
          x2="39"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" className="[stop-color:#0EA5E9] dark:[stop-color:#38BDF8]" />
          <stop offset="100%" className="[stop-color:#10B981] dark:[stop-color:#34D399]" />
        </linearGradient>
      </defs>
      {/* 主翼（左脊 + 顶冠） */}
      <path
        d="M9.4 54C8.1 54 7.3 52.7 7.9 51.5L29.6 9.8C30.8 7.5 33.2 7.5 34.4 9.8L37.1 15C37.6 16 37.6 17.2 37.1 18.2L20 52.5C19.5 53.4 18.6 54 17.6 54H9.4Z"
        className="fill-slate-900 dark:fill-slate-50 transition-colors duration-200"
      />
      {/* 右翼（靛蓝架构腿） */}
      <path
        d="M39.3 22.8C39.8 21.8 41.2 21.8 41.7 22.8L56.1 51.5C56.7 52.7 55.9 54 54.6 54H46.4C45.4 54 44.5 53.4 44 52.5L34.7 33.9C34.3 33.1 34.3 32.1 34.7 31.3L39.3 22.8Z"
        className="fill-indigo-600 dark:fill-indigo-400 transition-colors duration-200"
      />
      {/* 中枢锁扣（天青 → 翠绿协议桥） */}
      <path
        d="M29.4 40.2C29.8 39.4 30.6 39 31.5 39H32.5C33.4 39 34.2 39.4 34.6 40.2L38.4 47.6C38.9 48.5 38.2 49.6 37.2 49.6H26.8C25.8 49.6 25.1 48.5 25.6 47.6L29.4 40.2Z"
        fill={`url(#${bridgeGradientId})`}
      />
    </svg>
  )
}

/**
 * GitHub 品牌单色矢量图标。
 *
 * @param props.className 尺寸与颜色类名
 */
export function GithubMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

/** 风格 A：统一 24×24 双色几何矢量图元表 */
const DUOTONE_GLYPHS: Record<IconKey, ReactNode> = {
  // 01 · 全栈底座与套件
  blocks: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2.2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.75" />
      <rect x="13" y="3" width="8" height="8" rx="2.2" stroke="currentColor" strokeWidth="1.75" />
      <rect x="3" y="13" width="8" height="8" rx="2.2" stroke="currentColor" strokeWidth="1.75" />
      <path d="M17 13.5V20.5M13.5 17H20.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </>
  ),
  cloud: (
    <>
      <path
        d="M7 17.5H17.5A3.5 3.5 0 0 0 18 10.6 5.5 5.5 0 0 0 7.4 9.5 4 4 0 0 0 7 17.5Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M9.5 13.5H14.5M12 11V16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3 9H21" stroke="currentColor" strokeWidth="1.75" />
      <rect x="6.5" y="12" width="5" height="5" rx="1.2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14.5 13H18M14.5 16H17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  layers: (
    <>
      <path
        d="M12 3L20.5 7.8L12 12.6L3.5 7.8L12 3Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M3.5 12.2L12 17L20.5 12.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.5 16.4L12 21.2L20.5 16.4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  server: (
    <>
      <rect x="3.5" y="4" width="17" height="6.5" rx="2" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.75" />
      <rect x="3.5" y="13.5" width="17" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="7.5" cy="7.25" r="1" fill="currentColor" />
      <circle cx="7.5" cy="16.75" r="1" fill="currentColor" />
      <path d="M12.5 7.25H16.5M12.5 16.75H16.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12.5" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <rect x="6" y="7" width="4.5" height="6.5" rx="1" fill="currentColor" fillOpacity="0.26" />
      <path d="M13 8.2H18M13 11.5H16.5M9 20H15M12 16.5V20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  sparkles: (
    <>
      <path
        d="M12 3L14.2 8.8L20 11L14.2 13.2L12 19L9.8 13.2L4 11L9.8 8.8L12 3Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M19 16.5V20.5M17 18.5H21" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </>
  ),

  // 03 · MCP 协议中枢与 15 服务端
  hub: (
    <>
      <circle cx="12" cy="12" r="3.2" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="5.5" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18.5" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="5.5" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18.5" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M7.2 7.8L9.6 9.8M16.8 7.8L14.4 9.8M7.2 16.2L9.6 14.2M16.8 16.2L14.4 14.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.75" />
      <path d="M4.5 6.5V17.5C4.5 19.16 7.86 20.5 12 20.5C16.14 20.5 19.5 19.16 19.5 17.5V6.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M4.5 12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12" stroke="currentColor" strokeWidth="1.75" />
    </>
  ),
  zap: (
    <path
      d="M13.2 3L5.5 13H11.5L10.8 21L18.5 11H12.5L13.2 3Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
  ),
  'hard-drive': (
    <>
      <path d="M5.5 5H18.5L20.5 12.5H3.5L5.5 5Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <rect x="3.5" y="12.5" width="17" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="7.5" cy="15.75" r="1" fill="currentColor" />
      <path d="M13 15.75H16.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  send: (
    <>
      <path
        d="M20.5 4L10 14.5M20.5 4L14 20.5L10 14.5L3.5 10.5L20.5 4Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </>
  ),
  activity: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.75" />
      <path d="M6 12H8.8L10.7 8.5L13.3 15.5L15.2 12H18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  shuffle: (
    <>
      <path d="M16 4H20V8M20 4L14.5 9.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 20H20V16M4 6H7.5L14.5 14.5L20 20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 18H7.5L10.5 14.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  container: (
    <>
      <path
        d="M12 3L19.8 7.5V16.5L12 21L4.2 16.5V7.5L12 3Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M12 12L19.5 7.8M12 12L4.5 7.8M12 12V20.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="3" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.75" />
      <path d="M7.5 9.5L10.8 12.2L7.5 14.9M12.8 15H16.8" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="5.5" r="2.5" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="5.5" cy="18" r="2.3" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="18.5" cy="18" r="2.3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M10.7 7.8L6.7 15.8M13.3 7.8L17.3 15.8M8 18H16" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </>
  ),
  radio: (
    <>
      <circle cx="12" cy="12" r="2.6" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M7.8 7.8A6 6 0 0 0 7.8 16.2M16.2 7.8A6 6 0 0 1 16.2 16.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M4.8 4.8A10.2 10.2 0 0 0 4.8 19.2M19.2 4.8A10.2 10.2 0 0 1 19.2 19.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
    </>
  ),
  radar: (
    <>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 12L18 6A8.5 8.5 0 0 1 20.5 12H12Z" fill="currentColor" fillOpacity="0.28" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.65" />
      <path d="M12 12L17.8 6.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </>
  ),
  binary: (
    <>
      <rect x="4" y="4" width="6.5" height="7" rx="1.8" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13.5" y="13" width="6.5" height="7" rx="1.8" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.7" />
      <path d="M16.5 4.5V10.5M14.5 6L16.5 4.5M7.2 13.5V19.5M5.2 15L7.2 13.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'search-code': (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.75" />
      <path d="M15.4 15.4L20 20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M8.8 8.8L7.2 10.5L8.8 12.2M12.2 8.8L13.8 10.5L12.2 12.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  webhook: (
    <>
      <circle cx="12" cy="6" r="2.5" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="6.5" cy="17.5" r="2.5" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.5" cy="17.5" r="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M10.5 8.2L7.5 14.8M13.5 8.2L16.5 14.8M9.2 17.5H14.8" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3.8 7L12 13L20.2 7" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </>
  ),

  // 02 · AI 工程与实战知识库
  workflow: (
    <>
      <rect x="3" y="4.5" width="6.5" height="6" rx="1.8" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.75" />
      <rect x="14.5" y="4.5" width="6.5" height="6" rx="1.8" stroke="currentColor" strokeWidth="1.75" />
      <rect x="8.75" y="14" width="6.5" height="6" rx="1.8" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.75" />
      <path d="M9.5 7.5H14.5M12 10.5V14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  brain: (
    <>
      <rect x="4" y="4.5" width="6" height="6" rx="2" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.75" />
      <rect x="14" y="4.5" width="6" height="6" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <rect x="4" y="13.5" width="6" height="6" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <rect x="14" y="13.5" width="6" height="6" rx="2" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.75" />
      <path d="M10 7.5H14M10 16.5H14M7 10.5V13.5M17 10.5V13.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </>
  ),
  wand: (
    <>
      <path d="M4.5 19.5L14.5 9.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path
        d="M15.5 3.5L16.9 6.6L20 8L16.9 9.4L15.5 12.5L14.1 9.4L11 8L14.1 6.6L15.5 3.5Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="6.5" r="1.1" fill="currentColor" />
    </>
  ),
  bot: (
    <>
      <rect x="4" y="7" width="16" height="12.5" rx="3.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 3.5V7M9 12.5V14M15 12.5V14" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
      <circle cx="12" cy="3.5" r="1.2" fill="currentColor" />
    </>
  ),

  // 04 · 交付基线与效率工具
  rocket: (
    <>
      <path
        d="M14.5 4.5C17.5 4.5 19.5 4.5 19.5 4.5C19.5 4.5 19.5 6.5 19.5 9.5C19.5 13 15.8 16.2 12.5 17.5L6.5 11.5C7.8 8.2 11 4.5 14.5 4.5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="14.5" cy="9.5" r="1.5" fill="currentColor" />
      <path d="M7.5 12.5L4.5 15.5L8.5 19.5L11.5 16.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'book-open': (
    <>
      <path
        d="M12 6.5C10.2 5.2 7.5 4.8 4 5.2V18.2C7.5 17.8 10.2 18.2 12 19.5V6.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 6.5C13.8 5.2 16.5 4.8 20 5.2V18.2C16.5 17.8 13.8 18.2 12 19.5V6.5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </>
  ),
  'package-check': (
    <>
      <path
        d="M12 3.2L19.5 7.4V16.6L12 20.8L4.5 16.6V7.4L12 3.2Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M8.8 12.2L11 14.4L15.4 10" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="5" width="14" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <rect x="8.5" y="3" width="7" height="3.8" rx="1.2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 11.5H15.5M8.5 15.2H13.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  wrench: (
    <>
      <path
        d="M14.7 6.3A4.5 4.5 0 0 0 9.4 12.1L4.6 16.9A1.8 1.8 0 0 0 7.1 19.4L11.9 14.6A4.5 4.5 0 0 0 17.7 9.3L15.2 11.8L12.2 8.8L14.7 6.3Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </>
  ),

  // 05 · 早期技术沉淀（Java / Vue / Linux）
  java: (
    <>
      <path
        d="M5 10.5H15.5V15C15.5 17.5 13.5 19.5 11 19.5H9.5C7 19.5 5 17.5 5 15V10.5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 11.5H17.5C18.88 11.5 20 12.62 20 14C20 15.38 18.88 16.5 17.5 16.5H15.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M8.5 7.5C8.5 6.3 9.7 5.8 9.7 4.5M12 7.5C12 6.3 13.2 5.8 13.2 4.5M4.5 21H16.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </>
  ),
  vue: (
    <>
      <path
        d="M3.5 5.5H8.2L12 12L15.8 5.5H20.5L12 20L3.5 5.5Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M7.6 5.5L12 13L16.4 5.5"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </>
  ),
  linux: (
    <>
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="15"
        rx="3"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M3.5 9H20.5" stroke="currentColor" strokeWidth="1.65" />
      <circle cx="6.8" cy="6.8" r="0.9" fill="currentColor" />
      <circle cx="9.6" cy="6.8" r="0.9" fill="currentColor" />
      <path
        d="M7.5 12.5L10.3 14.5L7.5 16.5M12.2 16.5H16.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),

  // 06 · 历史归档
  archive: (
    <>
      <rect x="3" y="4.5" width="18" height="4.5" rx="1.5" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.75" />
      <path d="M4.5 9V18A2 2 0 0 0 6.5 20H17.5A2 2 0 0 0 19.5 18V9" stroke="currentColor" strokeWidth="1.75" />
      <path d="M9.5 13.5H14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
}

/**
 * 渲染风格 A 定制双色几何领域图标。
 *
 * @param props.name 图标键名
 * @param props.className 尺寸与颜色类名
 */
export function CatalogIcon({ name, className = 'w-5 h-5' }: { name: IconKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      {DUOTONE_GLYPHS[name]}
    </svg>
  )
}

export interface AccentStyle {
  /** 图标底衬背景、文字与边框 */
  iconTile: string
  /** 语义微标胶囊样式 */
  badge: string
  /** 卡片悬浮态边框与柔和光晕 */
  cardHover: string
}

/** 亮暗双模低饱和语义色板表（匹配风格 A 双色几何图标层次） */
export const ACCENT_STYLES: Record<AccentTone, AccentStyle> = {
  emerald: {
    iconTile:
      'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-400/25',
    badge:
      'bg-emerald-50/90 text-emerald-700 border-emerald-200/70 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25',
    cardHover:
      'hover:border-emerald-300/80 dark:hover:border-emerald-400/40 hover:shadow-[0_14px_30px_-10px_rgba(16,185,129,0.16)] dark:hover:shadow-[0_14px_30px_-10px_rgba(16,185,129,0.2)]',
  },
  sky: {
    iconTile:
      'bg-sky-500/10 text-sky-700 border-sky-500/20 dark:bg-sky-500/12 dark:text-sky-300 dark:border-sky-400/25',
    badge:
      'bg-sky-50/90 text-sky-700 border-sky-200/70 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/25',
    cardHover:
      'hover:border-sky-300/80 dark:hover:border-sky-400/40 hover:shadow-[0_14px_30px_-10px_rgba(14,165,233,0.16)] dark:hover:shadow-[0_14px_30px_-10px_rgba(14,165,233,0.2)]',
  },
  indigo: {
    iconTile:
      'bg-indigo-500/10 text-indigo-700 border-indigo-500/20 dark:bg-indigo-500/12 dark:text-indigo-300 dark:border-indigo-400/25',
    badge:
      'bg-indigo-50/90 text-indigo-700 border-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25',
    cardHover:
      'hover:border-indigo-300/80 dark:hover:border-indigo-400/40 hover:shadow-[0_14px_30px_-10px_rgba(99,102,241,0.16)] dark:hover:shadow-[0_14px_30px_-10px_rgba(99,102,241,0.2)]',
  },
  violet: {
    iconTile:
      'bg-violet-500/10 text-violet-700 border-violet-500/20 dark:bg-violet-500/12 dark:text-violet-300 dark:border-violet-400/25',
    badge:
      'bg-violet-50/90 text-violet-700 border-violet-200/70 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/25',
    cardHover:
      'hover:border-violet-300/80 dark:hover:border-violet-400/40 hover:shadow-[0_14px_30px_-10px_rgba(139,92,246,0.16)] dark:hover:shadow-[0_14px_30px_-10px_rgba(139,92,246,0.2)]',
  },
  amber: {
    iconTile:
      'bg-amber-500/10 text-amber-700 border-amber-500/20 dark:bg-amber-500/12 dark:text-amber-300 dark:border-amber-400/25',
    badge:
      'bg-amber-50/90 text-amber-800 border-amber-200/70 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25',
    cardHover:
      'hover:border-amber-300/80 dark:hover:border-amber-400/40 hover:shadow-[0_14px_30px_-10px_rgba(245,158,11,0.16)] dark:hover:shadow-[0_14px_30px_-10px_rgba(245,158,11,0.2)]',
  },
  rose: {
    iconTile:
      'bg-rose-500/10 text-rose-700 border-rose-500/20 dark:bg-rose-500/12 dark:text-rose-300 dark:border-rose-400/25',
    badge:
      'bg-rose-50/90 text-rose-700 border-rose-200/70 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25',
    cardHover:
      'hover:border-rose-300/80 dark:hover:border-rose-400/40 hover:shadow-[0_14px_30px_-10px_rgba(244,63,94,0.16)] dark:hover:shadow-[0_14px_30px_-10px_rgba(244,63,94,0.2)]',
  },
  teal: {
    iconTile:
      'bg-teal-500/10 text-teal-700 border-teal-500/20 dark:bg-teal-500/12 dark:text-teal-300 dark:border-teal-400/25',
    badge:
      'bg-teal-50/90 text-teal-700 border-teal-200/70 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-400/25',
    cardHover:
      'hover:border-teal-300/80 dark:hover:border-teal-400/40 hover:shadow-[0_14px_30px_-10px_rgba(20,184,166,0.16)] dark:hover:shadow-[0_14px_30px_-10px_rgba(20,184,166,0.2)]',
  },
  slate: {
    iconTile:
      'bg-slate-500/10 text-slate-700 border-slate-500/20 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    badge:
      'bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    cardHover:
      'hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-[0_14px_30px_-10px_rgba(15,23,42,0.1)] dark:hover:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)]',
  },
}
