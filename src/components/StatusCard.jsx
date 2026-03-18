import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const accentStyles = {
  brand: 'bg-brand-50 text-brand-700',
  glow: 'bg-orange-50 text-orange-700',
  ink: 'bg-slate-100 text-ink-700',
};

export default function StatusCard({ icon: Icon, title, description, action, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
      className="mt-8 rounded-[28px] bg-white/85 p-8 text-center shadow-card backdrop-blur"
    >
      <div className={clsx('mx-auto flex h-14 w-14 items-center justify-center rounded-2xl', accentStyles[accent])}>
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-2xl font-bold tracking-tight text-ink-700">{title}</h3>
      <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-ink-500">{description}</p>
      {action ? (
        <button
          type="button"
          onClick={action.onClick}
          className="mt-6 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-ink-700 px-6 py-3 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
        >
          {action.label}
        </button>
      ) : null}
    </motion.div>
  );
}
