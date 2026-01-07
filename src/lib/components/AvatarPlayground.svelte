<script>
  import AvatarDisplay from '$lib/components/AvatarDisplay.svelte';
  
  let name = 'Cosmic';
  let seed = '';
  let shape = 'square';
  
  $: params = (() => {
    const p = new URLSearchParams();
    if (seed) p.append('seed', seed);
    if (shape && shape !== 'square') p.append('shape', shape);
    const q = p.toString();
    return q ? `?${q}` : '';
  })();
</script>

<section class="playground-section">
  <div class="container">
    <h2>Try it out</h2>
    
    <div class="playground-grid">
      <div class="controls card">
        <h3>Configuration</h3>
        
        <div class="control-group">
          <label for="name-input">Name</label>
          <input 
            id="name-input" 
            type="text" 
            bind:value={name} 
            placeholder="e.g. Alice" 
          />
          <p class="help">The text displayed on the avatar.</p>
        </div>

        <div class="control-group">
          <label for="seed-input">Seed (Optional)</label>
          <input 
            id="seed-input" 
            type="text" 
            bind:value={seed} 
            placeholder="Defaults to Name" 
          />
          <p class="help">Different seed = different colors/shapes.</p>
        </div>

        <div class="control-group">
          <label>Shape</label>
          <div class="shape-options">
            <button 
              class:active={shape === 'square'} 
              on:click={() => shape = 'square'}
            >
              Square
            </button>
            <button 
              class:active={shape === 'circle'} 
              on:click={() => shape = 'circle'}
            >
              Circle
            </button>
          </div>
        </div>
      </div>

      <div class="preview-area card">
        <div class="canvas-wrapper">
          <AvatarDisplay {name} {seed} {shape} size={250} />
        </div>
        <div class="url-display">
          <span class="method">GET</span>
          <code class="path">/v1/{encodeURIComponent(name || 'placeholder')}{params}</code>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .playground-section {
    padding: 4rem 2rem;
    background: var(--bg-color);
    border-bottom: 1px solid var(--border-color);
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
  }

  h2 {
    font-size: 2.5rem;
    margin-bottom: 3rem;
    color: var(--text-color);
    text-align: center;
  }

  .playground-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    align-items: start;
  }

  @media (max-width: 800px) {
    .playground-grid {
      grid-template-columns: 1fr;
    }
    
    .playground-section {
      padding: 3rem 1rem;
    }
    
    .card {
      padding: 1.5rem;
    }
  }

  .card {
    background: var(--surface-color);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 2rem;
  }

  /* Controls */
  .controls h3 {
    margin-top: 0;
    margin-bottom: 1.5rem;
    color: var(--text-color);
  }

  .control-group {
    margin-bottom: 1.5rem;
  }

  .control-group label {
    display: block;
    font-weight: 500;
    margin-bottom: 0.5rem;
    color: var(--text-color);
  }

  .control-group input {
    width: 100%;
    padding: 0.8rem 1rem;
    border-radius: 8px;
    border: 1px solid var(--border-color);
    background: var(--bg-color);
    color: var(--text-color);
    font-size: 1rem;
    transition: border-color 0.2s;
  }

  .control-group input:focus {
    outline: none;
    border-color: #ff3e00;
  }

  .help {
    font-size: 0.85rem;
    color: var(--text-muted);
    margin-top: 0.4rem;
    margin-bottom: 0;
  }

  .shape-options {
    display: flex;
    gap: 0.5rem;
  }

  .shape-options button {
    flex: 1;
    padding: 0.6rem;
    border: 1px solid var(--border-color);
    background: var(--bg-color);
    color: var(--text-muted);
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.2s;
  }

  .shape-options button.active {
    background: #ff3e00;
    color: white;
    border-color: #ff3e00;
  }

  /* Preview */
  .preview-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    min-height: 400px;
    justify-content: center;
    background: repeating-linear-gradient(
      45deg,
      var(--bg-color),
      var(--bg-color) 10px,
      var(--surface-color) 10px,
      var(--surface-color) 20px
    );
  }

  .canvas-wrapper {
    background: var(--bg-color); /* Checkboard background usually better for transparency but solid bg ok */
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  }

  .url-display {
    background: #111;
    padding: 0.8rem 1.2rem;
    border-radius: 8px;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    max-width: 100%;
    overflow-x: auto;
    border: 1px solid #333;
    /* Ensure it doesn't break layout */
    width: 100%; 
    box-sizing: border-box;
  }

  .method {
    background: #ff3e00;
    color: white;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: bold;
    flex-shrink: 0; /* Prevent method badge from shrinking */
  }

  .path {
    font-family: 'Fira Code', monospace;
    color: #e0e0e0;
    font-size: 0.9rem;
  }
</style>
