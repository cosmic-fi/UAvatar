<svelte:head>
  <title>Privacy Policy - UAvatar</title>
  <meta name="description" content="Privacy policy for the UAvatar API. We prioritize your privacy with zero tracking." />
</svelte:head>

<div class="page-wrapper">
  <div class="header">
    <div class="container">
      <h1>Privacy Policy</h1>
      <p class="subtitle">Effective Date: {new Date().toLocaleDateString()}</p>
    </div>
  </div>

  <div class="container content-grid">
    <aside class="sidebar">
      <nav>
        <h3>Contents</h3>
        <a href="#no-tracking">1. No Tracking</a>
        <a href="#data">2. Data Collection</a>
        <a href="#third-party">3. Third-Party</a>
        <a href="#opensource">4. Open Source</a>
        <a href="#contact">5. Contact</a>
      </nav>
    </aside>

    <main class="card">
      <section id="no-tracking">
        <h2>1. No Tracking</h2>
        <p>We believe in privacy by default. UAvatar does not track you.</p>
        <ul>
          <li><strong>No Cookies:</strong> We do not set any cookies on your device.</li>
          <li><strong>No Analytics:</strong> We do not use Google Analytics or any third-party tracking scripts.</li>
          <li><strong>No Logs:</strong> We do not store logs of the names or inputs you send to the API.</li>
        </ul>
      </section>

      <section id="data">
        <h2>2. Data Collection</h2>
        <p>We do not collect, store, or share any personal information. The names you submit to generate avatars are processed transiently in memory to generate the SVG and are immediately discarded. They are never saved to a database.</p>
      </section>

      <section id="third-party">
        <h2>3. Third-Party Services</h2>
        <p>The Service is hosted on Vercel. Please refer to Vercel's privacy policy for information on how they handle underlying infrastructure logs (e.g., standard server access logs for security and performance).</p>
      </section>

      <section id="opensource">
        <h2>4. Open Source</h2>
        <p>UAvatar is open source. You can verify our "no tracking" claims by inspecting the source code on <a href="https://github.com/cosmic-fi/uavatar" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
      </section>

      <section id="contact">
        <h2>5. Contact</h2>
        <p>If you have any questions about this Privacy Policy, please open an issue on our GitHub repository.</p>
      </section>
    </main>
  </div>
</div>

<style>
  .page-wrapper {
    background: var(--bg-color);
    min-height: 100vh;
  }

  .header {
    background: var(--surface-color);
    border-bottom: 1px solid var(--border-color);
    padding: 4rem 0;
    text-align: center;
  }

  .container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  h1 {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    background: linear-gradient(to right, #ff3e00, #ff8c00);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .subtitle {
    color: var(--text-muted);
    font-size: 1.1rem;
  }

  .content-grid {
    display: grid;
    grid-template-columns: 250px 1fr;
    gap: 3rem;
    padding-top: 3rem;
    padding-bottom: 3rem;
    align-items: start;
  }

  @media (max-width: 800px) {
    .content-grid {
      grid-template-columns: 1fr;
    }
    
    .sidebar {
      display: none;
    }
  }

  .sidebar {
    position: sticky;
    top: 2rem;
  }

  .sidebar h3 {
    color: var(--text-color);
    font-size: 1.2rem;
    margin-bottom: 1rem;
    padding-left: 1rem;
    border-left: 3px solid #ff3e00;
  }

  .sidebar nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .sidebar a {
    color: var(--text-muted);
    text-decoration: none;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    transition: all 0.2s;
  }

  .sidebar a:hover {
    background: var(--surface-color);
    color: var(--text-color);
  }

  .card {
    background: var(--surface-color);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 3rem;
  }

  @media (max-width: 600px) {
    .card {
      padding: 1.5rem;
    }
  }

  section {
    margin-bottom: 3rem;
    scroll-margin-top: 2rem;
  }

  section:last-child {
    margin-bottom: 0;
  }

  h2 {
    font-size: 1.5rem;
    color: var(--text-color);
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--border-color);
  }

  p, li {
    font-size: 1.1rem;
    color: var(--text-muted);
    line-height: 1.7;
    margin-bottom: 1rem;
  }

  ul {
    list-style-type: disc;
    padding-left: 2rem;
    color: var(--text-muted);
  }

  a {
    color: #ff3e00;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
</style>
