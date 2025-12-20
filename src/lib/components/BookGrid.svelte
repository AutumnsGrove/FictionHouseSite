<!-- BookGrid.svelte -->
<!-- Grid layout for displaying multiple BookCards -->
<script lang="ts">
	import type { Book } from '$lib/types';
	import BookCard from './BookCard.svelte';

	interface Props {
		books: Book[];
	}

	let { books }: Props = $props();
</script>

{#if books.length === 0}
	<div class="text-center py-12 text-gray-500 dark:text-gray-400">
		<p>No books available at the moment. Check back soon!</p>
	</div>
{:else}
	<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
		{#each books as book (book.id)}
			<BookCard {book} />
		{/each}
	</div>
{/if}
