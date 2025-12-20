<!-- Individual blog post page -->
<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	function formatDate(timestamp: number | null): string {
		if (!timestamp) return '';
		return new Date(timestamp).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>{data.post.title} | Fiction House Publishing</title>
	<meta name="description" content={data.post.description || data.post.title} />
</svelte:head>

<article class="max-w-3xl mx-auto px-4 py-12">
	<header class="mb-8">
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
			{data.post.title}
		</h1>
		{#if data.post.published_at}
			<time
				datetime={new Date(data.post.published_at).toISOString()}
				class="text-gray-500 dark:text-gray-400"
			>
				{formatDate(data.post.published_at)}
			</time>
		{/if}
	</header>

	<div class="prose prose-gray dark:prose-invert prose-lg max-w-none">
		{#each data.post.markdown_content.split('\n\n') as block}
			{#if block.startsWith('# ')}
				<h1 class="text-3xl font-bold text-gray-900 dark:text-white mt-8 mb-4">{block.replace('# ', '')}</h1>
			{:else if block.startsWith('## ')}
				<h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-3">{block.replace('## ', '')}</h2>
			{:else if block.startsWith('- ')}
				<ul class="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300 my-4">
					{#each block.split('\n') as item}
						{#if item.startsWith('- ')}
							<li>{@html item.replace('- ', '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')}</li>
						{/if}
					{/each}
				</ul>
			{:else}
				<p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
					{@html block.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')}
				</p>
			{/if}
		{/each}
	</div>

	<footer class="border-t border-gray-200 dark:border-gray-700 pt-8 mt-12">
		<a
			href="/blog"
			class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
		>
			<span aria-hidden="true">←</span>
			Back to Blog
		</a>
	</footer>
</article>
