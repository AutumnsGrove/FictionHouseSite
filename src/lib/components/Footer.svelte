<script lang="ts">
  import ThemeToggle from './ThemeToggle.svelte';

  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { href: '/', label: 'Home' },
    { href: '/books', label: 'Books' },
    { href: '/blog', label: 'Blog' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  const legalLinks = [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/accessibility', label: 'Accessibility' },
  ];

  const socialLinks = [
    { platform: 'Twitter', href: 'https://twitter.com/fictionhouse', icon: 'twitter' },
    { platform: 'Instagram', href: 'https://instagram.com/fictionhouse', icon: 'instagram' },
    { platform: 'Goodreads', href: 'https://goodreads.com/fictionhouse', icon: 'book' },
    { platform: 'Newsletter', href: '/newsletter', icon: 'mail' },
  ];

  function getIcon(icon: string) {
    switch (icon) {
      case 'twitter':
        return 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z';
      case 'instagram':
        return 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z';
      case 'book':
        return 'M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z';
      case 'mail':
        return 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm8 6.5l8-5v10l-8-5zm0 2.5l8 5H4l8-5z';
      default:
        return '';
    }
  }
</script>

<footer class="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-200">
  <div class="container-wide section-padding">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
      <!-- Brand & Description -->
      <div class="md:col-span-2">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span class="text-white font-bold text-xl">FH</span>
          </div>
          <div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white">Fiction House Publishing</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Stories that feel like coming home.</p>
          </div>
        </div>
        <p class="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
          A boutique publishing house dedicated to literary fiction and cozy mysteries. 
          We believe in the power of stories to connect, comfort, and inspire.
        </p>
        <div class="flex items-center gap-4">
          <ThemeToggle />
          <span class="text-sm text-gray-500 dark:text-gray-400">Toggle theme</span>
        </div>
      </div>

      <!-- Quick Links -->
      <div>
        <h4 class="font-serif font-bold text-lg text-gray-900 dark:text-white mb-4">Quick Links</h4>
        <ul class="space-y-2">
          {#each footerLinks as link}
            <li>
              <a 
                href={link.href} 
                class="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-300 transition-colors"
              >
                {link.label}
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Connect -->
      <div>
        <h4 class="font-serif font-bold text-lg text-gray-900 dark:text-white mb-4">Connect</h4>
        <ul class="space-y-2">
          {#each socialLinks as social}
            <li>
              <a 
                href={social.href} 
                class="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-300 transition-colors group"
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d={getIcon(social.icon)} />
                </svg>
                <span>{social.platform}</span>
                {#if social.href.startsWith('http')}
                  <svg class="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                {/if}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>

    <!-- Divider -->
    <div class="my-8 border-t border-gray-300 dark:border-gray-700"></div>

    <!-- Bottom Bar -->
    <div class="flex flex-col md:flex-row justify-between items-center gap-4">
      <div class="text-gray-600 dark:text-gray-400 text-sm">
        <p>© {currentYear} Fiction House Publishing. All rights reserved.</p>
        <p class="mt-1">contact@fictionhouse.com</p>
      </div>

      <div class="flex items-center gap-6">
        {#each legalLinks as link}
          <a 
            href={link.href} 
            class="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
          >
            {link.label}
          </a>
        {/each}
      </div>
    </div>

    <!-- Attribution -->
    <div class="mt-8 pt-6 border-t border-gray-300 dark:border-gray-700 text-center">
      <p class="text-xs text-gray-500 dark:text-gray-400">
        Built with ❤️ using <a href="https://kit.svelte.dev" class="underline hover:text-primary">SvelteKit</a> 
        and <a href="https://grove.place" class="underline hover:text-primary">GroveEngine</a>. 
        Hosted on <a href="https://pages.cloudflare.com" class="underline hover:text-primary">Cloudflare Pages</a>.
      </p>
    </div>
  </div>
</footer>

<style>
  /* Smooth hover transitions */
  a {
    transition: color 0.2s ease;
  }
</style>