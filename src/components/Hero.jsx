import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookMarked } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(244,162,97,0.28),_transparent_30%)]" />
      <div className="relative mx-auto max-w-6xl rounded-[32px] bg-gradient-to-br from-ink-700 via-brand-700 to-brand-500 px-5 py-10 text-white shadow-card sm:px-8 md:px-10 md:py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
            <BookMarked className="h-4 w-4" />
            BookNest weekly picks
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            New book recommendations for every reading mood.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Explore three curated categories filled with standout new releases, thoughtful nonfiction, and imaginative adventures.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#categories"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-ink-700 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98]"
            >
              Start browsing
              <ArrowRight className="h-4 w-4" />
            </a>
            <div className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-6 py-3 text-base font-medium text-white/90">
              9 handpicked books waiting for you
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
