// Download resolution against the common release pipeline index (#48/#49).
// The index lives in smith-platform (`releases/index.json`, schema 1) and
// is fetched at build time (the site prerenders). Every download button on
// this site resolves through here — and only to pipeline artifact URLs
// (`…/releases/download/bundles/…`); anything else is refused, never linked.

export interface ReleaseArtifact {
	name: string;
	url: string;
	sha256: string;
	size: number;
}

export interface ChannelEntry {
	version: string;
	tag: string;
	publishedAt: string;
	artifacts: ReleaseArtifact[];
}

export interface ReleaseIndex {
	schema: number;
	generatedAt: string;
	apps: Record<string, Record<string, ChannelEntry>>;
}

export interface ResolvedDownload {
	appKey: string;
	channel: string;
	version: string;
	tag: string;
	artifacts: ReleaseArtifact[];
}

/** The single pipeline index, published by smith-platform (#48). */
export const RELEASE_INDEX_URL =
	'https://raw.githubusercontent.com/sensei-hq/smith-platform/main/releases/index.json';

/** Site app id -> pipeline index keys, in preference order. */
const INDEX_APP_KEYS: Record<string, string[]> = {
	story: ['web'],
	web: ['web'],
	apple: ['apple']
};

/** Channel preference for public download buttons. */
const CHANNEL_PREFERENCE = ['stable', 'beta'];

/** Only URLs minted by the common release pipeline may be linked. */
const PIPELINE_URL_MARKER = '/releases/download/bundles/';

/**
 * Resolves the current downloadable bundle for a site app, or null when
 * the pipeline has published nothing for it yet. Artifacts whose URLs are
 * not pipeline URLs are dropped; an entry left with none resolves null.
 */
export function downloadFor(index: ReleaseIndex | null, appId: string): ResolvedDownload | null {
	if (!index) return null;
	const keys = INDEX_APP_KEYS[appId] ?? [appId];
	for (const appKey of keys) {
		const channels = index.apps[appKey];
		if (!channels) continue;
		for (const channel of CHANNEL_PREFERENCE) {
			const entry = channels[channel];
			if (!entry) continue;
			const artifacts = entry.artifacts.filter((a) => a.url.includes(PIPELINE_URL_MARKER));
			if (artifacts.length === 0) continue;
			return { appKey, channel, version: entry.version, tag: entry.tag, artifacts };
		}
	}
	return null;
}

/**
 * Fetches and minimally validates the pipeline index. Any failure
 * (offline build, HTTP error, wrong schema) resolves to null so the
 * site renders honest empty states instead of breaking.
 */
export async function loadReleaseIndex(
	fetchFn: typeof fetch = fetch,
	url: string = RELEASE_INDEX_URL
): Promise<ReleaseIndex | null> {
	try {
		const response = await fetchFn(url);
		if (!response.ok) return null;
		const data = (await response.json()) as ReleaseIndex;
		if (data.schema !== 1 || typeof data.apps !== 'object' || data.apps === null) return null;
		return data;
	} catch {
		return null;
	}
}
