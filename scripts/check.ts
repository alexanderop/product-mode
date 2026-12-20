// Run from the repository root with Node 24 or later.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

const read = (file: string): string => readFileSync(file, 'utf8')
const json = (file: string): unknown => JSON.parse(read(file))
const root = 'plugins/product-mode'
const portable = json(root + '/plugin.json') as Record<string, unknown>
const claude = json(root + '/.claude-plugin/plugin.json') as Record<string, unknown>
assert.deepEqual(portable, { $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json', ...claude })
assert.equal(claude.name, 'product-mode')
assert.match(String(claude.version), /^\d+\.\d+\.\d+$/)

for (const file of ['.agents/plugins/marketplace.json', '.claude-plugin/marketplace.json']) {
  const market = json(file) as { name: string, plugins: Array<{ name: string, source: unknown }> }
  assert.equal(market.name, 'alexanderop-product-mode')
  assert.equal(market.plugins.length, 1)
  const [entry] = market.plugins
  assert.equal(entry.name, claude.name)
  assert.deepEqual(entry.source, file.startsWith('.agents') ? { source: 'local', path: './' + root } : './' + root)
}

const skills = readdirSync(root + '/skills').sort()
assert.deepEqual(skills, ['brief', 'discovery', 'explore', 'market', 'start', 'user-research', 'ux-review'])
const router = read(root + '/skills/start/SKILL.md')
for (const name of skills) {
  const content = read(join(root, 'skills', name, 'SKILL.md'))
  assert.ok(content.startsWith('---\nname: ' + name + '\ndescription: '), name)
  assert.ok(content.includes('\n---\n\n# '), name)
  if (name !== 'start') assert.ok(router.includes('../' + name + '/SKILL.md'), name)
}

function checkLinks(file: string) {
  for (const [, target] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
    if (target.startsWith('https://')) continue
    const [location, fragment] = target.split('#')
    const path = location ? resolve(dirname(file), location) : resolve(file)
    const base = file.startsWith(root + '/') ? root : '.'
    assert.ok(!relative(base, path).startsWith('..') && existsSync(path), file + ' → ' + target)
    if (fragment) {
      const headings = [...read(path).matchAll(/^#{1,6} (.+)$/gm)]
      assert.ok(headings.some(([, title]) =>
        title.toLowerCase().replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-') === fragment
      ), file + ' → missing heading ' + target)
    }
  }
}
checkLinks('README.md')
for (const dir of ['docs', root]) {
  for (const file of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
    if (file.endsWith('.md')) checkLinks(join(dir, file))
  }
}
for (const name of ['calendar', 'dispatch', 'interviews', 'focus']) {
  const dir = join('evals', name)
  assert.ok(read(join(dir, 'prompt.md')).trim())
  for (const grader of ['activation', 'result']) {
    assert.ok(read(join(dir, 'graders', grader + '.md')).includes('type: '))
  }
}
console.log('Manifests agree. Verified seven skill entry points, local links and four case layouts.')
