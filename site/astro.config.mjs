import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

export default defineConfig({
  site: 'https://alexanderop.github.io',
  base: '/product-mode/',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Product Mode',
      logo: { src: '../plugins/product-mode/.claude-plugin/icon.png' },
      favicon: '/icon.png',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/alexanderop/product-mode' }],
      customCss: ['./src/styles/theme.css'],
      components: { Hero: './src/components/Home.astro' },
      expressiveCode: { defaultProps: { wrap: true } },
      sidebar: [
        { label: 'Start here', items: ['install', 'playbooks/help', 'first-review', 'choose'] },
        { label: 'Guides', items: ['guides/investment', 'guides/prototype', 'guides/decision', 'guides/reflection'] },
        { label: 'Playbooks', items: [
          'start', 'understand', 'opportunities', 'discovery', 'market', 'user-research',
          'ux-review', 'explore', 'iterate', 'panel', 'brief', 'outcomes', 'reflect',
        ].map(name => 'playbooks/' + name) },
        { label: 'Reference', items: [
          'reference/principles', 'reference/stress', 'reference/memory', 'reference/troubleshooting', 'reference/compatibility', 'reference/evaluations',
        ] },
      ],
    }),
  ],
})
