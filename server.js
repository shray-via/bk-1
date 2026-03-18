import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

const seedData = [
  {
    name: 'Fiction Escapes',
    description: 'Fresh page-turners with unforgettable characters and immersive worlds.',
    books: [
      {
        title: 'The Ministry of Time',
        author: 'Kaliane Bradley',
        description: 'A witty time-slip romance wrapped in espionage, history, and sharp emotional stakes.',
        tag: 'Time-bending',
        coverColor: 'from-brand-500 to-brand-700',
      },
      {
        title: 'James',
        author: 'Percival Everett',
        description: 'A bold reimagining of an American classic with urgency, humor, and a powerful voice.',
        tag: 'Literary buzz',
        coverColor: 'from-ink-500 to-ink-700',
      },
      {
        title: 'Anita de Monte Laughs Last',
        author: 'Xochitl Gonzalez',
        description: 'A smart campus novel about art, ambition, and the stories institutions choose to keep.',
        tag: 'Sharp & stylish',
        coverColor: 'from-glow-300 to-glow-500',
      },
      {
        title: 'Martyr!',
        author: 'Kaveh Akbar',
        description: 'A searching, funny, and emotionally electric novel about grief, art, and the hunger for meaning.',
        tag: 'Inventive voice',
        coverColor: 'from-brand-400 to-glow-500',
      },
      {
        title: 'Real Americans',
        author: 'Rachel Khong',
        description: 'A multigenerational story that blends family secrets, identity, and ambition with sweeping heart.',
        tag: 'Big family saga',
        coverColor: 'from-ink-600 to-brand-500',
      },
      {
        title: 'The Hunter',
        author: 'Tana French',
        description: 'A simmering literary mystery set in a small Irish village where loyalties turn dangerous.',
        tag: 'Slow-burn suspense',
        coverColor: 'from-glow-500 to-ink-700',
      },
      {
        title: 'Wandering Stars',
        author: 'Tommy Orange',
        description: 'A powerful novel tracing generations of trauma, survival, and resilience across Native lives.',
        tag: 'Generational epic',
        coverColor: 'from-brand-600 to-glow-400',
      },
      {
        title: 'The Paris Novel',
        author: 'Ruth Reichl',
        description: 'A transportive coming-of-age story filled with food, style, and the thrill of reinvention.',
        tag: 'Atmospheric escape',
        coverColor: 'from-glow-300 to-brand-700',
      },
      {
        title: 'Long Island',
        author: 'Colm Tóibín',
        description: 'A quietly devastating portrait of marriage, longing, and the lives shaped by old choices.',
        tag: 'Elegant drama',
        coverColor: 'from-ink-500 to-glow-400',
      },
      {
        title: 'All Fours',
        author: 'Miranda July',
        description: 'A daring, offbeat novel about desire, reinvention, and the strange freedoms of midlife.',
        tag: 'Bold & original',
        coverColor: 'from-brand-500 to-ink-700',
      },
    ],
  },
  {
    name: 'Ideas & Insight',
    description: 'New nonfiction picks that make you think differently about work, culture, and life.',
    books: [
      {
        title: 'The Anxious Generation',
        author: 'Jonathan Haidt',
        description: 'A conversation-starting look at childhood, technology, and what constant connectivity is changing.',
        tag: 'Big conversation',
        coverColor: 'from-brand-500 to-glow-500',
      },
      {
        title: 'Slow Productivity',
        author: 'Cal Newport',
        description: 'A practical guide to doing meaningful work at a sustainable pace without burning out.',
        tag: 'Work smarter',
        coverColor: 'from-ink-500 to-brand-600',
      },
      {
        title: 'Knife',
        author: 'Salman Rushdie',
        description: 'A deeply personal reflection on survival, art, and the meaning of freedom after violence.',
        tag: 'Memoir',
        coverColor: 'from-glow-500 to-brand-700',
      },
      {
        title: 'The Creative Act',
        author: 'Rick Rubin',
        description: 'A reflective guide to creativity that invites artists and thinkers to notice more and make bravely.',
        tag: 'Creative practice',
        coverColor: 'from-ink-700 to-brand-500',
      },
      {
        title: 'Poverty, by America',
        author: 'Matthew Desmond',
        description: 'A clear-eyed argument about how poverty persists and what shared responsibility could look like.',
        tag: 'Social analysis',
        coverColor: 'from-brand-600 to-glow-500',
      },
      {
        title: 'How to Know a Person',
        author: 'David Brooks',
        description: 'A warm, practical book about attention, empathy, and building deeper human connection.',
        tag: 'Relationships',
        coverColor: 'from-glow-400 to-brand-600',
      },
      {
        title: 'The Age of Magical Overthinking',
        author: 'Amanda Montell',
        description: 'A witty exploration of cognitive biases and the strange shortcuts our brains take every day.',
        tag: 'Mind & culture',
        coverColor: 'from-brand-500 to-glow-400',
      },
      {
        title: 'Cue the Sun!',
        author: 'Emily Nussbaum',
        description: 'A lively history of reality television that doubles as a smart study of modern entertainment.',
        tag: 'Pop culture',
        coverColor: 'from-glow-500 to-ink-600',
      },
      {
        title: 'Challenger',
        author: 'Adam Higginbotham',
        description: 'A gripping account of the Challenger disaster and the institutional failures behind it.',
        tag: 'Investigative history',
        coverColor: 'from-ink-600 to-brand-700',
      },
      {
        title: 'The Wide Wide Sea',
        author: 'Hampton Sides',
        description: 'A vivid narrative of Captain Cook’s final voyage, ambition, and collision with the unknown.',
        tag: 'Adventure history',
        coverColor: 'from-brand-400 to-ink-700',
      },
    ],
  },
  {
    name: 'Fantasy & Sci-Fi',
    description: 'Speculative adventures packed with wonder, danger, and inventive worldbuilding.',
    books: [
      {
        title: 'The Tainted Cup',
        author: 'Robert Jackson Bennett',
        description: 'A brilliantly strange fantasy mystery where altered investigators solve impossible crimes.',
        tag: 'Mystery fantasy',
        coverColor: 'from-brand-600 to-ink-700',
      },
      {
        title: 'The Book of Love',
        author: 'Kelly Link',
        description: 'A genre-blurring tale of magic, grief, and second chances with a dreamlike edge.',
        tag: 'Enchanting',
        coverColor: 'from-glow-300 to-brand-600',
      },
      {
        title: 'Service Model',
        author: 'Adrian Tchaikovsky',
        description: 'A darkly funny robot odyssey exploring purpose, collapse, and what remains after the end.',
        tag: 'Robot satire',
        coverColor: 'from-ink-700 to-glow-500',
      },
      {
        title: 'The Familiar',
        author: 'Leigh Bardugo',
        description: 'A lush historical fantasy of magic, survival, and dangerous patronage in the Golden Age of Spain.',
        tag: 'Historical fantasy',
        coverColor: 'from-glow-400 to-brand-700',
      },
      {
        title: 'Alien Clay',
        author: 'Adrian Tchaikovsky',
        description: 'A tense planetary survival story where exile, evolution, and alien ecosystems collide.',
        tag: 'First contact',
        coverColor: 'from-brand-600 to-ink-700',
      },
      {
        title: 'The Mercy of Gods',
        author: 'James S. A. Corey',
        description: 'A large-scale space opera with political pressure, existential threat, and propulsive momentum.',
        tag: 'Epic space opera',
        coverColor: 'from-ink-500 to-glow-500',
      },
      {
        title: 'Someone You Can Build a Nest In',
        author: 'John Wiswell',
        description: 'A strange, tender monster romance that is equal parts grotesque, funny, and heartfelt.',
        tag: 'Monster love story',
        coverColor: 'from-glow-300 to-ink-700',
      },
      {
        title: 'Navola',
        author: 'Paolo Bacigalupi',
        description: 'A sweeping fantasy of dynastic power, betrayal, and coming of age in a city of intrigue.',
        tag: 'Political fantasy',
        coverColor: 'from-brand-500 to-glow-600',
      },
      {
        title: 'The Stardust Grail',
        author: 'Yume Kitasei',
        description: 'A fast-moving interstellar caper about ancient artifacts, identity, and impossible choices.',
        tag: 'Space heist',
        coverColor: 'from-glow-500 to-brand-600',
      },
      {
        title: 'A Sorceress Comes to Call',
        author: 'T. Kingfisher',
        description: 'A dark fairy-tale fantasy with menace, wit, and a heroine learning how to fight back.',
        tag: 'Dark fairy tale',
        coverColor: 'from-ink-700 to-brand-500',
      },
    ],
  },
];

