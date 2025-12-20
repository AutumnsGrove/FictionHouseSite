// Books listing server - Load all published books
import type { PageServerLoad } from './$types';
import { getPublishedBooks } from '$lib/data/mockData';

export const load: PageServerLoad = async () => {
	// Load all published books from mock data
	// TODO: Replace with D1 database queries when database is set up
	const books = getPublishedBooks();

	return {
		books
	};
};
