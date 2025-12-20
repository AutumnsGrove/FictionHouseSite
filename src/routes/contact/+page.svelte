<!-- Contact page -->
<script lang="ts">
	import ContactForm from '$lib/components/ContactForm.svelte';
</script>

<svelte:head>
	<title>Contact | Fiction House Publishing</title>
	<meta name="description" content="Get in touch with Fiction House Publishing. We'd love to hear from you." />
</svelte:head>

<div class="max-w-2xl mx-auto px-4 py-12">
	<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
		Get in Touch
	</h1>
	<p class="text-lg text-gray-600 dark:text-gray-400 mb-8">
		We'd love to hear from you. Whether you have a question about our books or a story to share, drop us a line.
	</p>

	<div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 md:p-8 mb-8">
		<ContactForm />
	</div>

	<div class="border-t border-gray-200 dark:border-gray-700 pt-8">
		<h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
			Or email us directly
		</h2>
		<p class="text-gray-600 dark:text-gray-400">
			<a
				href="mailto:contact@fictionhouse.com"
				class="text-primary hover:text-primary/80 transition-colors"
			>
				contact@fictionhouse.com
			</a>
		</p>
	</div>
</div>
