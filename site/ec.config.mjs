// Each snippet stays a single, pasteable chat message. Match literal syntax
// and short, explicit constraints without trying to parse ordinary prose.
const prompt = {
  name: 'product-mode',
  scopeName: 'text.product-mode',
  patterns: [
    { name: 'command.product-mode', match: String.raw`^[$/]product-mode:[a-z][a-z0-9-]*\b` },
    { name: 'quote.product-mode', match: '“[^”]+”|"[^"]+"|`[^`]+`' },
    {
      name: 'constraint.product-mode',
      match: String.raw`(?i)\b(?:(?:chat|text|review|critique|research plan|in words) only|no (?:code|mockup|design suggestions|redesign or prototype)|do not save|leave files unchanged)\b(?:[.!?]|$)`,
    },
    {
      name: 'value.product-mode',
      match: String.raw`(?<![\w$])\$?\d+(?:,\d{3})*(?:\.\d+)?(?:[–-]\d+)?(?:/(?:hour|month)| (?:minutes?|seconds?|hours?|days?))?\b%?`,
    },
    {
      name: 'value.product-mode',
      match: String.raw`\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?) \d{1,2}\b`,
    },
  ],
}

/** @type {import('@astrojs/starlight/expressive-code').StarlightExpressiveCodeOptions} */
export default {
  defaultProps: { wrap: true },
  shiki: { langs: [prompt] },
  customizeTheme(theme) {
    const dark = theme.type === 'dark'
    theme.settings.push(
      { scope: ['command.product-mode'], settings: { foreground: dark ? '#80edd0' : '#006651', fontStyle: 'bold' } },
      { scope: ['quote.product-mode'], settings: { foreground: dark ? '#efbc85' : '#91430b' } },
      { scope: ['value.product-mode'], settings: { foreground: dark ? '#bcb1ff' : '#6441b1' } },
      { scope: ['constraint.product-mode'], settings: { foreground: dark ? '#8bbfff' : '#235ba2', fontStyle: 'bold' } },
    )
  },
}
