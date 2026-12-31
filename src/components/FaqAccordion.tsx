"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/business";

interface FaqAccordionProps {
  items: FaqItem[];
  accentColor?: "navy" | "green";
}

export function FaqAccordion({
  items,
  accentColor = "navy",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const ringClass =
    accentColor === "green"
      ? "focus-visible:ring-[#137B58]"
      : "focus-visible:ring-[#102D52]";

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="p-5 sm:p-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className={`flex w-full items-start justify-between gap-4 text-left font-display text-base font-semibold text-[#102D52] focus:outline-none focus-visible:ring-2 ${ringClass} rounded-lg`}
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`mt-0.5 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#C71F29]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
