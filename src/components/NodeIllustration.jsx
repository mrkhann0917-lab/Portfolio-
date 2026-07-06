import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export const NodeIllustration = () => {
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

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Nodes definition
    // Generate organic clusters of nodes
    const nodeCount = 18;
    const nodes = [];

    // Create a network structure
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25, // very slow drift
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 3 + 2,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        pulseOffset: Math.random() * Math.PI,
        connections: [],
      });
    }

    // Set up static connection indices to keep the network layout stable
    // (connecting each node to its 2 or 3 nearest neighbors)
    nodes.forEach((node, idx) => {
      const distances = nodes
        .map((other, otherIdx) => ({
          idx: otherIdx,
          dist: Math.hypot(node.x - other.x, node.y - other.y),
        }))
        .filter(item => item.idx !== idx)
        .sort((a, b) => a.dist - b.dist);

      // Connect to 2 nearest neighbors
      for (let k = 0; k < Math.min(2, distances.length); k++) {
        const neighborIdx = distances[k].idx;
        if (!node.connections.includes(neighborIdx) && !nodes[neighborIdx].connections.includes(idx)) {
          node.connections.push(neighborIdx);
        }
      }
    });

    const animate = (timestamp) => {
      ctx.clearRect(0, 0, width, height);

      // Node colors based on theme
      // Dark mode: pure white / ice-mist. Light mode: tide pool teal / abyssal teal.
      const nodeColor = isDark ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0, 86, 82, 0.85)';
      const lineColor = isDark ? 'rgba(237, 255, 254, 0.12)' : 'rgba(0, 86, 82, 0.15)';

      // 1. Draw connection lines
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      
      nodes.forEach((node) => {
        // Apply slow drift
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off canvas margins
        const margin = 20;
        if (node.x < margin || node.x > width - margin) node.vx *= -1;
        if (node.y < margin || node.y > height - margin) node.vy *= -1;

        node.connections.forEach((connIdx) => {
          const target = nodes[connIdx];
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.stroke();
        });
      });

      // 2. Draw nodes
      nodes.forEach((node) => {
        const pulse = 1 + 0.3 * Math.sin(timestamp * node.pulseSpeed + node.pulseOffset);
        
        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Subtle glow ring on larger nodes
        if (node.radius > 3.5) {
          ctx.strokeStyle = isDark ? 'rgba(237, 255, 254, 0.25)' : 'rgba(0, 86, 82, 0.25)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * pulse * 2.0, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
