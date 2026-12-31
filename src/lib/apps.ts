// The suite registry — the single place app pages and cards come from.
// Flipping an app from coming-soon to live is a status + url change here;
// the card, detail page and status pill all follow.
import { BETA_URL, GITHUB_ORG_URL, SUITE_NAME } from './brand.js';

export type AppStatus = 'live' | 'beta' | 'in-development' | 'coming-soon';

export interface SuiteApp {
	id: string;
	name: string;
	category: string;
	tagline: string;
	blurb: string;
	/** Logo file under static/logos/ (final-name artwork; anvils retired 2026-12-30). */
	logo: string;
	status: AppStatus;
	/** Public URL when live or beta; absent while unannounced. */
	url?: string;
	urlLabel?: string;
	detail: string[];
}

export const STATUS_LABEL: Record<AppStatus, string> = {
	live: 'Live',
	beta: 'Beta',
	'in-development': 'In development',
	'coming-soon': 'Coming soon'
};

export const APPS: SuiteApp[] = [
	{
		id: 'story',
		name: 'Story',
		category: 'Writer · Storyboard',
		tagline: 'Write it. Board it. Keep every character themselves.',
		blurb:
			'Import an existing story or script and Story structures it for you — characters, scenes and canon, with gaps and inconsistencies flagged for you to resolve. Write guided or freeform, then publish an EPUB and a teaser site.',
		logo: 'story.svg',
		status: 'beta',
		url: BETA_URL,
		urlLabel: 'Try Story in the beta',
		detail: [
			'Story is where the suite starts. Bring a manuscript, script or book you have the rights to — PDF, EPUB or plain text — and Story breaks it into characters, scenes and settings, then assesses the gaps: who is missing, where the timeline wobbles, what is never described. You resolve those findings; Story never rewrites you silently.',
			'From there you write in the editor: guided prompts when you want company, freeform when you do not. Canon stays a contract — declared once, then checked scene after scene, so the same face, height and coat survive every chapter. Nothing on this page pretends the browser beta generates media; the writing, structuring and review loop is the real thing.',
			'Finished work publishes two ways: a store-ready EPUB built by the Booksmith engine and gated against EPUBCheck, and a teaser reading site — table of contents and search included — that you host anywhere static. A short story shipped this way is the trailer that earns the novel its readers.'
		]
	},
	{
		id: 'promo',
		name: 'Promo',
		category: 'Brand video',
		tagline: 'Your brand stays your brand.',
		blurb:
			'Brief and brand assets in, verified promo video out. Logo, product, palette and approved claims are declared once and checked in every scene and every language.',
		logo: 'promo.svg',
		status: 'coming-soon',
		detail: [
			'Promo is the brand-video product: the fastest path to a finished, trustworthy video. Declare your brand canon — logo use, product, colours, typography, approved claims and hard neighbour-words to never say — and every scene is checked against it.',
			'A stretched logo, an off-palette backdrop or an unapproved claim comes back as a finding with the fix attached, in plain language. Variants and languages are cut from the same accepted scenes, so the message never drifts.',
			'Promo follows the story vertical into the suite.'
		]
	},
	{
		id: 'book-import',
		name: 'Book Import',
		category: 'Novel to screen',
		tagline: 'A novel in. Canon and episode boards out.',
		blurb:
			'Book-to-movie ingestion: bring a book you have the rights to, approve the extracted canon, and hand episode boards straight to Story. Not a second studio — its surfaces end at the hand-off.',
		logo: 'book-import.svg',
		status: 'coming-soon',
		detail: [
			'Book Import reads a novel and proposes the people, places and rules that matter, chapter by chapter. You correct and approve; the result is canon plus episode boards, handed to Story where boarding and generation take over.',
			'The creator corrects, never rebuilds. Extraction quality gates the commitment here, so this product follows the story vertical.'
		]
	},
	{
		id: 'image-import',
		name: 'Image Import',
		category: 'Comics · Manhwa · Manga',
		tagline: 'Existing artwork in. Canon and boards out.',
		blurb:
			'Reverse canon extraction from page and panel art. Translation is a first-class exit, with on-screen text and SFX localisation as named checks.',
		logo: 'image-import.svg',
		status: 'coming-soon',
		detail: [
			'Point Image Import at a set of pages or panels — manhwa, manga, comics — and it reads character designs, outfits and settings back into canon, with boards proposed to match. Localisation is built in from the start: on-screen text and sound effects are checked like any other canon rule.',
			'An extraction-quality spike comes before commitment; Image Import follows the story vertical.'
		]
	},
	{
		id: 'web',
		name: `${SUITE_NAME} Web`,
		category: 'Browser studio',
		tagline: 'The studio in your browser. No install.',
		blurb:
			'The same surfaces and API as the native app: write, board, canon, review, assemble and publish — usable from anywhere, ideal for first trials and shared review.',
		logo: 'web.svg',
		status: 'beta',
		url: BETA_URL,
		urlLabel: 'Invite-only beta',
		detail: [
			`${SUITE_NAME} Web is running in private beta today with the full trust loop: gallery, Write room, Canon Studio, simulated generation and verification review, assembly preview and feedback. Generation is simulated in this phase; the writing, canon, boarding and review loop is the real thing.`,
			'The web app is also where books are published first: write the story, render a store-ready EPUB and reading preview, and take it to Apple Books, Amazon KDP or your own shelf.'
		]
	},
	{
		id: 'apple',
		name: `${SUITE_NAME} for Mac & iOS`,
		category: 'Native apps',
		tagline: 'The native power surface, local-first.',
		blurb:
			'All product surfaces in SwiftUI: local project bundles, CloudKit private sync, on-device deterministic checks, and direct Final Cut handoff on the same Mac.',
		logo: 'apple.svg',
		status: 'coming-soon',
		detail: [
			'The Apple apps are the power surface: everything the web app does, plus local-first bundles you own outright, private sync across Mac and iOS, and checks that run on-device. The review queue stays fully usable at phone width.',
			'Behaviour mirrors the web app exactly — learn Review in one client, know it in the other.'
		]
	},
	{
		id: 'booksmith',
		name: 'Booksmith',
		category: 'Open tool',
		tagline: 'Markdown folder in, beautiful book out.',
		blurb:
			'The little engine behind publishing: turns any folder of Markdown into an EPUB and a reading site, with review packets, live preview and EPUB import. Free and open source.',
		logo: 'booksmith.png',
		status: 'live',
		detail: [
			'Booksmith is live and published on npm. Point it at a folder of Markdown and it builds an EPUB and a reading website; serve previews it live as you write; import turns an EPUB back into clean Markdown.',
			`Inside ${SUITE_NAME}, the same engine renders the Publish exit — the book your story becomes. Outside ${SUITE_NAME} it happily builds documentation, novels and reports for anyone.`
		]
	},
	{
		id: 'magpie',
		name: 'Magpie',
		category: 'Library',
		tagline: 'Your books, comics, shows and films — one calm shelf.',
		blurb:
			`A local-first media library for ebooks, audiobooks, comics, shows, movies and pictures. Scan your folders; Magpie organises, enriches and lends you a reader. ${SUITE_NAME} works land here as library pieces.`,
		logo: 'ireko.webp',
		status: 'in-development',
		detail: [
			'Magpie is the shelf the suite publishes to. Point it at your folders and it scans, identifies and organises books, comics and shows into a browsable library with a built-in reader and progress tracking. Your files stay yours; enrichment only adds frosting.',
			`Books come first. ${SUITE_NAME} stories, shorts and shows will ingest into Magpie as ordinary library items, metadata and all.`
		]
	},
	{
		id: 'telly',
		name: 'Telly',
		category: 'TV',
		tagline: 'Free, legal TV for Apple TV.',
		blurb:
			`A zero-cost curator builds clean channel playlists from public sources and publishes them daily. ${SUITE_NAME} shorts, anime and shows will take their place in the catalog alongside broadcast.`,
		logo: 'telly.svg',
		status: 'beta',
		url: `${GITHUB_ORG_URL}/telly`,
		urlLabel: 'Telly on GitHub',
		detail: [
			'Telly is a free, legal TV app for Apple TV. Behind it, a curator merges public playlists, probes every stream, quarantines the dead ones and publishes one clean playlist plus a machine-readable catalog — refreshed daily at zero hosting cost.',
			`The ${SUITE_NAME}-shaped future: shorts, anime and shows generated in the studio publish into the same catalog, so a story can end its journey on the television in the living room too.`
		]
	}
];

export const appById = (id: string): SuiteApp | undefined => APPS.find((a) => a.id === id);
