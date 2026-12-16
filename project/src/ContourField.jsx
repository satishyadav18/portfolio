import React, { useEffect, useRef } from 'react';

// Original animated contour field. Stops rendering when hidden or motion is disabled.
export default function ContourField({ paused = false }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frame, visible = true, width = 0, height = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width; height = rect.height;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };
    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      const t = paused ? 0 : time * .00014;
      const count = width < 600 ? 14 : 23;
      for (let i = 0; i < count; i++) {
        ctx.beginPath();
        for (let x = -20; x <= width + 20; x += 8) {
          const y = height * .50 + (i - count / 2) * 12 + Math.sin(x * .006 + t + i * .16) * 35 + Math.sin(x * .0025 - t * 1.5 + i * .24) * 28;
          if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(133, 236, 212, ${0.025 + (1 - Math.abs(i - count / 2) / count) * 0.12})`;
        ctx.lineWidth = 1; ctx.stroke();
      }
    }
    const tick = time => { if (!visible || document.hidden || paused) { frame = undefined; return; } draw(time); frame = requestAnimationFrame(tick); };
    const start = () => { if (!frame && visible && !document.hidden && !paused) frame = requestAnimationFrame(tick); };
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (visible) start(); else if (frame) { cancelAnimationFrame(frame); frame = undefined; } });
    observer.observe(canvas); window.addEventListener('resize', resize); document.addEventListener('visibilitychange', start);
    resize(); start();
    return () => { observer.disconnect(); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', start); if (frame) cancelAnimationFrame(frame); };
  }, [paused]);
  return <canvas ref={canvasRef} className="contour-field" aria-hidden="true"/>;
}
