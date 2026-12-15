import { zenSumi } from '@rokkit/unocss/palettes';
import { STORAGE_KEY } from './src/lib/ui/theme.js';

/**
 * StorySmith site — Rokkit config: rokkit's zen-sumi family (the shared
 * Sensei HQ skin), plus the suite's deep-red accent. The anvil-and-book
 * brand colours live in the logo SVGs (static/logos/); this token tints
 * links and highlights at WCAG-AA-friendly lightness.
 */
export default {
	palettes: zenSumi.palettes,
	colorSpace: 'oklch',
	skin: zenSumi.skin,

	overrides: {
		// StorySmith deep red (#8C2B23 family), tuned so small text passes AA.
		storysmith: { light: 'oklch(0.500 0.130 25)', dark: 'oklch(0.700 0.110 25)' }
	},

	themes: ['zen-sumi'],
	typography: {
		sans: "'Inter', system-ui, -apple-system, sans-serif",
		mono: "'JetBrains Mono', 'SF Mono', Menlo, monospace",
		heading: "'Fraunces', 'Iowan Old Style', Georgia, serif"
	},
	switcher: 'manual',
	storageKey: STORAGE_KEY
};
