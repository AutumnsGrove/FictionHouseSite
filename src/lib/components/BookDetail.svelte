<!-- BookDetail.svelte -->
<!-- Full book page content with cover, description, purchase links -->
<script lang="ts">
	import type { Book } from '$lib/types';

	interface Props {
		book: Book;
	}

	let { book }: Props = $props();

	function formatDate(dateString: string | null): string {
		if (!dateString) return '';
		const date = new Date(dateString);
		return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
	}
</script>

<article class="max-w-4xl mx-auto px-4 py-12">
	<div class="grid md:grid-cols-[300px_1fr] gap-8 md:gap-12 mb-12">
		<!-- Book cover -->
		<div class="aspect-[2/3] bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg">
			{#if book.cover_image_url}
				<img
					src={book.cover_image_url}
					alt={book.cover_image_alt || book.title}
					class="w-full h-full object-cover"
				/>
			{:else}
				<div class="w-full h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10">
					<span class="text-6xl mb-3">📚</span>
					<span class="text-lg font-medium text-center px-4 text-gray-600 dark:text-gray-400">{book.title}</span>
				</div>
			{/if}
		</div>

		<!-- Book info -->
		<div>
			<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">
				{book.title}
			</h1>

			{#if book.subtitle}
				<p class="text-xl text-gray-600 dark:text-gray-400 mb-4">
					{book.subtitle}
				</p>
			{/if}

			<p class="text-lg text-gray-700 dark:text-gray-300 mb-4">
				by <span class="font-medium">{book.author}</span>
			</p>

			<div class="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400 mb-6">
				{#if book.genre}
					<span class="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">{book.genre}</span>
				{/if}
				{#if book.page_count}
					<span class="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">{book.page_count} pages</span>
				{/if}
				{#if book.isbn}
					<span class="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">ISBN: {book.isbn}</span>
				{/if}
			</div>

			{#if book.publication_date}
				<p class="text-sm text-gray-500 dark:text-gray-400 mb-6">
					Published {formatDate(book.publication_date)}
				</p>
			{/if}

			{#if book.description}
				<p class="text-gray-700 dark:text-gray-300 leading-relaxed">
					{book.description}
				</p>
			{/if}
		</div>
	</div>

	<!-- Long description -->
	{#if book.long_description}
		<div class="border-t border-gray-200 dark:border-gray-700 pt-8 mb-12">
			<div class="prose prose-gray dark:prose-invert max-w-none">
				{#each book.long_description.split('\n\n') as paragraph}
					<p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
						{@html paragraph.replace(/\*(.*?)\*/g, '<em>$1</em>')}
					</p>
				{/each}
			</div>
		</div>
	{/if}

	<!-- Purchase links -->
	{#if book.purchase_links && book.purchase_links.length > 0}
		<div class="border-t border-gray-200 dark:border-gray-700 pt-8 mb-12">
			<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
				Get Your Copy
			</h2>

			<div class="flex flex-wrap gap-4">
				{#each book.purchase_links as link}
					<a
						href={link.url}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium"
					>
						{link.name}
						<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
						</svg>
					</a>
				{/each}
			</div>
		</div>
	{/if}

	<!-- Back link -->
	<div class="border-t border-gray-200 dark:border-gray-700 pt-8">
		<a
			href="/books"
			class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
		>
			<span aria-hidden="true">←</span>
			Back to All Books
		</a>
	</div>
</article>
