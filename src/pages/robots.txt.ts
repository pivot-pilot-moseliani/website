import type { APIRoute } from 'astro';

// Auch KI-Crawler (GPTBot, ClaudeBot, PerplexityBot …) sind willkommen: ohne eigene Regel gilt "*".
export const GET: APIRoute = ({ site }) =>
	new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`);
