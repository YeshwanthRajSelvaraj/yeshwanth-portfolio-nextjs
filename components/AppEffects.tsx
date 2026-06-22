"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

type Point = { x: number; y: number; vx: number; vy: number; phase: number };
type QuantumParticle = { x: number; y: number; vx: number; vy: number; size: number; spin: number };

export default function AppEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const quantumRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const root = document.documentElement;
    const move = (event: PointerEvent) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let frame = 0;
    let points: Point[] = [];
    let signalRgb = "201, 122, 61";
    let nodeRgb = "233, 230, 221";

    const resize = () => {
      const styles = getComputedStyle(document.documentElement);
      signalRgb = styles.getPropertyValue("--signal-rgb").trim();
      nodeRgb = styles.getPropertyValue("--node-rgb").trim();
      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = Array.from({ length: Math.min(48, Math.floor(innerWidth / 24)) }, (_, i) => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        phase: i * 0.3,
      }));
    };

    let tick = 0;
    const draw = () => {
      tick += 0.016;
      context.clearRect(0, 0, innerWidth, innerHeight);
      for (const point of points) {
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < 0 || point.x > innerWidth) point.vx *= -1;
        if (point.y < 0 || point.y > innerHeight) point.vy *= -1;
      }
      points.forEach((a, i) => {
        points.slice(i + 1).forEach((b) => {
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < 160) {
            const pulse = 0.5 + 0.5 * Math.sin(tick + a.phase);
            context.strokeStyle = `rgba(${signalRgb},${(1 - distance / 160) * 0.1 * pulse})`;
            context.lineWidth = 0.7;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        });
        context.fillStyle = `rgba(${nodeRgb},.25)`;
        context.beginPath();
        context.arc(a.x, a.y, 1.2, 0, Math.PI * 2);
        context.fill();
      });
      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const canvas = quantumRef.current;
    if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let frame = 0;
    let particles: QuantumParticle[] = [];
    let signalRgb = "201, 122, 61";

    const resize = () => {
      const styles = getComputedStyle(document.documentElement);
      signalRgb = styles.getPropertyValue("--signal-rgb").trim();
      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: Math.min(24, Math.floor(innerWidth / 40)) }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1,
        spin: Math.random() * Math.PI * 2,
      }));
    };

    let tick = 0;
    const draw = () => {
      tick += 0.012;
      context.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.spin += 0.02;
        if (p.x < -20) p.x = innerWidth + 20;
        if (p.x > innerWidth + 20) p.x = -20;
        if (p.y < -20) p.y = innerHeight + 20;
        if (p.y > innerHeight + 20) p.y = -20;

        const alpha = 0.15 + 0.1 * Math.sin(tick + p.spin);
        context.save();
        context.translate(p.x, p.y);
        context.rotate(p.spin);
        context.strokeStyle = `rgba(${signalRgb}, ${alpha})`;
        context.lineWidth = 0.8;
        context.beginPath();
        context.arc(0, 0, p.size * 3, 0, Math.PI * 1.5);
        context.stroke();
        context.fillStyle = `rgba(${signalRgb}, ${alpha * 1.5})`;
        context.beginPath();
        context.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <canvas ref={canvasRef} className="neural-field" aria-hidden="true" />
      <canvas ref={quantumRef} className="quantum-field" aria-hidden="true" />
      <div className="cursor-aura" aria-hidden="true" />
    </>
  );
}
