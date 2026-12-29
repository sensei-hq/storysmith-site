<script lang="ts">
	import { SITE, SITE_NAME } from '$lib/site.js';
	import { ORG_NAME, securityAdvisoryUrl, SUITE_NAME } from '$lib/brand.js';

	const ADVISORY_URL = securityAdvisoryUrl('storysmith-site');
</script>

<svelte:head>
	<title>Security — {SITE_NAME}</title>
	<meta
		name="description"
		content="How to report a security issue in {SUITE_NAME} privately, and what happens next." />
	<link rel="canonical" href="{SITE}/security" />
</svelte:head>

<main class="a-shell py-16">
	<p class="section-tag">Security</p>
	<h1 class="display page-title text-ink text-3xl md:text-4xl mt-3">Report it privately.</h1>

	<div class="prose mt-8" style="max-width:680px">
		<p>
			Found something wrong — a way to reach someone else's work, a leak, a bypass? Please tell
			{ORG_NAME} privately first, so it can be fixed before anyone else can use it. Open a private
			<a href={ADVISORY_URL} target="_blank" rel="noopener" class="text-ink underline">security advisory on GitHub</a>
			rather than a public issue. Tell us what you found, where, and how to reproduce it; proof-of-concept
			details stay between us.
		</p>
		<h2>What happens next</h2>
		<p>
			We aim to acknowledge every report, confirm the issue, and coordinate a fix and a disclosure
			timeline with you. Please give us a fair chance to ship the fix before publishing details.
			Good-faith research done this way is welcome — it will not be treated as hostile.
		</p>
		<h2>Scope</h2>
		<p>
			This covers this site and the {SUITE_NAME} products it describes. Reports about third-party
			services the suite connects to (your own cloud storage, app stores, model providers) belong
			with those providers — though we are glad to hear if a connection of ours puts you at risk.
		</p>
		<h2>How the suite protects work</h2>
		<p>
			Stories live on your own computer first and work offline. Keys you bring yourself stay in
			your keychain and are never stored in stories, logs or reports. The full security standards
			are part of the suite's engineering gates, evidenced per change.
		</p>
	</div>
</main>
