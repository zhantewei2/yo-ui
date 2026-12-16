import { readFile } from 'node:fs/promises'

// 只处理 yo-icon 自己的 svg 目录
const ICON_RE = /\/yo-icon\/svg\/[^?]+\.svg\?icon$/

const SVG_RE = /<svg\b([^>]*)>([\s\S]*)<\/svg>/i
const VIEW_BOX_RE = /viewBox\s*=\s*["']([^"']*)["']/i

// 编辑器残留属性
const DROP_ATTR = /\s+\b(?:class|t|p-id|version|xmlns:xlink)\s*=\s*(?:"[^"]*"|'[^']*')/gi
// 写死的颜色 fill 要去掉，颜色统一由 --yo-icon-color 控制；语义值保留
const COLOR_FILL = /^(?!none$|currentColor$|inherit$|url\()/i

// 规范化：去声明/编辑器残留/写死颜色，并剥掉外层 <svg>，只留内部内容
const normalizeSvg = (raw) => {
  const source = raw
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[^>]*>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')

  const matched = source.match(SVG_RE)
  if (!matched) throw new Error('[yo-icon] svg 缺少根 <svg> 标签')

  const viewBox = matched[1].match(VIEW_BOX_RE)?.[1]
  if (!viewBox) throw new Error('[yo-icon] svg 缺少 viewBox')

  const inner = matched[2]
    .replace(DROP_ATTR, '')
    .replace(/\sfill\s*=\s*"([^"]*)"/gi, (m, v) => (COLOR_FILL.test(v.trim()) ? '' : m))
    .replace(/\sfill\s*=\s*'([^']*)'/gi, (m, v) => (COLOR_FILL.test(v.trim()) ? '' : m))
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n')

  return { viewBox, inner }
}

/**
 * 加载 yo-icon 的 `?icon` 导入时，剥掉外层 <svg>，返回 { viewBox, inner }：
 * 组件渲染时用 viewBox 定位、外层 <svg> 自己拼，内部内容直接 inner 进去。
 * 源 svg 文件保持原样，不被改写。
 */
export const yoIconRawPlugin = {
  name: 'yo-icon:raw',
  enforce: 'pre',
  async load(id) {
    if (!ICON_RE.test(id)) return
    const [file] = id.split('?')
    const raw = await readFile(file, 'utf-8')
    return `export default ${JSON.stringify(normalizeSvg(raw))}`
  },
}
