"use client";

import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  driftPhase: number;
  opacity: number;
}

export default function Snow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let raf: number;
    let flakes: Flake[] = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function spawn(): Flake {
      return {
        x: Math.random() * canvas.width,
        y: -10,
        r: Math.random() * 3 + 1,
        speed: Math.random() * 0.8 + 0.4,
        drift: Math.random() * 0.6 - 0.3,
        driftPhase: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.5 + 0.2,
      };
    }

    function init() {
      resize();
      flakes = Array.from({ length: 120 }, () => ({
        ...spawn(),
        y: Math.random() * canvas.height,
      }));
    }

    function draw(t: number) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const f of flakes) {
        f.y += f.speed;
        f.x += f.drift + Math.sin(t * 0.0008 + f.driftPhase) * 0.25;

        if (f.y > canvas.height + 10) {
          Object.assign(f, spawn());
        }
        if (f.x > canvas.width + 10) f.x = -10;
        if (f.x < -10) f.x = canvas.width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 210, 230, ${f.opacity})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    init();
    raf = requestAnimationFrame(draw);

    window.addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
