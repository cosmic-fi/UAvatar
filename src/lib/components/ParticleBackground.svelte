<script>
  //@ts-nocheck
  import { onMount, onDestroy } from 'svelte';
  import { theme } from '$lib/stores/theme';

  let canvas;
  let ctx;
  let animationFrame;
  let resizeObserver;
  let mouse = { x: null, y: null };
  let time = 0;
  
  // Configuration
  const gap = 30; // Distance between dots
  const baseRadius = 1;
  const hoverRadius = 150; // Radius of mouse influence
  const idleAmplitude = 3; // How far they drift
  
  let dots = [];

  class Dot {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.originX = x;
      this.originY = y;
      this.radius = baseRadius;
      this.color = '';
      
      // Randomize idle movement
      this.phaseX = Math.random() * Math.PI * 2;
      this.phaseY = Math.random() * Math.PI * 2;
      this.speed = 0.002 + Math.random() * 0.002;
    }

    update() {
      // Calculate idle position
      const idleX = this.originX + Math.sin(time * this.speed + this.phaseX) * idleAmplitude;
      const idleY = this.originY + Math.cos(time * this.speed + this.phaseY) * idleAmplitude;

      // Ease towards idle position (or get pushed by mouse)
      let targetX = idleX;
      let targetY = idleY;

      // Mouse interaction
      if (mouse.x != null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < hoverRadius) {
          const force = (hoverRadius - distance) / hoverRadius;
          const angle = Math.atan2(dy, dx);
          const push = force * 20; // Max push distance

          // Apply push relative to current position
          targetX -= Math.cos(angle) * push;
          targetY -= Math.sin(angle) * push;
          this.radius = baseRadius + (force * 1.5);
        } else {
          this.radius = baseRadius;
        }
      } else {
        this.radius = baseRadius;
      }

      // Smoothly move towards target
      this.x += (targetX - this.x) * 0.1;
      this.y += (targetY - this.y) * 0.1;
    }

    draw() {
      const opacity = $theme === 'dark' ? 0.3 : 0.2;
      const baseColor = $theme === 'dark' ? '255, 255, 255' : '0, 0, 0';
      
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${baseColor}, ${opacity})`;
      ctx.fill();
    }
  }

  function init() {
    if (!canvas) return;
    dots = [];
    const rows = Math.ceil(canvas.height / gap);
    const cols = Math.ceil(canvas.width / gap);

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = i * gap + (gap / 2);
        const y = j * gap + (gap / 2);
        dots.push(new Dot(x, y));
      }
    }
  }

  function animate() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    time += 1;

    dots.forEach(dot => {
      dot.update();
      dot.draw();
    });

    animationFrame = requestAnimationFrame(animate);
  }

  function handleResize(entries) {
    if (!entries || !canvas) return;
    // Use the first entry from ResizeObserver
    const entry = entries[0];
    if (entry) {
      // We observe the canvas itself, so contentRect is the canvas display size
      const { width, height } = entry.contentRect;
      
      // Only update if dimensions actually changed to avoid potential loops
      // though unlikely with width: 100% CSS
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        init();
      }
    }
  }

  function handleMouseMove(e) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }

  function handleMouseLeave() {
    mouse.x = null;
    mouse.y = null;
  }

  onMount(() => {
    ctx = canvas.getContext('2d');
    
    // Use ResizeObserver on the canvas itself for 1:1 pixel mapping
    resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    init();
    animate();
  });

  onDestroy(() => {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    if (resizeObserver) resizeObserver.disconnect();
  });
</script>

<canvas 
  bind:this={canvas}
  on:mousemove={handleMouseMove}
  on:mouseleave={handleMouseLeave}
></canvas>

<style>
  canvas {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: auto; /* Ensure mouse events work */
    z-index: 0;
  }
</style>
