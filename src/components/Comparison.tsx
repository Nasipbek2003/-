"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Reveal, RevealStagger, revealItem } from "./ui/Reveal";

const rows = [
  { before: "Расчёт материалов на партию вручную", after: "Автоматический расчёт по нормам" },
  { before: "Непонятная себестоимость", after: "Прозрачный учёт долгов и оплат" },
  { before: "Долги клиентов в тетради", after: "Точные остатки по цехам и точкам" },
  { before: "Остатки «на глаз»", after: "Графики продаж, прибыли и расходов в реальном времени" },
  { before: "Нет аналитики", after: "Доступ с любого телефона через Telegram" },
  { before: "Учёт на одном компьютере", after: "Быстрый старт — сотрудники уже умеют пользоваться Telegram" },
];

const benefits = [
  "Экономия времени на рутинных расчётах и учёте",
  "Меньше ошибок из-за человеческого фактора",
  "Прозрачность: видно, что приносит прибыль, а что — нет",
  "Контроль над всеми точками продаж и складами из одного места",
  "Современные AI-инструменты для ускорения работы",
  "Быстрый старт — без сложного обучения сотрудников",
];

export function Comparison() {
  return (
    <section className="py-24 section-glow">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Что это даёт бизнесу</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Было / Стало</h2>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-3">
          {rows.map((r) => (
            <motion.div
              key={r.before}
              variants={revealItem}
              className="grid sm:grid-cols-2 gap-3 sm:gap-0 rounded-2xl border border-border overflow-hidden"
            >
              <div className="flex items-start gap-3 p-5 bg-surface">
                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                  <X size={14} />
                </span>
                <div>
                  <p className="text-xs text-muted mb-1">Было</p>
                  <p className="text-sm">{r.before}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-5 bg-surface-2 sm:border-l border-border">
                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                  <Check size={14} />
                </span>
                <div>
                  <p className="text-xs text-muted mb-1">Стало</p>
                  <p className="text-sm">{r.after}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="mt-16">
          <h3 className="text-2xl font-bold tracking-tight">Главные выгоды</h3>
          <RevealStagger className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((b) => (
              <motion.div
                key={b}
                variants={revealItem}
                className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4"
              >
                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Check size={14} />
                </span>
                <p className="text-sm text-muted">{b}</p>
              </motion.div>
            ))}
          </RevealStagger>
        </Reveal>
      </div>
    </section>
  );
}
