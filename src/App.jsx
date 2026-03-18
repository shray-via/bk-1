import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Library, Sparkles, RefreshCcw, Star } from 'lucide-react';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import StatusCard from './components/StatusCard';

export default function App() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/categories');
      setCategories(response.data);
    } catch (err) {
      setError('We could not load your recommendations right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <main className="min-h-screen text-ink-700">
      <Hero />

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="-mt-8 grid gap-4 rounded-[28px] bg-white/80 p-5 shadow-card backdrop-blur md:grid-cols-3 md:p-6"
        >
          {[
            { icon: Library, label: 'Curated categories', value: '3 shelves' },
            { icon: BookOpen, label: 'Fresh picks', value: '30 books' },
            { icon: Sparkles, label: 'Reading mood', value: 'New & notable' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <item.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-ink-500">{item.label}</p>
                <p className="text-lg font-semibold text-ink-700">{item.value}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Discover</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-700 md:text-4xl">Browse your next favorite read</h2>
          </div>
          <button
            type="button"
            onClick={loadCategories}
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full bg-ink-700 px-5 py-3 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
          >
            <RefreshCcw className="h-4 w-4" />
            Refresh
          </button>
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <StatusCard
              key="loading"
              icon={BookOpen}
              title="Loading recommendations"
              description="We are pulling together a fresh stack of books for you."
              accent="brand"
            />
          ) : error ? (
            <StatusCard
              key="error"
              icon={RefreshCcw}
              title="Something went wrong"
              description={error}
              action={{ label: 'Try again', onClick: loadCategories }}
              accent="glow"
            />
          ) : categories.length === 0 ? (
            <StatusCard
              key="empty"
              icon={Star}
              title="No recommendations yet"
              description="Check back soon for a new set of editor-picked books."
              accent="ink"
            />
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="mt-8 space-y-8"
            >
              {categories.map((category, index) => (
                <CategorySection key={category.id} category={category} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
