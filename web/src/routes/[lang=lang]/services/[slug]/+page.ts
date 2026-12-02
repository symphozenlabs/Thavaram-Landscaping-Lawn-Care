import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, parent }) => {
	const { content } = await parent();
	const services = [...content.services].sort((a, b) => a.order - b.order);
	const index = services.findIndex((s) => s.slug === params.slug);
	if (index === -1) error(404, 'Service not found');

	const service = services[index];
	const others = services.filter((s) => s.slug !== service.slug);
	// Rotate through the portfolio so each service page shows different work.
	const projects = [...content.projects].sort((a, b) => a.order - b.order);
	const related = Array.from({ length: Math.min(3, projects.length) }, (_, k) => projects[(index * 2 + k) % projects.length]);

	return { service, index, total: services.length, others, related };
};
