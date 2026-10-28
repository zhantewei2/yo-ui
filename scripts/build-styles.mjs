import { compileString } from 'sass-embedded'
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { resolve, dirname, extname } from 'node:path'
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
  writeFileSync(resolve(distDir, 'style.css'), result.css)
  writeFileSync(resolve(distDir, 'yo-ui.css'), result.css)
  copyFileSync(entryPath, resolve(distDir, 'style.scss'))

  // Mirror webfont assets so url(./yui-icon.woff2) resolves from dist/
  const iconDir = resolve(stylesDir, 'icons')
  if (existsSync(iconDir)) {
    for (const f of readdirSync(iconDir)) {
      if (['.woff', '.woff2'].includes(extname(f))) {
        copyFileSync(resolve(iconDir, f), resolve(distDir, f))
      }
    }
  }

  console.log('✓ styles compiled to dist/style.css & dist/yo-ui.css')
  console.log('✓ styles source copied to dist/style.scss')
  console.log(`  size: ${(result.css.length / 1024).toFixed(2)} kB`)
} catch (e) {
  console.error('✗ styles build failed:', e.message)
  process.exit(1)
}
