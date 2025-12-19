// Blog listing server - Load all published posts
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ platform }) => {
	// TODO: Load published posts from D1
	return {
		posts: []
	};
};
