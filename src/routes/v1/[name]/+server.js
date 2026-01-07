//@ts-nocheck
import { generateAvatar } from '$lib/avatar';

/** @type {import('./$types').RequestHandler} */
export function GET({ params, url }) {
  const { name } = params;
  const seed = url.searchParams.get('seed') || undefined;
  const shape = url.searchParams.get('shape') || 'square';
  
  const svg = generateAvatar(name, { seed, shape });

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable'
    }
  });
}
