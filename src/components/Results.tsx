"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, PackageCheck } from "lucide-react";
import { Reveal, RevealStagger, revealItem } from "./ui/Reveal";
import { Counter } from "./ui/Counter";

const cases = [
  {
    icon: TrendingUp,
    name: "Швейный цех «Стиль Плюс»",
    city: "г. Бишкек, ~25 сотрудников",
    metricValue: 23,
    metricSuffix: "%",
    metricLabel: "рост чистой прибыли за 3 месяца",
    text: "Раньше себестоимость партии считали вручную и часто ошибались. Теперь расход материалов и фурнитуры рассчитывается автоматически — видно, какие модели реально приносят прибыль.",
  },
  {
    icon: Clock,
    name: "Производство «ТекстильГрупп»",
    city: "г. Ош, 3 точки продаж",
    metricValue: 70,
    metricSuffix: "%",
    metricLabel: "меньше времени на учёт и отчёты",
    text: "Отчёты, которые раньше собирали по тетрадям из разных точек продаж целый день, теперь формируются в Telegram за секунды — данные по всем точкам в одном месте.",
  },
  {
    icon: PackageCheck,
    name: "Цех «Мерей Trade»",
    city: "г. Бишкек, 2 цеха производства",
    metricValue: 35,
    metricSuffix: "%",
    metricLabel: "меньше излишков на складе",
    text: "Контроль остатков готовой продукции и материалов по каждому цеху и точке избавил от лишних закупок и помог точно видеть долги клиентов.",
  },
];

export function Results() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">
            Уже в работе
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Система уже работает в 3 швейных цехах
          </h2>
          <p className="mt-4 text-muted text-lg">
            Вот что изменилось в первые месяцы после подключения.
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid lg:grid-cols-3 gap-6">
          {cases.map((c) => (
            <motion.div
              key={c.name}
              variants={revealItem}
              whileHover={{ y: -6 }}
              className="card-border rounded-2xl p-6 flex flex-col"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 border border-border text-accent">
                <c.icon size={20} />
              </div>

              <div className="mt-5 text-4xl font-bold gradient-text">
                <Counter to={c.metricValue} suffix={c.metricSuffix} />
              </div>
              <p className="mt-1 text-sm text-muted">{c.metricLabel}</p>

              <div className="mt-5 pt-5 border-t border-border">
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-xs text-muted mt-0.5">{c.city}</p>
                <p className="mt-3 text-sm text-muted leading-relaxed">{c.text}</p>
              </div>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
