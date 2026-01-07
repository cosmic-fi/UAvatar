//@ts-nocheck
import seedrandom from 'seedrandom';

/**
 * Generates a deterministic SVG avatar string based on the input text.
 * @param {string} text - The input text (name) to generate the avatar for.
 * @param {object} options - Optional configuration.
 * @param {string} options.seed - Seed for the random number generator (defaults to text).
 * @param {string} options.shape - Shape of the avatar: 'square' (default) or 'circle'.
 * @returns {string} The SVG string.
 */
export function generateAvatar(text, options = {}) {
  const { seed, shape = 'square' } = options;
  const rng = seedrandom(seed || text);
  
  // Helper: Generate HSL color object
  const genColor = (minS = 60, maxS = 90, minL = 50, maxL = 70) => {
    const h = Math.floor(rng() * 360);
    const s = minS + Math.floor(rng() * (maxS - minS));
    const l = minL + Math.floor(rng() * (maxL - minL));
    return { h, s, l, str: `hsl(${h}, ${s}%, ${l}%)` };
  };

  // 1. Background Gradient
  const bgBase = genColor(40, 60, 20, 40); // Darker base
  const bgSecond = { ...bgBase, h: (bgBase.h + 40) % 360, l: bgBase.l + 20 };
  const gradientId = `grad-${Math.floor(rng() * 100000)}`;
  
  // 2. Shapes
  const numShapes = 4 + Math.floor(rng() * 3); // 4-6 shapes
  let shapes = '';
  
  for (let i = 0; i < numShapes; i++) {
    const type = rng() > 0.5 ? 'circle' : 'rect';
    const color = genColor(70, 90, 60, 80);
    const opacity = 0.4 + rng() * 0.4;
    
    // Slight gradient for shapes too? No, flat transparent is nice for overlay.
    // Let's stick to flat fills but with nice colors.
    
    if (type === 'circle') {
      const cx = Math.floor(rng() * 100);
      const cy = Math.floor(rng() * 100);
      const r = 15 + Math.floor(rng() * 50);
      shapes += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color.str}" opacity="${opacity}" />`;
    } else {
      const x = Math.floor(rng() * 100);
      const y = Math.floor(rng() * 100);
      const w = 30 + Math.floor(rng() * 70);
      const h = 30 + Math.floor(rng() * 70);
      const rotate = Math.floor(rng() * 360);
      const cx = x + w/2;
      const cy = y + h/2;
      const rx = Math.floor(rng() * 10); // Rounded corners
      shapes += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color.str}" opacity="${opacity}" transform="rotate(${rotate} ${cx} ${cy})" />`;
    }
  }

  // 3. Initials
  const words = text.trim().split(/\s+/);
  let initials = '';
  if (words.length > 1) {
    initials = (words[0][0] + words[words.length - 1][0]).toUpperCase();
  } else {
    initials = text.substring(0, 2).toUpperCase();
  }
  
  // 4. Noise Filter (optional, adds texture)
  // Simple noise filter using feTurbulence
  const filterId = `noise-${Math.floor(rng() * 100000)}`;

  // Clip path configuration
  const clipId = `clip-${Math.floor(rng() * 100000)}`;
  let clipPathDef = '';
  
  if (shape === 'circle') {
    clipPathDef = `<clipPath id="${clipId}"><circle cx="50" cy="50" r="50" /></clipPath>`;
  } else {
    // Default to square clip to prevent overflow of abstract shapes
    clipPathDef = `<clipPath id="${clipId}"><rect width="100" height="100" /></clipPath>`;
  }
  
  const clipPathAttr = `clip-path="url(#${clipId})"`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${bgBase.str};stop-opacity:1" />
        <stop offset="100%" style="stop-color:${bgSecond.str};stop-opacity:1" />
      </linearGradient>
      <filter id="${filterId}">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.1 0"/>
        <feBlend mode="multiply" in2="SourceGraphic"/>
      </filter>
      ${clipPathDef}
    </defs>
    
    <g ${clipPathAttr}>
      <!-- Background -->
      <rect width="100" height="100" fill="url(#${gradientId})" />
      
      <!-- Abstract Shapes -->
      <g style="mix-blend-mode: overlay;">
        ${shapes}
      </g>
      
      <!-- Texture Overlay -->
      <rect width="100" height="100" filter="url(#${filterId})" opacity="0.4"/>
      
      <!-- Initials -->
      <text x="50" y="50" dy=".35em" text-anchor="middle" font-family="'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="40" fill="white" font-weight="bold" style="filter: drop-shadow(1px 1px 3px rgba(0,0,0,0.6)); text-transform: uppercase;">${initials}</text>
    </g>
  </svg>`;
}
