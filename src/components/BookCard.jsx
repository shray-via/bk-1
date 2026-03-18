import React from 'react';
import { motion } from 'framer-motion';
import { BookText, Sparkles } from 'lucide-react';

export default function BookCard({ book, delay }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className="group flex h-full flex-col rounded-[24px] bg-[#fffdf9] p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-card"
    >
      <div className={`flex h-40 items-end rounded-[20px] bg-gradient-to-br ${book.coverColor} p-4 text-white`}>
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">
            <Sparkles className="h-4 w-4" />
            {book.tag}
          </p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight">{book.title}</h3>
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-base font-semibold text-ink-700">{book.author}</p>
        <p className="mt-3 flex-1 text-base leading-relaxed text-ink-500">{book.description}</p>
        <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
          <BookText className="h-4 w-4" />
          Recommended new release
        </div>
      </div>
    </motion.article>
  );
}
