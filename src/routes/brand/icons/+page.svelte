<script lang="ts">
	import { base } from '$app/paths';
	import { APPS } from '$lib/apps.js';
	import { SITE, SITE_NAME } from '$lib/site.js';
	import { LOGO_MARK, SUITE_CANDIDATE_LOGO, SUITE_NAME } from '$lib/brand.js';

	const variants = [
		{
			file: 'etched-book-flame.svg',
			title: 'A1 · Etched flame',
			note: 'Closed book; flame incised into the cover — brick shape with a dark-brick groove shadow offset below. Interior cutouts stay cover-cream.'
		},
		{
			file: 'etched-book-forge.svg',
			title: 'A2 · Etched forge',
			note: 'Same cover, full forge artwork etched in. The hearth base carries the weight; light detail paths read as uninked gaps.'
		},
		{
			file: 'centered-book-fire.svg',
			chosen: true,
			title: 'C1 · Centered book, flame badge',
			note: 'Open book centered and enlarged, unrotated; flame disc covers the bottom-right corner of the tile.'
		},
		{
			file: 'centered-book-forge.svg',
			title: 'C2 · Centered book, forge badge',
			note: 'Same centered book and corner placement, with the full forge artwork inside the disc instead of the bare flame.'
		}
	] as const;

	const sizes = [160, 64, 32, 16] as const;
</script>

<svelte:head>
	<title>Icon studies — forge &amp; fire · {SITE_NAME}</title>
	<meta
		name="description"
		content="Studies toward replacing the shared anvil with forge/fire imagery: etched-on-cover and slanted-with-badge compositions, generated from the source flame and forge artwork." />
	<link rel="canonical" href="{SITE}/brand/icons" />
</svelte:head>

