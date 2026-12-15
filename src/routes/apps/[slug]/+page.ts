import { error } from '@sveltejs/kit';
import { APPS, appById } from '$lib/apps.js';
import type { PageLoad, EntryGenerator } from './$types';

export const entries: EntryGenerator = () => APPS.map((a) => ({ slug: a.id }));

export const load: PageLoad = ({ params }) => {
	const app = appById(params.slug);
	if (!app) error(404, 'Not found');
	const index = APPS.findIndex((a) => a.id === app.id);
	return {
		app,
		prev: index > 0 ? APPS[index - 1] : undefined,
		next: index < APPS.length - 1 ? APPS[index + 1] : undefined
	};
};
