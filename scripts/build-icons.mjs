import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const svgDir = resolve(root, 'src/components/yo-icon/svg')
const outFile = resolve(root, 'src/components/yo-icon/yo-icon.ts')

const writeIfChanged = (file, content) => {
  if (existsSync(file) && readFileSync(file, 'utf-8') === content) return false
  writeFileSync(file, content)
  return true
}

const pascal = (name) =>
  name
    .split(/[-_]/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('')

const camel = (name) => {
  const word = pascal(name)
  return word[0].toLowerCase() + word.slice(1)
}

// 只按文件名生成组件，svg 的解析（viewBox / 内部内容）交给 vite 插件在构建时做
const icons = readdirSync(svgDir)
  .filter((file) => file.endsWith('.svg'))
  .sort()
  .map((file) => {
    const name = basename(file, '.svg')
    return { name, component: `YoIcon${pascal(name)}`, variable: `${camel(name)}Icon` }
  })

const imports = icons.map((i) => `import ${i.variable} from './svg/${i.name}.svg?icon'`).join('\n')
const exports = icons
  .map((i) => `export const ${i.component} = /* @__PURE__ */ createIcon('${i.name}', ${i.variable})`)
  .join('\n')
const map = icons.map((i) => `  '${i.name}': ${i.component},`).join('\n')

const content = `// 本文件由 scripts/build-icons.mjs 生成，请勿手动修改
// 新增图标：把 svg 放进 src/components/yo-icon/svg/ 后执行 npm run icons
import { createIcon } from './create-icon'
${imports}

${exports}

// 全量图标表，用于动态场景（按名字取组件）
export const yoIcons = {
${map}
}
`

if (writeIfChanged(outFile, content)) console.log('✓ yo-icon.ts 已更新')
else console.log('✓ yo-icon.ts 已是最新')
console.log(`  图标 ${icons.length} 个：${icons.map((i) => i.name).join(', ')}`)
