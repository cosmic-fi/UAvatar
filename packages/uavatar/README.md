# UAvatar

[![npm version](https://img.shields.io/npm/v/uavatar.svg?style=flat-square)](https://www.npmjs.com/package/uavatar)
[![npm downloads](https://img.shields.io/npm/dm/uavatar.svg?style=flat-square)](https://www.npmjs.com/package/uavatar)
[![license](https://img.shields.io/npm/l/uavatar.svg?style=flat-square)](https://github.com/cosmic-fi/uavatar/blob/main/LICENSE)

Deterministic SVG avatar generator for any name.

<p align="left">
  <a href="https://uavatar.cosmicfi.dev">
    <img src="https://img.shields.io/badge/Live-Demo-ff3e00?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
</p>

## Features

- **Deterministic**: The same name always generates the same avatar.
- **Unique**: Uses randomized shapes, colors, and gradients.
- **Universal**: Works in Node.js and the browser.
- **Lightweight**: Returns a simple SVG string.

## Installation

```bash
npm install uavatar
```

## Usage

```javascript
import { generateAvatar } from 'uavatar';

// Basic usage
const svg = generateAvatar('Joe');

// With options
const customSvg = generateAvatar('Joe', {
  seed: 'custom-seed', // Optional: separate seed from text
  shape: 'circle'      // Optional: 'square' (default) or 'circle'
});
```

## Framework Examples

### React

```jsx
import { generateAvatar } from 'uavatar';

function Avatar({ name }) {
  return <div dangerouslySetInnerHTML={{ __html: generateAvatar(name) }} />;
}
```

### Vue

```vue
<script setup>
import { generateAvatar } from 'uavatar';
defineProps(['name']);
</script>

<template>
  <div v-html="generateAvatar(name)" />
</template>
```

### Svelte

```svelte
<script>
  import { generateAvatar } from 'uavatar';
  export let name;
</script>

{@html generateAvatar(name)}
```

## License

MIT
