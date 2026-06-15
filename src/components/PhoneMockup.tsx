"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Send, Package, TrendingUp, Wallet } from "lucide-react";

type Bubble = {
  id: number;
  from: "user" | "bot";
  text: string;
  icon?: React.ReactNode;
};

const SCRIPT: Bubble[] = [
  { id: 1, from: "user", text: "Сколько ткани осталось на складе?" },
  {
    id: 2,
    from: "bot",
    text: "Остаток: Кашкорсе синий — 84 кг, Интерлок белый — 36 кг",
    icon: <Package size={14} />,
  },
  { id: 3, from: "user", text: "Запусти производство: модель «Худи 320», 200 шт" },
  {
    id: 4,
    from: "bot",
    text: "Готово ✅ Ткань и фурнитура списаны, заказ передан в цех №2",
    icon: <TrendingUp size={14} />,
  },
  { id: 5, from: "user", text: "Покажи продажи за сегодня" },
  {
    id: 6,
    from: "bot",
    text: "Продано 47 ед. на 612 000 сом, прибыль 218 400 сом",
    icon: <Wallet size={14} />,
  },
];

const MAX_VISIBLE = 4;

export function PhoneMockup() {
  const [visible, setVisible] = useState<(Bubble & { key: string })[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    let step = 0;
    const timer = setInterval(() => {
      const next = (step + 1) % (SCRIPT.length + 1);
      step = next;
      if (next === 0) {
        setVisible([]);
      } else {
        const bubble = SCRIPT[next - 1];
        idRef.current += 1;
        const entry = { ...bubble, key: `bubble-${idRef.current}` };
        setVisible((v) => [...v, entry].slice(-MAX_VISIBLE));
      }
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative">
      <div className="absolute -inset-10 bg-gradient-to-tr from-accent/20 via-accent-2/10 to-transparent rounded-full blur-3xl" />

      <div className="relative w-[300px] sm:w-[340px] rounded-[2.5rem] border border-border bg-surface shadow-2xl shadow-black/40 overflow-hidden animate-float">
        <div className="h-7 bg-surface-2 flex items-center justify-center">
          <div className="h-1.5 w-20 rounded-full bg-border" />
        </div>

        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-surface-2">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center text-white font-bold text-sm">
            Ц
          </div>
          <div>
            <div className="text-sm font-semibold">Цех</div>
            <div className="text-xs text-success flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-ring" />
              онлайн
            </div>
          </div>
        </div>

        <div className="h-[380px] px-4 py-4 flex flex-col gap-3 overflow-hidden justify-end">
          <AnimatePresence mode="popLayout">
            {visible.map((b) => (
              <motion.div
                key={b.key}
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
                  b.from === "user"
                    ? "self-end bg-gradient-to-br from-accent to-accent-2 text-white rounded-br-sm"
                    : "self-start bg-surface-2 border border-border rounded-bl-sm"
                }`}
              >
                {b.icon && (
                  <span className="inline-flex items-center justify-center mr-1.5 align-middle text-accent">
                    {b.icon}
                  </span>
                )}
                {b.text}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="px-4 pb-5">
          <div className="flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2.5 text-sm text-muted">
            <span className="flex-1">Написать сообщение...</span>
            <Send size={16} className="text-accent" />
          </div>
        </div>
      </div>
    </div>
  );
}
