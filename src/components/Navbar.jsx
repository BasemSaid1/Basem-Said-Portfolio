import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Close, Menu } from "./Icons";
import ThemeToggle from "./ThemeToggle";
import { profile } from "../data/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
      isActive ? "text-cream" : "text-muted hover:text-cream"
    }`;

  const menu = (
    <div className="fixed inset-0 z-[70] flex flex-col bg-navy md:hidden">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
        <span className="text-xs font-semibold uppercase tracking-[0.18em]">
          {profile.name}
        </span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-cream"
          aria-label="Close menu"
        >
          <Close />
        </button>
      </div>

      <ul className="px-5">
        {links.map((l) => (
          <li key={l.to} className="border-b border-line">
            <Link
              to={l.to}
              className="block py-3.5 text-sm uppercase tracking-[0.16em] text-cream"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-1 px-5 text-xs text-muted">
        <a href={`mailto:${profile.email}`} className="block py-1">
          {profile.email}
        </a>
        <a href={profile.whatsapp} className="block py-1">
          {profile.phone}
        </a>
      </div>
    </div>
  );

  return (
    <header className="fixed inset-x-0 top-3 z-50 md:top-5">
      <div className="shell">
        <nav className="mx-auto flex w-full items-center justify-between gap-2 rounded-full border border-line bg-navy/95 px-3 py-2 backdrop-blur-xl md:w-fit md:justify-center md:gap-1">
          <Link
            to="/"
            className="pl-2 text-[11px] font-semibold uppercase tracking-[0.18em] md:pr-1"
          >
            {profile.name}
          </Link>

          <span className="hidden h-3.5 w-px bg-line md:block" aria-hidden="true" />

          <ul className="hidden items-center md:flex">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === "/"} className={linkClass}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <span className="hidden h-3.5 w-px bg-line md:block" aria-hidden="true" />

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-cream md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu />
            </button>
          </div>
        </nav>
      </div>

      {open && createPortal(menu, document.body)}
    </header>
  );
}
