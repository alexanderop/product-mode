import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse, type DefaultTreeAdapterTypes } from 'parse5'
import { stages, ticketMarkdown } from './src/roadmap.ts'
import { clients } from '../scripts/clients.ts'

const base = new URL('https://alexanderop.github.io/product-mode/')
const pages = new Map<string, Set<string>>()
const links: Array<{ from: string, url: URL }> = []
const html = readdirSync('dist', { recursive: true, encoding: 'utf8' }).filter(path => path.endsWith('.html'))
const agentIndex = readFileSync('dist/llms.txt', 'utf8')
let promptCount = 0

function textTokens(node: DefaultTreeAdapterTypes.Node): string[] {
  if ('value' in node) return [node.value]
  return 'childNodes' in node ? node.childNodes.flatMap(textTokens) : []
}

for (const path of html) {
  const ids = new Set<string>()
  const prompts: string[] = []
  const copies: string[] = []
  const from = path.replace(/index\.html$/, '')
  pages.set(from, ids)
  const visit = (node: DefaultTreeAdapterTypes.Node) => {
    if ('attrs' in node) {
      for (const { name, value } of node.attrs) {
        if (name === 'id') ids.add(value)
        if (name === 'data-code' && /^[$/]product-mode:/.test(value)) copies.push(value)
        if (name === 'data-language' && value === 'product-mode') {
          // The layout places this token on its own line without editing the copied prompt.
          const tokens = textTokens(node)
          assert.match(tokens[0], /^[$/]product-mode:[a-z][a-z0-9-]*$/, from)
          prompts.push(tokens.join(''))
        }
        if (name === 'href' || name === 'src') {
          const url = new URL(value, new URL(from, base))
          if (from === '404.html' && node.tagName === 'link' && node.attrs.some(a => a.name === 'rel' && a.value === 'canonical')) continue
          if (url.origin === base.origin) links.push({ from, url })
        }
      }
    }
    if ('childNodes' in node) node.childNodes.forEach(visit)
  }
  visit(parse(readFileSync(join('dist', path), 'utf8')))
  assert.deepEqual(prompts, copies, from + ' → highlighted prompts must match the clipboard text')
  if (path.endsWith('index.html')) {
    const target = 'markdown/' + (from.slice(0, -1) || 'index') + '.md'
    const content = readFileSync(join('dist', target), 'utf8')
    assert.ok(agentIndex.includes('](' + base.href + target + ')'), target + ' missing from llms.txt')
    assert.ok(links.some(link => link.from === from && link.url.href === base.href + target), target)
    assert.ok(content.includes('Source: ' + base.href + from + '\n'), target)
    assert.doesNotMatch(content, /^(import |:::)|<\/?[A-Z]|\]\(\./m, target + ' contains unresolved MDX or links')
    assert.deepEqual(content.match(/^\$product-mode:.+$/gm) ?? [], prompts.filter(p => p.startsWith('$')), target)
    for (const [, href] of content.matchAll(/\]\(([^)]+)\)/g)) {
      const url = new URL(href)
      if (url.origin === base.origin) links.push({ from: target, url })
    }
  }
  if (path.endsWith('index.html') && !from.startsWith('reference/') && from !== 'playbooks/help/') {
    const commands = prompts.map(prompt => prompt.split(' ')[0])
    const expected = clients.map(({ prefix }) => prefix + 'product-mode:start')
    assert.ok(commands.length > 0, from + ' → missing Start example')
    for (let i = 0; i < commands.length; i += clients.length) {
      assert.deepEqual(commands.slice(i, i + clients.length), expected, from + ' → teach Start for every client')
    }
  }
  promptCount += prompts.length
}

for (const { from, url } of links) {
  const message = `${from} → ${url.href}`
  assert.ok(url.href.startsWith(base.href), message)
  const target = decodeURIComponent(url.pathname.slice(base.pathname.length))
  if (target === '' || target.endsWith('/') || target.endsWith('.html')) {
    assert.ok(pages.has(target), message)
    if (url.hash) assert.ok(pages.get(target)?.has(decodeURIComponent(url.hash.slice(1))), message)
  } else {
    assert.ok(existsSync(join('dist', target)), message)
  }
}

const skills = readdirSync('../plugins/product-mode/skills')
for (const skill of skills) {
  const path = `playbooks/${skill}/`
  const body = readFileSync(join('dist', path, 'index.html'), 'utf8')
  for (const { label, prefix } of clients) {
    const direct = prefix + 'product-mode:' + skill
    const shortcut = skill === 'start' || skill === 'help' ? direct + ' ' : '<code>' + direct + '</code>'
    assert.ok(body.includes(label) && body.includes(shortcut), path + ' → ' + label)
  }
  assert.ok(links.some(link => link.from === 'choose/' && link.url.pathname === base.pathname + path), path)
}
const roadmap = readFileSync('dist/markdown/roadmap.md', 'utf8')
for (const stage of stages) {
  const anchor = base.href + 'roadmap/#' + stage.id
  assert.ok(links.some(link => link.from === '' && link.url.href === anchor), 'Missing homepage step ' + anchor)
  assert.ok(roadmap.includes(stage.ask), 'Missing roadmap prompt ' + stage.id)
}
assert.ok(roadmap.includes(ticketMarkdown.replace(/^#/gm, '###')), 'The exported guide must include the complete ticket.')
const installation = readFileSync('dist/install/index.html', 'utf8')
const troubleshooting = readFileSync('dist/reference/troubleshooting/index.html', 'utf8')
for (const { commands } of clients) {
  for (const key of ['register', 'install', 'list'] as const) assert.ok(installation.includes(commands[key]), commands[key])
  for (const key of ['list', 'refresh', 'update', 'remove', 'unregister'] as const) {
    assert.ok(troubleshooting.includes(commands[key]), commands[key])
  }
}
const help = readFileSync('../plugins/product-mode/skills/help/SKILL.md', 'utf8')
for (const [url] of help.matchAll(/https:\/\/[^\s)`]+/g)) {
  if (!url.startsWith(base.href)) continue
  const path = url.slice(base.href.length)
  const targets = path.includes('<name>') ? skills.map(skill => path.replace('<name>', skill)) : [path]
  for (const target of targets) assert.ok(pages.has(target), 'Help links to a missing guide: ' + target)
}
const index = JSON.parse(readFileSync('dist/pagefind/pagefind-entry.json', 'utf8'))
// Keep checking links in standalone demos and 404.html, but only guides belong in search.
const guides = html.filter(path => path.endsWith('index.html'))
assert.equal(agentIndex.match(/^- \[/gm)?.length, guides.length, 'Expected one Markdown link per guide.')
assert.equal(index.languages.en.page_count, guides.length, 'Expected search to include every guide.')
console.log(`Verified ${links.length} internal links and assets, ${promptCount} highlighted prompts, ${skills.length} skill examples and ${index.languages.en.page_count} indexed pages with Markdown exports.`)
