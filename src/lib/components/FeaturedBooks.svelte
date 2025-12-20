<!-- FeaturedBooks.svelte -->
<!-- Homepage featured books section -->
<script lang="ts">
	import type { Book } from '$lib/types';
	import BookCard from './BookCard.svelte';

	interface Props {
		books: Book[];
	}

	let { books }: Props = $props();
</script>

<section class="py-16 px-4">
	<div class="max-w-6xl mx-auto">
		<h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">
			Featured Books
		</h2>

		{#if books.length === 0}
			<p class="text-gray-500 dark:text-gray-400">No featured books at the moment.</p>
		{:else}
			<div class="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-8">
				{#each books as book (book.id)}
					<BookCard {book} />
				{/each}
			</div>

			<div class="text-center">
				<a
					href="/books"
					class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
				>
					View All Books
					<span aria-hidden="true">→</span>
				</a>
			</div>
		{/if}
	</div>
</section>
