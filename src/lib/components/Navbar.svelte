<script>
  import { theme } from '$lib/stores/theme';
</script>

<nav>
  <div class="container">
    <a href="/" class="brand">
      <img src="{$theme === 'dark' ? './logo-light.svg' : './logo-dark.svg'}" alt="UAvatar Logo" class="logo-img">
    </a>
    <div class="links">
      <a href="/docs">Docs</a>
      <a href="https://github.com/cosmic-fi/uavatar" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://buymeacoffee.com/cosmic_fi" target="_blank" rel="noopener noreferrer" class="donate-btn">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
        <span>Donate</span>
      </a>
      <button class="theme-toggle" on:click={theme.toggle} title="Toggle Theme">
        {#if $theme === 'dark'}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
        {:else}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
        {/if}
      </button>
    </div>
  </div>
</nav>

<style>
  nav {
    border-bottom: 1px solid var(--border-color);
    background: var(--nav-bg);
    backdrop-filter: blur(10px);
    position: sticky;
    top: 0;
    z-index: 100;
    transition: background-color 0.3s, border-color 0.3s;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo-img {
    height: 32px;
    width: auto;
    transition: transform 0.2s;
  }

  @media (max-width: 600px) {
    .logo-img {
      height: 24px; /* Responsive logo size */
    }
    
    .container {
      padding: 1rem;
    }
  }

  .brand {
    font-size: 1.5rem;
    font-weight: bold;
    color: var(--text-color);
    text-decoration: none;
    display: flex;
    align-items: center;
  }

  img {
    width: 100px;
  }

  .links {
    display: flex;
    gap: 1.5rem;
    align-items: center;
  }

  @media (max-width: 600px) {
    .links {
      gap: 1rem;
    }
  }

  a {
    color: var(--text-muted);
    text-decoration: none;
    transition: color 0.2s;
    font-weight: 500;
  }

  a:not(.donate-btn):hover {
    color: var(--text-color);
  }

  .donate-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: #ffdd00;
    color: #000 !important;
    padding: 0.4rem 0.8rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 600;
    transition: transform 0.2s;
  }

  .donate-btn:hover {
    transform: translateY(-2px);
  }

  .theme-toggle {
    background: none;
    border: none;
    color: var(--text-color);
    cursor: pointer;
    padding: 0.4rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s, background-color 0.2s;
  }

  .theme-toggle:hover {
    color: var(--text-color);
    background-color: var(--surface-color);
  }

  @media (max-width: 600px) {
    .donate-btn span {
      display: none;
    }
    .donate-btn {
      padding: 0.4rem;
      border-radius: 50%;
    }
  }
</style>
