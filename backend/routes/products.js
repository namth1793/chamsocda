import { Router } from 'express';
import db from '../db/index.js';
const router = Router();

// GET /api/products
router.get('/', (req, res) => {
  try {
    const { category, filter, price, sort, page = 1, limit = 9, q } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const where = ['1=1'];
    const params = [];

    if (category) { where.push('p.category_id = ?'); params.push(parseInt(category)); }

    if (filter === 'new')        where.push('p.is_new = 1');
    if (filter === 'bestseller') where.push('p.is_bestseller = 1');
    if (filter === 'sale')       where.push('p.is_sale = 1');

    if (price === 'under200')  where.push('COALESCE(p.discount_price,p.price) < 200000');
    if (price === '200-500')   where.push('COALESCE(p.discount_price,p.price) BETWEEN 200000 AND 500000');
    if (price === 'above500')  where.push('COALESCE(p.discount_price,p.price) > 500000');

    if (q) { where.push('(p.name LIKE ? OR p.description LIKE ?)'); params.push(`%${q}%`, `%${q}%`); }

    const sortMap = {
      newest:     'p.created_at DESC',
      price_asc:  'COALESCE(p.discount_price,p.price) ASC',
      price_desc: 'COALESCE(p.discount_price,p.price) DESC',
      name_asc:   'p.name ASC',
    };
    const orderBy = sortMap[sort] || sortMap.newest;
    const whereSQL = where.join(' AND ');

    const { total } = db.prepare(
      `SELECT COUNT(*) as total FROM products p WHERE ${whereSQL}`
    ).get(params);

    const rows = db.prepare(
      `SELECT p.*, c.name as cat_name, c.icon as cat_icon
       FROM products p LEFT JOIN categories c ON p.category_id = c.id
       WHERE ${whereSQL} ORDER BY ${orderBy} LIMIT ? OFFSET ?`
    ).all([...params, parseInt(limit), offset]);

    res.json({ products: rows, total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  try {
    const product = db.prepare(
      `SELECT p.*, c.name as cat_name, c.id as cat_id
       FROM products p LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = ?`
    ).get(req.params.id);
    if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });

    const related = db.prepare(
      `SELECT * FROM products WHERE category_id = ? AND id != ? ORDER BY RANDOM() LIMIT 4`
    ).all(product.cat_id, product.id);

    res.json({ product, related });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
