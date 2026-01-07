<svelte:head>
  <title>Terms of Use - UAvatar</title>
  <meta name="description" content="Terms of use for the UAvatar API." />
</svelte:head>

<div class="page-wrapper">
  <div class="header">
    <div class="container">
      <h1>Terms of Use</h1>
      <p class="subtitle">Effective Date: {new Date().toLocaleDateString()}</p>
    </div>
  </div>

  <div class="container content-grid">
    <aside class="sidebar">
      <nav>
        <h3>Contents</h3>
        <a href="#acceptance">1. Acceptance</a>
        <a href="#description">2. Description</a>
        <a href="#usage">3. Usage & License</a>
        <a href="#disclaimer">4. Disclaimer</a>
        <a href="#changes">5. Changes</a>
      </nav>
    </aside>

    <main class="card">
      <section id="acceptance">
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing or using the UAvatar API ("Service"), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use the Service.</p>
      </section>

      <section id="description">
        <h2>2. Description of Service</h2>
        <p>UAvatar provides a deterministic avatar generation API. The Service is provided "as is" and "as available" without any warranties, express or implied.</p>
      </section>

      <section id="usage">
        <h2>3. Usage & License</h2>
        <p>UAvatar is open-source software licensed under the MIT License. You are free to use, modify, and distribute the software in accordance with the license terms.</p>
        <ul>
          <li>You may use the API for personal and commercial projects.</li>
          <li>You may not use the Service for any illegal or unauthorized purpose.</li>
          <li>You may not attempt to overwhelm or disrupt the Service (e.g., DDoS attacks).</li>
        </ul>
      </section>

      <section id="disclaimer">
        <h2>4. Disclaimer of Warranty</h2>
        <p>THE SERVICE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.</p>
      </section>

      <section id="changes">
        <h2>5. Changes to Terms</h2>
        <p>We reserve the right to modify these terms at any time. Your continued use of the Service following any changes signifies your acceptance of the new terms.</p>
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
</style>
