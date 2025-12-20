// Homepage server - Load featured books and recent posts
import type { PageServerLoad } from './$types';
import { getFeaturedBooks, getRecentPosts } from '$lib/data/mockData';

export const load: PageServerLoad = async () => {
	// Load featured books and recent posts from mock data
	// TODO: Replace with D1 database queries when database is set up
	const featuredBooks = getFeaturedBooks();
	const recentPosts = getRecentPosts(3);

	return {
		featuredBooks,
		recentPosts
	};
};
