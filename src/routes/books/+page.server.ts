// Books listing server - Load all published books
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ platform }) => {
	// TODO: Load all published books from D1
	return {
		books: []
	};
};
