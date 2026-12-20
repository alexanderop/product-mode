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
      components: { Hero: './src/components/Hero.astro', PageTitle: './src/components/GuideTitle.astro' },
      sidebar: [
        { label: 'Start here', items: ['install', 'playbooks/start', 'roadmap', 'first-review', 'playbooks/help', 'choose', 'compare'] },
        { label: 'Walkthroughs', items: ['guides/tour', 'guides/investment', 'guides/prototype', 'guides/handoff', 'guides/decision', 'guides/reflection'] },
        { label: 'Understand the problem', items: [
          { slug: 'playbooks/strategy', label: 'Choose an audience' },
          { slug: 'playbooks/understand', label: 'Map the current workflow' },
          { slug: 'playbooks/opportunities', label: 'Prioritize improvements' },
          { slug: 'playbooks/discovery', label: 'Weigh an investment' },
          { slug: 'playbooks/market', label: 'Compare other products' },
          { slug: 'playbooks/user-research', label: 'Investigate user feedback' },
        ] },
        { label: 'Design and test', items: [
          { slug: 'playbooks/ux-review', label: 'Review a user flow' },
          { slug: 'playbooks/explore', label: 'Compare two designs' },
          { slug: 'playbooks/experiment', label: 'Plan an experiment' },
          { slug: 'playbooks/iterate', label: 'Revise a prototype' },
          { slug: 'playbooks/panel', label: 'Challenge a decision' },
        ] },
        { label: 'Decide and launch', items: [
          { slug: 'playbooks/brief', label: 'Write a product brief' },
          { slug: 'playbooks/requirements-review', label: 'Check a ticket' },
          { slug: 'playbooks/outcomes', label: 'Evaluate a pilot' },
          { slug: 'playbooks/reflect', label: 'Turn feedback into rules' },
        ] },
        { label: 'Reference', items: [
          'reference/principles', 'reference/stress', 'reference/memory', 'reference/troubleshooting', 'reference/compatibility', 'reference/evaluations',
        ] },
      ],
    }),
  ],
})
