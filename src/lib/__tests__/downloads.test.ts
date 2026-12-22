import { describe, expect, test } from 'bun:test';
import { downloadFor, loadReleaseIndex } from '../downloads';
import type { ReleaseIndex } from '../downloads';

const PIPELINE = 'https://github.com/sensei-hq/smith-platform/releases/download/bundles';

function indexWith(apps: ReleaseIndex['apps']): ReleaseIndex {
	return { schema: 1, generatedAt: '2026-12-22T00:00:00.000Z', apps };
}

function entry(version: string, channel: string, name = 'app.zip') {
	return {
		version,
		tag: `v${version}`,
		publishedAt: '2026-12-22T00:00:00.000Z',
		artifacts: [
			{
				name,
				url: `${PIPELINE}/web/${channel}/${version}/${name}`,
				sha256: 'a'.repeat(64),
				size: 1024
			}
		]
	};
}

describe('downloadFor (#49 pipeline-only downloads)', () => {
	test('prefers the stable channel over beta', () => {
		const index = indexWith({
			web: { stable: entry('1.2.0', 'stable'), beta: entry('1.3.0-beta.1', 'beta') }
		});
		const found = downloadFor(index, 'web');
		expect(found?.channel).toBe('stable');
		expect(found?.version).toBe('1.2.0');
		expect(found?.artifacts[0]?.url).toContain('/bundles/web/stable/1.2.0/');
	});

	test('falls back to beta when no stable exists', () => {
		const index = indexWith({ web: { beta: entry('1.3.0-beta.1', 'beta') } });
		expect(downloadFor(index, 'web')?.channel).toBe('beta');
	});

	test('story resolves through the web pipeline bundle', () => {
		const index = indexWith({ web: { stable: entry('1.2.0', 'stable') } });
		expect(downloadFor(index, 'story')?.appKey).toBe('web');
	});

	test('unknown app or empty index resolves to null', () => {
		expect(downloadFor(indexWith({}), 'web')).toBeNull();
		expect(downloadFor(indexWith({ web: { stable: entry('1.0.0', 'stable') } }), 'magpie')).toBeNull();
		expect(downloadFor(null, 'web')).toBeNull();
	});

	test('non-pipeline artifact URLs are rejected, never linked', () => {
		const rogue = entry('1.0.0', 'stable');
		rogue.artifacts[0]!.url = 'https://example.com/free-download.zip';
		const index = indexWith({ web: { stable: rogue } });
		expect(downloadFor(index, 'web')).toBeNull();
	});
});

describe('loadReleaseIndex', () => {
	test('parses a valid schema-1 index from fetch', async () => {
		const payload = indexWith({ web: { stable: entry('1.0.0', 'stable') } });
		const fakeFetch = async () => ({ ok: true, status: 200, json: async () => payload });
		const loaded = await loadReleaseIndex(fakeFetch as unknown as typeof fetch);
		expect(loaded?.apps.web?.stable?.version).toBe('1.0.0');
	});

	test('network failure resolves to null, not a throw', async () => {
		const fakeFetch = async () => {
			throw new Error('offline');
		};
		expect(await loadReleaseIndex(fakeFetch as unknown as typeof fetch)).toBeNull();
	});

	test('wrong schema resolves to null', async () => {
		const fakeFetch = async () => ({
			ok: true,
			status: 200,
			json: async () => ({ schema: 99, generatedAt: 'x', apps: {} })
		});
		expect(await loadReleaseIndex(fakeFetch as unknown as typeof fetch)).toBeNull();
	});
});
