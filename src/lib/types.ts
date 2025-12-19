// TypeScript interfaces for Fiction House Publishing

export interface Book {
	id: string;
	tenant_id: string;
	slug: string;
	title: string;
	subtitle: string | null;
	author: string;
	description: string | null;
	long_description: string | null;
	cover_image_url: string | null;
	cover_image_alt: string | null;
	publication_date: string | null;
	isbn: string | null;
	page_count: number | null;
	genre: string | null;
	purchase_links: PurchaseLink[];
	is_featured: number;
	display_order: number;
	status: 'draft' | 'published' | 'archived';
	created_at: number;
	updated_at: number;
}

export interface PurchaseLink {
	name: string; // "Amazon", "Barnes & Noble", "IndieBound", etc.
	url: string;
	icon?: string; // Optional icon identifier
}

export interface SiteSettings {
	name: string;
	tagline: string;
	description: string;
	contact_email: string;
	social_links: SocialLink[];
}

export interface SocialLink {
	platform: string;
	url: string;
}

export interface Post {
	id: string;
	tenant_id: string;
	slug: string;
	title: string;
	description: string | null;
	markdown_content: string;
	html_content: string;
	status: 'draft' | 'published';
	published_at: number | null;
	created_at: number;
	updated_at: number;
}

export interface Page {
	id: string;
	tenant_id: string;
	slug: string;
	title: string;
	description: string | null;
	type: string;
	markdown_content: string;
	html_content: string;
}
