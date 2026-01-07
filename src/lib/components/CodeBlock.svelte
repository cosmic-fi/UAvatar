<script>
  //@ts-nocheck
  import { showToast } from '$lib/stores/toast';

  export let code = '';
  export let lang = 'javascript';

  function highlight(codeStr) {
    // 1. Escape HTML special chars to prevent XSS
    const escaped = codeStr
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

    // 2. Wrap comments (// ...) in span with class
    // Matches // until end of line
    return escaped.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');
  }
  
  $: highlightedCode = highlight(code);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      showToast('Code copied!');
    } catch (err) {
      showToast('Failed to copy');
    }
  }
</script>

<div class="code-block">
  <button class="copy-btn" on:click={copyCode} title="Copy code">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
  </button>
  <pre><code>{@html highlightedCode}</code></pre>
</div>

<style>
  .code-block {
    position: relative;
    margin: 1rem 0;
  }

  pre {
    background: var(--surface-color);
    padding: 1rem;
    padding-right: 3rem; /* Space for button */
    border-radius: 8px;
    border: 1px solid var(--border-color);
    overflow-x: auto;
    margin: 0;
  }

  code {
    font-family: 'Fira Code', monospace;
    color: #2577bb;
    font-size: 0.95rem;
  }

  /* Adjust syntax highlighting for light mode if needed, 
     but keeping code dark usually looks good. 
     If we want light code block: */
  :global([data-theme="light"]) code {
    color: #005cc5;
  }
  
  /* Syntax Highlighting */
  :global(.comment) {
    color: #6a737d98 !important;
    font-style: italic;
  }

  .copy-btn {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background: transparent;
    border: 1px solid transparent;
    color: var(--text-muted);
    padding: 0.4rem;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .copy-btn:hover {
    color: var(--text-color);
    background: var(--bg-color);
    border-color: var(--border-color);
  }

  .copy-btn:active {
    transform: scale(0.95);
  }
</style>
