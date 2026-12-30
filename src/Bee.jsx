import { useEffect, useRef } from "react";

export const releaseBee = () => window.dispatchEvent(new Event("bee"));
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth curve through the waypoints (Catmull-Rom)
function curve(points, t) {
  const n = points.length - 1;
  const i = Math.min(Math.floor(t * n), n - 1);
  const u = t * n - i;
  const [a, b, c, d] = [-1, 0, 1, 2].map((k) => points[Math.max(0, Math.min(n, i + k))]);
  const f = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3);
  return [f(0), f(1)];
}

export default function Bee() {
  const bee = useRef(null);

  useEffect(() => {
    let frame, timer, flying = false;
    const schedule = (ms) => { clearTimeout(timer); if (!calm()) timer = setTimeout(fly, ms); };

    function fly() {
      const logo = document.querySelector(".brand img");
      if (flying || !logo || document.hidden) return schedule(8000);
      flying = true;
      const r = logo.getBoundingClientRect();
      const home = [r.left + r.width / 2, r.top + r.height / 2];
      const spot = () => [innerWidth * (0.08 + Math.random() * 0.84), innerHeight * (0.15 + Math.random() * 0.7)];
      const path = [home, spot(), spot(), spot(), spot(), home];
      const start = performance.now(), length = 9000;
      let lastDot = 0, side = 1;

      const step = (now) => {
        const t = Math.min((now - start) / length, 1);
        const [x, y] = curve(path, t);
        const [ax] = curve(path, Math.min(t + 0.01, 1));
        if (Math.abs(ax - x) > 0.5) side = ax > x ? 1 : -1;
        const el = bee.current;
        el.style.opacity = t < 0.04 || t > 0.96 ? 0 : 1;
        el.style.transform = `translate(${x - 28}px, ${y - 22 + Math.sin(now / 90) * 3}px) scaleX(${side})`;
        if (now - lastDot > 90 && t > 0.05 && t < 0.94) {
          lastDot = now;
          const dot = document.createElement("i");
          dot.className = "pollen";
          dot.style.left = x - side * 24 + "px";
          dot.style.top = y + 6 + "px";
          document.body.appendChild(dot);
          setTimeout(() => dot.remove(), 900);
        }
        if (t < 1) frame = requestAnimationFrame(step);
        else { flying = false; schedule(18000 + Math.random() * 15000); }
      };
      frame = requestAnimationFrame(step);
    }

    schedule(2500);
    window.addEventListener("bee", fly);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); window.removeEventListener("bee", fly); };
  }, []);

  return (
    <svg ref={bee} className="bee" viewBox="0 0 64 50" aria-hidden="true">
      <ellipse className="wing back" cx="26" cy="15" rx="9" ry="14" />
      <ellipse cx="29" cy="31" rx="19" ry="13" fill="#ffc531" />
      <path d="M22 20 Q17 31 22 42 M31 18 Q27 31 31 44" stroke="#16103f" strokeWidth="5" fill="none" />
      <path d="M11 31 L3 33 L11 35 Z" fill="#16103f" />
      <circle cx="47" cy="27" r="10" fill="#16103f" />
      <circle cx="50" cy="25" r="2.6" fill="#fff" />
      <path d="M48 18 Q50 8 57 8 M52 20 Q57 13 62 15" stroke="#fff" strokeWidth="1.6" fill="none" />
      <ellipse className="wing" cx="34" cy="14" rx="9" ry="14" />
    </svg>
  );
}