try {
  const categoryCount = await prisma.category.count();
  if (categoryCount === 0) {
    for (const category of seedData) {
      await prisma.category.create({
        data: {
          name: category.name,
          description: category.description,
          books: {
            create: category.books,
          },
        },
      });
    }
    console.log('Seeded book recommendations');
  }
} catch (error) {
  console.error('Seed skipped:', error.message);
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/categories', async (req, res) => {
  try {
    const desiredBooksPerCategory = 10;
    const bookCount = await prisma.book.count();

    if (bookCount < seedData.length * desiredBooksPerCategory) {
      for (const category of seedData) {
        const existingCategory = await prisma.category.findUnique({
          where: { name: category.name },
          include: { books: true },
        });

        if (!existingCategory) {
          await prisma.category.create({
            data: {
              name: category.name,
              description: category.description,
              books: {
                create: category.books.slice(0, desiredBooksPerCategory),
              },
            },
          });
          continue;
        }

        if (existingCategory.books.length < desiredBooksPerCategory) {
          const existingTitles = new Set(existingCategory.books.map((book) => book.title));
          const missingBooks = category.books
            .filter((book) => !existingTitles.has(book.title))
            .slice(0, desiredBooksPerCategory - existingCategory.books.length);

          if (missingBooks.length > 0) {
            await prisma.book.createMany({
              data: missingBooks.map((book) => ({
                ...book,
                categoryId: existingCategory.id,
              })),
            });
          }
        }
      }
    }

    const categories = await prisma.category.findMany({
      include: {
        books: {
          orderBy: { createdAt: 'asc' },
          take: desiredBooksPerCategory,
        },
      },
      orderBy: { id: 'asc' },
    });

    res.json(categories);
  } catch (error) {
    console.error('GET /api/categories failed:', error.message);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

const server = app.listen(process.env.PORT || 3001);

process.on('SIGTERM', () => {
  prisma.$disconnect();
  server.close();
});
