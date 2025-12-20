<!-- Homepage -->
<script lang="ts">
	import HeroSection from '$lib/components/HeroSection.svelte';
	import FeaturedBooks from '$lib/components/FeaturedBooks.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Fiction House Publishing</title>
	<meta name="description" content="Fiction House Publishing - Stories that feel like coming home. Discover our collection of literary fiction and cozy mysteries." />
</svelte:head>

<HeroSection />

<FeaturedBooks books={data.featuredBooks} />

<!-- Recent Blog Posts -->
{#if data.recentPosts.length > 0}
	<section class="py-16 px-4 bg-gray-50 dark:bg-gray-900/50">
		<div class="max-w-6xl mx-auto">
			<h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">
				From the Blog
			</h2>

			<div class="space-y-4 mb-8">
				{#each data.recentPosts as post (post.id)}
					<a
						href="/blog/{post.slug}"
						class="block p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow"
					>
						<div class="flex justify-between items-start gap-4">
							<div>
								<h3 class="font-semibold text-gray-900 dark:text-white hover:text-primary transition-colors">
									{post.title}
								</h3>
								{#if post.description}
									<p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
										{post.description}
									</p>
								{/if}
							</div>
							{#if post.published_at}
								<time
									datetime={new Date(post.published_at).toISOString()}
									class="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap"
								>
									{new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
								</time>
							{/if}
						</div>
					</a>
				{/each}
			</div>

			<div class="text-center">
				<a
					href="/blog"
					class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
				>
					Read More
					<span aria-hidden="true">→</span>
				</a>
			</div>
		</div>
	</section>
{/if}
