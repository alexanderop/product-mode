// Expose only published documentation. Never glob a checkout for build inputs.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

const reference = 'src/content/docs/reference'
const sources = {
  'plugins/product-mode/principles.md': 'principles',
  'plugins/product-mode/stress.md': 'stress',
  'plugins/product-mode/memory.md': 'memory',
  'docs/evaluations.md': 'evaluations',
  'docs/compatibility.md': 'compatibility',
} as const
const routes = new Map<string, string>(Object.entries(sources))

mkdirSync('public', { recursive: true })
copyFileSync('../plugins/product-mode/.claude-plugin/icon.png', 'public/icon.png')
mkdirSync(reference, { recursive: true })
for (const [file, slug] of routes) {
  const [heading, ...lines] = readFileSync(join('..', file), 'utf8').split('\n')
  const content = lines.join('\n').replace(/\]\(([^)#]+)(#[^)]*)?\)/g,
    (match, href: string, fragment = '') => {
      if (href.startsWith('https://')) return match
      const path = relative(resolve('..'), resolve('..', dirname(file), href))
      const page = routes.get(path)
      const target = page ? '../' + page + '/' : 'https://github.com/alexanderop/product-mode/blob/main/' + path
      return '](' + target + fragment + ')'
    })
  writeFileSync(join(reference, slug + '.md'), '---\ntitle: ' + heading.slice(2) + '\n---\n' + content)
}
