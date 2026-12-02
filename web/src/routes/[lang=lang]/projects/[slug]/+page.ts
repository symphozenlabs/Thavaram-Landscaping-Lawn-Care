import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, parent }) => {
	const { content } = await parent();
	const projects = [...content.projects].sort((a, b) => a.order - b.order);
	const index = projects.findIndex((p) => p.slug === params.slug);
	if (index === -1) error(404, 'Project not found');

	const project = projects[index];
	const next = projects[(index + 1) % projects.length];
	return { project, index, total: projects.length, next };
};
