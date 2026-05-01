import { Router } from 'express';
import db from '../db/index.js';
const router = Router();

router.get('/', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM categories ORDER BY id').all();
    res.json(rows);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
