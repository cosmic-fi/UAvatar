<script>
  import AvatarDisplay from '$lib/components/AvatarDisplay.svelte';
  import ParticleBackground from '$lib/components/ParticleBackground.svelte';
  import AvatarPlayground from '$lib/components/AvatarPlayground.svelte';
  
  const popularNames = [
    'Cosmic', 'Osydian', 'Apollo', 'Kora', 'Po', 
    'Morgan', 'Brave', 'Ralph', 'Avery', 'Sam',
    'John', 'Brian', 'Avalon', 'Jade', 'Alpha'
  ];

  const features = [
    {
      title: 'Deterministic',
      desc: 'The same name always generates the exact same avatar. No caching required.'
    },
    {
      title: 'Lightweight',
      desc: 'Generates pure SVG code. No external images, no heavy libraries, blazingly fast.'
    },
    {
      title: 'Universal',
      desc: 'Works in Node.js, the browser, and any framework (React, Vue, Svelte, etc.).'
    },
    {
      title: 'Beautiful',
      desc: 'Uses polished gradients, aesthetic color palettes, and subtle noise textures.'
    }
  ];

  const faqs = [
    {
      q: 'Is it free to use?',
      a: 'Yes, µAvatar is open source and free to use for personal and commercial projects.'
    },
    {
      q: 'Can I use it offline?',
      a: 'Absolutely. The logic is entirely self-contained and requires no internet connection.'
    },
    {
      q: 'How are colors chosen?',
      a: 'Colors are deterministically generated using a seeded random number generator based on HSL color space.'
    }
  ];
  const howItWorks = [
    {
      step: '01',
      title: 'Choose a Name',
      desc: 'Use a username, email, or any unique string (e.g., "Alice").'
    },
    {
      step: '02',
      title: 'Request the API',
      desc: 'Call our endpoint: https://uavatar.cosmicfi.dev/v1/Alice'
    },
    {
      step: '03',
      title: 'Get an Avatar',
      desc: 'Receive a beautiful, deterministic SVG image instantly.'
    }
  ];

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "µAvatar",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": "Generate beautiful, unique SVG avatars for your users instantly. No signup, no tracking, just names to images.",
    "url": "https://uavatar.cosmicfi.dev",
    "author": {
      "@type": "Organization",
      "name": "CosmicFi"
    }
  });
</script>

