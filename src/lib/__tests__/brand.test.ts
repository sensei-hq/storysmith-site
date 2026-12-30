import { describe, expect, test } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { bundleIdFor, SITE_NAME, STORE_IDS, SUITE_NAME } from '../brand.js';

// The brand-swap drill (site#1): display brand lives only in
// brand.ts. Any hard-coded "StorySmith" / "Sensei HQ" display string
// in routes or lib sources fails here, so swapping the constants
// (and logo assets) rebuilds the whole site with no copy edits.
const SRC = join(import.meta.dir, '..', '..');
const BRAND_WORDS = /\b(StorySmith|Dilara|Kazoku|Ireko|Yuzuki)\b|\bSensei HQ\b/;

function sourceFiles(dir: string): string[] {
	const out: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) {
			if (entry.name === '__tests__') continue;
			out.push(...sourceFiles(path));
		} else if (entry.name.endsWith('.ts') || entry.name.endsWith('.svelte')) {
			out.push(path);
		}
	}
	return out;
}

describe('brand constants', () => {
	test('site name composes from suite name and tagline', () => {
		expect(SITE_NAME.startsWith(SUITE_NAME)).toBe(true);
		expect(SUITE_NAME.length).toBeGreaterThan(0);
	});

	test('machine IDs are neutral — no display brand in identifiers', () => {
		for (const id of Object.values(STORE_IDS)) {
			expect(id).not.toMatch(/storysmith/i);
			expect(id.startsWith('hq.sensei.smith.')).toBe(true);
		}
		expect(bundleIdFor('studio')).toBe('hq.sensei.smith.studio');
	});

	test('no hard-coded display strings outside brand.ts', () => {
		const offenders: string[] = [];
		for (const file of [...sourceFiles(join(SRC, 'routes')), ...sourceFiles(join(SRC, 'lib'))]) {
			if (file.endsWith('/brand.ts')) continue;
			const text = readFileSync(file, 'utf8');
			if (BRAND_WORDS.test(text)) offenders.push(file.replace(SRC, 'src'));
		}
		expect(offenders).toEqual([]);
	});
});
