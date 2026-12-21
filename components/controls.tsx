"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Menu, Moon, Sun, X } from "lucide-react";
import { email } from "../app/profile";

const sections = ["Home", "Projects", "Experience", "About", "Contact"];

export function Header() {
  const [current, setCurrent] = useState("Home");
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = sections.map((name) => document.getElementById(name.toLowerCase()));
    function update() {
      const index = targets.findLastIndex(
        (target) => target && target.getBoundingClientRect().top <= 145,
      );
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      setCurrent(atEnd ? "Contact" : sections[Math.max(index, 0)]);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setExpanded(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  function toggleTheme() {
    const root = document.documentElement;
    const light = getComputedStyle(root).colorScheme === "light";
    root.dataset.theme = light ? "dark" : "light";
    try {
      localStorage.setItem("au-theme", root.dataset.theme);
    } catch {
      /* Session only. */
    }
  }

  return (
    <header ref={header}>
      <div className="container topbar">
        <a
          className="logo"
          href="#home"
          onClick={() => setExpanded(false)}
          aria-label="Asjad Usmani, home"
        >
          <svg width="61" height="36" viewBox="0 0 67 36" aria-hidden="true">
            <path d="M0 33 19 3h7l6.5 30h-7l-1.4-7.1H12.5l3.4-5.6H23l-1.9-9.4L7.7 33Z" />
            <path d="M36 3h6.8l-3.4 17.6c-.9 4.5.8 6.6 4.7 6.6 4.1 0 6.4-2.3 7.3-6.9L54.8 3h6.8l-3.7 18.7c-1.6 8.1-6.6 12-14.7 12-7.5 0-12.1-4.7-10.5-12.9Z" />
            <circle cx="63" cy="30" r="3.6" fill="var(--accent)" />
          </svg>
        </a>
        <button
          type="button"
          ref={trigger}
          className="icon menu"
          aria-label={expanded ? "Close menu" : "Open menu"}
          aria-controls="navigation"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={expanded ? "expanded" : ""}>
          {sections.slice(0, -1).map((section) => (
            <a
              key={section}
              href={"#" + section.toLowerCase()}
              aria-current={current === section ? "location" : undefined}
              onClick={() => setExpanded(false)}
            >
              {section}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            className="icon toggle"
            aria-label="Toggle light and dark theme"
            title="Toggle theme"
            onClick={toggleTheme}
          >
            <Sun className="sun" size={21} />
            <Moon className="moon" size={20} />
          </button>
          <a className="btn talk" href="#contact" onClick={() => setExpanded(false)}>
            Let’s talk <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);
  return <span className="time">{time} IST</span>;
}

export function CopyEmail() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const id = setTimeout(() => setStatus(""), 3000);
    return () => clearTimeout(id);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it.");
    }
  }

  return (
    <div className="copy">
      <button
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
        className="icon"
      >
        {status === "Copied" ? <Check size={19} /> : <Copy size={19} />}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
