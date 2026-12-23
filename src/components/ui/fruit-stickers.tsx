"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Round fruit badges you can drag around the footer.
 * Colors come from the page: tomato, forest, and the yellow of the skill bricks.
 */

const TOMATO = "#c23a2c";
const TOMATO_DEEP = "#8c241b";
const LEAF = "#4f8a5b";
const LEAF_DEEP = "#2f5d44";
const YELLOW = "#f0c24b";
const ORANGE = "#e8892f";
const INK = "#1c3d32";

function Strawberry() {
  return (
    <svg viewBox="0 0 96 96" className="size-full" fill="none">
      <path d="M48 88C28 76 14 58 16 40c1-12 12-18 32-18s31 6 32 18c2 18-12 36-32 48Z" fill={TOMATO} />
      <path d="M26 36c2 14 10 28 22 40" stroke={TOMATO_DEEP} strokeWidth="3" strokeLinecap="round" opacity=".35" />
      <g fill={YELLOW}>
        <ellipse cx="34" cy="44" rx="2" ry="3" />
        <ellipse cx="48" cy="40" rx="2" ry="3" />
        <ellipse cx="62" cy="44" rx="2" ry="3" />
        <ellipse cx="40" cy="58" rx="2" ry="3" />
        <ellipse cx="56" cy="58" rx="2" ry="3" />
        <ellipse cx="48" cy="72" rx="2" ry="3" />
      </g>
      <path d="M48 26 34 14l8 14-18-2 14 10h20l14-10-18 2 8-14-14 12Z" fill={LEAF} />
      <path d="M48 26V10" stroke={LEAF_DEEP} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Lemon() {
  return (
    <svg viewBox="6 14 84 68" className="size-full" fill="none">
      <path
        d="M10 50c0-3 3-5 6-6 4-14 16-24 32-24s28 10 32 24c3 1 6 3 6 6s-3 5-6 6c-4 14-16 24-32 24S20 70 16 56c-3-1-6-3-6-6Z"
        fill={YELLOW}
      />
      <path d="M26 40c6-10 16-14 26-12" stroke="#fff8d8" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <path d="M52 22c2-8 10-12 18-10-1 8-8 14-18 10Z" fill={LEAF} />
      <path d="M52 22c5-3 10-5 14-7" stroke={LEAF_DEEP} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function OrangeSlice() {
  return (
    <svg viewBox="0 0 96 96" className="size-full" fill="none">
      <circle cx="48" cy="48" r="38" fill={ORANGE} />
      <circle cx="48" cy="48" r="32" fill="#fff4dc" />
      <g fill="#f6a640">
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d="M48 48 48 20a28 28 0 0 1 19.8 8.2Z"
            transform={`rotate(${i * 45} 48 48)`}
            stroke="#fff4dc"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        ))}
      </g>
      <circle cx="48" cy="48" r="4" fill="#fff4dc" />
    </svg>
  );
}

function Cherries() {
  return (
    <svg viewBox="8 10 88 80" className="size-full" fill="none">
      <path d="M32 62c4-22 16-36 36-46M64 66c0-22 2-38 4-50" stroke={LEAF_DEEP} strokeWidth="4" strokeLinecap="round" />
      <path d="M68 16c8-6 18-4 22 2-8 6-16 6-22-2Z" fill={LEAF} />
      <circle cx="28" cy="68" r="17" fill={TOMATO} />
      <circle cx="64" cy="72" r="17" fill={TOMATO} />
      <path d="M20 62c1-5 5-8 10-9M56 66c1-5 5-8 10-9" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

function Watermelon() {
  return (
    <svg viewBox="4 30 88 66" className="size-full" fill="none">
      <path d="M8 40a40 40 0 0 0 80 0Z" fill={LEAF_DEEP} />
      <path d="M13 40a35 35 0 0 0 70 0Z" fill="#cfe5b8" />
      <path d="M17 40a31 31 0 0 0 62 0Z" fill={TOMATO} />
      <g fill={INK}>
        <ellipse cx="36" cy="52" rx="2" ry="3.5" transform="rotate(-15 36 52)" />
        <ellipse cx="48" cy="58" rx="2" ry="3.5" />
        <ellipse cx="60" cy="52" rx="2" ry="3.5" transform="rotate(15 60 52)" />
        <ellipse cx="48" cy="46" rx="2" ry="3.5" />
      </g>
    </svg>
  );
}

function Pear() {
  return (
    <svg viewBox="16 6 64 86" className="size-full" fill="none">
      <path d="M48 24c10 0 14 10 14 18 0 6 12 10 12 28 0 12-12 20-26 20S22 82 22 70c0-18 12-22 12-28 0-8 4-18 14-18Z" fill="#a9c75a" />
      <path d="M36 52c-4 8-6 14-4 22" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".5" />
      <path d="M48 24c0-6 2-10 4-14" stroke="#6b4a2a" strokeWidth="4" strokeLinecap="round" />
      <path d="M52 14c6-6 14-4 18 0-6 6-14 6-18 0Z" fill={LEAF} />
    </svg>
  );
}

type Sticker = {
  id: string;
  art: ReactNode;
  /** Badge disc color. */
  tint: string;
  /** Position inside the headline block. */
  className: string;
  rotate: number;
  delay: number;
};

const stickers: Sticker[] = [
  { id: "orange", art: <OrangeSlice />, tint: "#f7d9a8", className: "left-[18%] top-[-2%] hidden size-16 md:block", rotate: 6, delay: 0 },
  { id: "cherries", art: <Cherries />, tint: "#cfe5d6", className: "left-[8%] top-[-4%] size-16 md:left-[60%] md:top-[-6%] md:size-24", rotate: -6, delay: 0.08 },
  { id: "strawberry", art: <Strawberry />, tint: "#d9e6c3", className: "right-[6%] top-[-6%] size-14 md:right-[10%] md:size-20", rotate: -10, delay: 0.16 },
  { id: "watermelon", art: <Watermelon />, tint: "#f6e3b0", className: "left-[3%] top-[84%] size-16 md:left-[6%] md:top-[70%] md:size-24", rotate: -8, delay: 0.24 },
  { id: "lemon", art: <Lemon />, tint: "#f2a58f", className: "left-[26%] top-[92%] size-14 md:left-[19%] md:top-[84%] md:size-20", rotate: 10, delay: 0.32 },
  { id: "pear", art: <Pear />, tint: "#f4c3b3", className: "right-[4%] top-[90%] size-16 md:right-[6%] md:top-[72%] md:size-24", rotate: 8, delay: 0.4 },
];

/**
 * Round fruit badges you can drag. Place inside a `relative` block; they can be
 * dragged anywhere within the enclosing <footer>.
 */
export function FruitStickers() {
  const bounds = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  return (
    <div
      ref={(el) => {
        bounds.current = el?.closest("footer") ?? null;
      }}
      aria-hidden
      className="pointer-events-none absolute inset-0"
    >
      {stickers.map((s) => (
        <motion.div
          key={s.id}
          drag
          dragConstraints={bounds}
          dragElastic={0.15}
          dragMomentum={false}
          initial={reduce ? false : { opacity: 0, y: -40, scale: 0.6, rotate: s.rotate - 30 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotate: s.rotate }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: reduce ? 0 : s.delay }}
          whileHover={reduce ? undefined : { scale: 1.1, rotate: s.rotate + 8 }}
          whileTap={{ scale: 1.15 }}
          whileDrag={{ scale: 1.18, zIndex: 30, cursor: "grabbing" }}
          style={{
            rotate: s.rotate,
            background: s.tint,
            boxShadow: "0 0 0 3px var(--sticker-edge), 0 8px 16px var(--sticker-shadow)",
          }}
          className={`pointer-events-auto absolute flex cursor-grab touch-none items-center justify-center rounded-full select-none ${s.className}`}
        >
          <span className="size-[68%]">{s.art}</span>
        </motion.div>
      ))}
    </div>
  );
}
