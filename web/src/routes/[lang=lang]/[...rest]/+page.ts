import { error } from '@sveltejs/kit';

// Unknown paths under /en or /ta: throw here so the localised error page
// renders inside the language layout (header, footer, translations).
export const load = () => {
	error(404, 'Not found');
};
