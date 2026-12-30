// Display brand for the StorySmith suite — the single place every
// surface reads identity from (10-architecture.md §Brand and naming).
//
// Names + logos finalised 2026-12-29 (storysmith-docs dab3798):
// Kazoku umbrella, Dilara platform ("Keep It True"), Ireko
// collector, Yuzuki player — name-as-subdomain approved. This
// file + logo assets changed; no route copy does. The
// brand-swap drill (site#1) is: edit these constants, rebuild, and
// the whole site follows — enforced by __tests__/brand.test.ts,
// which fails on any hard-coded display string outside this file.
//
// Machine identity is neutral and permanent: identifiers never carry
// the display brand (bundle IDs hq.sensei.smith.<app>, storage keys
// smith-<app>-*, CSS tokens --smith-* — tokens land with the DS
// config step, phase-0 item 9).

/** Umbrella suite display name (finalised 2026-12-29). */
export const SUITE_NAME = 'Kazoku';

/** Platform display name + tagline (formerly the StorySmith codename). */
export const PLATFORM_NAME = 'Dilara';
export const PLATFORM_TAGLINE = 'Keep It True';

/** Collector/importer and player display names (formerly Magpie/Telly). */
export const COLLECTOR_NAME = 'Ireko';
export const PLAYER_NAME = 'Yuzuki';

/** Public subdomain labels (name-as-subdomain, approved 2026-12-29). */
export const SUBDOMAINS = { platform: 'dilara', collector: 'ireko', player: 'yuzuki' } as const;

/** Suite tagline fragment used in SITE_NAME and lockups. */
export const SUITE_TAGLINE = 'the creative suite';

/** Full site name for titles and sharing metadata. */
export const SITE_NAME = `${SUITE_NAME} — ${SUITE_TAGLINE}`;

/** Owning organisation display name + home URL. */
export const ORG_NAME = 'Sensei HQ';
export const ORG_URL = 'https://sensei-hq.com';

/** GitHub organisation handle and URL. */
export const GITHUB_ORG_HANDLE = 'sensei-hq';
export const GITHUB_ORG_URL = `https://github.com/${GITHUB_ORG_HANDLE}`;

/**
 * Canonical site URL. Interim GitHub Pages project path today; the
 * final sensei-hq subdomain (roadmap decision gate) is a change HERE
 * plus BASE_PATH in svelte.config — a config-only host move.
 */
export const SITE_URL = 'https://sensei-hq.github.io/storysmith-site';

/** Private-beta web entry (platform subdomain). */
export const BETA_URL = 'https://dilara.sensei-hq.com';

/** Logo asset keys under static/ (placeholder marks, per §Brand). */
export const LOGO_MARK = 'logos/kazoku.webp';
export const LOGO_LOCKUP = 'logos/kazoku.webp';
export const SUITE_CANDIDATE_LOGO = 'logos/kazoku.webp';

/** Neutral bundle-ID root; per-app suffixes are machine identity. */
export const BUNDLE_ID_PREFIX = 'hq.sensei.smith';
export const bundleIdFor = (app: string): string => `${BUNDLE_ID_PREFIX}.${app}`;

/**
 * Store listing IDs by surface, joining downloads config when
 * listings exist (they do not yet — placeholders, neutral IDs).
 */
export const STORE_IDS = {
	studio: bundleIdFor('studio'),
	web: bundleIdFor('web'),
	companion: bundleIdFor('companion'),
	magpie: bundleIdFor('magpie'),
	telly: bundleIdFor('telly'),
	site: bundleIdFor('site')
} as const;

/** GitHub private vulnerability reporting URL for a suite repo. */
export const securityAdvisoryUrl = (repo: string): string =>
	`${GITHUB_ORG_URL}/${repo}/security/advisories/new`;
