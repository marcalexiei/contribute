import { defineConfig } from 'vitepress';

const base = '/contribute';

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base,

  title: "MarcAlexiei's contributing",
  description: 'Instructions for CONTRIBUTING in my few repos',

  head: [
    [
      'link',
      {
        rel: 'icon',
        type: 'image/png',
        href: `${base}/favicon.png`,
      },
    ],
  ],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [{ text: 'Home', link: '/' }],

    sidebar: [
      {
        text: 'Introduction',
        items: [{ text: 'Why?', link: '/introduction-why' }],
      },
      {
        text: 'VCS',
        items: [{ text: 'Commit rules', link: '/commit-rules' }],
      },
      {
        text: 'Environment setup',
        items: [{ text: 'pnpm and nvm setup', link: '/setup-pnpm-nvm' }],
      },
      {
        text: 'Dependencies',
        items: [
          {
            text: 'Renovate and Dependabot',
            link: '/dependencies-renovate-dependabot',
          },
        ],
      },
      {
        text: 'Release',
        items: [
          { text: 'Changesets', link: '/release-changesets' },
          {
            text: 'Trusted publishing',
            link: '/release-npm-trusted-publishing',
          },
          {
            text: 'Staged publishing',
            link: '/release-npm-staged-publishing',
          },
        ],
      },
      { text: 'Attributions', link: '/attributions' },
    ],

    search: { provider: 'local' },

    editLink: {
      pattern: 'https://github.com/marcalexiei/contribute/edit/main/docs/:path',
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/marcalexiei/contribute' }],
  },
});