<svelte:head>
  <title>µAvatar - Deterministic Avatar API</title>
  <meta name="description" content="Generate beautiful, unique SVG avatars for your users instantly. No signup, no tracking, just names to images. Free and open source." />
  <meta name="keywords" content="avatar api, svg avatars, deterministic avatars, user profile images, developer tools, open source" />
  
  <meta property="og:title" content="µAvatar - Deterministic Avatar API" />
  <meta property="og:description" content="Generate beautiful, unique SVG avatars for your users instantly. No signup, no tracking, just names to images." />
  <meta property="og:image" content="https://uavatar.cosmicfi.dev/og-image.png" />
  <meta property="og:url" content="https://uavatar.cosmicfi.dev" />
  
  {@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<div class="hero">
  <ParticleBackground />
  <div class="hero-content">
    <h1>The Deterministic Avatar API</h1>
    <p>Generate beautiful, unique SVG avatars for your users instantly. No signup, no tracking, just names to images.</p>
    
    <div class="cta-buttons">
      <a href="/docs" class="btn btn-primary">Get Started</a>
      <a href="#playground" class="btn btn-secondary">Try it out</a>
    </div>

    <div class="code-snippet">
      <code>&lt;img src="https://uavatar.cosmicfi.dev/v1/<b>username</b>" /&gt;</code>
    </div>
  </div>
</div>

<div id="playground">
  <AvatarPlayground />
</div>

<section class="section how-section">
  <div class="container">
    <h2>How it Works</h2>
    <div class="steps-grid">
      {#each howItWorks as step}
        <div class="step-card">
          <div class="step-number">{step.step}</div>
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="section features-section">
  <div class="container">
    <h2>Why µAvatar?</h2>
    <div class="features-grid">
      {#each features as feature}
        <div class="feature-card">
          <h3>{feature.title}</h3>
          <p>{feature.desc}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="section gallery-section">
  <div class="container">
    <h2>Popular Avatars</h2>
    <div class="gallery">
      {#each popularNames as pname}
        <div class="gallery-item">
          <div class="label">{pname}</div>
          <AvatarDisplay name={pname} size={150} />
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="section faq-section">
  <div class="container">
    <h2>Frequently Asked Questions</h2>
    <div class="faq-grid">
      {#each faqs as faq}
        <div class="faq-item">
          <h3>{faq.q}</h3>
          <p>{faq.a}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative; /* For absolute positioning of particles */
    padding: 3rem 2rem 6rem;
    text-align: center;
    height: 100%;
    background: radial-gradient(circle at top, var(--hero-gradient-start), var(--hero-gradient-end));
    border-bottom: 1px solid var(--border-color);
    overflow: hidden; /* Prevent particles from overflowing */
  }
  
  @media (max-width: 600px) {
    .hero {
      padding: 4rem 1rem;
    }
  }

  .hero-content {
    position: relative; /* Ensure content sits above particles */
    z-index: 1;
    padding-block: 3rem;
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;
  }
  
  h1 {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    background: linear-gradient(to right, #ff3e00, #ff8c00);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 600px) {
    h1 {
      font-size: 3rem;
    }
  }

  p {
    font-size: 1.2rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
  }
  
  .code-snippet {
    background: var(--surface-color);
    padding: 1rem 1.5rem;
    border-radius: 8px;
    border: 1px solid var(--border-color);
    margin-bottom: 2rem;
    font-family: 'Fira Code', monospace;
    color: #006dc7;
    font-size: 1rem;
    max-width: 100%;
    overflow-x: auto;
  }

  .cta-buttons {
    display: flex;
    gap: 1rem;
    margin-bottom: 2.5rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .btn {
    display: inline-block;
    padding: 0.8rem 2rem;
    border-radius: 50px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.2s ease;
    font-size: 1.1rem;
    pointer-events: all;
  }

  .btn-primary {
    background: linear-gradient(to right, #ff3e00, #ff8c00);
    color: white;
    border: none;
    box-shadow: 0 4px 15px rgba(255, 62, 0, 0.3);
  }

  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 62, 0, 0.4);
  }

  .btn-secondary {
    background: var(--surface-color);
    color: var(--text-color);
    border: 1px solid var(--border-color);
  }

  .btn-secondary:hover {
    border-color: #ff3e00;
    color: #ff3e00;
    transform: translateY(-2px);
  }

  .code-snippet b {
    color: #ff3e00;
  }
  
  .section {
    padding: 5rem 2rem;
    border-bottom: 1px solid var(--border-color);
  }

  @media (max-width: 600px) {
    .section {
      padding: 3rem 1rem;
    }
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    text-align: center;
  }

  h2 {
    font-size: 2.5rem;
    margin-bottom: 3rem;
    color: var(--text-color);
  }

  @media (max-width: 600px) {
    h2 {
      font-size: 2rem;
      margin-bottom: 2rem;
    }
  }

  /* How it Works */
  .steps-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    text-align: left;
  }

  .step-card {
    position: relative;
    background: var(--surface-color);
    padding: 2rem;
    border-radius: 12px;
    border: 1px solid var(--border-color);
    overflow: hidden;
  }

  .step-number {
    position: absolute;
    top: -10px;
    right: -10px;
    font-size: 4rem;
    font-weight: 900;
    color: var(--border-color);
    opacity: 0.8;
    z-index: 0;
  }

  .step-card h3 {
    color: var(--text-color);
    margin-bottom: 0.5rem;
    position: relative;
    z-index: 1;
  }

  .step-card p {
    color: var(--text-muted);
    font-size: 1rem;
    margin: 0;
    position: relative;
    z-index: 1;
  }

  /* Features Grid */
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
  }

  .feature-card {
    background: var(--surface-color);
    padding: 2rem;
    border-radius: 12px;
    border: 1px solid var(--border-color);
    text-align: left;
    transition: transform 0.2s;
  }

  .feature-card:hover {
    transform: translateY(-5px);
    border-color: var(--text-muted);
  }

  .feature-card h3 {
    color: #ff3e00;
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  .feature-card p {
    color: var(--text-muted);
    margin: 0;
    font-size: 1rem;
  }

  /* Gallery Grid */
  .gallery {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 2rem;
    justify-items: center;
  }

  .gallery-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }

  .label {
    font-weight: 500;
    color: var(--text-muted);
  }

  /* FAQ Grid */
  .faq-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    text-align: left;
  }

  .faq-item {
    background: var(--surface-color);
    padding: 1.5rem;
    border-radius: 8px;
    border: 1px solid var(--border-color);
  }

  .faq-item h3 {
    color: var(--text-color);
    margin-bottom: 0.5rem;
    font-size: 1.2rem;
  }

  .faq-item p {
    color: var(--text-muted);
    margin: 0;
    font-size: 1rem;
  }
</style>
