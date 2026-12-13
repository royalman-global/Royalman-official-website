import React, { useEffect, useRef } from "react";

// Moving ribbons of light in the brand's orange and blue, with "signals" travelling along them.
// Draws a single still frame for people who ask for reduced motion, and stops while off screen.
const Waves = ({ className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0, visible = true;
    let pointer = 0.5, eased = 0.5;

    const y = (x, i, n, t) => {
      const k = i / n;
      const swell = Math.sin((x / w) * 3.1 + t * 0.55 + k * 2.6) * h * 0.13;
      const ripple = Math.sin((x / w) * 7.3 - t * 0.8 + k * 6) * h * 0.045;
      const lean = (eased - x / w) * h * 0.08;
      return h * 0.56 + (k - 0.5) * h * 0.5 + swell + ripple + lean;
    };

    const draw = (ms) => {
      const t = ms / 1000;
      eased += (pointer - eased) * 0.04;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      const fade = ctx.createLinearGradient(0, 0, w, 0);
      fade.addColorStop(0, "rgba(64,98,255,0.05)");
      fade.addColorStop(0.55, "rgba(96,130,255,0.55)");
      fade.addColorStop(1, "rgba(255,147,0,0.85)");

      const n = w < 640 ? 16 : 30;
      for (let i = 0; i < n; i++) {
        ctx.beginPath();
        for (let x = 0; x <= w + 12; x += 12) ctx.lineTo(x, y(x, i, n, t));
        ctx.strokeStyle = fade;
        ctx.globalAlpha = 0.18 + 0.5 * Math.abs(Math.sin(i * 0.7 + t * 0.3));
        ctx.lineWidth = i % 7 === 0 ? 1.8 : 0.8;
        ctx.stroke();

        if (i % 4 === 1) {
          const x = ((t * (38 + i * 3) + i * 211) % (w + 200)) - 100;
          ctx.globalAlpha = 0.12 + 0.88 * Math.max(0, Math.min(1, x / w)) ** 2;
          const glow = ctx.createRadialGradient(x, y(x, i, n, t), 0, x, y(x, i, n, t), 14);
          glow.addColorStop(0, "rgba(255,214,150,1)");
          glow.addColorStop(0.25, "rgba(255,147,0,0.75)");
          glow.addColorStop(1, "rgba(255,147,0,0)");
          ctx.fillStyle = glow;
          ctx.fillRect(x - 14, y(x, i, n, t) - 14, 28, 28);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (ms) => {
      if (visible) draw(ms);
      frame = requestAnimationFrame(loop);
    };

    const size = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (still) draw(4000);
    };

    const move = (e) => { pointer = e.clientX / window.innerWidth; };
    const resize = new ResizeObserver(size);
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    resize.observe(canvas);
    seen.observe(canvas);
    size();
    if (!still) {
      frame = requestAnimationFrame(loop);
      window.addEventListener("pointermove", move, { passive: true });
    }

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
};

export default Waves;
