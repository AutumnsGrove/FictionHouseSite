<!-- HeroSection.svelte -->
<!-- Homepage hero section -->
<script lang="ts">
	interface Props {
		title?: string;
		tagline?: string;
	}

	let { title = 'Fiction House Publishing', tagline = 'Stories that feel like coming home.' }: Props = $props();
</script>

<section class="py-24 text-center bg-gradient-to-b from-primary/5 to-transparent dark:from-primary/10">
	<div class="max-w-3xl mx-auto px-4">
		<h1 class="text-5xl font-bold mb-4 text-gray-900 dark:text-white">
			{title}
		</h1>

		<p class="text-xl text-gray-600 dark:text-gray-300 mb-8">
			{tagline}
		</p>

		<a
			href="/books"
			class="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium"
		>
			Explore Our Books
			<span aria-hidden="true">→</span>
		</a>
	</div>
</section>
