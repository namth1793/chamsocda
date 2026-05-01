import { Router } from 'express';
import db from '../db/index.js';
const router = Router();

router.post('/', (req, res) => {
  try {
    const { fullname, email, message } = req.body;
    if (!fullname || !email || !message)
      return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res.status(400).json({ message: 'Email không đúng định dạng' });
    if (message.length < 10)
      return res.status(400).json({ message: 'Nội dung quá ngắn (tối thiểu 10 ký tự)' });

    db.prepare('INSERT INTO contacts (fullname,email,message) VALUES (?,?,?)').run(fullname, email, message);
    res.status(201).json({ message: 'Gửi liên hệ thành công! Chúng tôi sẽ phản hồi trong 24 giờ.' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
