<script lang="ts">
	import { base } from '$app/paths';
	import { SITE, SITE_NAME } from '$lib/site.js';
</script>

<svelte:head>
	<title>Vision — {SITE_NAME}</title>
	<meta
		name="description"
		content="StorySmith is the creative suite from Sensei HQ: a collective of apps that help stories stay themselves, from first draft to book, screen and shelf." />
	<link rel="canonical" href="{SITE}/vision" />
</svelte:head>

<main class="a-shell py-16">
	<p class="section-tag">Vision</p>
	<h1 class="display page-title text-ink text-3xl md:text-4xl mt-3">Stories that stay themselves.</h1>

	<div class="prose mt-8" style="max-width:680px">
		<h2>The collective</h2>
		<p>
			StorySmith is a family of creative apps from Sensei HQ, built around one conviction: when you
			make something with AI in the loop, the characters, the brand and the world must not drift
			between scenes. The suite is a collective in the literal sense — separate products, one shared
			heart. What you declare once in canon is honoured everywhere: in the storyboard, in the
			generated take, in the final cut, in the book, and on the shelf.
		</p>
		<h2>Why stories drift</h2>
		<p>
			Generative tools are brilliant at single images and hopeless at continuity. Ask for the same
			character twice and you get cousins. Stretch a logo here, recolour a backdrop there, and a
			sixty-second promo quietly stops being your brand. Drift is not a mood — it is a hundred
			small unchecked decisions. StorySmith exists to check them, before they reach the cut.
		</p>
		<h2>Consistency is a contract</h2>
		<p>
			Every work begins by declaring its canon: who the characters are, how they look and sound,
			what the sets contain, what the brand allows and forbids. Generation proposes; verification
			compares each take against that contract and answers in plain language — what drifted, where,
			and how to fix it. Rejected takes are on us. Accepted scenes carry their verdicts with them,
			so the finished work can prove it is itself.
		</p>
		<h2>Write first, generate second</h2>
		<p>
			You start with words, not prompts. Write the script or the brief; canon is extracted and
			proposed for you to confirm; scenes are boarded as cards you can move, split and reorder like
			index cards on a table. Generation serves the story — never the other way round.
		</p>
		<h2>Actions, not screens</h2>
		<p>
			Underneath, everything is built from small named actions — take inputs, do one piece of work,
			return a result. Extract the cast. Verify a scene. Render the book. Actions compose into
			bigger jobs, and every run is recorded: who asked (you, a button, or your agent), what it
			cost, and what it proposed. Interfaces — the apps you touch, the chat you talk to, the
			agents that act for you — are thin wrappers over the same actions. Anything a button can do,
			your agent can do, behind the same approvals.
		</p>
		<p>
			The stacking is deliberate: data at the bottom, then the interfaces to it, then actions, then
			the wrappers people meet, then the apps. Each layer only leans on the one below, so the same
			work can surface in a browser, a desktop app, a chat window or an agent session without being
			rebuilt — and a fix in an action improves every surface at once.
		</p>
		<h2>One work, every exit</h2>
		<p>
			A story finished in StorySmith can become a finished film for your editor, a verified promo
			in six languages, an EPUB on Apple Books and Amazon, a reading-site keepsake, a piece in your
			Magpie library, or a show on Telly. Same scenes, same canon, every format. Publish is not an
			export button at the end; it is a property of the work from the first draft.
		</p>
		<h2>Open tools, protected craft</h2>
		<p>
			The tools around the suite are open — Booksmith, the little book engine, is MIT-licensed and
			free for anyone to use on any folder of Markdown. The suite itself, where the craft of
			consistency lives, is licensed more carefully. That balance is deliberate: open where it helps
			builders, protective where it protects creators.
		</p>
		<h2>Creators publish, creators get paid</h2>
		<p>
			The end of the journey is the audience. Telly starts as a free place to watch; over time it
			becomes a storefront where works made in StorySmith — shorts, anime, shows, films — are
			published by the individuals who made them. Creators keep their rights and grant the
			platform a licence to host, stream and sell. Viewers subscribe; creators earn a share of
			every subscription their work brings in, without fighting today's publishing gatekeepers
			alone. You pay for the tools that make the work; we host and stream it, and take our cut
			from subscriptions. An app store, but for stories. The exact model — splits, store rules,
			licensing terms — will be worked out in the open as Telly grows into it.
		</p>
		<h2>Calm studio</h2>
		<p>
			No purple gradients, no hype chrome. Warm paper, deep red, serif on the page and quiet sans
			around it — a workshop bench, not a slot machine. The work is the colour; the studio is the
			calm around it.
		</p>
	</div>

	<p class="mt-10">
		<a href="{base}/suite" class="text-storysmith text-sm font-medium no-underline">See how the suite fits together →</a>
	</p>
</main>
