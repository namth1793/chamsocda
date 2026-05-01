import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db/index.js';
import { requireAuth } from '../middleware/auth.js';
const router = Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { fullname, username, email, phone, address, password } = req.body;

    if (!fullname || !username || !email || !password)
      return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin bắt buộc' });

    if (!/^[a-zA-Z0-9_]{4,}$/.test(username))
      return res.status(400).json({ message: 'Tên tài khoản tối thiểu 4 ký tự, chỉ chữ/số/gạch dưới' });

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res.status(400).json({ message: 'Email không đúng định dạng' });

    if (password.length < 6)
      return res.status(400).json({ message: 'Mật khẩu tối thiểu 6 ký tự' });

    const existing = db.prepare('SELECT id FROM users WHERE username = ? OR email = ?').get(username, email);
    if (existing) return res.status(400).json({ message: 'Tên tài khoản hoặc email đã tồn tại' });

    const hash = await bcrypt.hash(password, 10);
    const result = db.prepare(
      'INSERT INTO users (fullname,username,email,phone,address,password) VALUES (?,?,?,?,?,?)'
    ).run(fullname, username, email, phone || null, address || null, hash);

    const token = jwt.sign({ id: result.lastInsertRowid, username, role: 'user' }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: result.lastInsertRowid, fullname, username, email, role: 'user' } });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: 'Vui lòng nhập tên tài khoản và mật khẩu' });

    const user = db.prepare('SELECT * FROM users WHERE username = ? OR email = ?').get(username, username);
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: 'Tên tài khoản hoặc mật khẩu không đúng' });

    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    const { password: _, ...userData } = user;
    res.json({ token, user: userData });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
  try {
    const user = db.prepare('SELECT id,fullname,username,email,phone,address,role FROM users WHERE id = ?').get(req.user.id);
    if (!user) return res.status(404).json({ message: 'Không tìm thấy người dùng' });
    res.json(user);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
