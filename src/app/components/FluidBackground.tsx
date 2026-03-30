import { useEffect, useRef } from 'react';

type Pulse = {
  x: number;
  y: number;
  radius: number;
  life: number;
};

type Node = {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  depth: number;
};

const NODE_COUNT = 108;
const CONNECT_DISTANCE = 200;
const MAX_PULSES = 7;

export function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pulses: Pulse[] = [];
    const nodes: Node[] = [];

    const pointer = {
      x: 0,
      y: 0,
      influence: 0,
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createNode = (): Node => {
      const x = Math.random() * width;
      const y = Math.random() * height;
      return {
        x,
        y,
        homeX: x,
        homeY: y,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        depth: 0.45 + Math.random() * 1,
      };
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.influence = 1;
    };

    const onPointerDown = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.influence = 1;

      pulses.unshift({
        x: event.clientX,
        y: event.clientY,
        radius: 12,
        life: 1,
      });

      if (pulses.length > MAX_PULSES) {
        pulses.length = MAX_PULSES;
      }
    };

    const onPointerLeave = () => {
      pointer.influence = 0;
    };

    resize();
    for (let i = 0; i < NODE_COUNT; i += 1) {
      nodes.push(createNode());
    }

    const animate = () => {

      ctx.clearRect(0, 0, width, height);

      // Very light atmospheric base for white page context.
      const baseGradient = ctx.createLinearGradient(0, 0, width, height);
      baseGradient.addColorStop(0, 'rgba(246,248,255,0.44)');
      baseGradient.addColorStop(0.5, 'rgba(241,248,255,0.30)');
      baseGradient.addColorStop(1, 'rgba(251,241,248,0.26)');
      ctx.fillStyle = baseGradient;
      ctx.fillRect(0, 0, width, height);

      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.52,
        Math.min(width, height) * 0.2,
        width * 0.5,
        height * 0.52,
        Math.max(width, height) * 0.92,
      );
      vignette.addColorStop(0, 'rgba(255,255,255,0)');
      vignette.addColorStop(0.72, 'rgba(168,176,198,0.08)');
      vignette.addColorStop(1, 'rgba(148,158,180,0.14)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      pointer.influence *= 0.95;

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        node.x = Math.max(0, Math.min(width, node.x));
        node.y = Math.max(0, Math.min(height, node.y));

        if (pointer.influence > 0.01) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const distSq = dx * dx + dy * dy + 1;
          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const ny = dy / dist;
          const influence = Math.min(13000 / distSq, 0.14) * pointer.influence;

          // Repel + tangential swirl gives interaction without collapsing into a dot.
          node.vx -= nx * influence * 0.95;
          node.vy -= ny * influence * 0.95;
          node.vx += -ny * influence * 0.55;
          node.vy += nx * influence * 0.55;
        }

        // Restore toward original spread to keep full-screen network alive.
        node.vx += (node.homeX - node.x) * 0.00022;
        node.vy += (node.homeY - node.y) * 0.00022;

        for (let p = 0; p < pulses.length; p += 1) {
          const pulse = pulses[p];
          const dx = node.x - pulse.x;
          const dy = node.y - pulse.y;
          const dist = Math.sqrt(dx * dx + dy * dy) + 1;
          const ring = Math.max(0, 1 - Math.abs(dist - pulse.radius) / 130);
          node.vx += (dx / dist) * ring * pulse.life * 0.18;
          node.vy += (dy / dist) * ring * pulse.life * 0.18;
        }

        node.vx *= 0.986;
        node.vy *= 0.986;

        // Keep subtle movement even when user is idle.
        const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
        if (speed < 0.045) {
          node.vx += (Math.random() - 0.5) * 0.04;
          node.vy += (Math.random() - 0.5) * 0.04;
        }
      }

      ctx.save();
      ctx.globalCompositeOperation = 'source-over';

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist > CONNECT_DISTANCE) {
            continue;
          }

          const alpha = (1 - dist / CONNECT_DISTANCE) * 0.46 * Math.min(a.depth, b.depth);
          let nearIntensity = 0;
          if (pointer.influence > 0.01) {
            const da = Math.hypot(a.x - pointer.x, a.y - pointer.y);
            const db = Math.hypot(b.x - pointer.x, b.y - pointer.y);
            nearIntensity = Math.max(0, 1 - Math.min(da, db) / 230) * pointer.influence;
          }

          if (nearIntensity > 0.03) {
            const boost = 0.7 + nearIntensity * 0.9;
            const lineGradient = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            lineGradient.addColorStop(0, `rgba(255, 198, 222, ${alpha * boost})`);
            lineGradient.addColorStop(1, `rgba(255, 160, 192, ${alpha * boost})`);
            ctx.strokeStyle = lineGradient;
          } else {
            ctx.strokeStyle = `rgba(177, 236, 248, ${alpha})`;
          }
          ctx.lineWidth = 0.6 + 0.72 * Math.min(a.depth, b.depth);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        const r = 1.1 + node.depth * 1.6;

        let nearIntensity = 0;
        if (pointer.influence > 0.01) {
          const d = Math.hypot(node.x - pointer.x, node.y - pointer.y);
          nearIntensity = Math.max(0, 1 - d / 230) * pointer.influence;
        }

        const glowCore = nearIntensity > 0.03
          ? `rgba(255,198,222,${(0.38 + nearIntensity * 0.24) * node.depth})`
          : `rgba(177,236,248,${0.45 * node.depth})`;
        const nodeFill = nearIntensity > 0.03
          ? `rgba(255,165,196,${(0.56 + nearIntensity * 0.28) * node.depth})`
          : `rgba(109,85,134,${0.52 * node.depth})`;

        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 4.4);
        glow.addColorStop(0, glowCore);
        glow.addColorStop(1, 'rgba(177,236,248,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 4.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = nodeFill;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Subtle brand palette haze.
      const patchA = ctx.createRadialGradient(width * 0.2, height * 0.2, 20, width * 0.2, height * 0.2, 330);
      patchA.addColorStop(0, 'rgba(109,85,134,0.16)');
      patchA.addColorStop(1, 'rgba(109,85,134,0)');
      ctx.fillStyle = patchA;
      ctx.fillRect(0, 0, width, height);

      const patchB = ctx.createRadialGradient(width * 0.8, height * 0.32, 20, width * 0.8, height * 0.32, 340);
      patchB.addColorStop(0, 'rgba(177,236,248,0.18)');
      patchB.addColorStop(1, 'rgba(177,236,248,0)');
      ctx.fillStyle = patchB;
      ctx.fillRect(0, 0, width, height);

      const patchC = ctx.createRadialGradient(width * 0.58, height * 0.8, 20, width * 0.58, height * 0.8, 360);
      patchC.addColorStop(0, 'rgba(253,208,234,0.18)');
      patchC.addColorStop(1, 'rgba(253,208,234,0)');
      ctx.fillStyle = patchC;
      ctx.fillRect(0, 0, width, height);

      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const pulse = pulses[i];
        pulse.radius += 3.6;
        pulse.life -= 0.015;

        if (pulse.life <= 0) {
          pulses.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(253,208,234,${0.34 * pulse.life})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerleave', onPointerLeave);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-95"
    />
  );
}
