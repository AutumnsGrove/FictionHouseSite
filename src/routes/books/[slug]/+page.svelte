<!-- Individual book page -->
<script lang="ts">
	import BookDetail from '$lib/components/BookDetail.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.book.title} | Fiction House Publishing</title>
	<meta name="description" content={data.book.description || `${data.book.title} by ${data.book.author}`} />
</svelte:head>

<BookDetail book={data.book} />
