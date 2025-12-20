<script lang="ts">
  import '../app.css';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import { onMount } from 'svelte';

  // Handle initial theme setup to prevent flash
  onMount(() => {
    // Check if theme is already set in localStorage
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      // Use system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.documentElement.classList.add('dark');
      }
    }
  });
</script>

<div class="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
  <Header />
  
  <main class="flex-grow">
    <slot />
  </main>
  
  <Footer />
</div>

<!-- Global loading indicator -->
<svelte:head>
  <style>
    /* Prevent flash of unstyled content */
    :root {
      color-scheme: light dark;
    }
    
    /* Smooth transitions */
    * {
      transition: background-color 0.2s ease, border-color 0.2s ease;
    }
    
    /* Focus styles */
    :focus-visible {
      outline: 2px solid hsl(142, 43%, 35%);
      outline-offset: 2px;
    }
    
    /* Selection color */
    ::selection {
      background-color: hsl(142, 43%, 80%);
      color: hsl(142, 43%, 20%);
    }
    
    .dark ::selection {
      background-color: hsl(142, 43%, 30%);
      color: hsl(142, 43%, 90%);
    }
  </style>
</svelte:head>