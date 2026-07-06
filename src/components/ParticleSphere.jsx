import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export const ParticleSphere = () => {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // Handle Resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle class
    class Particle {
      constructor(theta, phi, radius) {
        this.theta = theta; // polar angle
        this.phi = phi; // azimuthal angle
        this.baseRadius = radius;
        this.radius = radius;
        this.size = Math.random() * 1.5 + 1; // particle size
        
        // 3D coordinates
        this.x3d = 0;
        this.y3d = 0;
        this.z3d = 0;
        
        // 2D projected coordinates
        this.x2d = 0;
        this.y2d = 0;
        this.projectedSize = 0;
        
        this.update3D();
      }

      update3D() {
        this.x3d = this.baseRadius * Math.sin(this.theta) * Math.cos(this.phi);
        this.y3d = this.baseRadius * Math.sin(this.theta) * Math.sin(this.phi);
        this.z3d = this.baseRadius * Math.cos(this.theta);
      }

      // Rotate around Y and X axis
      rotate(angleY, angleX) {
        // Rotate Y
        let cosY = Math.cos(angleY);
        let sinY = Math.sin(angleY);
        let x1 = this.x3d * cosY - this.z3d * sinY;
        let z1 = this.x3d * sinY + this.z3d * cosY;

        // Rotate X
        let cosX = Math.cos(angleX);
        let sinX = Math.sin(angleX);
        let y2 = this.y3d * cosX - z1 * sinX;
        let z2 = this.y3d * sinX + z1 * cosX;

        this.x3d = x1;
        this.y3d = y2;
        this.z3d = z2;
      }

      project(width, height, fov, cameraDistance) {
        // Perspective projection
        let factor = fov / (cameraDistance + this.z3d);
        this.x2d = width / 2 + this.x3d * factor;
        this.y2d = height / 2 + this.y3d * factor;
        this.projectedSize = this.size * factor * 0.7;
      }
    }

    // Generate particles
    const particles = [];
    const particleCount = 280;
    const sphereRadius = Math.min(width, height) * 0.35;

    // Fibonacci sphere distribution for uniform spread
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.acos(1 - 2 * (i + 0.5) / particleCount);
      const phi = 2 * Math.PI * i / goldenRatio;
      particles.push(new Particle(theta, phi, sphereRadius));
    }

    // Camera settings
    const fov = 400;
    const cameraDistance = 350;

    // Rotation speeds
    let targetSpeedY = 0.0015;
    let targetSpeedX = 0.0008;
    let currentSpeedY = targetSpeedY;
    let currentSpeedX = targetSpeedX;

    // Mouse Interaction
    let mouse = { x: null, y: null, active: false };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;

      // Adjust rotation speed based on cursor offset from center
      const offsetX = (mouse.x - width / 2) / (width / 2);
      const offsetY = (mouse.y - height / 2) / (height / 2);
      currentSpeedY = offsetX * 0.015;
      currentSpeedX = offsetY * 0.015;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly drift back to target speed if mouse is inactive
      if (!mouse.active) {
        currentSpeedY += (targetSpeedY - currentSpeedY) * 0.05;
        currentSpeedX += (targetSpeedX - currentSpeedX) * 0.05;
      }

      // Rotate and project all particles
      particles.forEach(p => {
        p.rotate(currentSpeedY, currentSpeedX);
        p.project(width, height, fov, cameraDistance);
      });

      // Draw faint connections (constellations)
      ctx.strokeStyle = isDark ? 'rgba(203, 255, 252, 0.06)' : 'rgba(0, 86, 82, 0.08)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x3d - particles[j].x3d;
          const dy = particles[i].y3d - particles[j].y3d;
          const dz = particles[i].z3d - particles[j].z3d;
          const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);

          // Only connect particles that are close on the 3D surface
          if (dist < sphereRadius * 0.42) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x2d, particles[i].y2d);
            ctx.lineTo(particles[j].x2d, particles[j].y2d);
            ctx.stroke();
          }
        }
      }

      // Draw particles (sort by depth z3d to render back-to-front)
      const sorted = [...particles].sort((a, b) => b.z3d - a.z3d);

      sorted.forEach(p => {
        // Skip drawing if outside canvas boundaries
        if (p.x2d < 0 || p.x2d > width || p.y2d < 0 || p.y2d > height) return;

        // Calculate opacity based on depth (z3d ranges from -sphereRadius to +sphereRadius)
        // Back of sphere has higher z3d in our camera setup
        const depthPercent = (p.z3d + sphereRadius) / (2 * sphereRadius); // 0 (front) to 1 (back)
        const opacity = Math.max(0.12, 1 - depthPercent * 0.85);

        // Bioluminescent color (teal-to-cyan)
        // Dark mode: glowing teal/cyan. Light mode: rich teal/indigo
        let fillStyle;
        if (isDark) {
          fillStyle = `rgba(${Math.floor(203 - depthPercent * 80)}, 255, ${Math.floor(252 - depthPercent * 40)}, ${opacity})`;
        } else {
          fillStyle = `rgba(0, ${Math.floor(86 + depthPercent * 80)}, ${Math.floor(82 + depthPercent * 100)}, ${opacity})`;
        }

        ctx.fillStyle = fillStyle;
        
        // Add glow to front particles in dark mode
        if (isDark && depthPercent < 0.3) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#cbfffc';
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x2d, p.y2d, Math.max(0.5, p.projectedSize), 0, Math.PI * 2);
        ctx.fill();
      });

      // Clear shadow properties for next loops
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [isDark]);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full block select-none pointer-events-auto opacity-80"
    />
  );
};
