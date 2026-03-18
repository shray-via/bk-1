import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import BookCard from './BookCard';

export default function CategorySection({ category, index }) {
  return (
    <motion.section
      id={index === 0 ? 'categories' : undefined}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="rounded-[28px] bg-white/85 p-5 shadow-card backdrop-blur md:p-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700">
            <Compass className="h-4 w-4" />
            {category.name}
          </div>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-500">{category.description}</p>
        </div>
        <p className="text-sm font-medium text-ink-500">{category.books.length} books in this category</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {category.books.map((book, bookIndex) => (
          <BookCard key={book.id} book={book} delay={bookIndex * 0.08} />
        ))}
      </div>
    </motion.section>
  );
}
