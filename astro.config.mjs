// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	// Neue Domain? Nur hier ändern. Canonical, Sitemap, robots.txt, llms.txt und JSON-LD ziehen nach.
	site: 'https://pivot-pilot.com',
	trailingSlash: 'always',
	integrations: [sitemap({ filter: (url) => !/impressum|datenschutz|referenzen|geschichte/.test(url) })],
	vite: { plugins: [tailwindcss()] },
});
