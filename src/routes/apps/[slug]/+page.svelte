<script lang="ts">
	import { Button } from '@rokkit/ui';
	import { base } from '$app/paths';
	import { STATUS_LABEL } from '$lib/apps.js';
	import { downloadFor } from '$lib/downloads.js';
	import { SITE, SITE_NAME } from '$lib/site.js';
	import { SUITE_NAME } from '$lib/brand.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const app = $derived(data.app);
	const download = $derived(downloadFor(data.releaseIndex ?? null, app.id));
</script>

<svelte:head>
	<title>{app.name} — {SITE_NAME}</title>
	<meta name="description" content="{app.tagline} {app.blurb}" />
	<link rel="canonical" href="{SITE}/apps/{app.id}" />
	<meta property="og:title" content="{app.name} — {SITE_NAME}" />
	<meta property="og:description" content={app.tagline} />
	<meta property="og:image" content="{SITE}/logos/{app.logo}" />
</svelte:head>

<main class="a-shell py-16">
	<a href="{base}/" class="text-ink-mute text-sm no-underline">← All apps</a>

	<div class="flex flex-col md:flex-row md:items-start gap-8 mt-8">
		<img
			src="{base}/logos/{app.logo}"
			alt="{app.name} logo"
			width="160"
			height="160"
			class="flex-shrink-0" />
		<div>
			<p class="section-tag">{app.category}</p>
			<h1 class="display page-title text-ink text-3xl md:text-4xl mt-3">{app.name}</h1>
			<p class="display text-ink text-xl mt-3 mb-0" style="font-weight:400;line-height:1.35;max-width:560px">
				{app.tagline}
			</p>
			<div class="flex items-center flex-wrap gap-4 mt-6">
				<span
					class="mono text-xs uppercase inline-flex items-center gap-2 rounded-full px-3 py-1"
					style="letter-spacing:0.1em;background:var(--shu-soft);color:var(--shu)">
					{STATUS_LABEL[app.status]}
				</span>
				{#if app.url}
					<Button href={app.url} variant="primary" label={app.urlLabel ?? 'Open'} />
				{:else if app.status === 'coming-soon'}
					<span class="text-ink-mute text-sm">In the workshop — follow along on the roadmap.</span>
				{:else}
					<span class="text-ink-mute text-sm">In the workshop now.</span>
				{/if}
			</div>
		</div>
	</div>

	<div class="prose mt-10" style="max-width:680px">
		{#each app.detail as para (para)}
			<p>{para}</p>
		{/each}
	</div>

	<section class="mt-12 border-t border-paper-edge pt-8" aria-label="Downloads">
		<h2 class="display text-ink text-xl" style="font-weight:400">Downloads</h2>
		{#if download}
			<p class="text-ink-mute text-sm mt-2">
				{app.name} {download.version} ({download.channel}) from the {SUITE_NAME} release pipeline.
			</p>
			<div class="flex flex-wrap gap-3 mt-4">
				{#each download.artifacts as artifact (artifact.name)}
					<Button href={artifact.url} variant="primary" label={`Download ${artifact.name}`} />
				{/each}
			</div>
			<ul class="mono text-ink-soft text-xs mt-4 space-y-1">
				{#each download.artifacts as artifact (artifact.name)}
					<li>
						{artifact.name} · {(artifact.size / 1_000_000).toFixed(1)} MB · sha256
						{artifact.sha256.slice(0, 12)}…
					</li>
				{/each}
			</ul>
		{:else if app.url}
			<p class="text-ink-mute text-sm mt-2">
				No downloadable bundle yet — the entry above is the way in today. Release bundles will
				appear here from the common pipeline.
			</p>
		{:else}
			<p class="text-ink-mute text-sm mt-2">
				No release published yet. Bundles will appear here from the common release pipeline as
				each app ships.
			</p>
		{/if}
	</section>

	<nav class="flex items-center justify-between gap-6 mt-16 pt-8 border-t border-paper-edge" aria-label="More apps">
		{#if data.prev}
			<a href="{base}/apps/{data.prev.id}" class="text-sm no-underline">
				<span class="text-ink-mute block">← Previous</span>
				<span class="text-storysmith font-medium">{data.prev.name}</span>
			</a>
		{:else}
			<span></span>
		{/if}
		{#if data.next}
			<a href="{base}/apps/{data.next.id}" class="text-sm no-underline text-right">
				<span class="text-ink-mute block">Next →</span>
				<span class="text-storysmith font-medium">{data.next.name}</span>
			</a>
		{/if}
	</nav>
</main>
