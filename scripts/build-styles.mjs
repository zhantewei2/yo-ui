import { compileString } from 'sass-embedded'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const stylesDir = resolve(root, 'styles')
const ncsRoot = resolve(root, 'new-core-style/lib')

const entry = readFileSync(resolve(stylesDir, 'index.scss'), 'utf-8')

try {
  const result = compileString(entry, {
    style: 'compressed',
    loadPaths: [stylesDir, ncsRoot],
  })

  mkdirSync(resolve(root, 'dist'), { recursive: true })
  writeFileSync(resolve(root, 'dist/style.css'), result.css)
  console.log('✓ styles compiled to dist/style.css')
  console.log(`  size: ${(result.css.length / 1024).toFixed(2)} kB`)
} catch (e) {
  console.error('✗ styles build failed:', e.message)
  process.exit(1)
}
