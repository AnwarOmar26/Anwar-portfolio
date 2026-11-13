"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
export default function Header() {
  const [dark, setDark] = useState(false),
    [open, setOpen] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      try {
        if (!localStorage.getItem("anwar-theme")) {
          document.documentElement.dataset.theme = mq.matches
            ? "dark"
            : "light";
          setDark(mq.matches);
        }
      } catch {}
    };
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const main = document.querySelector("main");
    const previousOverflow = document.body.style.overflow;
    if (main) main.inert = true;
    document.body.style.overflow = "hidden";
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        (document.querySelector(".menu-toggle") as HTMLButtonElement)?.focus();
      }
      if (e.key === "Tab") {
        const controls = Array.from(
          document.querySelectorAll<HTMLAnchorElement | HTMLButtonElement>(
            ".header a, .header button",
          ),
        ).filter((el) => el.getClientRects().length);
        const first = controls[0],
          last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", close);
    return () => {
      if (main) main.inert = false;
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  const toggle = () => {
    const value = !dark;
    setDark(value);
    document.documentElement.dataset.theme = value ? "dark" : "light";
    try {
      localStorage.setItem("anwar-theme", value ? "dark" : "light");
    } catch {}
  };
  return (
    <header className="header">
      <a className="wordmark" href="/" aria-label="Anwar Omar home">
        anwar<span className="mark-dot">.</span>
      </a>
      <nav
        id="navigation"
        className={open ? "navigation is-open" : "navigation"}
        aria-label="Main navigation"
      >
        {[
          ["Work", "/#work"],
          ["About", "/#about"],
          ["Experience", "/#experience"],
        ].map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          className="nav-contact"
          href="/#contact"
          onClick={() => setOpen(false)}
        >
          Let's talk <ArrowUpRight size={16} />
        </a>
      </nav>
      <div className="nav-tools">
        <button
          className="theme-toggle"
          onClick={toggle}
          aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
