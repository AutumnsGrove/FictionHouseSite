// Mock data for development (until database is connected)
import type { Book, Post, Page } from '$lib/types';

export const mockBooks: Book[] = [
	{
		id: 'book-001',
		tenant_id: 'fh-tenant-001',
		slug: 'the-quiet-hours',
		title: 'The Quiet Hours',
		subtitle: 'A Novel',
		author: 'Melony Brown',
		description: 'A heartwarming story about finding peace in unexpected places.',
		long_description: `In the small coastal town of Millbrook, Sarah Chen has spent years running from her past. When she inherits her grandmother's cottage, she returns to face the memories she left behind—and discovers that sometimes the quietest moments hold the loudest truths.

*The Quiet Hours* is a tender exploration of grief, healing, and the courage it takes to start again. Perfect for fans of character-driven literary fiction.`,
		cover_image_url: null,
		cover_image_alt: 'The Quiet Hours book cover',
		publication_date: '2025-03-15',
		isbn: '978-1-234567-00-1',
		page_count: 324,
		genre: 'Literary Fiction',
		purchase_links: [
			{ name: 'Amazon', url: 'https://amazon.com' },
			{ name: 'Barnes & Noble', url: 'https://barnesandnoble.com' },
			{ name: 'IndieBound', url: 'https://indiebound.org' }
		],
		is_featured: 1,
		display_order: 1,
		status: 'published',
		created_at: Date.now(),
		updated_at: Date.now()
	},
	{
		id: 'book-002',
		tenant_id: 'fh-tenant-001',
		slug: 'beneath-the-garden-wall',
		title: 'Beneath the Garden Wall',
		subtitle: null,
		author: 'Melony Brown',
		description: 'A mystery wrapped in secrets, set in a charming English village.',
		long_description: `When journalist Emma Wright arrives in Thornbury to write a travel piece, she expects quaint tea shops and rolling hills. Instead, she finds a village with a secret—one that has been buried beneath the old garden wall for decades.

As Emma uncovers the truth, she realizes that some stories are meant to stay hidden. But others demand to be told.

A cozy mystery with heart, *Beneath the Garden Wall* blends atmospheric setting with compelling characters.`,
		cover_image_url: null,
		cover_image_alt: 'Beneath the Garden Wall book cover',
		publication_date: '2024-09-01',
		isbn: '978-1-234567-00-2',
		page_count: 298,
		genre: 'Mystery',
		purchase_links: [
			{ name: 'Amazon', url: 'https://amazon.com' },
			{ name: 'Barnes & Noble', url: 'https://barnesandnoble.com' }
		],
		is_featured: 1,
		display_order: 2,
		status: 'published',
		created_at: Date.now(),
		updated_at: Date.now()
	},
	{
		id: 'book-003',
		tenant_id: 'fh-tenant-001',
		slug: 'letters-from-the-lighthouse',
		title: 'Letters from the Lighthouse',
		subtitle: 'A Story of Hope',
		author: 'Catherine Wells',
		description: 'A touching tale of love and loss set against the backdrop of a remote lighthouse.',
		long_description: `For thirty years, Margaret has been the keeper of Beacon Point Lighthouse. When a storm washes ashore a bundle of old letters, she discovers a love story that mirrors her own—and a secret that could change everything.

*Letters from the Lighthouse* is a beautifully written novel about the power of love, the weight of secrets, and the light we find in the darkest places.`,
		cover_image_url: null,
		cover_image_alt: 'Letters from the Lighthouse book cover',
		publication_date: '2024-06-15',
		isbn: '978-1-234567-00-3',
		page_count: 276,
		genre: 'Romance',
		purchase_links: [
			{ name: 'Amazon', url: 'https://amazon.com' },
			{ name: 'IndieBound', url: 'https://indiebound.org' }
		],
		is_featured: 1,
		display_order: 3,
		status: 'published',
		created_at: Date.now(),
		updated_at: Date.now()
	},
	{
		id: 'book-004',
		tenant_id: 'fh-tenant-001',
		slug: 'the-bookshop-on-maple-street',
		title: 'The Bookshop on Maple Street',
		subtitle: null,
		author: 'Melony Brown',
		description: 'A charming story about second chances and the magic of bookshops.',
		long_description: `When Clara inherits her aunt's struggling bookshop, she has no intention of staying in her small hometown. But as she discovers the shop's secret history and meets the eccentric locals who depend on it, she begins to wonder if some stories are worth staying for.

A heartwarming celebration of community, books, and finding where you belong.`,
		cover_image_url: null,
		cover_image_alt: 'The Bookshop on Maple Street book cover',
		publication_date: '2024-02-14',
		isbn: '978-1-234567-00-4',
		page_count: 312,
		genre: 'Literary Fiction',
		purchase_links: [
			{ name: 'Amazon', url: 'https://amazon.com' },
			{ name: 'Barnes & Noble', url: 'https://barnesandnoble.com' }
		],
		is_featured: 0,
		display_order: 4,
		status: 'published',
		created_at: Date.now(),
		updated_at: Date.now()
	}
];

