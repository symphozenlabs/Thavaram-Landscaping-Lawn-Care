import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Deployed on Vercel. Mumbai (bom1) is the closest region to Salem.
			adapter: adapter({ runtime: 'nodejs24.x', regions: ['bom1'] })
		})
	],
	ssr: {
		// Bundle the animation libraries into the server build. GSAP's plugin files
		// (gsap/Flip, gsap/ScrollTrigger) are plain ESM without an exports map, and
		// Vercel's file tracer can miss them, which crashes server rendering.
		noExternal: ['gsap', 'lenis']
	}
});
