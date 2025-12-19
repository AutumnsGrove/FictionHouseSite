// Homepage server - Load featured books and recent posts
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ platform }) => {
	// TODO: Load featured books (is_featured = 1, limit 3)
	// TODO: Load recent blog posts (limit 3)
	return {
		featuredBooks: [],
		recentPosts: []
	};
};
