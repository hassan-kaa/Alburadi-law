"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export type FaqEntry = { id: string; question: string; answer: string };

export default function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="flex flex-col gap-4">
      {items.map(({ id, question, answer }) => {
        const open = openId === id;
        return (
          <div
            key={id}
            className={`bg-navy/40 hairline rounded-sm transition-all duration-500 ${
              open ? "border-gold/40" : "hover:border-gold/30"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(open ? null : id)}
              aria-expanded={open}
              className="w-full flex items-center justify-between gap-5 px-6 lg:px-8 py-5 lg:py-6 text-start cursor-pointer"
            >
              <span
                className={`font-display text-base lg:text-lg font-bold tracking-wide transition-colors duration-300 ${
                  open ? "text-gold" : "text-ivory"
                }`}
              >
                {question}
              </span>
              <span
                className={`w-9 h-9 shrink-0 rounded-sm border flex items-center justify-center transition-all duration-500 ${
                  open
                    ? "border-gold/60 bg-gold/10 rotate-45"
                    : "border-gold/25 bg-gold/5"
                }`}
              >
                <Plus size={16} className="text-gold" />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 lg:px-8 pb-6 text-[15px] text-mist leading-8 text-start">
                  {answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
