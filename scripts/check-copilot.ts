// Run from the repository root. No model request or change to the user's plugin list.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const args = process.argv.slice(2)
assert.ok(!args.length || (args.length === 1 && args[0] === '--github'), 'Usage: node scripts/check-copilot.ts [--github]')
const source = args.length ? 'alexanderop/product-mode' : process.cwd()
const work = mkdtempSync(join(tmpdir(), 'product-mode-copilot-'))
const env = { ...process.env, COPILOT_HOME: join(work, 'profile'), COPILOT_CACHE_HOME: join(work, 'cache'), COPILOT_AUTO_UPDATE: 'false' }
const run = (...args: string[]) => execFileSync('copilot', args, {
  cwd: work, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'],
})
type Plugin = { name: string, marketplace: string, version: string, enabled: boolean }
type Skill = { source: string, path: string, enabled: boolean }
const root = 'plugins/product-mode'
const read = (file: string) => readFileSync(file, 'utf8')
try {
  run('plugin', 'marketplace', 'add', source)
  run('plugin', 'install', 'product-mode@alexanderop-product-mode')
  const plugins: Plugin[] = JSON.parse(run('plugin', 'list', '--json'))
  const plugin = plugins.find(p => p.name === 'product-mode' && p.marketplace === 'alexanderop-product-mode')
  assert.ok(plugin?.enabled, 'Plugin missing or disabled')
  assert.equal(plugin.version, JSON.parse(read(root + '/plugin.json')).version)
  const skills: Skill[] = JSON.parse(run('skill', 'list', '--json'))
  const enabled = new Set(skills.filter(s => s.source === 'plugin' && s.enabled).map(s => realpathSync(s.path)))
  // Only live marketplace entries expose rootPath. Both sources report skill directories.
  const start = [...enabled].find(path => path.endsWith(join('product-mode', 'skills', 'start')))
  assert.ok(start, 'Missing Product Mode start skill')
  const installed = dirname(dirname(start))
  const expected = readdirSync(root + '/skills')
  for (const name of expected) {
    const dir = join(installed, 'skills', name)
    assert.ok(enabled.has(realpathSync(dir)), 'Missing or disabled skill: ' + name)
  }
  for (const file of readdirSync(root, { recursive: true, encoding: 'utf8' })) {
    if (file.endsWith('.md')) assert.equal(read(join(installed, file)), read(join(root, file)), file)
  }
  console.log(`Copilot loaded Product Mode ${plugin.version} and all ${expected.length} skills from ${source}.`)
} finally {
  rmSync(work, { recursive: true, force: true })
}
