<!-- ContactForm.svelte -->
<!-- Contact form with email send functionality -->
<script lang="ts">
	let name = $state('');
	let email = $state('');
	let message = $state('');
	let status = $state<'idle' | 'sending' | 'success' | 'error'>('idle');
	let errorMessage = $state('');

	async function handleSubmit(e: Event) {
		e.preventDefault();
		status = 'sending';
		errorMessage = '';

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, message })
			});

			const data: { success?: boolean; error?: string } = await response.json();

			if (!response.ok) {
				throw new Error(data.error || 'Failed to send message');
			}

			status = 'success';
			name = '';
			email = '';
			message = '';
		} catch (err) {
			status = 'error';
			errorMessage = err instanceof Error ? err.message : 'Something went wrong';
		}
	}
</script>

<form onsubmit={handleSubmit} class="space-y-6">
	<div>
		<label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
			Your Name
		</label>
		<input
			type="text"
			id="name"
			bind:value={name}
			required
			class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white transition-colors"
			placeholder="Jane Doe"
		/>
	</div>

	<div>
		<label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
			Email Address
		</label>
		<input
			type="email"
			id="email"
			bind:value={email}
			required
			class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white transition-colors"
			placeholder="jane@example.com"
		/>
	</div>

	<div>
		<label for="message" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
			Your Message
		</label>
		<textarea
			id="message"
			bind:value={message}
			required
			rows={5}
			class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white transition-colors resize-none"
			placeholder="Tell us what's on your mind..."
		></textarea>
	</div>

	{#if status === 'error'}
		<div class="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm">
			{errorMessage}
		</div>
	{/if}

	{#if status === 'success'}
		<div class="p-4 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg text-sm">
			Thanks for reaching out! We'll get back to you soon.
		</div>
	{/if}

	<button
		type="submit"
		disabled={status === 'sending'}
		class="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
	>
		{#if status === 'sending'}
			Sending...
		{:else}
			Send Message
		{/if}
	</button>
</form>
