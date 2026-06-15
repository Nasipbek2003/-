import Image from "next/image";
import { Scissors } from "lucide-react";
import { DEVELOPER_LINK } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2">
            <Scissors size={14} className="text-white" />
          </span>
          Цех
        </div>
        <p>Система управления швейным производством в Telegram</p>
        <p>© {new Date().getFullYear()} Цех. Все права защищены.</p>
      </div>
      <div className="mx-auto max-w-6xl px-6 mt-6 pt-6 border-t border-border flex items-center justify-center">
        <a
          href={DEVELOPER_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
        >
          <Image src="/codev-icon.svg" alt="CoDev" width={18} height={18} />
          Разработано CoDev
        </a>
      </div>
    </footer>
  );
}
