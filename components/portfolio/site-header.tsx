"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const update = () => {
      let current = "";
      for (const { id } of links) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner container-wide">
        <a
          href="#home"
          className="wordmark"
          aria-label="Nishang Lingalwar, home"
          onClick={() => setOpen(false)}
        >
          n<span className="wordmark-dot">.</span>
          <span className="wordmark-name">Nishang Lingalwar</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(({ id, label }) => (
            <a
              href={`#${id}`}
              key={id}
              className={active === id ? "is-active" : ""}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a href="mailto:nishang786@gmail.com" className="header-contact">
          Let’s talk <ArrowUpRight size={16} />
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {links.map(({ id, label }, i) => (
            <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>
              <span className="mono">0{i + 1}</span>
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </nav>
      )}
      <motion.div
        className="reading-progress"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
