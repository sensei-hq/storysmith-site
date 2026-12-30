import { zenSumi } from '@rokkit/unocss/palettes';
import { STORAGE_KEY } from './src/lib/ui/theme.js';

/**
 * StorySmith site — Rokkit config: zen-sumi STYLE (shared Sensei HQ
 * personality) with the suite `storysmith` SKIN (components.md §6.1
 * palettes, copied verbatim from smith-app-apple — drift-guarded by
 * smith-testkit ds-config test), plus the suite's deep-red accent
 * override below. The anvil-and-book
 * brand colours live in the logo SVGs (static/logos/); this token tints
 * links and highlights at WCAG-AA-friendly lightness.
 */
export default {
	palettes: {
		...zenSumi.palettes,
		paper: {
			50: '0.974 0.010 82',
			100: '0.899 0.011 79',
			200: '0.824 0.011 77',
			300: '0.749 0.012 74',
			400: '0.674 0.012 72',
			500: '0.599 0.012 70',
			600: '0.524 0.013 67',
			700: '0.449 0.013 65',
			800: '0.374 0.014 62',
			900: '0.299 0.014 60',
			950: '0.224 0.015 57',
		},
		ink: {
			50: '0.935 0.022 77',
			100: '0.867 0.022 75',
			200: '0.799 0.022 74',
			300: '0.732 0.022 73',
			400: '0.664 0.022 71',
			500: '0.596 0.022 70',
			600: '0.528 0.022 69',
			700: '0.460 0.022 67',
			800: '0.392 0.022 66',
			900: '0.324 0.022 65',
			950: '0.257 0.022 64',
		},
		paperDark: {
			50: '0.224 0.015 57',
			100: '0.299 0.014 60',
			200: '0.374 0.014 62',
			300: '0.449 0.013 65',
			400: '0.524 0.013 67',
			500: '0.599 0.012 70',
			600: '0.674 0.012 72',
			700: '0.749 0.012 74',
			800: '0.824 0.011 77',
			900: '0.899 0.011 79',
			950: '0.974 0.010 82',
		},
		inkDark: {
			50: '0.257 0.022 64',
			100: '0.324 0.022 65',
			200: '0.392 0.022 66',
			300: '0.460 0.022 67',
			400: '0.528 0.022 69',
			500: '0.596 0.022 70',
			600: '0.664 0.022 71',
			700: '0.732 0.022 73',
			800: '0.799 0.022 74',
			900: '0.867 0.022 75',
			950: '0.935 0.022 77',
		},
		primary: {
			50: '0.765 0.015 30',
			100: '0.733 0.036 30',
			200: '0.675 0.064 29',
			300: '0.600 0.091 29',
			400: '0.520 0.115 29',
			500: '0.436 0.133 28',
			600: '0.350 0.122 27',
			700: '0.265 0.105 26',
			800: '0.185 0.085 25',
			900: '0.110 0.064 25',
			950: '0.040 0.046 25',
		},
		pencil: {
			50: '0.789 0.008 242',
			100: '0.757 0.020 242',
			200: '0.699 0.035 241',
			300: '0.624 0.049 241',
			400: '0.544 0.062 241',
			500: '0.460 0.072 240',
			600: '0.374 0.066 239',
			700: '0.289 0.057 238',
			800: '0.209 0.046 237',
			900: '0.134 0.035 237',
			950: '0.064 0.025 237',
		},
		accepted: {
			50: '0.812 0.010 144',
			100: '0.780 0.025 144',
			200: '0.722 0.044 143',
			300: '0.647 0.062 143',
			400: '0.567 0.078 143',
			500: '0.483 0.090 142',
			600: '0.397 0.083 141',
			700: '0.312 0.071 140',
			800: '0.232 0.058 139',
			900: '0.157 0.044 139',
			950: '0.087 0.031 139',
		},
		review: {
			50: '0.802 0.011 73',
			100: '0.770 0.026 73',
			200: '0.712 0.046 72',
			300: '0.637 0.065 72',
			400: '0.557 0.083 72',
			500: '0.473 0.095 71',
			600: '0.387 0.088 70',
			700: '0.302 0.075 69',
			800: '0.222 0.061 68',
			900: '0.147 0.046 68',
			950: '0.077 0.033 68',
		},
		danger: {
			50: '0.833 0.013 44',
			100: '0.801 0.032 44',
			200: '0.743 0.056 43',
			300: '0.668 0.080 43',
			400: '0.588 0.101 43',
			500: '0.504 0.116 42',
			600: '0.418 0.107 41',
			700: '0.333 0.092 40',
			800: '0.253 0.075 39',
			900: '0.178 0.056 39',
			950: '0.108 0.040 39',
		},
	},
	colorSpace: 'oklch',
	skin: {
		surface: { light: 'paper', dark: 'paperDark' },
		ink: { light: 'ink', dark: 'inkDark' },
		primary: { light: 'primary', dark: 'primary' },
		accent: 'pencil',
		success: 'accepted',
		warning: 'review',
		danger: 'danger',
		error: 'danger',
		info: 'pencil'
	},
	skins: { storysmith: {
		surface: { light: 'paper', dark: 'paperDark' },
		ink: { light: 'ink', dark: 'inkDark' },
		primary: { light: 'primary', dark: 'primary' },
		accent: 'pencil',
		success: 'accepted',
		warning: 'review',
		danger: 'danger',
		error: 'danger',
		info: 'pencil'
	} },

	overrides: {
		// StorySmith deep red (#8C2B23 family), tuned so small text passes AA.
		storysmith: { light: 'oklch(0.500 0.130 25)', dark: 'oklch(0.700 0.110 25)' }
	},

	themes: ['zen-sumi'],
	typography: {
		display: "'Bitter', 'Iowan Old Style', Georgia, serif",
		sans: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
		mono: "'JetBrains Mono', 'SF Mono', Menlo, monospace",
		manuscript: "'Literata', 'Iowan Old Style', Palatino, Georgia, serif",
		heading: "'Bitter', 'Iowan Old Style', Georgia, serif"
	},
	switcher: 'manual',
	storageKey: STORAGE_KEY
};
