import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  size: number;
  isBlue: boolean;
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isMobile = window.innerWidth < 768;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = isMobile ? 26 : 54;
    const connectionDist = isMobile ? 115 : 145;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      depth: 0.35 + Math.random() * 0.95,
      size: 0.8 + Math.random() * 1.4,
      isBlue: i % 3 === 0,
    }));

    let mouseX = -9999;
    let mouseY = -9999;
    let scrollY = window.scrollY;
    let lastScrollY = scrollY;
    let scrollVel = 0;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const onPointerLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let hidden = document.hidden;

    const onVisibilityChange = () => {
      hidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const renderFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const deltaScroll = scrollY - lastScrollY;
      lastScrollY = scrollY;
      scrollVel += (deltaScroll - scrollVel) * 0.12;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx * p.depth;
          p.y += p.vy * p.depth - scrollVel * 0.14 * p.depth;

          // Subtle cursor attraction
          const dxm = mouseX - p.x;
          const dym = mouseY - p.y;
          const distSq = dxm * dxm + dym * dym;
          if (distSq < 26000 && distSq > 16) {
            const dist = Math.sqrt(distSq);
            p.x += (dxm / dist) * 0.22 * p.depth;
            p.y += (dym / dist) * 0.22 * p.depth;
          }

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }
      }

      // Draw subtle connecting network lines
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < connectionDist * connectionDist) {
            const alpha = (1 - Math.sqrt(d2) / connectionDist) * 0.14;
            ctx.strokeStyle =
              a.isBlue || b.isBlue
                ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
                : `rgba(148, 163, 184, ${(alpha * 0.85).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw floating dust particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const alpha = 0.22 + p.depth * 0.32;
        ctx.fillStyle = p.isBlue
          ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
          : `rgba(226, 232, 240, ${(alpha * 0.8).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      const loop = () => {
        if (!hidden) {
          renderFrame(true);
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle animated aurora gradients */}
      <div
        className="aurora-orb-a absolute -top-44 left-1/4 w-[680px] h-[520px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.13) 0%, rgba(59, 130, 246, 0.04) 45%, transparent 72%)',
        }}
      />
      <div
        className="aurora-orb-b absolute top-1/3 -right-40 w-[620px] h-[620px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(148, 163, 184, 0.075) 0%, rgba(37, 99, 235, 0.05) 42%, transparent 70%)',
        }}
      />
      <div
        className="aurora-orb-a absolute bottom-0 left-0 w-[560px] h-[440px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(29, 78, 216, 0.08) 0%, transparent 68%)',
        }}
      />

      {/* Subtle architectural hairline grid */}
      <div className="architectural-grid absolute inset-0" />

      {/* Interactive particle network & depth dust canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Soft film noise texture */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
