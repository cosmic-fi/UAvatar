<script>
  import CodeBlock from '$lib/components/CodeBlock.svelte';

  const installCode = `npm install uavatar`;

  const usageCode = `import { generateAvatar } from 'uavatar';

// Basic usage
const svg = generateAvatar('Joe'); 

// With options
const customSvg = generateAvatar('Joe', {
  seed: 'custom-seed-123', // Use a different seed than the name
  shape: 'circle'          // 'square' (default) or 'circle'
});`;

  const reactCode = `import { generateAvatar } from 'uavatar';

function Avatar({ name }) {
  const svg = generateAvatar(name);
  return <div dangerouslySetInnerHTML={{ __html: svg }} />;
}`;

  const vueCode = `<script setup>
  import { generateAvatar } from 'uavatar';
  const props = defineProps(['name']);
<\/script>

<template>
  <div v-html="generateAvatar(props.name)" />
</template>`;

  const svelteCode = `<script>
  import { generateAvatar } from 'uavatar';
  export let name;
<\/script>

{@html generateAvatar(name)}`;
</script>

<svelte:head>
  <title>Documentation - µAvatar</title>
  <meta name="description" content="Complete documentation for the µAvatar API. Learn how to generate deterministic SVG avatars for your applications." />
  
  <meta property="og:title" content="Documentation - µAvatar" />
  <meta property="og:description" content="Complete documentation for the µAvatar API. Learn how to generate deterministic SVG avatars for your applications." />
  <meta property="og:url" content="https://uavatar.cosmicfi.dev/docs" />
</svelte:head>

<div class="docs-container">
  <h1>Documentation</h1>
  
  <section>
    <h2>Getting Started</h2>
    <p>µAvatar is a lightweight, zero-dependency library for generating deterministic avatars. It works in any JavaScript environment, including Node.js, browsers, and edge workers.</p>
    
    <h3>Installation</h3>
    <CodeBlock code={installCode} />
  </section>

  <section>
    <h2>Basic Usage</h2>
    <p>The library exports a single function <code>generateAvatar</code> that takes a seed string (like a username or email) and returns an SVG string.</p>
    
    <h3>Node.js / Vanilla JS</h3>
    <CodeBlock code={usageCode} />
  </section>

  <section>
    <h2>Framework Integration</h2>
    <p>Since µAvatar returns a raw SVG string, you can easily inject it into any frontend framework.</p>

    <h3>React</h3>
    <p>Use <code>dangerouslySetInnerHTML</code> to render the SVG string.</p>
    <CodeBlock code={reactCode} />

    <h3>Vue 3</h3>
    <p>Use the <code>v-html</code> directive.</p>
    <CodeBlock code={vueCode} />

    <h3>Svelte</h3>
    <p>Use the <code>@html</code> tag.</p>
    <CodeBlock code={svelteCode} />
  </section>

  <section>
    <h2>API Reference</h2>
    <h3><code>generateAvatar(text, options?)</code></h3>
    <p>Generates a deterministic SVG avatar based on the input text.</p>
    <ul>
      <li><strong>text</strong> (string): The input text (name, email, etc.) used to generate the avatar.</li>
      <li>
        <strong>options</strong> (object): Optional configuration.
        <ul>
          <li><strong>seed</strong> (string): Custom seed for the random number generator. Defaults to <code>text</code>.</li>
          <li><strong>shape</strong> ('square' | 'circle'): The shape of the avatar. Defaults to <code>'square'</code>.</li>
        </ul>
      </li>
      <li><strong>Returns</strong> (string): A complete <code>&lt;svg&gt;</code> string ready to be rendered.</li>
    </ul>
  </section>

  <section>
    <h2>HTTP API</h2>
    <p>You can also generate avatars directly via our HTTP API without installing any package.</p>
    
    <h3>Endpoint</h3>
    <CodeBlock code="GET https://uavatar.cosmicfi.dev/v1/{name}" />

    <h3>Parameters</h3>
    <ul>
      <li><strong>name</strong> (path): The text/name to generate the avatar for.</li>
      <li><strong>seed</strong> (query): Optional. Custom seed for randomization.</li>
      <li><strong>shape</strong> (query): Optional. <code>square</code> (default) or <code>circle</code>.</li>
    </ul>

    <h3>Example</h3>
    <CodeBlock code="<img src='https://uavatar.cosmicfi.dev/v1/Joe?shape=circle' alt='Avatar' />" />
  </section>

  <section>
    <h2>Contributing</h2>
    <p>We welcome contributions! Please check out our <a href="https://github.com/cosmic-fi/uavatar" target="_blank" rel="noopener noreferrer">GitHub repository</a> to report issues, suggest features, or submit pull requests.</p>
  </section>
</div>

<style>
  .docs-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 4rem 2rem;
  }

  @media (max-width: 600px) {
    .docs-container {
      padding: 2rem 1rem;
    }
  }

  h1 {
    font-size: 3rem;
    margin-bottom: 2rem;
    background: linear-gradient(to right, #ff3e00, #ff8c00);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 600px) {
    h1 {
      font-size: 2.5rem;
    }
  }

  h2 {
    font-size: 2rem;
    margin-top: 3rem;
    margin-bottom: 1rem;
    color: var(--text-color);
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 0.5rem;
  }

  h3 {
    font-size: 1.5rem;
    margin-top: 2rem;
    margin-bottom: 1rem;
    color: var(--text-color);
  }

  p, li {
    font-size: 1.1rem;
    color: var(--text-muted);
    line-height: 1.6;
    margin-bottom: 1rem;
  }

  a {
    color: #ff3e00;
    text-decoration: none;
  }
  
  a:hover {
    text-decoration: underline;
  }

  code {
    font-family: 'Fira Code', monospace;
    color: #006dc7;
  }
</style>
