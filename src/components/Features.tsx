"use client";

import { motion } from "framer-motion";
import {
  Layers3,
  Factory,
  Warehouse,
  MapPin,
  ShoppingBag,
  ArrowLeftRight,
  Wallet2,
  Sparkles,
} from "lucide-react";
import { Reveal, RevealStagger, revealItem } from "./ui/Reveal";

const features = [
  {
    icon: Layers3,
    title: "Каталог: материалы, фурнитура, модели",
    text: "Справочники материалов, фурнитуры и моделей одежды: артикул, фото, размеры, цвета и цены. Нормы расхода считают, сколько материала и фурнитуры нужно на одну единицу продукции.",
  },
  {
    icon: Factory,
    title: "Запуск производства",
    text: "Создаются заказы на партию: модель, цвет, количество. Система автоматически рассчитывает, сколько материалов и фурнитуры нужно закупить. Отслеживание статуса партии: запланирована → материалы закуплены → ожидание производства → в магазин.",
  },
  {
    icon: Warehouse,
    title: "Цеха",
    text: "Справочник производственных цехов с контактами ответственных.",
  },
  {
    icon: MapPin,
    title: "Точки продаж",
    text: "Управление магазинами/точками, добавление продавцов к точкам и выдача доступов.",
  },
  {
    icon: ShoppingBag,
    title: "Продажи",
    text: "Оформление продаж: модель, цвет, количество, цена. Оплата наличными или в долг с привязкой к клиенту. Просмотр и редактирование истории продаж.",
  },
  {
    icon: ArrowLeftRight,
    title: "Перемещения",
    text: "Приём готовой продукции из цеха (из производственных партий) на склад точки. Контроль того, что и в каком количестве поступило.",
  },
  {
    icon: Wallet2,
    title: "Долги и склад",
    text: "Список клиентов-должников и сумма задолженности по каждому. Приём оплат от клиентов, полная история операций по долгам. Актуальные остатки готовой одежды по моделям и цветам.",
  },
  {
    icon: Sparkles,
    title: "AI-помощник",
    text: "Администратор может задать вопрос голосом или текстом и получить готовый отчёт за секунды. Продавец может задать вопрос по товару, остаткам и запросам клиентов.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 section-glow">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Модули системы</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Всё производство — в восьми понятных разделах
          </h2>
          <p className="mt-4 text-muted text-lg">
            От закупки ткани до продажи готовой вещи в магазине — каждый этап
            фиксируется и связан между собой автоматически.
          </p>
        </Reveal>

        <RevealStagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={revealItem}
              whileHover={{ y: -6, borderColor: "rgba(54,168,255,0.4)" }}
              className="card-border rounded-2xl p-6 flex flex-col"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 border border-border text-accent">
                <f.icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold leading-snug">{f.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{f.text}</p>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
