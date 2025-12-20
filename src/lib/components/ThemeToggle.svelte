<script lang="ts">
  import { onMount } from 'svelte';

  // Theme state
  type Theme = 'light' | 'dark';
  let theme = $state<Theme>('light');
  let mounted = $state(false);

  // Initialize theme from localStorage or system preference
  onMount(() => {
    mounted = true;
    
    // Check localStorage first
    const stored = localStorage.getItem('theme') as Theme | null;
    if (stored === 'light' || stored === 'dark') {
      theme = stored;
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      theme = prefersDark ? 'dark' : 'light';
    }
    
    // Apply theme to document
    applyTheme(theme);
    
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) {
        theme = e.matches ? 'dark' : 'light';
        applyTheme(theme);
      }
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  });

  // Apply theme class to document
  function applyTheme(newTheme: Theme) {
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  // Toggle theme
  function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    applyTheme(theme);
  }

  // Get accessible label
  const label = $derived(theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
</script>

<button
  type="button"
  onclick={toggleTheme}
  class="relative p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-gray-900"
  aria-label={label}
  title={label}
>
  <div class="relative w-6 h-6">
    <!-- Sun icon (light mode) -->
    <svg
      class="absolute inset-0 w-6 h-6 transition-all duration-300"
      class:opacity-0={theme === 'dark'}
      class:rotate-0={theme === 'light'}
      class:rotate-90={theme === 'dark'}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>

    <!-- Moon icon (dark mode) -->
    <svg
      class="absolute inset-0 w-6 h-6 transition-all duration-300"
      class:opacity-0={theme === 'light'}
      class:rotate-0={theme === 'dark'}
      class:-rotate-90={theme === 'light'}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      />
    </svg>
  </div>

  <!-- Loading state -->
  {#if !mounted}
    <span class="sr-only">Loading theme...</span>
  {/if}
</button>

<style>
  /* Smooth transitions */
  button {
    transition: background-color 0.3s ease, transform 0.2s ease;
  }

  button:hover {
    transform: scale(1.05);
  }

  button:active {
    transform: scale(0.95);
  }

  /* Icon animations */
  svg {
    transition: opacity 0.3s ease, transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }
</style>