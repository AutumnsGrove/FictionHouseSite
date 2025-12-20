// Blog listing server - Load all published posts
import type { PageServerLoad } from './$types';
import { getPublishedPosts } from '$lib/data/mockData';

export const load: PageServerLoad = async () => {
	// Load published posts from mock data
	// TODO: Replace with D1 database queries when database is set up
	const posts = getPublishedPosts();

	return {
		posts
	};
};
