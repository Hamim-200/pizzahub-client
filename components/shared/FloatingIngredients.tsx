"use client";

import { motion, useReducedMotion } from "motion/react";

type Kind = "tomato" | "olive" | "basil" | "mushroom";

function Art({ kind }: { kind: Kind }) {
  switch (kind) {
    case "tomato":
      return (
        <svg viewBox="0 0 64 64" className="size-full">
          <circle cx="32" cy="37" r="24" fill="#e11d2e" />
          <path d="M32 12c-4 4-10 4-14 2 4 6 10 8 14 6 4 2 10 0 14-6-4 2-10 2-14-2z" fill="#2f9e44" />
          <ellipse cx="23" cy="29" rx="6" ry="4" fill="#fff" opacity=".25" />
        </svg>
      );
    case "olive":
      return (
        <svg viewBox="0 0 64 64" className="size-full">
          <ellipse cx="32" cy="34" rx="22" ry="26" fill="#55741b" />
          <circle cx="32" cy="22" r="7" fill="#b91c1c" />
          <ellipse cx="24" cy="38" rx="4" ry="8" fill="#fff" opacity=".15" />
        </svg>
      );
    case "basil":
      return (
        <svg viewBox="0 0 64 64" className="size-full">
          <path d="M6 58C6 28 28 6 58 6c0 30-22 52-52 52z" fill="#2f9e44" />
          <path d="M10 54 46 18" stroke="#bbf7d0" strokeWidth="2" fill="none" />
        </svg>
      );
    case "mushroom":
      return (
        <svg viewBox="0 0 64 64" className="size-full">
          <path d="M4 36C4 18 17 6 32 6s28 12 28 30z" fill="#d6ad82" />
          <rect x="24" y="34" width="16" height="22" rx="7" fill="#f3e3cb" />
        </svg>
      );
  }
}

interface Item {
  kind: Kind;
  className: string;
  rotate: number;
  duration: number;
}

const ITEMS: Item[] = [
  { kind: "basil", className: "left-[4%] top-[12%] size-16 lg:size-20", rotate: -20, duration: 6 },
  { kind: "olive", className: "left-[10%] top-[44%] size-12 lg:size-14", rotate: 15, duration: 7 },
  { kind: "tomato", className: "left-[3%] bottom-[10%] size-16 lg:size-20", rotate: -10, duration: 5.5 },
  { kind: "mushroom", className: "right-[6%] top-[8%] size-14 lg:size-16", rotate: 12, duration: 6.5 },
  { kind: "tomato", className: "right-[3%] top-[38%] size-16 lg:size-20", rotate: 8, duration: 7 },
  { kind: "basil", className: "right-[8%] bottom-[8%] size-16 lg:size-20", rotate: 25, duration: 6 },
];

// Decorative ingredients that float gently around the hero. Hidden on small screens.
export function FloatingIngredients() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block" aria-hidden="true">
      {ITEMS.map((item, index) => (
        <motion.div
          key={index}
          className={`absolute ${item.className}`}
          style={{ rotate: item.rotate }}
          animate={reduceMotion ? undefined : { y: [0, -16, 0], rotate: [item.rotate, item.rotate + 8, item.rotate] }}
          transition={{ duration: item.duration, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
        >
          <Art kind={item.kind} />
        </motion.div>
      ))}
    </div>
  );
}