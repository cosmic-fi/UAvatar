<script>
  import { theme } from '$lib/stores/theme';
</script>

<footer>
  <div class="container">
    <div class="col">
      <div class="brand">
        <img src="{$theme === 'dark' ? './logo-light.svg' : './logo-dark.svg'}" alt="UAvatar Logo" class="logo-img">
      </div>
      <p>Deterministic, modern avatars for everyone.</p>
      <p class="copyright">&copy; {new Date().getFullYear()} CosmicFi. All rights reserved.</p>
    </div>
    
    <div class="col">
      <h3>Product</h3>
      <a href="/">Home</a>
      <a href="/docs">Documentation</a>
      <a href="https://www.npmjs.com/package/uavatar" target="_blank" rel="noopener noreferrer">NPM Package</a>
    </div>

    <div class="col">
      <h3>Resources</h3>
      <a href="https://github.com/cosmic-fi/uavatar" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://github.com/cosmic-fi/uavatar/issues" target="_blank" rel="noopener noreferrer">Report an Issue</a>
      <a href="/docs">API Reference</a>
    </div>

    <div class="col">
      <h3>Legal</h3>
      <a href="/terms">Terms of Use</a>
      <a href="/privacy">Privacy Policy</a>
    </div>
  </div>
</footer>

<style>
  footer {
    background: var(--bg-color);
    border-top: 1px solid var(--border-color);
    margin-top: auto;
    transition: background-color 0.3s, border-color 0.3s;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 4rem 2rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 3rem;
  }

  @media (max-width: 600px) {
    .container {
      padding: 2rem 1rem;
      gap: 2rem;
    }
  }

  .col {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .brand {
    font-weight: bold;
    color: var(--text-color);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .logo-img {
    height: 32px;
    width: auto;
  }

  h3 {
    color: var(--text-color);
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }

  p {
    color: var(--text-muted);
    line-height: 1.6;
    margin: 0;
  }

  .copyright {
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-top: auto;
  }

  a {
    color: var(--text-muted);
    text-decoration: none;
    transition: color 0.2s;
  }

  a:hover {
    color: #ff3e00;
  }
</style>
