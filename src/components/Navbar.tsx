"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Scissors, Menu, X } from "lucide-react";
import { CONTACT_LINK } from "@/lib/constants";

const links = [
  { href: "#problem", label: "Проблема" },
  { href: "#how", label: "Как работает" },
  { href: "#features", label: "Модули" },
  { href: "#analytics", label: "Аналитика" },
  { href: "#security", label: "Безопасность" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-semibold text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2">
            <Scissors size={16} className="text-white" />
          </span>
          Цех
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={CONTACT_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium transition-transform hover:scale-105"
        >
          Оставить заявку
        </a>

        <button
          aria-label="Меню"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-foreground"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-border bg-background/95 backdrop-blur-md"
        >
          <div className="flex flex-col px-6 py-4 gap-4 text-muted">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="hover:text-foreground">
                {l.label}
              </a>
            ))}
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium text-center"
            >
              Оставить заявку
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
