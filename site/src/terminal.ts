export const actions = {
  install: ['register', 'install', 'list'],
  inspect: ['list'],
  update: ['refresh', 'update'],
  remove: ['remove', 'unregister'],
} as const

export function terminalCommands(action: keyof typeof actions, commands: Record<string, string>) {
  return actions[action].map(key => commands[key]).join('\n')
}
