import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db/index.js';
import { requireAdmin } from '../middleware/auth.js';
import { upload, cloudinary } from '../lib/cloudinary.js';

const router = Router();

// ── POST /api/admin/login ──────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin' });

    const user = db.prepare('SELECT * FROM users WHERE (username=? OR email=?) AND role=?')
                   .get(username, username, 'admin');
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: 'Tài khoản hoặc mật khẩu không đúng' });

    const token = jwt.sign(
      { id: user.id, username: user.username, role: 'admin' },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '8h' }
    );
    res.json({ token, user: { id: user.id, username: user.username, fullname: user.fullname } });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ── GET /api/admin/products ────────────────────────────────────────
router.get('/products', requireAdmin, (req, res) => {
  try {
    const { q = '', category = '', page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const where = ['1=1'];
    const params = [];

    if (q) { where.push('(p.name LIKE ? OR p.slug LIKE ?)'); params.push(`%${q}%`, `%${q}%`); }
    if (category) { where.push('p.category_id = ?'); params.push(parseInt(category)); }

    const whereSQL = where.join(' AND ');
    const { total } = db.prepare(`SELECT COUNT(*) as total FROM products p WHERE ${whereSQL}`).get(params);
    const products = db.prepare(
      `SELECT p.*, c.name as cat_name FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE ${whereSQL} ORDER BY p.id DESC LIMIT ? OFFSET ?`
    ).all([...params, parseInt(limit), offset]);

    res.json({ products, total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ── GET /api/admin/categories ──────────────────────────────────────
router.get('/categories', requireAdmin, (req, res) => {
  try {
    res.json(db.prepare('SELECT * FROM categories ORDER BY id').all());
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ── POST /api/admin/upload ─────────────────────────────────────────
router.post('/upload', requireAdmin, upload.single('image'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Không có file nào được upload' });
    res.json({ url: req.file.path, public_id: req.file.filename });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ── POST /api/admin/products ───────────────────────────────────────
router.post('/products', requireAdmin, (req, res) => {
  try {
    const {
      category_id, name, description, ingredients, how_to_use,
      price, discount_price, image, stock,
      is_new, is_bestseller, is_sale,
    } = req.body;

    if (!name || !price) return res.status(400).json({ message: 'Tên và giá là bắt buộc' });

    const slug = name.toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9\s-]/g, '').trim()
      .replace(/\s+/g, '-')
      + '-' + Date.now();

    const result = db.prepare(`
      INSERT INTO products
        (category_id,name,slug,description,ingredients,how_to_use,price,discount_price,image,stock,is_new,is_bestseller,is_sale)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)
    `).run(
      category_id || null, name, slug,
      description || '', ingredients || '', how_to_use || '',
      parseFloat(price), discount_price ? parseFloat(discount_price) : null,
      image || '',
      parseInt(stock) || 100,
      is_new ? 1 : 0, is_bestseller ? 1 : 0, is_sale ? 1 : 0,
    );

    const product = db.prepare('SELECT * FROM products WHERE id=?').get(result.lastInsertRowid);
    res.status(201).json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ── PUT /api/admin/products/:id ────────────────────────────────────
router.put('/products/:id', requireAdmin, (req, res) => {
  try {
    const {
      category_id, name, description, ingredients, how_to_use,
      price, discount_price, image, stock,
      is_new, is_bestseller, is_sale,
    } = req.body;

    const existing = db.prepare('SELECT id FROM products WHERE id=?').get(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    if (!name || !price) return res.status(400).json({ message: 'Tên và giá là bắt buộc' });

    db.prepare(`
      UPDATE products SET
        category_id=?, name=?, description=?, ingredients=?, how_to_use=?,
        price=?, discount_price=?, image=?, stock=?,
        is_new=?, is_bestseller=?, is_sale=?
      WHERE id=?
    `).run(
      category_id || null, name,
      description || '', ingredients || '', how_to_use || '',
      parseFloat(price), discount_price ? parseFloat(discount_price) : null,
      image || '',
      parseInt(stock) || 0,
      is_new ? 1 : 0, is_bestseller ? 1 : 0, is_sale ? 1 : 0,
      req.params.id,
    );

    const product = db.prepare('SELECT * FROM products WHERE id=?').get(req.params.id);
    res.json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ── DELETE /api/admin/products/:id ────────────────────────────────
router.delete('/products/:id', requireAdmin, (req, res) => {
  try {
    const product = db.prepare('SELECT * FROM products WHERE id=?').get(req.params.id);
    if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });

    // Xóa ảnh Cloudinary nếu có public_id
    if (product.image && product.image.includes('cloudinary')) {
      const parts = product.image.split('/');
      const folder = parts[parts.length - 2];
      const fname  = parts[parts.length - 1].split('.')[0];
      cloudinary.uploader.destroy(`${folder}/${fname}`).catch(() => {});
    }

    db.prepare('DELETE FROM products WHERE id=?').run(req.params.id);
    res.json({ message: 'Đã xóa sản phẩm' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
