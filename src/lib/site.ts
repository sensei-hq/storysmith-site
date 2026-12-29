// Site identity re-exports — canonical values live in brand.ts
// (10-architecture.md §Brand). Kept so existing $lib/site.js imports
// stay stable; new code should import from $lib/brand.js directly.
import { GITHUB_ORG_URL, SITE_NAME as BRAND_SITE_NAME, SITE_URL } from './brand.js';

export const SITE = SITE_URL;
export const SITE_NAME = BRAND_SITE_NAME;
export const GITHUB_ORG = GITHUB_ORG_URL;
