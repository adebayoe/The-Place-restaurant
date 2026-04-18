import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DB_PATH = path.join(__dirname, 'db.json');
const JWT_SECRET = process.env.JWT_SECRET || 'the-place-secret-key-123';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

async function initDB() {
  try {
    await fs.access(DB_PATH);
  } catch {
    const initialData = {
      menu: [
        { id: '1', name: 'Truffle Risotto', description: 'Creamy carnaroli rice with black truffle and parmesan.', price: 28, category: 'Mains', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=2070&auto=format&fit=crop' },
        { id: '2', name: 'Wagyu Ribeye', description: 'Grade A5 Wagyu beef served with bone marrow butter.', price: 85, category: 'Mains', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop' },
        { id: '3', name: 'Burrata Salad', description: 'Fresh burrata, heirloom tomatoes, balsamic glaze.', price: 18, category: 'Starters', image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9ebc4a5?q=80&w=1974&auto=format&fit=crop' }
      ],
      reservations: [],
      blog: [
        { id: '1', title: 'The Art of Plating', content: 'Explore the secrets behind our visually stunning dishes...', date: new Date().toISOString(), slug: 'art-of-plating', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop' }
      ],
      settings: {
        theme: {
          primary: '#000000',
          accent: '#c5a368',
          text: '#ffffff'
        },
        sections: {
          hero: true,
          menu: true,
          about: true,
          blog: true,
          testimonials: true
        }
      },
      testimonials: [
        { id: '1', name: 'James Wilson', role: 'Food Critic', content: 'An unparalleled dining experience in the heart of the city.' }
      ],
      contactSubmissions: []
    };
    await fs.writeFile(DB_PATH, JSON.stringify(initialData, null, 2));
  }
}

async function getDB() {
  const data = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

async function saveDB(data: any) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
}

async function startServer() {
  await initDB();
  const app = express();
  app.use(express.json());
  app.use(cookieParser());

  // --- API Routes ---

  // Auth
  app.post('/api/auth/login', (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
      const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
      res.cookie('token', token, { httpOnly: true });
      return res.json({ success: true });
    }
    res.status(401).json({ error: 'Invalid password' });
  });

  app.post('/api/auth/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ success: true });
  });

  app.get('/api/auth/verify', (req, res) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: 'Not authenticated' });
    try {
      jwt.verify(token, JWT_SECRET);
      res.json({ success: true });
    } catch {
      res.status(401).json({ error: 'Invalid token' });
    }
  });

  // Admin Middleware
  const adminOnly = (req: any, res: any, next: any) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: 'Not authenticated' });
    try {
      jwt.verify(token, JWT_SECRET);
      next();
    } catch {
      res.status(401).json({ error: 'Invalid token' });
    }
  };

  // Data endpoints
  app.get('/api/data', async (req, res) => {
    const db = await getDB();
    res.json(db);
  });

  app.post('/api/reservations', async (req, res) => {
    const db = await getDB();
    const reservation = {
      ...req.body,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    db.reservations.push(reservation);
    await saveDB(db);
    res.json(reservation);
  });

  app.post('/api/contact', async (req, res) => {
    const db = await getDB();
    const submission = { ...req.body, id: Date.now().toString(), createdAt: new Date().toISOString() };
    db.contactSubmissions.push(submission);
    await saveDB(db);
    res.json({ success: true });
  });

  // Protected Admin endpoints
  app.put('/api/admin/menu', adminOnly, async (req, res) => {
    const db = await getDB();
    db.menu = req.body;
    await saveDB(db);
    res.json(db.menu);
  });

  app.put('/api/admin/blog', adminOnly, async (req, res) => {
    const db = await getDB();
    db.blog = req.body;
    await saveDB(db);
    res.json(db.blog);
  });

  app.put('/api/admin/reservations', adminOnly, async (req, res) => {
    const db = await getDB();
    db.reservations = req.body;
    await saveDB(db);
    res.json(db.reservations);
  });

  app.put('/api/admin/settings', adminOnly, async (req, res) => {
    const db = await getDB();
    db.settings = req.body;
    await saveDB(db);
    res.json(db.settings);
  });

  // --- Vite / Static Assets ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
