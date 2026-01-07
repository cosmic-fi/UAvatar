<script>
// @ts-nocheck

  import Navbar from '$lib/components/Navbar.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import { toast } from '$lib/stores/toast';
  import { theme } from '$lib/stores/theme';
  import { onMount } from 'svelte';

  onMount(() => {
    theme.init();
  });
</script>

<svelte:head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#111" />
  
  <link rel="icon" type="image/svg+xml" href="/logo-bg-transparent.svg" media="(prefers-color-scheme: dark)" />
  <link rel="icon" type="image/svg+xml" href="/logo-dark.svg" media="(prefers-color-scheme: light)" />
  
  <meta property="og:site_name" content="UAvatar" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@cosmic_fi" />
</svelte:head>

<div class="app">
  <Navbar />

  <main>
    <slot />
  </main>

  <Footer />
</div>

{#if $toast.visible}
  <div class="toast">
    {$toast.message}
  </div>
{/if}

<style>
  :global(:root) {
    --bg-color: #111;
    --text-color: #eee;
    --text-muted: #888;
    --border-color: #333;
    --surface-color: #1a1a1a;
    --primary-color: #ff3e00;
    --nav-bg: rgba(17, 17, 17, 0.8);
    --toast-bg: #333;
    --hero-gradient-start: #222;
    --hero-gradient-end: #111;
  }

  :global([data-theme="light"]) {
    --bg-color: #f9f9f9;
    --text-color: #333;
    --text-muted: #666;
    --border-color: #ddd;
    --surface-color: #fff;
    --primary-color: #ff3e00;
    --nav-bg: rgba(255, 255, 255, 0.8);
    --toast-bg: #333;
    --hero-gradient-start: #f0f0f0;
    --hero-gradient-end: #f9f9f9;
  }

  :global(body) {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background-color: var(--bg-color);
    color: var(--text-color);
    margin: 0;
    min-height: 100vh;
    transition: background-color 0.3s, color 0.3s;
  }
  
  :global(*) {
    box-sizing: border-box;
  }

  .app {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  main {
    flex: 1;
    padding: 0;
  }

  .toast {
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    background: var(--toast-bg);
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 50px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    animation: fadeUp 0.3s ease-out;
    border: 1px solid #444;
    z-index: 1000;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translate(-50%, 1rem); }
    to { opacity: 1; transform: translate(-50%, 0); }
  }
</style>
