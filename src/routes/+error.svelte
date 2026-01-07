<script>
  import { page } from '$app/stores';
</script>

<svelte:head>
  <title>404 - Page Not Found</title>
</svelte:head>

<div class="error-page">
  <div class="container">
    <div class="error-code">404</div>
    <h1>Page Not Found</h1>
    <p>Sorry, we couldn't find the page you're looking for.</p>
    <p class="path">{$page.url.pathname}</p>
    
    <a href="/" class="btn">Go Home</a>
  </div>
</div>

<style>
  .error-page {
    min-height: 80vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2rem;
  }

  .container {
    max-width: 600px;
  }

  .error-code {
    font-size: 8rem;
    font-weight: 900;
    line-height: 1;
    background: linear-gradient(to bottom right, #ff3e00, #ff8c00);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1rem;
    opacity: 0.2;
  }

  h1 {
    font-size: 2.5rem;
    color: var(--text-color);
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.2rem;
    color: var(--text-muted);
    margin-bottom: 1rem;
  }

  .path {
    font-family: 'Fira Code', monospace;
    color: #ff3e00;
    background: var(--surface-color);
    padding: 0.5rem 1rem;
    border-radius: 6px;
    display: inline-block;
    margin-bottom: 2rem;
    font-size: 1rem;
  }

  .btn {
    display: inline-block;
    padding: 0.8rem 2rem;
    background: var(--text-color);
    color: var(--bg-color);
    border-radius: 50px;
    text-decoration: none;
    font-weight: 600;
    transition: transform 0.2s;
  }

  .btn:hover {
    transform: translateY(-2px);
  }
</style>
