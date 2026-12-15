<script lang="ts">
	import { SITE, SITE_NAME } from '$lib/site.js';

	const phases = [
		{
			name: 'Now',
			items: [
				'Booksmith is live on npm — the open book engine the suite publishes with.',
				'Telly publishes its channel catalog daily; the tvOS app is in beta.',
				'StorySmith Web runs in invite-only private beta: write, canon, board, review, assemble.',
				'This site: the suite’s shared home, flipping from coming soon to live as products ship.'
			]
		},
		{
			name: 'Next',
			items: [
				'Publish a book from the web app — EPUB and reading preview, store-ready for Apple Books and Amazon KDP.',
				'Promo, the wedge: brief and brand assets in, verified promo video out.',
				'Real generation takes replace the beta’s simulated loop, behind the same verification contract.'
			]
		},
		{
			name: 'Later',
			items: [
				'Story vertical: the full writer’s studio at production quality, on web and Apple platforms.',
				'Book Import and Image Import: novels and panel art in, canon and boards out.',
				'Magpie and Telly ingestion: StorySmith works shelved in your library and published to television.',
				'Creator publishing on Telly: free viewing first, then paid content — individuals publish from StorySmith and share subscription revenue (model and licensing to be worked out).'
			]
		}
	] as const;
</script>

<svelte:head>
	<title>Roadmap — {SITE_NAME}</title>
	<meta
		name="description"
		content="Where the StorySmith suite is headed: web beta and book publishing now, the Promo wedge next, then the story vertical, ingestion products and library/TV publishing." />
	<link rel="canonical" href="{SITE}/roadmap" />
</svelte:head>

<main class="a-shell py-16">
	<p class="section-tag">Roadmap</p>
	<h1 class="display page-title text-ink text-3xl md:text-4xl mt-3">Where this is going.</h1>

	<div class="prose mt-8" style="max-width:680px">
		<p>
			Indicative, not a promise — the order follows readiness, not enthusiasm. Promo ships first
			because brand work proves the trust loop fastest; the book exit rides along early because
			writers finish things as books. Each app card on this site flips status as its product
			lands; this page is the map, the cards are the ground truth.
		</p>
	</div>

	{#each phases as phase (phase.name)}
		<h2 class="display text-ink mt-12 mb-4 text-2xl" style="font-weight:400">{phase.name}</h2>
		<ul style="list-style:none;padding:0;margin:0">
			{#each phase.items as item (item)}
				<li class="flex gap-4 py-3 border-t border-paper-edge">
					<span class="ink-dot flex-shrink-0" style="margin-top:9px" aria-hidden="true"></span>
					<span class="text-ink-mute text-base" style="line-height:1.6">{item}</span>
				</li>
			{/each}
		</ul>
	{/each}
</main>
