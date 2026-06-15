"use client";

import { BookX, EyeOff, Layers, Receipt } from "lucide-react";
import { Reveal, RevealStagger, revealItem } from "./ui/Reveal";
import { motion } from "framer-motion";

const problems = [
  {
    icon: BookX,
    title: "Тетради и Excel",
    text: "Расход материалов на партию считается вручную — долго и с ошибками.",
  },
  {
    icon: Receipt,
    title: "Непонятная себестоимость",
    text: "Сложно понять, сколько на самом деле стоит произвести модель и какова прибыль.",
  },
  {
    icon: Layers,
    title: "Остатки «на глаз»",
    text: "Путаница в долгах клиентов и остатках на складе цеха и в магазинах.",
  },
  {
    icon: EyeOff,
    title: "Нет аналитики",
    text: "Нет реальной картины бизнеса: что продаётся, кто приносит деньги, а кто — расходы.",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">
            Знакомая картина?
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Большинство швейных цехов ведут учёт в тетрадях и Excel
          </h2>
          <p className="mt-4 text-muted text-lg">
            Из-за этого теряется время, деньги уходят «в никуда», а директор
            не видит реальной картины бизнеса в понятных цифрах и графиках.
          </p>
        </Reveal>

        <RevealStagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((p) => (
            <motion.div
              key={p.title}
              variants={revealItem}
              whileHover={{ y: -6 }}
              className="card-border rounded-2xl p-6 transition-colors hover:border-accent/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 border border-border text-accent-warm">
                <p.icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="mt-12 text-center">
          <p className="text-xl sm:text-2xl font-semibold">
            Этот бот превращает разрозненные тетради и таблицы в{" "}
            <span className="gradient-text">единую систему</span>, которая
            всегда под рукой — в вашем телефоне.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
