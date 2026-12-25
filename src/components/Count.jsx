import { useEffect, useRef, useState } from "react";

/* Counts up once, the first time the number scrolls into view. */
export default function Count({ to, duration = 900 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }

    let raf = 0;
    let tick = 0;
    let started = false;
    setValue(0);

    const animate = () => {
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - k, 3);
        setValue(Math.round(to * eased));
        if (k < 1) tick = requestAnimationFrame(step);
      };
      tick = requestAnimationFrame(step);
    };

    const check = () => {
      raf = 0;
      if (started) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < (window.innerHeight || 800) * 0.95) {
        started = true;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (rect.top < 0) setValue(to);
        else animate();
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (tick) cancelAnimationFrame(tick);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
