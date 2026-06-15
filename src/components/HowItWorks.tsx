"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Store,
  ShoppingCart,
  Truck,
  ListChecks,
  Wallet2,
  Boxes,
  Bot,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";

const roles = [
  {
    key: "admin",
    label: "Администратор",
    sub: "владелец / управляющий",
    description:
      "Администратор управляет всем производством и видит полную аналитику бизнеса: каталог, запуск производства, цеха, точки продаж, расходы и отчёты.",
    items: [
      { icon: ListChecks, title: "Каталог", text: "Материалы, фурнитура, модели одежды с нормами расхода" },
      { icon: Boxes, title: "Запуск производства", text: "Создание партий, расчёт расходов, передача в цех" },
      { icon: Truck, title: "Цеха и точки продаж", text: "Справочники цехов, магазинов и точек продаж" },
      { icon: ShieldCheck, title: "AI-помощник", text: "Голосовые запросы и быстрый запуск партий" },
    ],
  },
  {
    key: "seller",
    label: "Продавец",
    sub: "точка продаж",
    description:
      "Продавец работает в своей точке продаж и видит только её данные. Простой интерфейс — всего четыре раздела.",
    items: [
      { icon: ShoppingCart, title: "Продажи", text: "Оформление продаж: модель, цвет, количество, цена" },
      { icon: Truck, title: "Перемещения", text: "Приём готовой продукции с цеха на свою точку" },
      { icon: Wallet2, title: "Долги", text: "Клиенты-должники, суммы и оплаты по долгам" },
      { icon: Bot, title: "AI-ассистент", text: "Вопросы по товару, остаткам и оборотам" },
    ],
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(roles[0]);

  return (
    <section id="how" className="py-24 relative">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">
            Как это работает
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Система живёт внутри Telegram — без установки приложений
          </h2>
          <p className="mt-4 text-muted text-lg">
            Сотрудник открывает бота, нажимает кнопку — и попадает в удобное
            меню. Доступ только по паролю и подтверждённому Telegram-аккаунту.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="inline-flex rounded-full border border-border bg-surface p-1.5">
            {roles.map((r) => (
              <button
                key={r.key}
                onClick={() => setActive(r)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  active.key === r.key ? "text-background" : "text-muted hover:text-foreground"
                }`}
              >
                {active.key === r.key && (
                  <motion.span
                    layoutId="role-pill"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{r.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="mt-10"
          >
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-1">
                <span className="inline-flex items-center gap-2 rounded-full bg-surface-2 border border-border px-3 py-1 text-xs text-accent-warm font-medium">
                  Роль «{active.label}»
                </span>
                <p className="mt-4 text-lg text-muted leading-relaxed">{active.description}</p>
              </div>

              <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
                {active.items.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="card-border rounded-2xl p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2 border border-border text-accent">
                      <item.icon size={18} />
                    </div>
                    <h4 className="mt-3 font-semibold">{item.title}</h4>
                    <p className="mt-1.5 text-sm text-muted leading-relaxed">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.15} className="mt-10 flex items-center gap-3 rounded-2xl border border-border bg-surface-2 px-5 py-4">
          <Store size={18} className="text-accent flex-shrink-0" />
          <p className="text-sm text-muted">
            Каждый видит то, что нужно: продавец работает только со своей точкой,
            администратор — со всем производством и аналитикой.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
