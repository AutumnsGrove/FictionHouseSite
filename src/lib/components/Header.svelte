<script lang="ts">
  import { page } from '$app/stores';
  import ThemeToggle from './ThemeToggle.svelte';

  const navItems = [
    { href: '/books', label: 'Books' },
    { href: '/blog', label: 'Blog' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  // Mobile menu state
  let mobileMenuOpen = $state(false);

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
  }
</script>

<header class="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 transition-colors duration-200">
  <nav class="container-wide section-padding">
    <div class="flex items-center justify-between">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2 group" onclick={closeMobileMenu}>
        <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <span class="text-white font-bold text-lg">FH</span>
        </div>
        <div class="flex flex-col">
          <span class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
            Fiction House
          </span>
          <span class="text-xs text-gray-500 dark:text-gray-400 -mt-1">
            Publishing
          </span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center gap-8">
        {#each navItems as item}
          <a
            href={item.href}
            class="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary-300 transition-colors font-medium"
            class:text-primary={$page.url.pathname.startsWith(item.href)}
            class:font-semibold={$page.url.pathname.startsWith(item.href)}
            onclick={closeMobileMenu}
          >
            {item.label}
          </a>
        {/each}

        <div class="w-px h-6 bg-gray-300 dark:bg-gray-700 mx-2"></div>

        <ThemeToggle />
      </div>

      <!-- Mobile menu button -->
      <div class="flex items-center gap-4 md:hidden">
        <ThemeToggle />
        <button
          type="button"
          class="p-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary-300"
          onclick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {#if mobileMenuOpen}
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          {:else}
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          {/if}
        </button>
      </div>
    </div>

    <!-- Mobile Navigation -->
    {#if mobileMenuOpen}
      <div class="md:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-800 pt-4 animate-fade-in">
        <div class="flex flex-col gap-4">
          {#each navItems as item}
            <a
              href={item.href}
              class="py-2 px-4 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium"
              class:text-primary={$page.url.pathname.startsWith(item.href)}
              class:bg-gray-100={$page.url.pathname.startsWith(item.href)}
              class:dark:bg-gray-800={$page.url.pathname.startsWith(item.href)}
              onclick={closeMobileMenu}
            >
              {item.label}
            </a>
          {/each}
        </div>
      </div>
    {/if}
  </nav>
</header>

<style>
  /* Smooth transitions for mobile menu */
  .animate-fade-in {
    animation: fadeIn 0.2s ease-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>