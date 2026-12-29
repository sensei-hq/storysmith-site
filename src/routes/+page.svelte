<script lang="ts">
	import { Button } from '@rokkit/ui';
	import { base } from '$app/paths';
	import AppCard from '$lib/components/AppCard.svelte';
	import { APPS } from '$lib/apps.js';
	import { SITE, SITE_NAME } from '$lib/site.js';
	import { LOGO_LOCKUP, SUITE_NAME } from '$lib/brand.js';
</script>

<svelte:head>
	<title>{SITE_NAME} — stories that stay themselves</title>
	<meta
		name="description"
		content="{SUITE_NAME} is a creative suite for stories, promos and books: write, board, generate and verify every scene against canon — then publish as a film, a book or a library piece." />
	<link rel="canonical" href="{SITE}/" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="{SITE}/" />
	<meta property="og:title" content={SITE_NAME} />
	<meta property="og:description" content="Stories that stay themselves — written, checked and published with the {SUITE_NAME} suite." />
	<meta property="og:image" content="{SITE}/{LOGO_LOCKUP}" />
</svelte:head>

<header class="wrap mx-auto px-7 pt-10 pb-14 text-center">
	<img
		src="{base}/{LOGO_LOCKUP}"
		alt={SUITE_NAME}
		class="mx-auto"
		style="width:min(520px,86vw);height:auto" />
	<p class="mono text-storysmith text-xs mt-8 mb-4" style="letter-spacing:0.22em;text-transform:uppercase">
		The {SUITE_NAME} collective
	</p>
	<h1 class="display text-ink m-0 text-3xl md:text-5xl" style="font-weight:300;line-height:1.12;letter-spacing:-0.025em">
		Your characters stay your characters.
	</h1>
	<p class="text-ink-mute mt-6 text-lg mx-auto" style="line-height:1.65;max-width:640px">
		A calm studio where consistency is a contract. Declare your canon once — then write, board,
		generate and verify scene after scene, in any style, without anyone drifting.
	</p>
	<div class="flex items-center justify-center flex-wrap gap-3 mt-8">
		<Button href="#suite" variant="primary" size="lg" label="Meet the suite" />
		<Button href="{base}/vision" style="outline" size="lg" label="Read the vision" />
	</div>
</header>

<section id="suite" class="bg-paper-soft">
	<div class="wrap mx-auto px-7 py-20">
		<p class="section-tag">The suite</p>
		<h2 class="display text-ink mt-3 mb-3 text-3xl" style="font-weight:300;letter-spacing:-0.02em">One studio, every exit.</h2>
		<p class="text-ink-mute mt-0 mb-10 text-base" style="line-height:1.65;max-width:640px">
			Each product is an entry surface on one shared core — canon, storyboard, generation,
			verification, assembly and publishing. A fix in the core lands everywhere at once.
		</p>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			{#each APPS as app (app.id)}
				<AppCard {app} />
			{/each}
		</div>
	</div>
</section>

<section class="wrap mx-auto px-7 py-20">
	<p class="section-tag">How we build</p>
	<h2 class="display text-ink mt-3 mb-10 text-3xl" style="font-weight:300;letter-spacing:-0.02em">Write first. Check everything.</h2>
	<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
		<div class="border border-paper-edge rounded-lg bg-paper p-6">
			<h3 class="display text-ink mt-0 mb-2 text-xl" style="font-weight:400">Canon is a contract</h3>
			<p class="text-ink-mute text-sm m-0" style="line-height:1.6">
				Who your characters are, how they look and sound, what your brand allows — declared once,
				then enforced on every generated scene, in plain language, with the fix attached.
			</p>
		</div>
		<div class="border border-paper-edge rounded-lg bg-paper p-6">
			<h3 class="display text-ink mt-0 mb-2 text-xl" style="font-weight:400">Calm studio, not AI-purple</h3>
			<p class="text-ink-mute text-sm m-0" style="line-height:1.6">
				Warm paper, deep red, quiet chrome — so the work is the colour. The tools stay out of
				your way; the story is the loudest thing in the room.
			</p>
		</div>
		<div class="border border-paper-edge rounded-lg bg-paper p-6">
			<h3 class="display text-ink mt-0 mb-2 text-xl" style="font-weight:400">Yours to keep</h3>
			<p class="text-ink-mute text-sm m-0" style="line-height:1.6">
				Your works live in your own workspace, export cleanly, and publish as books, films and
				library pieces. Open tools where it helps builders; careful licensing where it protects craft.
			</p>
		</div>
	</div>
	<div class="mt-10">
		<Button href="{base}/suite" variant="primary" size="lg" label="See how it fits together" />
	</div>
</section>