export const mockPosts: Post[] = [
	{
		id: 'post-001',
		tenant_id: 'fh-tenant-001',
		slug: 'welcome-to-fiction-house',
		title: 'Welcome to Fiction House Publishing',
		description: 'An introduction to our publishing house and what we stand for.',
		markdown_content: `# Welcome to Fiction House

We're so glad you found us.

Fiction House Publishing was born from a simple belief: **stories matter**. The right book at the right time can change everything—it can comfort, challenge, and connect us to each other.

We specialize in literary fiction and cozy mysteries—stories that feel like coming home. Our authors write with heart, and we publish with care.

## What We Look For

- Character-driven narratives
- Atmospheric settings
- Emotional resonance
- Stories that stay with you

## Stay Connected

Follow along as we share updates about upcoming releases, author insights, and the occasional book recommendation.

Welcome to the Fiction House family.`,
		html_content: '',
		status: 'published',
		published_at: Date.now(),
		created_at: Date.now(),
		updated_at: Date.now()
	},
	{
		id: 'post-002',
		tenant_id: 'fh-tenant-001',
		slug: 'coming-soon-the-quiet-hours',
		title: 'Coming Soon: The Quiet Hours',
		description: 'A sneak peek at our debut novel.',
		markdown_content: `# Coming Soon: The Quiet Hours

We're thrilled to announce the upcoming release of **The Quiet Hours** by Melony Brown.

This debut novel has been years in the making, and we couldn't be more proud to bring it to readers.

## About the Book

Set in a small coastal town, *The Quiet Hours* follows Sarah Chen as she returns to her grandmother's cottage and confronts the past she's been running from.

## Release Date

Coming Spring 2025.

Sign up for our newsletter to be the first to know when pre-orders open.`,
		html_content: '',
		status: 'published',
		published_at: Date.now() - 86400000 * 7,
		created_at: Date.now() - 86400000 * 7,
		updated_at: Date.now() - 86400000 * 7
	},
	{
		id: 'post-003',
		tenant_id: 'fh-tenant-001',
		slug: 'five-cozy-reads-for-winter',
		title: 'Five Cozy Reads for Winter Nights',
		description: 'Our recommendations for books to curl up with this season.',
		markdown_content: `# Five Cozy Reads for Winter Nights

As the nights grow longer, there's nothing better than curling up with a good book. Here are our top picks for this season.

## 1. The Quiet Hours
Our own Melony Brown's debut—a perfect companion for quiet evenings.

## 2. A Room with a View
E.M. Forster's classic about love and self-discovery never gets old.

## 3. The House at Pooh Corner
Sometimes we all need a visit to the Hundred Acre Wood.

## 4. Practical Magic
Alice Hoffman's magical tale of sisterhood and belonging.

## 5. The Secret Garden
Because there's always hope, even in the darkest winter.

Happy reading!`,
		html_content: '',
		status: 'published',
		published_at: Date.now() - 86400000 * 14,
		created_at: Date.now() - 86400000 * 14,
		updated_at: Date.now() - 86400000 * 14
	}
];

export const mockAboutPage: Page = {
	id: 'page-about',
	tenant_id: 'fh-tenant-001',
	slug: 'about',
	title: 'About Fiction House',
	description: 'The story behind Fiction House Publishing.',
	type: 'page',
	markdown_content: `# About Fiction House Publishing

Fiction House Publishing was founded with a simple mission: to bring readers stories that feel like coming home.

## Our Story

What started as a dream in a small home office has grown into a boutique publishing house dedicated to literary fiction and cozy mysteries. We believe in the power of stories to connect, comfort, and inspire.

## Our Values

- **Quality over quantity** — We publish selectively, ensuring each book receives the attention it deserves.
- **Author partnerships** — We work closely with our authors at every step of the journey.
- **Reader experience** — Beautiful books, thoughtful design, stories that linger.

## Meet the Publisher

**Melony Brown** founded Fiction House after decades of loving books and finally deciding to help bring them into the world. When she's not reading manuscripts, you can find her in her garden or walking the coastal trails near her home.

---

*Have a story to share? We're always looking for new voices. [Get in touch](/contact).*`,
	html_content: ''
};

// Helper functions
export function getFeaturedBooks(): Book[] {
	return mockBooks.filter((book) => book.is_featured === 1 && book.status === 'published');
}

export function getPublishedBooks(): Book[] {
	return mockBooks
		.filter((book) => book.status === 'published')
		.sort((a, b) => a.display_order - b.display_order);
}

export function getBookBySlug(slug: string): Book | undefined {
	return mockBooks.find((book) => book.slug === slug && book.status === 'published');
}

export function getRecentPosts(limit: number = 3): Post[] {
	return mockPosts
		.filter((post) => post.status === 'published')
		.sort((a, b) => (b.published_at || 0) - (a.published_at || 0))
		.slice(0, limit);
}

export function getPublishedPosts(): Post[] {
	return mockPosts
		.filter((post) => post.status === 'published')
		.sort((a, b) => (b.published_at || 0) - (a.published_at || 0));
}

export function getPostBySlug(slug: string): Post | undefined {
	return mockPosts.find((post) => post.slug === slug && post.status === 'published');
}
