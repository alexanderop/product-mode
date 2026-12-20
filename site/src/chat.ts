import { clients } from '../../scripts/clients'

export const clientTabs = '[data-sync-key="product-mode-client"]'

export function selectedClient() {
  const tab = document.querySelector(clientTabs + ' [aria-selected="true"]')
  let label = tab?.textContent?.trim()
  if (!label) {
    // Guides without terminal tabs reuse Starlight's saved installation choice.
    try {
      label = localStorage.getItem('starlight-synced-tabs__product-mode-client') ?? undefined
    } catch {
      return undefined
    }
  }
  return clients.find(client => client.label === label)
}

export function withPrefix(text: string, prefix: string) {
  return text.replace(/^[$/]product-mode:/gm, prefix + 'product-mode:')
}
