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
    const categories = await prisma.category.findMany({
      include: {
        books: {
          orderBy: { createdAt: 'asc' },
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
