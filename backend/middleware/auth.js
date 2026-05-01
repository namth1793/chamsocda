import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Chưa đăng nhập' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    next();
  } catch {
    res.status(401).json({ message: 'Token không hợp lệ' });
  }
}

export function requireAdmin(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Chưa đăng nhập' });
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    if (user.role !== 'admin') return res.status(403).json({ message: 'Không có quyền truy cập' });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Token không hợp lệ' });
  }
}
