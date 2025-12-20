// Individual book server - Load book by slug
import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { getBookBySlug } from '$lib/data/mockData';

export const load: PageServerLoad = async ({ params }) => {
	// Load book by slug from mock data
	// TODO: Replace with D1 database queries when database is set up
	const book = getBookBySlug(params.slug);

	if (!book) {
		throw error(404, 'Book not found');
	}

	return {
		book
	};
};