<main class="a-shell py-16">
	<p class="section-tag">Brand · Icon studies</p>
	<h1 class="display page-title text-ink text-3xl md:text-4xl mt-3">Forge instead of anvil?</h1>
	<p class="mt-4 rounded-md border border-red-900/40 bg-red-900/10 px-4 py-3 text-sm text-ink">
		<strong>Superseded 2026-12-30:</strong> the anvil system was retired in favour of the final-name
		artwork (storysmith-docs/logos). These forge studies are kept as design history.
	</p>

	<div class="prose mt-8" style="max-width:680px">
		<p>
			The current system rests one anvil under every app mark. These studies test swapping that
			shared element for forge/fire imagery — the same deep-red tile and cream palette throughout.
			Two compositions: the mark <strong>etched into a closed book’s cover</strong>, and the book
			<strong>centered and enlarged</strong> with the forge/fire badge covering the bottom-right corner.
			Every variant is generated from the source flame and forge path data; nothing is redrawn by
			hand, so whichever direction wins can be regenerated cleanly for the whole suite.
		</p>
	</div>

	<nav class="flex flex-wrap gap-2 mt-10" aria-label="Jump to an icon study">
		{#each variants as v (v.file)}
			<a
				href="#{v.file}"
				class="mono text-xs border border-paper-edge rounded-full bg-paper px-3 py-1.5 text-ink no-underline"
				style="letter-spacing:0.06em">{v.title}</a>
		{/each}
	</nav>

	<h2 class="display text-ink mt-14 mb-6 text-2xl" style="font-weight:400">Current mark (reference)</h2>
	<figure class="m-0 border border-paper-edge rounded-lg bg-paper p-8 inline-block text-center">
		<img src="{base}/{LOGO_MARK}" alt="Current {SUITE_NAME} mark" width="160" height="160" />
		<figcaption class="mono text-ink-soft text-xs mt-4" style="letter-spacing:0.08em">ANVIL ON OPEN BOOK</figcaption>
	</figure>

	<h2 class="display text-ink mt-14 mb-2 text-2xl" style="font-weight:400">The studies</h2>
	<p class="text-ink-mute text-base" style="line-height:1.65;max-width:680px">
		Each variant shown at 160px with the small sizes the brand rules demand — if it disappears at
		32 pixels, it does not ship.
	</p>

	<div class="grid md:grid-cols-2 gap-6 mt-8">
		{#each variants as v (v.file)}
			<article id={v.file} class="border border-paper-edge rounded-lg bg-paper p-6 scroll-mt-24">
				<div class="flex items-start gap-6">
					<img src="{base}/logos/explore/{v.file}" alt="{v.title} icon" width="160" height="160" class="shrink-0 rounded" />
					<div>
						<h3 class="display text-ink text-xl mt-0 mb-2" style="font-weight:500">
							{v.title}
							{#if 'chosen' in v && v.chosen}
								<span class="mono text-xs uppercase align-middle ml-2 px-2 py-1 rounded-full text-white" style="background:#8C2B23;letter-spacing:0.08em">Chosen direction</span>
							{/if}
						</h3>
						<p class="text-ink-mute text-sm m-0" style="line-height:1.6">{v.note}</p>
						<p class="mono text-ink-soft text-xs mt-3 mb-0">{v.file}</p>
					</div>
				</div>
				<div class="flex items-end gap-5 mt-6 pt-5 border-t border-paper-edge">
					{#each sizes as s (s)}
						<figure class="m-0 text-center">
							<img src="{base}/logos/explore/{v.file}" alt="" width={s} height={s} style="width:{s}px;height:{s}px" />
							<figcaption class="mono text-ink-soft text-xs mt-2">{s}px</figcaption>
						</figure>
					{/each}
					<figure class="m-0 text-center rounded p-2" style="background:#211A15">
						<img src="{base}/logos/explore/{v.file}" alt="" width="64" height="64" style="width:64px;height:64px" />
						<figcaption class="mono text-xs mt-2" style="color:#FAF6EF">dark</figcaption>
					</figure>
				</div>
			</article>
		{/each}
	</div>

	<h2 class="display text-ink mt-14 mb-2 text-2xl" style="font-weight:400">Suite rollout — badged fire</h2>
	<p class="text-ink-mute text-base" style="line-height:1.65;max-width:680px">
		The chosen direction applied across the suite: each app’s object centered and enlarged,
		unrotated, with the flame badge covering the bottom-right corner; anvil removed. Candidates
		only — the live marks are untouched until this direction is approved.
	</p>
	<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
		<figure class="m-0 border border-paper-edge rounded-lg bg-paper p-5 text-center">
			<img src="{base}/{SUITE_CANDIDATE_LOGO}" alt="{SUITE_NAME} suite candidate" width="112" height="112" class="mx-auto" />
			<figcaption class="mt-3">
				<span class="display text-ink block" style="font-weight:500">{SUITE_NAME}</span>
				<span class="mono text-ink-soft text-xs uppercase" style="letter-spacing:0.1em">studio mark</span>
			</figcaption>
		</figure>
		{#each APPS as app (app.id)}
			<figure class="m-0 border border-paper-edge rounded-lg bg-paper p-5 text-center">
				<img src="{base}/logos/explore/suite/{app.logo}" alt="{app.name} suite candidate" width="112" height="112" class="mx-auto" />
				<figcaption class="mt-3">
					<span class="display text-ink block" style="font-weight:500">{app.name}</span>
					<span class="mono text-ink-soft text-xs uppercase" style="letter-spacing:0.1em">candidate</span>
				</figcaption>
			</figure>
		{/each}
	</div>

	<h2 class="display text-ink mt-14 mb-6 text-2xl" style="font-weight:400">Source artwork</h2>
	<div class="flex flex-wrap gap-6">
		<figure class="m-0 border border-paper-edge rounded-lg bg-paper p-6 text-center">
			<img src="{base}/logos/explore/source-fire.svg" alt="Source flame artwork" width="160" height="160" />
			<figcaption class="mono text-ink-soft text-xs mt-4" style="letter-spacing:0.08em">FIRE.SVG — FLAME</figcaption>
		</figure>
		<figure class="m-0 border border-paper-edge rounded-lg bg-paper p-6 text-center">
			<img src="{base}/logos/explore/source-forge.svg" alt="Source forge artwork" width="160" height="160" />
			<figcaption class="mono text-ink-soft text-xs mt-4" style="letter-spacing:0.08em">FORGE.SVG — FORGE &amp; HEARTH</figcaption>
		</figure>
	</div>

	<p class="text-ink-mute text-base mt-14" style="max-width:680px;line-height:1.65">
		Back to the <a href="{base}/brand" class="text-ink underline">brand system</a>. Variants are
		regenerated by <span class="mono text-sm">scripts/build-icon-variants.py</span> from the source
		artwork — tweak the script, re-run it, and this page updates.
	</p>
</main>
