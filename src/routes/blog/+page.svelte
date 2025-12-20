<!-- Blog listing page -->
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
	<title>Blog | Fiction House Publishing</title>
	<meta name="description" content="Updates, author insights, and publishing news from Fiction House Publishing." />
</svelte:head>

<div class="max-w-3xl mx-auto px-4 py-12">
	<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
		Blog
	</h1>
	<p class="text-lg text-gray-600 dark:text-gray-400 mb-8">
		Updates, author insights, and publishing news.
	</p>

	{#if data.posts.length === 0}
		<div class="text-center py-12 text-gray-500 dark:text-gray-400">
			<p>No posts yet. Check back soon!</p>
		</div>
	{:else}
		<div class="space-y-8">
			{#each data.posts as post (post.id)}
				<article class="border-b border-gray-200 dark:border-gray-700 pb-8 last:border-0">
					<a href="/blog/{post.slug}" class="group block">
						<h2 class="text-2xl font-semibold text-gray-900 dark:text-white group-hover:text-primary transition-colors mb-2">
							{post.title}
						</h2>
						{#if post.published_at}
							<time
								datetime={new Date(post.published_at).toISOString()}
								class="text-sm text-gray-500 dark:text-gray-400 block mb-3"
							>
								{formatDate(post.published_at)}
							</time>
						{/if}
						{#if post.description}
							<p class="text-gray-600 dark:text-gray-400 leading-relaxed">
								{post.description}
							</p>
						{/if}
						<span class="inline-flex items-center gap-1 text-primary text-sm font-medium mt-3 group-hover:gap-2 transition-all">
							Read more
							<span aria-hidden="true">→</span>
						</span>
					</a>
				</article>
			{/each}
		</div>
	{/if}
</div>
