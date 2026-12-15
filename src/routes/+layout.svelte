<script lang="ts">
	import 'uno.css';
	import '../app.css';
	import { base } from '$app/paths';
	import SiteNav from '$lib/ui/SiteNav.svelte';
	import SiteTheme from '$lib/ui/SiteTheme.svelte';
	import { GITHUB_ORG } from '$lib/site.js';

	let { children } = $props();

	const links = [
		[`${base}/vision`, 'Vision'],
		[`${base}/suite`, 'The suite'],
		[`${base}/roadmap`, 'Roadmap'],
		[`${base}/brand`, 'Brand']
	] as const;
</script>

<SiteTheme />

<div style="min-height:100%;background:var(--paper)">
	<SiteNav
		{links}
		cta={{ href: GITHUB_ORG, target: '_blank', rel: 'noopener', style: 'outline', label: 'GitHub' }}>
		{#snippet brand()}
			<a href="{base}/" class="flex items-center gap-3 no-underline">
				<img src="{base}/logos/storysmith.svg" alt="" width="30" height="30" class="flex-shrink-0" />
				<span class="flex items-baseline gap-2">
					<span class="display text-ink text-lg" style="letter-spacing:-0.01em">StorySmith</span>
					<span class="mono text-ink-soft text-xs" style="letter-spacing:0.08em">THE CREATIVE SUITE</span>
				</span>
			</a>
		{/snippet}
	</SiteNav>

	{@render children()}

	<footer class="border-t border-paper-edge mt-4">
		<div class="a-shell py-10 flex flex-col gap-4">
			<div class="flex items-center gap-3">
				<img src="{base}/logos/storysmith.svg" alt="" width="24" height="24" />
				<span class="display text-ink text-base">StorySmith</span>
				<span class="mono text-ink-soft text-xs" style="letter-spacing:0.1em">A SENSEI HQ CREATIVE SUITE</span>
			</div>
			<p class="text-ink-mute text-sm m-0" style="max-width:560px;line-height:1.6">
				Write stories whose characters stay themselves — then publish them as books, films and library pieces.
				Built by <a href="https://sensei-hq.com" target="_blank" rel="noopener" class="text-storysmith no-underline">Sensei HQ</a>.
			</p>
			<nav class="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
				<a href="{base}/vision" class="text-ink-mute text-sm no-underline">Vision</a>
				<a href="{base}/suite" class="text-ink-mute text-sm no-underline">The suite</a>
				<a href="{base}/roadmap" class="text-ink-mute text-sm no-underline">Roadmap</a>
				<a href="{base}/brand" class="text-ink-mute text-sm no-underline">Brand</a>
				<a href={GITHUB_ORG} target="_blank" rel="noopener" class="text-ink-mute text-sm no-underline">GitHub ↗</a>
			</nav>
		</div>
	</footer>
</div>
