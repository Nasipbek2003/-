"use client";

import { motion } from "framer-motion";
import { KeyRound, ShieldCheck, Users, Database } from "lucide-react";
import { Reveal, RevealStagger, revealItem } from "./ui/Reveal";

const points = [
  {
    icon: KeyRound,
    title: "Доступ по паролю",
    text: "Доступ к системе получают только сотрудники, добавленные администратором, через подтверждённый Telegram-аккаунт и пароль.",
  },
  {
    icon: Users,
    title: "Разграничение прав",
    text: "Продавцы не видят данные других точек и инструменты администратора — только свои данные.",
  },
  {
    icon: Database,
    title: "Защищённое хранение",
    text: "Данные хранятся в защищённой облачной базе и доступны с любого устройства.",
  },
  {
    icon: ShieldCheck,
    title: "Контроль действий",
    text: "Каждое действие — продажа, перемещение, оплата долга — фиксируется в истории операций.",
  },
];

export function Security() {
  return (
    <section id="security" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Безопасность и доступ</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Доступ только у тех, кому он нужен
          </h2>
        </Reveal>

        <RevealStagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {points.map((p) => (
            <motion.div
              key={p.title}
              variants={revealItem}
              whileHover={{ y: -6 }}
              className="card-border rounded-2xl p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 border border-border text-accent">
                <p.icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
