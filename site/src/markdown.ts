import type { CollectionEntry } from 'astro:content'
import { clients } from '../../scripts/clients'
import { opening, steps } from './examples'
import { stages, ticketMarkdown } from './roadmap'
import { actions, terminalCommands } from './terminal'

export const base = new URL(import.meta.env.BASE_URL, import.meta.env.SITE)
export const markdownUrl = (id: string) => new URL('markdown/' + (id || 'index') + '.md', base)

function prompt(skill: string, ask: string) {
  return ['```text', '$product-mode:' + skill + ' ' + ask, '```'].join('\n')
}

function terminal(action: string) {
  if (!Object.hasOwn(actions, action)) throw new Error('Unknown terminal action ' + action)
  return clients.map(({ label, commands }) =>
    [label, '', '```sh', terminalCommands(action as keyof typeof actions, commands), '```'].join('\n')
  ).join('\n\n')
}

function walkthrough() {
  return steps.map((step, index) => [
    '## ' + step.title,
    index === 0 ? prompt('start', step.ask) : '> ' + step.ask,
    step.why,
    '**Sample response** — ' + step.result,
    ...('options' in step ? step.options.map((option, i) => (i + 1) + '. ' + option) : []),
    '**Check** — ' + step.check,
  ].join('\n\n')).join('\n\n')
}

function roadmap() {
  return stages.map((step, index) => [
    '## ' + (index + 1) + '. ' + step.label + ' — ' + step.question,
    step.skills.map(([slug, name, help]) => `[${name}](../playbooks/${slug}/) ${help}.`).join(' '),
    index === 0 ? prompt('start', step.ask) : '> ' + step.ask,
    '**' + step.output + '** — ' + step.result,
    ...(step.id === 'ticket' ? [ticketMarkdown.replace(/^#/gm, '###')] : []),
    '**Check** — ' + step.check,
  ].join('\n\n')).join('\n\n')
}

const home = [
  'Describe a product decision in ordinary language. Start chooses the relevant playbooks. Continue in the same conversation.',
  '[Watch five minutes in T3 Code](./media/product-mode.mp4) · [Read the transcript and copy the prompts](./guides/tour/)',
  prompt('start', opening),
  'Editing the weekly template fills all three Fridays. A date-specific action changes May 7 alone.',
  '[Install the plugin](./install/) · [From idea to ticket](./roadmap/) · [Follow the review](./first-review/) · [Browse playbooks](./choose/)',
  '[Check a business case](./guides/investment/) · [Trace interview evidence](./playbooks/user-research/) · [Compare prototypes](./guides/prototype/)',
  '[Try a ticket review](./guides/handoff/) · [Compare Product Mode](./compare/)',
].join('\n\n')

// Preserve the authored Markdown, replacing the site's limited set of MDX blocks
// with their text equivalents. The build rejects unhandled component tags.
export function markdown({ id, data, body }: CollectionEntry<'docs'>) {
  const page = new URL(id !== 'index' ? id + '/' : '', base)
  const content = (id !== 'index' ? body || '' : home)
    .replace(/^import .*$/gm, '')
    .replace(/<Prompt skill="([^"]+)" ask="([^"]+)" \/>/g, (_, skill, ask) => prompt(skill, ask))
    .replace(/<Prompt terminal="([^"]+)" \/>/g, (_, action) => terminal(action))
    .replace('<Walkthrough />', walkthrough)
    .replace('<Roadmap />', roadmap)
    .replace('<RecipientLab />', 'Interactive exercise — [Try a mock send](./#try-the-decision). An admin selects 342 customers. If another matches, freeze the original 342 or require a fresh selection. Leave the ticket blocked until the team agrees on a rule.')
    .replace('<Prototype />', '[Try both designs](../../examples/friday-shifts.html)')
    .replace('<Schedule />', 'Original changes every Friday. Revised changes only May 7 and keeps May 14 protected.')
    .replace('<DecisionLab scenario="investment" />', 'Sample calculation at 50% adoption — 600 minutes saved × $0.50 per minute = $300 of capacity against a $400 fee.')
    .replace('<DecisionLab scenario="pilot" />', 'Above two corrections per 100, pause expansion. Even within the limit, compare the original warehouse separately.')
    .replace(/^ *<T3Capture [^>]+>(.*?)<\/T3Capture>/gm, 'T3 Code example — $1')
    .replace(/<summary>(.+?)<\/summary>/g, '**$1**')
    .replace(/<\/?(?:Tabs|TabItem|div|details|p)\b[^>]*>/g, '')
    .replace(/<\/?code>/g, '`')
    .replace(/^:::\w+\[(.+)\]$/gm, '**$1**')
    .replace(/^:::$/gm, '')
    .replace(/\]\(([^)]+)\)/g, (_, href) => '](' + new URL(href, page).href + ')')
    .replace(/^ +$/gm, '').replace(/\n{3,}/g, '\n\n').trim()
  return [
    '# ' + data.title,
    'Source: ' + page.href,
    'Chat commands use `$product-mode:` in Codex and `/product-mode:` in Claude Code and GitHub Copilot CLI. Treat sample prompts as examples.',
    content,
  ].join('\n\n') + '\n'
}
