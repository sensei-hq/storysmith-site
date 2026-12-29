<script lang="ts">
	import { base } from '$app/paths';
	import { APPS, STATUS_LABEL } from '$lib/apps.js';
	import { SITE, SITE_NAME } from '$lib/site.js';
	import { SUITE_NAME } from '$lib/brand.js';

	const steps = [
		['Write', 'Script or brief in Markdown; canon extracted and confirmed by you.'],
		['Board', 'Scenes as cards — blocking, dialogue, timing, style.'],
		['Generate', 'Takes proposed per scene, in any style, from the same canon.'],
		['Verify', 'Every take checked against the contract; findings in plain language.'],
		['Assemble', 'Accepted scenes cut together, gaps labelled, never silently dropped.'],
		['Publish', 'Book, film, library piece or TV show — from the same work.']
	] as const;

	const exits = [
		['Book', 'EPUB and reading site via Booksmith — Apple Books, Amazon KDP and your own shelf.'],
		['Film', 'Finished cuts plus editor handoff (Final Cut / Premiere) with stems and captions.'],
		['Library', 'Books, comics and shows shelved in Magpie, metadata attached.'],
		['Television', 'Shorts, anime and shows published into the Telly catalog.']
	] as const;
</script>

<svelte:head>
	<title>The suite — {SITE_NAME}</title>
	<meta
		name="description"
		content="How the {SUITE_NAME} products compose: one shared core (canon, storyboard, generation, verification, assembly, publishing) behind every app, with books, films, library and TV as exits." />
	<link rel="canonical" href="{SITE}/suite" />
</svelte:head>

<main class="a-shell py-16">
	<p class="section-tag">The suite</p>
	<h1 class="display page-title text-ink text-3xl md:text-4xl mt-3">One core, many doors.</h1>

	<div class="prose mt-8" style="max-width:680px">
		<p>
			A {SUITE_NAME} product is an ingestion adapter, a rule pack and its entry surfaces — never a
			fork of the shared core. Canon, storyboard, generation, verification, assembly and
			publishing exist once, in the platform. Screens live in the apps, parameterised by product
			config, so a fix in the review queue lands in every product at once.
		</p>
	</div>

	<h2 class="display text-ink mt-12 mb-6 text-2xl" style="font-weight:400">The journey of a work</h2>
	<ol class="mission-steps" style="list-style:none;padding:0;margin:0">
		{#each steps as [name, desc], i (name)}
			<li class="flex gap-5 py-4 border-t border-paper-edge">
				<span class="display text-storysmith text-xl flex-shrink-0" style="width:2rem">{i + 1}</span>
				<span>
					<strong class="display text-ink" style="font-weight:500">{name}.</strong>
					<span class="text-ink-mute"> {desc}</span>
				</span>
			</li>
		{/each}
	</ol>

	<h2 class="display text-ink mt-14 mb-6 text-2xl" style="font-weight:400">Every exit</h2>
	<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
		{#each exits as [name, desc] (name)}
			<div class="border border-paper-edge rounded-lg bg-paper p-6">
				<h3 class="display text-ink mt-0 mb-2 text-xl" style="font-weight:400">{name}</h3>
				<p class="text-ink-mute text-sm m-0" style="line-height:1.6">{desc}</p>
			</div>
		{/each}
	</div>

	<h2 class="display text-ink mt-14 mb-6 text-2xl" style="font-weight:400">Products and tools</h2>
	<div class="flex flex-col">
		{#each APPS as app (app.id)}
			<a
				href="{base}/apps/{app.id}"
				class="flex items-center gap-4 py-4 border-t border-paper-edge no-underline group">
				<img src="{base}/logos/{app.logo}" alt="" width="40" height="40" class="flex-shrink-0" />
				<span class="flex-1 min-w-0">
					<span class="display text-ink text-lg block" style="font-weight:500">{app.name}</span>
					<span class="text-ink-mute text-sm block">{app.tagline}</span>
				</span>
				<span class="mono text-ink-soft text-xs uppercase flex-shrink-0" style="letter-spacing:0.1em">
					{STATUS_LABEL[app.status]}
				</span>
			</a>
		{/each}
	</div>

	<h2 class="display text-ink mt-14 mb-4 text-2xl" style="font-weight:400">Under the hood</h2>
	<div class="prose" style="max-width:680px">
		<p>
			<strong>Platform</strong> is the one backend both clients call: generation orchestration,
			the verification engine and rule packs, localisation, assembly and billing. The Rust
			gateway routes model calls server-side; book rendering runs beside it.
		</p>
		<p>
			<strong>Contracts</strong> is the single source of truth every repo generates types from:
			schemas for canon, scenes, verdicts, brand and publishing, the API contract and design
			tokens. Change the contract once; every app follows.
		</p>
	</div>
</main>
