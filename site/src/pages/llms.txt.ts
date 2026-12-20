import { getCollection } from 'astro:content'
import { markdownUrl } from '../markdown'

export async function GET() {
  const docs = await getCollection('docs')
  const groups = [
    ['Start here', ['index', 'install', 'playbooks/start', 'roadmap', 'first-review', 'playbooks/help', 'choose', 'compare']],
    ['Walkthroughs', ['guides/']],
    ['Optional playbooks', ['playbooks/']],
    ['Reference', ['reference/']],
  ] as const
  const lines = [
    '# Product Mode',
    '',
    '> Product discovery, business cases, UX reviews and user research before implementation.',
    '',
    'Start with $product-mode:start in Codex or /product-mode:start in Claude Code and GitHub Copilot CLI. Describe the decision. Follow up in plain language.',
  ]
  const remaining = new Set(docs.sort((a, b) => a.id.localeCompare(b.id)))
  for (const [title, paths] of groups) {
    lines.push('', '## ' + title, '')
    for (const path of paths) {
      for (const entry of remaining) {
        if (path.endsWith('/') ? !entry.id.startsWith(path) : entry.id !== path) continue
        lines.push(`- [${entry.data.title}](${markdownUrl(entry.id)})` + (entry.data.description ? ' — ' + entry.data.description : ''))
        remaining.delete(entry)
      }
    }
  }
  if (remaining.size) throw new Error('Missing entries in llms.txt ' + Array.from(remaining, e => e.id))
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
