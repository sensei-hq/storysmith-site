// StorySmith site: fully prerendered static pages (same shape as
// sensei-hq.org). adapter-static because the site is published to
// GitHub Pages from the build/ output; swapping to adapter-cloudflare
// later is a config-only change.
import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({ fallback: '404.html' }),
		paths: {
			// Project pages are served under /storysmith-site/ in production;
			// local dev and preview run at the root.
			base: process.env.BASE_PATH || ''
		},
		prerender: {
			handleUnseenRoutes: 'ignore'
		}
	},
	vitePlugin: {
		dynamicCompileOptions: ({ filename }) =>
			filename.includes('node_modules') ? undefined : { runes: true }
	}
};

export default config;
