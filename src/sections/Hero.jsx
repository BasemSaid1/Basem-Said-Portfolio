import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "../components/Icons";
import Magnetic from "../components/Magnetic";
import TechCarousel from "../components/TechCarousel";
import { profile } from "../data/site";

const roles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Backend Developer",
  "Frontend Developer",
];

const name = "BASEM SAID";

function Profession() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="flex items-baseline gap-1.5 text-[clamp(1.05rem,2.1vw,1.5rem)]">
      <span className="text-muted">I&apos;m a</span>
      <span className="text-muted/50">[</span>
      <span className="relative block overflow-hidden" style={{ height: "1.35em" }}>
        <span
          className="block transition-transform duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)]"
          style={{ transform: `translateY(calc(-1.35em * ${index}))` }}
        >
          {roles.map((role) => (
            <span key={role} className="block h-[1.35em] leading-[1.35em] whitespace-nowrap font-medium">
              {role}
            </span>
          ))}
        </span>
      </span>
      <span className="text-muted/50">]</span>
    </p>
  );
}

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (event) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        el.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="relative flex flex-col overflow-hidden pb-12 pt-6 md:pb-16 md:pt-10"
      style={{
        "--mx": "50%",
        "--my": "30%",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx) var(--my), rgb(var(--text) / 0.07), transparent 62%)",
        }}
      />

      <div className="shell relative order-1">
        <p className="eyebrow">Hello, I&apos;m</p>

        <h1 className="mt-5 font-display font-medium uppercase leading-[0.84] tracking-[-0.045em] text-[clamp(2.9rem,10.4vw,9.2rem)]">
          <span className="flex overflow-hidden pb-2">
            {name.split("").map((char, i) => (
              <span
                key={`${char}-${i}`}
                className="name-char"
                style={{ "--i": i }}
                aria-hidden={char === " "}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-6">
          <Profession />
        </div>
      </div>

      <div className="relative order-2 mt-9 md:order-3 md:mt-12">
        <TechCarousel />
      </div>

      <div className="shell relative order-3 mt-9 md:order-2 md:mt-12">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p className="max-w-xl text-sm leading-relaxed text-muted md:text-base">
            {profile.brief}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link
                to="/work"
                className="btn-accent text-[11px] uppercase tracking-[0.16em]"
              >
                View my projects
                <Arrow className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/contact"
                className="btn-ghost text-[11px] uppercase tracking-[0.16em]"
              >
                Let&apos;s talk
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>

    </section>
  );
}
