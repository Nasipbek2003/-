"use client";

import { motion } from "framer-motion";
import { Send, Scissors } from "lucide-react";
import { CONTACT_LINK } from "@/lib/constants";
import { Reveal } from "./ui/Reveal";

export function CTA() {
  return (
    <section id="cta" className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface to-surface-2 px-8 py-16 text-center">
            <motion.div
              className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 mb-6">
                <Scissors size={24} className="text-white" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Готовы навести порядок в своём цехе?
              </h2>
              <p className="mt-4 text-muted text-lg max-w-xl mx-auto">
                Подключите систему «Цех» к своему производству и переходите от
                тетрадей к прозрачному учёту, аналитике и контролю в реальном времени.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={CONTACT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-transform hover:scale-105"
                >
                  <Send size={16} />
                  Оставить заявку
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-semibold hover:bg-surface-2 transition-colors"
                >
                  Посмотреть все модули
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
