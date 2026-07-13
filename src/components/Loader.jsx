"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Loader({ onComplete }) {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const particleCanvasRef = useRef(null);
  const lightRaysRef = useRef(null);
  const ambienceRef = useRef(null);

  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    let animationId;
    let particles = [];
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.0 + 0.4;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * -0.5 - 0.1; 
        this.alpha = Math.random() * 0.45 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y < 0) {
          this.y = canvas.height;
          this.x = Math.random() * canvas.width;
        }
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = "#d4af37";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < 70; i++) {
      particles.push(new Particle());
    }

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationId = requestAnimationFrame(animateParticles);
    };
    animateParticles();

    // GSAP Timeline matching Christoper Nolan/Apple-reveal quality
    const tl = gsap.timeline({
      onComplete: () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("resize", resizeCanvas);
        if (onComplete) onComplete();
      }
    });

    // Initial state declarations
    gsap.set(logoRef.current, { opacity: 0, scale: 0.94, filter: "blur(12px)" });
    gsap.set(lightRaysRef.current, { opacity: 0, background: "radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)" });
    gsap.set(ambienceRef.current, { opacity: 0, scaleY: 0.8 });

    tl.to(ambienceRef.current, {
      opacity: 0.18,
      scaleY: 1.0,
      duration: 1.5,
      ease: "power2.out"
    })
    .to(logoRef.current, {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      duration: 2.0,
      ease: "power4.out"
    }, "-=0.7")
    .to(lightRaysRef.current, {
      opacity: 1,
      background: "radial-gradient(circle, rgba(212, 175, 55, 0.28) 0%, transparent 60%)",
      duration: 2.2,
      ease: "sine.inOut"
    }, "-=1.5")
    .to(logoRef.current, {
      textShadow: "0 0 35px rgba(212, 175, 55, 0.95)",
      color: "#ffffff",
      duration: 1.4,
      ease: "sine.inOut"
    }, "-=1.3")
    .to(containerRef.current, {
      scale: 1.06,
      duration: 2.0,
      ease: "power1.inOut"
    }, "-=2.2")
    .to(containerRef.current, {
      opacity: 0,
      filter: "blur(15px)",
      duration: 1.0,
      ease: "power3.inOut"
    }, "-=0.2");

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-obsidian-950 overflow-hidden"
    >
      {/* Wave ambience gradient */}
      <div 
        ref={ambienceRef}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none origin-bottom"
      />

      {/* Volumetric light ray glow background */}
      <div
        ref={lightRaysRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Floating soft gold dust particles */}
      <canvas
        ref={particleCanvasRef}
        className="absolute inset-0 pointer-events-none z-10"
      />

      {/* Wordmark typography */}
      <div className="relative z-20 flex flex-col items-center gap-6 text-center px-6">
        <h1
          ref={logoRef}
          className="font-cinzel text-4xl md:text-6xl font-semibold tracking-[0.35em] text-gold-400 text-luxury-glow"
        >
          DREAM NEST
        </h1>
        <span className="font-cinzel text-[8px] md:text-[9px] tracking-[0.55em] text-white/50 uppercase">
          Where Every Sunrise Feels Like Home
        </span>
      </div>
    </div>
  );
}
