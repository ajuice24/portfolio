"use client";

import { motion, useReducedMotion } from "motion/react";
import { awards } from "@/data/portfolio";

/** One medal per award, in the page's tomato, forest, and brick yellow. */
const medals = [
  {
    disc: "radial-gradient(circle at 30% 25%, #fbe9a0, #e3b24a 55%, #b9822a)",
    rim: "#f5d77a",
    ink: "#5b3a0a",
    ribbon: "#a32e24",
    ribbonDeep: "#7d221a",
  },
  {
    disc: "radial-gradient(circle at 30% 25%, #4f8a6f, #2a5a47 55%, #1c3d32)",
    rim: "#8fbfa8",
    ink: "#f3eadf",
    ribbon: "#e0a93a",
    ribbonDeep: "#b9822a",
  },
  {
    disc: "radial-gradient(circle at 30% 25%, #d9503f, #a32e24 55%, #7d221a)",
    rim: "#f0a58f",
    ink: "#f3eadf",
    ribbon: "#2a5a47",
    ribbonDeep: "#1c3d32",
  },
] as const;

function Medal({ index, mark }: { index: number; mark: string }) {
  const m = medals[index % medals.length];
  const reduce = useReducedMotion();

  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2">
      <motion.div
        style={{ transformOrigin: "50% 0" }}
        initial={reduce ? false : { rotate: 16 }}
        whileInView={reduce ? undefined : { rotate: [16, -10, 6, -3, 0] }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.6, delay: index * 0.15, ease: "easeOut" }}
        whileHover={reduce ? undefined : { rotate: [0, -9, 6, -3, 0], transition: { duration: 1.1 } }}
        whileTap={reduce ? undefined : { rotate: [0, 8, -5, 0], transition: { duration: 0.8 } }}
        className="flex cursor-grab flex-col items-center"
      >
        <svg width="72" height="58" viewBox="0 0 72 58" aria-hidden className="-mb-3">
          <path d="M10 0h22l12 58H22Z" fill={m.ribbon} />
          <path d="M40 0h22L50 58H28Z" fill={m.ribbonDeep} />
          <path d="M10 0h22l3 14H13Z" fill="#000" opacity=".12" />
        </svg>
        <div
          className="flex size-24 items-center justify-center rounded-full shadow-[0_10px_20px_var(--sticker-shadow)]"
          style={{ background: m.disc, boxShadow: `0 0 0 4px ${m.rim}, 0 10px 20px var(--sticker-shadow)` }}
        >
          <div className="flex size-[76%] items-center justify-center rounded-full border-2 border-dashed" style={{ borderColor: m.ink, color: m.ink }}>
            <span className="px-1 text-center font-display text-lg leading-none font-bold tracking-tight">{mark}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Awards() {
  return (
    <section id="awards">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">Awards &amp; certifications</h2>
        <p className="mt-3 max-w-md text-muted-foreground">A few things I&apos;ve earned along the way. Give a medal a tap.</p>

        <ul className="mx-auto mt-16 grid max-w-md gap-y-20 md:mt-20 md:max-w-none md:grid-cols-3 md:gap-x-6">
          {awards.map((award, i) => (
            <li
              key={award.title}
              className="group relative mt-2 rounded-3xl border border-foreground/15 bg-card px-6 pt-44 pb-8 text-center shadow-[0_3px_0_var(--border)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
            >
              <span aria-hidden className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-foreground/60" />
              <Medal index={i} mark={award.mark} />
              <p className="text-sm tracking-wide text-accent uppercase">{award.year}</p>
              <h3 className="mt-2 font-display text-2xl leading-tight font-semibold tracking-tight">{award.title}</h3>
              <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted-foreground">{award.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
