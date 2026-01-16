'use client';

import { useEffect, useRef } from 'react';

export default function WavesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;

    const drawBackground = () => {
      ctx.fillStyle = '#0a0a0c';
      ctx.fillRect(0, 0, width, height);
    };

    // 3D ribbon that flows, doubles back, like a ribbon in wind/water
    const drawRibbon3D = (
      lineIndex: number,
      numLines: number,
      centerY: number,
      t: number
    ) => {
      ctx.beginPath();

      const steps = 700;
      // Line position within ribbon width: -1 to 1
      const ribbonPos = ((lineIndex / (numLines - 1)) - 0.5) * 2;
      const ribbonWidth = 60;

      for (let i = 0; i <= steps; i++) {
        const progress = i / steps;

        // === FLOWING PATH THAT DOUBLES BACK ===
        // X: flows left to right but also loops back
        const baseX = progress * width;
        const loopBackX = Math.sin(progress * Math.PI * 2.5 + t * 0.2) * 80; // Doubles back
        const centerX = baseX + loopBackX;

        // Y: Sweeping arcs with the doubling back creating loops
        const arc1 = Math.sin(progress * Math.PI * 1.2 + t * 0.18) * 90;
        const arc2 = Math.sin(progress * Math.PI * 2.8 + t * 0.22) * 45;
        const drift = Math.cos(progress * Math.PI * 0.6 + t * 0.1) * 60; // Slow drift up/down
        const centerY3D = arc1 + arc2 + drift;

        // Z: depth for 3D feel
        const centerZ = Math.sin(progress * Math.PI * 1.8 + t * 0.15) * 70;

        // === RIBBON TWIST ===
        // Twist varies along length
        const twistAngle = progress * Math.PI * 5 + t * 0.35 +
                          Math.sin(progress * Math.PI * 2) * 0.8;

        // === RIBBON WIDTH VARIES ===
        const breathe = 1 + Math.sin(progress * Math.PI * 2.5 + t * 0.2) * 0.25;
        const currentWidth = ribbonWidth * breathe;

        // === POSITION OF THIS LINE ON THE RIBBON ===
        const offsetY = ribbonPos * currentWidth * Math.cos(twistAngle);
        const offsetZ = ribbonPos * currentWidth * Math.sin(twistAngle);

        // === FINAL 3D POSITION ===
        const y3D = centerY3D + offsetY;

        // === PROJECT TO 2D ===
        const x2D = centerX;
        const y2D = centerY + y3D;

        if (i === 0) {
          ctx.moveTo(x2D, y2D);
        } else {
          ctx.lineTo(x2D, y2D);
        }
      }

      ctx.stroke();
    };

    const animate = () => {
      time += 0.008; // Slow, elegant movement

      // Draw background
      drawBackground();

      // Configure line style - dark gray lines visible on dark bg
      ctx.strokeStyle = 'rgba(40, 40, 50, 0.8)';
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';

      // 3D Ribbon of lines
      const numLines = 25;
      const centerY = height / 2;

      // Draw all lines as a 3D ribbon
      for (let i = 0; i < numLines; i++) {
        ctx.globalAlpha = 0.6;
        drawRibbon3D(i, numLines, centerY, time);
      }

      ctx.globalAlpha = 1;

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />
      {/* Edge fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c] via-transparent to-[#0a0a0c] pointer-events-none opacity-60" />
    </div>
  );
}
