// Individual blog post server - Load post by slug
import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { getPostBySlug } from '$lib/data/mockData';

export const load: PageServerLoad = async ({ params }) => {
	// Load post by slug from mock data
	// TODO: Replace with D1 database queries when database is set up
	const post = getPostBySlug(params.slug);

	if (!post) {
		throw error(404, 'Post not found');
	}

	return {
		post
	};
};
