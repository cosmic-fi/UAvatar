<script>
  //@ts-nocheck
  import { showToast } from '$lib/stores/toast';

  export let name = '';
  export let size = 200;
  export let seed = '';
  export let shape = 'square';
  
  let avatarUrl = '';
  
  $: {
    const params = new URLSearchParams();
    if (seed) params.append('seed', seed);
    if (shape && shape !== 'square') params.append('shape', shape);
    
    const query = params.toString();
    avatarUrl = `/v1/${encodeURIComponent(name || 'placeholder')}${query ? '?' + query : ''}`;
  }

  async function copyUrl() {
    try {
      const fullUrl = `${window.location.origin}${avatarUrl}`;
      await navigator.clipboard.writeText(fullUrl);
      showToast('URL Copied!');
    } catch (err) {
      showToast('Failed to copy');
    }
  }

  async function downloadAvatar() {
    try {
      const response = await fetch(avatarUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${name || 'avatar'}.svg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      showToast('Downloaded!');
    } catch (err) {
      showToast('Download failed');
    }
  }

  async function shareAvatar() {
    const fullUrl = `${window.location.origin}${avatarUrl}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Avatar for ${name}`,
          text: `Check out this avatar for ${name}!`,
          url: fullUrl
        });
      } catch (err) {
        if (err.name !== 'AbortError') showToast('Share failed');
      }
    } else {
      copyUrl();
    }
  }
</script>

<div class="avatar-display">
  <img src={avatarUrl} alt="Avatar for {name}" style="width: {size}px; height: {size}px; max-width: 100%; height: auto;" />
  
  <div class="actions">
    <button on:click={downloadAvatar} title="Download SVG">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
    </button>
    
    <button on:click={shareAvatar} title="Share">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
    </button>

    <button on:click={copyUrl} title="Copy URL">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
    </button>
  </div>
</div>

<style>
  .avatar-display {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: var(--surface-color);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  
  .avatar-display:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    border-color: var(--text-muted);
  }
  
  img {
    border-radius: 8px;
    background: var(--bg-color);
  }

  .actions {
    display: flex;
    gap: 0.5rem;
  }

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem;
    background: var(--bg-color);
    border: 1px solid var(--border-color);
    color: var(--text-muted);
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s;
  }

  button:hover {
    background: var(--surface-color);
    color: var(--text-color);
    border-color: var(--text-muted);
  }
</style>
