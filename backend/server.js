import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import db from './db/index.js';
import productsRouter   from './routes/products.js';
import categoriesRouter from './routes/categories.js';
import authRouter       from './routes/auth.js';
import contactsRouter   from './routes/contacts.js';
import adminRouter      from './routes/admin.js';

const app  = express();
const PORT = process.env.PORT || 5013;

app.use(cors());
app.use(express.json());

app.use('/api/products',   productsRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/auth',       authRouter);
app.use('/api/contacts',   contactsRouter);
app.use('/api/admin',      adminRouter);
app.get('/api/health', (_, res) => res.json({ ok: true, time: new Date() }));

// Auto-seed nếu DB rỗng (lần đầu deploy)
const catCount = db.prepare('SELECT COUNT(*) as n FROM categories').get().n;
if (catCount === 0) {
  console.log('🌱 DB rỗng – đang seed dữ liệu mẫu...');
  await import('./db/seed.js');
}

app.listen(PORT, () => {
  console.log(`\n🌸 SkincareVN Backend → http://localhost:${PORT}\n`);
});
