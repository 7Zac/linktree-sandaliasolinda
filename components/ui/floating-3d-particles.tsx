"use client";

import { useEffect, useRef } from "react";

type Floating3DParticlesProps = {
  quantity?: number;
  color?: string;
  size?: number;
  opacity?: number;
  drift?: number;
  depth?: number;
  className?: string;
};

type Particle = {
  angle: number;
  radius: number;
  y: number;
  size: number;
  alpha: number;
  speed: number;
  scale: number;
};

function colorWithAlpha(color: string, alpha: number) {
  const hex = color.replace(/^#/, "");
  const normalized = hex.length === 3 ? [...hex].map((part) => part + part).join("") : hex;
  const value = /^[\da-f]{6}$/i.test(normalized) ? Number.parseInt(normalized, 16) : 0xffd23f;
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
}

export function Floating3DParticles({
  quantity = 400,
  color = "#00ccff",
  size = 2.2,
  opacity = 0.48,
  drift = 0.22,
  depth = 0.5,
  className,
}: Floating3DParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frameId = 0;
    let paused = document.hidden;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const draw = (animate: boolean) => {
      context.clearRect(0, 0, width, height);
      const centerX = width / 2;
      const centerY = height / 2;
      const focalLength = 450;
      const depthRange = Math.max(0, Math.min(1, depth)) * 220;

      for (const particle of particles) {
        if (animate) {
          particle.angle += particle.speed;
          particle.y -= drift;
          if (particle.y < -height) particle.y = height;
        }

        const perspective = focalLength + Math.sin(particle.angle) * depthRange;
        particle.scale = focalLength / perspective;
      }

      particles.sort((first, second) => first.scale - second.scale);
      for (const particle of particles) {
        const radius = particle.size * particle.scale;
        context.beginPath();
        context.fillStyle = colorWithAlpha(color, particle.alpha);
        context.arc(
          centerX + Math.cos(particle.angle) * particle.radius * particle.scale,
          centerY + particle.y * particle.scale,
          radius,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
    };

    const animate = () => {
      frameId = 0;
      if (paused || motionPreference.matches) return;
      draw(true);
      frameId = window.requestAnimationFrame(animate);
    };

    const scheduleAnimation = () => {
      if (!paused && !motionPreference.matches && frameId === 0) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(bounds.width));
      height = Math.max(1, Math.round(bounds.height));
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.round(quantity * (window.innerWidth < 768 ? 0.2 : 1));
      particles = Array.from({ length: count }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius: Math.random() * Math.max(width, height) * 1.15,
        y: (Math.random() - 0.5) * height * 2,
        size: size * (0.6 + Math.random() * 0.8),
        alpha: Math.max(0.08, opacity * (0.55 + Math.random() * 0.45)),
        speed: 0.001 + Math.random() * 0.0015,
        scale: 1,
      }));

      if (motionPreference.matches) draw(false);
      else scheduleAnimation();
    };

    const updateVisibility = () => {
      paused = document.hidden;
      if (paused && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else {
        scheduleAnimation();
      }
    };

    const updateMotionPreference = () => {
      if (motionPreference.matches) {
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
        draw(false);
      } else {
        scheduleAnimation();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    document.addEventListener("visibilitychange", updateVisibility);
    motionPreference.addEventListener("change", updateMotionPreference);
    resize();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      motionPreference.removeEventListener("change", updateMotionPreference);
    };
  }, [color, depth, drift, opacity, quantity, size]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}