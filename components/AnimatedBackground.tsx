"use client";

import { useEffect, useRef } from "react";

/* ============================================================
   ⚡ BLACKOUT VAULTS — OLED BACKGROUND ANIMATION
   ============================================================ */
export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const GOLD = "#FFD700";
    const BG = ctx.createRadialGradient(
      width / 2,
      height / 2,
      0,
      width / 2,
      height / 2,
      width / 1.2
    );
    BG.addColorStop(0, "rgba(0,0,0,1)");
    BG.addColorStop(1, "rgba(10,10,10,1)");

    // Handle resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle object
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          this.x,
          this.y,
          0,
          this.x,
          this.y,
          this.radius * 5
        );
        gradient.addColorStop(0, `rgba(255,215,0,${this.alpha})`);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.radius * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Create particles
    const particles: Particle[] = [];
    const count = Math.floor((width * height) / 15000);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }

    // Connect particles with lines
    const drawConnections = () => {
      if (!ctx) return;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.strokeStyle = `rgba(255,215,0,${0.05 + (1 - dist / 100) * 0.1})`;
            ctx.lineWidth = 0.3;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    // Floating gold light pulse
    let time = 0;
    const animate = () => {
      if (!ctx) return;

      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, width, height);

      // Floating glow circle
      const glowX = width / 2 + Math.sin(time * 0.002) * 200;
      const glowY = height / 2 + Math.cos(time * 0.002) * 100;
      const gradient = ctx.createRadialGradient(
        glowX,
        glowY,
        0,
        glowX,
        glowY,
        250
      );
      gradient.addColorStop(0, "rgba(255,215,0,0.1)");
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(glowX, glowY, 250, 0, Math.PI * 2);
      ctx.fill();

      // Update and draw particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      drawConnections();
      time += 1.5;
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
      style={{
        background: "radial-gradient(circle at center, #000, #0a0a0a)",
      }}
    />
  );
}
