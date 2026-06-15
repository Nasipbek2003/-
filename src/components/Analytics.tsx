"use client";

import { motion } from "framer-motion";
import { Reveal, RevealStagger, revealItem } from "./ui/Reveal";
import { Counter } from "./ui/Counter";
import { BarChart3, LineChart, PieChart, Boxes } from "lucide-react";

const bars = [42, 68, 54, 80, 65, 92, 74];
const linePoints = [20, 35, 30, 50, 45, 65, 60, 80, 75, 95];

const stats = [
  { icon: BarChart3, label: "Выручка и количество продаж" },
  { icon: LineChart, label: "Разбивка продаж по точкам / неделям / месяцам" },
  { icon: PieChart, label: "Расходы на закупки (материалы и фурнитура)" },
  { icon: Boxes, label: "Затраты материалов по моделям и цветам" },
];

function linePath(points: number[], w: number, h: number) {
  const step = w / (points.length - 1);
  return points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${i * step} ${h - (p / 100) * h}`)
    .join(" ");
}

export function Analytics() {
  return (
    <section id="analytics" className="py-24">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <Reveal>
            <p className="text-sm font-semibold text-accent uppercase tracking-wider">Аналитика и статистика</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Реальная картина бизнеса в наглядных графиках
            </h2>
            <p className="mt-4 text-muted text-lg">
              Выручка, разбивка продаж по точкам, неделям и месяцам, расходы на
              закупки, затраты материалов по моделям — и чистая прибыль в
              реальном времени.
            </p>
          </Reveal>

          <RevealStagger className="mt-8 flex flex-col gap-3">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={revealItem}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-accent flex-shrink-0">
                  <s.icon size={16} />
                </span>
                <span className="text-sm text-muted">{s.label}</span>
              </motion.div>
            ))}
          </RevealStagger>

          <Reveal delay={0.15} className="mt-8 grid grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold gradient-text">
                <Counter to={612000} suffix=" сом" />
              </div>
              <p className="mt-1 text-sm text-muted">выручка за день</p>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">
                <Counter to={218400} suffix=" сом" />
              </div>
              <p className="mt-1 text-sm text-muted">чистая прибыль</p>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">
                <Counter to={47} />
              </div>
              <p className="mt-1 text-sm text-muted">продаж сегодня</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="card-border rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-muted">Продажи по дням</p>
                <p className="text-2xl font-bold mt-1">
                  <Counter to={612} suffix=" тыс. сом" />
                </p>
              </div>
              <span className="rounded-full bg-success/10 text-success text-xs font-semibold px-3 py-1">
                +18.4%
              </span>
            </div>

            <div className="flex items-end gap-2 h-32">
              {bars.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${b}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.07, ease: "easeOut" }}
                  className={`flex-1 rounded-t-md ${
                    i === bars.length - 2
                      ? "bg-gradient-to-t from-accent to-accent-2"
                      : "bg-surface-2 border border-border"
                  }`}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[11px] text-muted">
              {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => (
                <span key={d} className="flex-1 text-center">{d}</span>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-sm text-muted mb-3">Прибыль, нарастающим итогом</p>
              <svg viewBox="0 0 200 60" className="w-full h-16" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#36a8ff" />
                    <stop offset="100%" stopColor="#6a5cff" />
                  </linearGradient>
                </defs>
                <motion.path
                  d={linePath(linePoints, 200, 60)}
                  fill="none"
                  stroke="url(#lineGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                />
              </svg>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
