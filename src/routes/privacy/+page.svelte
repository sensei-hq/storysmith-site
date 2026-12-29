<script lang="ts">
	import { SITE, SITE_NAME } from '$lib/site.js';
	import { ORG_NAME, SUITE_NAME } from '$lib/brand.js';
</script>

<svelte:head>
	<title>Privacy — {SITE_NAME}</title>
	<meta
		name="description"
		content="What this site collects (nothing), and how {SUITE_NAME} products treat your stories and your data." />
	<link rel="canonical" href="{SITE}/privacy" />
</svelte:head>

<main class="a-shell py-16">
	<p class="section-tag">Privacy</p>
	<h1 class="display page-title text-ink text-3xl md:text-4xl mt-3">Your stories stay yours.</h1>

	<div class="prose mt-8" style="max-width:680px">
		<h2>This site</h2>
		<p>
			This site is a static set of pages. It sets no tracking cookies and runs no analytics. There
			are no accounts here. When you follow a download link, the file comes from the host named on
			the button (for example GitHub release storage) under that host's own privacy terms.
		</p>
		<h2>The products</h2>
		<p>
			{SUITE_NAME} apps are local-first: your stories live on your computer and work with no
			connection. Words, pictures, titles and file names from your stories are never sent as
			telemetry. Product improvement uses, separately and only behind consent, rough anonymous
			counts — no names, no story content — plus feedback you choose to send in your own words.
			Saying no to both changes nothing else about how the apps work.
		</p>
		<h2>Your cloud, your keys</h2>
		<p>
			If you connect your own cloud storage, only what you choose goes there, and keys never do.
			API keys you bring yourself stay in your keychain, are resolved when needed, and are never
			synced, logged or included in reports.
		</p>
		<p>
			This summary describes {ORG_NAME}'s current practice for the suite. The binding detail lives
			with each product's own terms when accounts and paid plans open.
		</p>
	</div>
</main>
