"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.5 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-8rem)] flex-col overflow-hidden">
      {/* Cinematic layered background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c] via-[#060608] to-background" />
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute left-1/2 top-0 h-[120%] w-[80%] -translate-x-1/2 animate-pulse-glow bg-[radial-gradient(ellipse_at_top,rgba(46,107,255,0.14),transparent_60%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-background to-transparent" />

      {/* Ghost display wordmark */}
      <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[22vw] font-bold uppercase leading-none text-stroke opacity-40 lg:text-[16rem]">
        Neutral
      </span>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-ns relative z-10 flex flex-1 flex-col items-center justify-center pb-24 pt-10 text-center"
      >
        <motion.div variants={item} className="mb-10">
          <Logo size="lg" />
        </motion.div>

        <motion.h1
          variants={item}
          className="text-balance font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Engineered for
          <br />
          <span className="text-accent text-glow">the Modern Mind</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
        >
          Premium Swiss streetwear. Zero branding. Technical precision. Luxury minimalism.
          Designed in Zurich, worn by the modern mind.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/shop/men"
            className="bg-white px-7 py-4 font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-black transition-colors hover:bg-accent hover:text-white"
          >
            Shop Men
          </Link>
          <Link
            href="/shop/women"
            className="bg-white px-7 py-4 font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-black transition-colors hover:bg-accent hover:text-white"
          >
            Shop Women
          </Link>
          <Link
            href="/collection/new"
            className="border border-white/30 px-7 py-4 font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-white transition-colors hover:border-accent hover:text-accent"
          >
            Latest Collection
          </Link>
          <Link
            href="/collection/bestsellers"
            className="border border-white/30 px-7 py-4 font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-white transition-colors hover:border-accent hover:text-accent"
          >
            New Arrivals
          </Link>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-16 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-[0.6rem] uppercase tracking-[0.4em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}