"use client";

import { motion } from "framer-motion";
import { Shirt, Store, Building2, Users2 } from "lucide-react";
import { Reveal, RevealStagger, revealItem } from "./ui/Reveal";

const audience = [
  {
    icon: Shirt,
    title: "Швейные фабрики и цеха",
    text: "Со своим брендом — от небольших мастерских до крупных производств.",
  },
  {
    icon: Store,
    title: "Производители с точками продаж",
    text: "Которые продают свою продукцию через несколько магазинов или точек.",
  },
  {
    icon: Building2,
    title: "Оптовые компании",
    text: "Продают на наличными и в долг, и хотят видеть точную картину расчётов.",
  },
  {
    icon: Users2,
    title: "Любой, кто хочет порядок",
    text: "Хочет навести порядок в материалах, производстве и продажах без сложных систем.",
  },
];

export function Audience() {
  return (
    <section className="py-24 section-glow">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Кому подойдёт</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Для всех, кто производит и продаёт одежду
          </h2>
        </Reveal>

        <RevealStagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {audience.map((a) => (
            <motion.div
              key={a.title}
              variants={revealItem}
              whileHover={{ y: -6, scale: 1.02 }}
              className="rounded-2xl border border-border bg-surface p-6 text-center flex flex-col items-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-2/20 border border-border text-accent">
                <a.icon size={24} />
              </div>
              <h3 className="mt-4 font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{a.text}</p>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
