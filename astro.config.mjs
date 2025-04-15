// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import liveCode from 'astro-live-code';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	experimental: {
		svg: true,
	},
  integrations: [
      starlight({
          title: 'Wireshark Foundation Components',
          description: 'The official Wireshark Foundation component library documentation site',
          social: [
              { icon: 'gitlab', label: 'GitLab', href: 'https://gitlab.com/wireshark/web-developers/wf-component-library' },
              { icon: 'discord', label: 'Discord', href: 'https://discord.com/invite/ts9GZCjGj5' }
          ],
					customCss: ['/src/styles/global.css'],
					logo: {
						src: './public/shark-fin.svg',
					},
					favicon: 'shark-fin.svg',
      }),
      liveCode({}),
	],

  vite: {
    plugins: [tailwindcss()],
  },
	outDir: 'public',
  publicDir: 'static',

	site: 'https://wireshark.gitlab.io',
	base: '/wf-component-library/',
});