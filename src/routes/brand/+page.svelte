<script lang="ts">
	import { base } from '$app/paths';
	import { APPS } from '$lib/apps.js';
	import { SITE, SITE_NAME } from '$lib/site.js';
	import { LOGO_LOCKUP, LOGO_MARK, SUITE_NAME } from '$lib/brand.js';

	const objects: Record<string, string> = {
		story: 'a written page',
		promo: 'a film reel',
		'book-import': 'a bound book',
		'image-import': 'four panels',
		web: 'a browser window',
		apple: 'a phone',
		booksmith: 'a hammer',
		magpie: 'a feather',
		telly: 'a television'
	};

	const swatches = [
		['Deep red', '#8C2B23', 'The anvil tile · primary accent'],
		['Cream', '#FFF8F2', 'The work itself · on-accent'],
		['Warm paper', '#FAF6EF', 'Studio background, light'],
		['Ink', '#2B2118', 'Text on paper'],
		['Dark accent', '#D97A6C', 'Tile accent in dark mode'],
		['Charcoal', '#211A15', 'Studio background, dark']
	] as const;
</script>

<svelte:head>
	<title>Brand — {SITE_NAME}</title>
	<meta
		name="description"
		content="The {SUITE_NAME} anvil system: one anvil, one floating object per app, on a deep-red tile. Palette, clear space and the rules — including never stretching the logo." />
	<link rel="canonical" href="{SITE}/brand" />
</svelte:head>

<main class="a-shell py-16">
	<p class="section-tag">Brand</p>
	<h1 class="display page-title text-ink text-3xl md:text-4xl mt-3">One anvil, many tools.</h1>
	<p class="mt-4 rounded-md border border-red-900/40 bg-red-900/10 px-4 py-3 text-sm text-ink">
		<strong>Retired 2026-12-30:</strong> the anvil marks below are replaced by the final-name artwork
		(Kazoku, Dilara, Ireko, Yuzuki and the storyteller card in storysmith-docs/logos). This page is kept
		as the record of the retired system; palette rules still apply.
	</p>

	<div class="prose mt-8" style="max-width:680px">
		<p>
			The mark is an anvil — the smith’s tool, older than software, honest about work. The studio
			mark rests it on an open book: craft set down on story. Every app mark keeps the same anvil
			and floats its own tool above it, so the family reads at a glance and each member stays
			distinct at favicon size.
		</p>
	</div>

	<h2 class="display text-ink mt-12 mb-2 text-2xl" style="font-weight:400">The studio mark</h2>
	<div class="flex flex-wrap items-end gap-8 mt-6">
		<figure class="m-0 text-center">
			<img src="{base}/{LOGO_MARK}" alt="{SUITE_NAME} mark" width="160" height="160" />
			<figcaption class="mono text-ink-soft text-xs mt-3" style="letter-spacing:0.08em">STUDIO · ANVIL ON BOOK</figcaption>
		</figure>
		<figure class="m-0 text-center">
			<img src="{base}/{LOGO_LOCKUP}" alt="{SUITE_NAME} lockup" style="width:min(420px,80vw);height:auto" />
			<figcaption class="mono text-ink-soft text-xs mt-3" style="letter-spacing:0.08em">LOCKUP</figcaption>
		</figure>
	</div>

	<p class="text-ink-mute text-base mt-10" style="line-height:1.65;max-width:680px">
		Thinking about retiring the anvil for forge/fire imagery? Four generated studies live on the
		<a href="{base}/brand/icons" class="text-ink underline">icon studies page</a> — etched-on-cover
		and centered-with-corner-badge, judged at favicon sizes.
	</p>

	<h2 class="display text-ink mt-14 mb-2 text-2xl" style="font-weight:400">The app marks</h2>
	<p class="text-ink-mute text-base" style="line-height:1.65;max-width:680px">
		Same tile, same anvil, one floating object each. Bold silhouettes only — if it disappears at
		32 pixels, it does not ship.
	</p>
	<div class="grid grid-cols-2 md:grid-cols-3 gap-6 mt-8">
		{#each APPS as app (app.id)}
			<figure class="m-0 border border-paper-edge rounded-lg bg-paper p-6 text-center">
				<img src="{base}/logos/{app.logo}" alt="{app.name} logo" width="112" height="112" class="mx-auto" />
				<figcaption class="mt-4">
					<span class="display text-ink text-lg block" style="font-weight:500">{app.name}</span>
					<span class="mono text-ink-soft text-xs uppercase" style="letter-spacing:0.1em">
						{objects[app.id] ?? ''}
					</span>
				</figcaption>
			</figure>
		{/each}
	</div>

	<h2 class="display text-ink mt-14 mb-6 text-2xl" style="font-weight:400">Palette</h2>
	<div class="grid grid-cols-2 md:grid-cols-3 gap-6">
		{#each swatches as [name, hex, use] (name)}
			<div class="border border-paper-edge rounded-lg overflow-hidden bg-paper">
				<div style="height:72px;background:{hex}"></div>
				<div class="p-4">
					<span class="display text-ink block" style="font-weight:500">{name}</span>
					<span class="mono text-ink-soft text-xs block mt-1">{hex}</span>
					<span class="text-ink-mute text-sm block mt-1">{use}</span>
				</div>
			</div>
		{/each}
	</div>

	<h2 class="display text-ink mt-14 mb-4 text-2xl" style="font-weight:400">Rules</h2>
	<div class="prose" style="max-width:680px">
		<ul>
			<li><strong>Never stretch the mark.</strong> In the app itself, a stretched logo is a brand-canon finding. Proportions are the point.</li>
			<li><strong>Keep the tile.</strong> The deep-red rounded tile is part of the mark; objects float above the anvil, never beside or behind it.</li>
			<li><strong>One object per app.</strong> New products join the family by adding one bold silhouette — page, reel, book, panels, window, phone, hammer, feather, television.</li>
			<li><strong>Clear space.</strong> Leave breathing room equal to the hardy hole on every side. Quiet chrome, loud work.</li>
			<li><strong>Minimum size.</strong> 24 pixels digital. Below that, use the tile alone.</li>
		</ul>
	</div>
</main>
