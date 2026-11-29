// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const repo = 'https://github.com/bhatnagar-afk-dev/kuberoot';

export default defineConfig({
  site: 'https://kuberoot.in',
  integrations: [
    starlight({
      title: 'KubeRoot',
      description: 'Open-source, cross-platform desktop client for Kubernetes.',
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      editLink: {
        baseUrl: 'https://github.com/bhatnagar-afk-dev/kuberoot-site/edit/main/',
      },
      lastUpdated: true,
      customCss: ['./src/styles/custom.css'],
      components: {
        // Adds Home / Docs / About links next to the GitHub icon in the header.
        SocialIcons: './src/components/HeaderLinks.astro',
      },
      sidebar: [
        { label: 'Introduction', link: '/docs/' },
        { label: 'Getting started', items: [{ autogenerate: { directory: 'docs/getting-started' } }] },
        { label: 'Guides', items: [{ autogenerate: { directory: 'docs/guides' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'docs/reference' } }] },
        { label: 'Troubleshooting', link: '/docs/troubleshooting/' },
        { label: 'Contributing', items: [{ autogenerate: { directory: 'docs/contributing' } }] },
      ],
    }),
  ],
});
