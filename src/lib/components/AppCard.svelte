<script lang="ts">
	import { base } from '$app/paths';
	import { STATUS_LABEL, type SuiteApp } from '$lib/apps.js';

	let { app }: { app: SuiteApp } = $props();

	const pillStyle: Record<SuiteApp['status'], string> = {
		live: 'background:var(--jade-soft);color:var(--jade)',
		beta: 'background:var(--shu-soft);color:var(--shu)',
		'in-development': 'background:var(--paper-mute);color:var(--ink-soft)',
		'coming-soon': 'background:transparent;color:var(--ink-soft);border:1px solid var(--paper-edge)'
	};
</script>

<article class="border border-paper-edge rounded-lg bg-paper p-6 flex flex-col" data-app={app.id}>
	<div class="flex items-start justify-between gap-4">
		<img src="{base}/logos/{app.logo}" alt="" width="56" height="56" class="flex-shrink-0" />
		<span
			class="mono text-xs uppercase inline-flex items-center gap-2 rounded-full px-3 py-1"
			style="letter-spacing:0.1em;{pillStyle[app.status]}">
			{STATUS_LABEL[app.status]}
		</span>
	</div>
	<h3 class="display text-ink mt-4 mb-1 text-2xl" style="font-weight:400;letter-spacing:-0.02em">{app.name}</h3>
	<span class="mono text-ink-soft text-xs" style="letter-spacing:0.1em;text-transform:uppercase">{app.category}</span>
	<p class="display text-ink mt-3 mb-0 text-lg" style="font-weight:400;line-height:1.3">{app.tagline}</p>
	<p class="text-ink-mute mt-2 mb-0 text-sm" style="line-height:1.6;flex:1">{app.blurb}</p>
	<div class="flex items-center flex-wrap gap-x-6 gap-y-2 mt-5 pt-4 border-t border-paper-edge">
		<a href="{base}/apps/{app.id}" class="text-storysmith text-sm font-medium no-underline">Read more →</a>
		{#if app.url}
			<a href={app.url} target="_blank" rel="noopener" class="text-ink-mute text-sm no-underline">
				{app.urlLabel ?? 'Open'} ↗
			</a>
		{/if}
	</div>
</article>
