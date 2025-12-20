<!-- Book catalog page -->
<script lang="ts">
	import BookGrid from '$lib/components/BookGrid.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Our Books | Fiction House Publishing</title>
	<meta name="description" content="Explore our collection of literary fiction and cozy mysteries. Stories that feel like coming home." />
</svelte:head>

<div class="max-w-6xl mx-auto px-4 py-12">
	<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
		Our Books
	</h1>
	<p class="text-lg text-gray-600 dark:text-gray-400 mb-8">
		Explore our collection of stories that feel like coming home.
	</p>

	<BookGrid books={data.books} />
</div>
