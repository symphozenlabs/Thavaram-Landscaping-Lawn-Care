<!-- Fallback for paths outside /en and /ta (no language context available). -->
<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} · Thavaram</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="fallback">
	<p class="code">{page.status}</p>
	<h1>This path has not been laid yet.</h1>
	<p lang="ta" class="ta">இந்தப் பாதை இன்னும் அமைக்கப்படவில்லை.</p>
	<nav>
		<a href="/en">English</a>
		<a href="/ta" lang="ta">தமிழ்</a>
	</nav>
</main>

<style>
	.fallback {
		min-height: 100svh;
		display: grid;
		place-content: center;
		justify-items: center;
		gap: 18px;
		padding: 24px;
		text-align: center;
		background: var(--ink);
		color: var(--ivory);
	}
	.code {
		font-family: var(--font-display);
		font-size: clamp(5rem, 14vw, 10rem);
		line-height: 0.9;
		color: var(--gold);
	}
	h1 {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: clamp(1.8rem, 4vw, 3rem);
	}
	.ta {
		font-family: var(--font-tamil-display);
		color: var(--on-ink-60);
	}
	nav {
		display: flex;
		gap: 12px;
		margin-top: 12px;
	}
	nav a {
		padding: 12px 22px;
		border-radius: 999px;
		border: 1px solid rgb(219 182 113 / 0.5);
		color: var(--gold);
	}
	nav a:hover {
		background: var(--gold);
		color: var(--ink);
	}
</style>
