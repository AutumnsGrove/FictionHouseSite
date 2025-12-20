<!-- About page -->
<script lang="ts">
	import { mockAboutPage } from '$lib/data/mockData';

	// Use mock data for now
	// TODO: Replace with data from D1 pages table when database is set up
	const page = mockAboutPage;
</script>

<svelte:head>
	<title>About | Fiction House Publishing</title>
	<meta name="description" content="The story behind Fiction House Publishing. Learn about our mission to bring readers stories that feel like coming home." />
</svelte:head>

<article class="max-w-3xl mx-auto px-4 py-12">
	<div class="prose prose-gray dark:prose-invert prose-lg max-w-none">
		{#each page.markdown_content.split('\n\n') as block}
			{#if block.startsWith('# ')}
				<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-6">{block.replace('# ', '')}</h1>
			{:else if block.startsWith('## ')}
				<h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">{block.replace('## ', '')}</h2>
			{:else if block.startsWith('- ')}
				<ul class="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
					{#each block.split('\n') as item}
						{#if item.startsWith('- ')}
							<li>{@html item.replace('- ', '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')}</li>
						{/if}
					{/each}
				</ul>
			{:else if block === '---'}
				<hr class="my-8 border-gray-200 dark:border-gray-700" />
			{:else}
				<p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
					{@html block.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>').replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-primary hover:text-primary/80">$1</a>')}
				</p>
			{/if}
		{/each}
	</div>
</article>
