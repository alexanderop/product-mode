// The plugin content is shared. Only terminal commands and chat syntax vary.
const marketplace = 'alexanderop-product-mode'
const plugin = 'product-mode@' + marketplace

export const clients = [
  { label: 'Codex', cli: 'codex', prefix: '$', install: 'add', refresh: 'upgrade', update: 'add', remove: 'remove' },
  { label: 'Claude Code', cli: 'claude', prefix: '/', install: 'install', refresh: 'update', update: 'update', remove: 'uninstall' },
  { label: 'GitHub Copilot CLI', cli: 'copilot', prefix: '/', install: 'install', refresh: 'update', update: 'update', remove: 'uninstall' },
].map(({ label, cli, prefix, install, refresh, update, remove }) => ({
  label,
  prefix,
  commands: {
    register: `${cli} plugin marketplace add alexanderop/product-mode`,
    install: `${cli} plugin ${install} ${plugin}`,
    list: `${cli} plugin list`,
    refresh: `${cli} plugin marketplace ${refresh} ${marketplace}`,
    update: `${cli} plugin ${update} ${plugin}`,
    remove: `${cli} plugin ${remove} ${plugin}`,
    unregister: `${cli} plugin marketplace remove ${marketplace}`,
  },
}))
