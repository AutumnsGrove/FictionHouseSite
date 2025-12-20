<!-- BookCard.svelte -->
<!-- Book display card for catalog grid -->
<script lang="ts">
	import type { Book } from '$lib/types';

	interface Props {
		book: Book;
	}

	let { book }: Props = $props();
</script>

<a href="/books/{book.slug}" class="group block">
	<div class="aspect-[2/3] bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden mb-3 shadow-md group-hover:shadow-lg transition-shadow">
		{#if book.cover_image_url}
			<img
				src={book.cover_image_url}
				alt={book.cover_image_alt || book.title}
				class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
			/>
		{:else}
			<div class="w-full h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10">
				<span class="text-5xl mb-2">📚</span>
				<span class="text-sm font-medium text-center px-4 text-gray-600 dark:text-gray-400">{book.title}</span>
			</div>
		{/if}
	</div>

	<h3 class="font-semibold group-hover:text-primary transition-colors text-gray-900 dark:text-white">
		{book.title}
	</h3>

	<p class="text-sm text-gray-600 dark:text-gray-400">
		{book.author}
	</p>

	{#if book.genre}
		<p class="text-xs text-gray-500 dark:text-gray-500 mt-1">
			{book.genre}
		</p>
	{/if}
</a>
