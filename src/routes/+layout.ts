import { loadReleaseIndex } from '$lib/downloads.js';
import type { LayoutLoad } from './$types';

// Every page of this site is static.
export const prerender = true;

// The common release pipeline index (#48), fetched once at build time.
// Null when unreachable — download sections then render empty states.
export const load: LayoutLoad = async () => ({
	releaseIndex: await loadReleaseIndex()
});
