import { compileString } from 'sass-embedded'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const stylesDir = resolve(root, 'styles')
const nodeModulesDir = resolve(root, 'node_modules')
const pkgPath = resolve(nodeModulesDir, '@voyo/new-core-style')
const distDir = resolve(root, 'dist')

if (!existsSync(pkgPath)) {
  console.error('✗ @voyo/new-core-style not found in node_modules. Run `npm install` first.')
  process.exit(1)
}

const entryPath = resolve(stylesDir, 'index.scss')
const entry = readFileSync(entryPath, 'utf-8')

try {
  const result = compileString(entry, {
    style: 'compressed',
    loadPaths: [stylesDir, nodeModulesDir],
  })

  mkdirSync(distDir, { recursive: true })

  // vite 把 SFC 里的 <style> 抽到了 components.css，这里与 scss 产物合并（覆盖会让组件样式丢失）
  // components.css 保留不删：单独重跑本脚本时还能合并出完整样式
  const sfcCssPath = resolve(distDir, 'components.css')
  const sfcCss = existsSync(sfcCssPath) ? readFileSync(sfcCssPath, 'utf-8') : ''
  const css = sfcCss ? `${result.css}\n${sfcCss}` : result.css
  writeFileSync(resolve(distDir, 'style.css'), css)
  writeFileSync(resolve(distDir, 'yo-ui.css'), css)

  console.log('✓ styles compiled to dist/style.css & dist/yo-ui.css')
  console.log(`  size: ${(result.css.length / 1024).toFixed(2)} kB`)
} catch (e) {
  console.error('✗ styles build failed:', e.message)
  process.exit(1)
}
