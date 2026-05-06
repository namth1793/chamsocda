# HƯỚNG DẪN CÀI ĐẶT & CHẠY WEBSITE SKINCAREVN

Website bán hàng chăm sóc da — Stack: Node.js + Express + SQLite (Backend) | React 18 + Vite + Tailwind CSS (Frontend)

---

## YÊU CẦU HỆ THỐNG

Trước khi bắt đầu, đảm bảo máy tính đã cài đặt:

| Phần mềm | Phiên bản tối thiểu | Link tải |
|----------|---------------------|----------|
| **Node.js** | >= 20.0.0 | https://nodejs.org (chọn bản LTS) |
| **Git** (tuỳ chọn) | Bất kỳ | https://git-scm.com |

> **Kiểm tra Node.js đã cài chưa:** Mở CMD hoặc PowerShell, gõ:
> ```
> node -v
> npm -v
> ```
> Nếu thấy số phiên bản hiện ra là đã sẵn sàng.

---

## CẤU TRÚC THƯ MỤC

```
cham_soc_da/
├── backend/          ← API Server (Node.js + Express + SQLite)
│   ├── db/           ← Cơ sở dữ liệu & seed data
│   ├── routes/       ← Các API endpoint
│   ├── middleware/   ← JWT auth middleware
│   └── server.js     ← File khởi động server
├── frontend/         ← Giao diện người dùng (React 18 + Vite)
│   └── src/          ← Source code React
├── install.bat       ← Script cài đặt (chạy 1 lần đầu)
└── start.bat         ← Script khởi động website
```

---

## BƯỚC 1: LẤY CODE VỀ MÁY

### Nếu có file ZIP:
1. Giải nén file ZIP vào thư mục bất kỳ (ví dụ: `C:\cham_soc_da`)
2. Mở thư mục vừa giải nén

### Nếu dùng Git:
```bash
git clone <đường_dẫn_repo> cham_soc_da
cd cham_soc_da
```

---

## BƯỚC 2: CÀI ĐẶT (Chỉ làm 1 lần)

### Cách nhanh — Chạy file `install.bat`:
1. Vào thư mục gốc `cham_soc_da/`
2. Double-click vào file **`install.bat`**
3. Chờ quá trình cài đặt hoàn tất (có thể mất 2–5 phút tuỳ tốc độ mạng)
4. Khi thấy **"CÀI ĐẶT HOÀN TẤT!"** là xong

### Cách thủ công (nếu install.bat lỗi):
Mở CMD, điều hướng vào thư mục dự án rồi chạy lần lượt:

```bash
# Cài backend
cd backend
npm install

# Cài frontend
cd ..\frontend
npm install
```

---

## BƯỚC 3: KHỞI ĐỘNG WEBSITE

### Cách nhanh — Chạy file `start.bat`:
1. Double-click vào file **`start.bat`**
2. Chờ khoảng 3–5 giây
3. Trình duyệt sẽ **tự động mở** tại địa chỉ `http://localhost:5173`

> Sẽ có 2 cửa sổ CMD mở ra — **đừng đóng** chúng khi đang dùng website:
> - Cửa sổ màu tím: **Backend** đang chạy
> - Cửa sổ màu xanh: **Frontend** đang chạy

### Cách thủ công:
Mở **2 cửa sổ CMD riêng biệt**:

**Cửa sổ 1 — Backend:**
```bash
cd cham_soc_da\backend
npm run dev
```
Chờ thấy dòng: `🌸 SkincareVN Backend → http://localhost:5013`

**Cửa sổ 2 — Frontend:**
```bash
cd cham_soc_da\frontend
npm run dev
```
Chờ thấy dòng: `Local: http://localhost:5173/`

---

## CÁC ĐỊA CHỈ TRUY CẬP

| Mục đích | Địa chỉ |
|----------|---------|
| **Website chính** | http://localhost:5173 |
| **Trang Admin** | http://localhost:5173/admin |
| **API Backend** | http://localhost:5013/api |
| **Kiểm tra API** | http://localhost:5013/api/health |

---

## TÀI KHOẢN MẪU

### Tài khoản Admin:
| Thông tin | Giá trị |
|-----------|---------|
| Email | `admin@skincarevn.vn` |
| Mật khẩu | `admin123` |
| Quyền hạn | Quản lý toàn bộ website |

### Tạo tài khoản người dùng:
Vào trang **Đăng ký** tại `http://localhost:5173/register` để tự tạo tài khoản mới.

---

## DỮ LIỆU MẪU CÓ SẴN

Website được tự động khởi tạo dữ liệu mẫu khi chạy lần đầu, bao gồm:
- **32 sản phẩm** từ các thương hiệu: CeraVe, La Roche-Posay, COSRX, The Ordinary, Laneige, Anessa, v.v.
- **6 danh mục sản phẩm:** Sữa Rửa Mặt, Toner & Essence, Serum & Ampoule, Kem Dưỡng Ẩm, Kem Chống Nắng, Mặt Nạ

> Dữ liệu được lưu trong file SQLite tại `backend/data/skincare.db` — không cần cài MySQL hay XAMPP.

---

## CÁC TÍNH NĂNG WEBSITE

- Trang chủ với Hero banner, sản phẩm nổi bật, sản phẩm bán chạy
- Trang sản phẩm với bộ lọc theo danh mục, sắp xếp theo giá/mới nhất
- Trang chi tiết sản phẩm
- Giỏ hàng & đặt hàng
- Đăng ký / Đăng nhập tài khoản
- Trang liên hệ
- **Chatbot SkinBot** hỗ trợ tư vấn sản phẩm (góc phải màn hình)
- Trang Admin quản lý sản phẩm, đơn hàng, liên hệ

---

## XỬ LÝ LỖI THƯỜNG GẶP

### Lỗi: "node is not recognized"
**Nguyên nhân:** Node.js chưa được cài hoặc chưa thêm vào PATH.
**Cách sửa:** Tải và cài đặt Node.js tại https://nodejs.org, khởi động lại CMD sau khi cài.

### Lỗi: Port 5013 hoặc 5173 đang bị chiếm
**Nguyên nhân:** Có ứng dụng khác đang dùng cổng đó.
**Cách sửa:**
```bash
# Tìm process đang dùng port (ví dụ port 5013)
netstat -ano | findstr :5013
# Tắt process theo PID tìm được
taskkill /PID <số_PID> /F
```

### Lỗi: "Cannot find module" hoặc "node_modules not found"
**Nguyên nhân:** Chưa chạy `npm install`.
**Cách sửa:** Chạy lại `install.bat` hoặc chạy thủ công `npm install` trong cả 2 thư mục `backend/` và `frontend/`.

### Website mở ra nhưng không có sản phẩm
**Nguyên nhân:** Backend chưa chạy hoặc chạy bị lỗi.
**Cách sửa:** Kiểm tra cửa sổ CMD màu tím (Backend) có thông báo lỗi không. Thử truy cập http://localhost:5013/api/health — nếu không mở được là Backend đang tắt.

### Lỗi khi chạy install.bat: "Seed that bai"
**Nguyên nhân:** Thông báo này từ phiên bản cũ, có thể bỏ qua. Backend sẽ tự động tạo dữ liệu mẫu khi khởi động lần đầu.
**Cách sửa:** Cứ chạy `start.bat` bình thường, dữ liệu sẽ được tạo tự động.

---

## DỪNG WEBSITE

Đóng 2 cửa sổ CMD (Backend và Frontend) là website sẽ dừng.

Hoặc nhấn `Ctrl + C` trong mỗi cửa sổ CMD.

---

## HỖ TRỢ

Nếu gặp vấn đề không giải quyết được, hãy chụp màn hình thông báo lỗi trong cửa sổ CMD và gửi để được hỗ trợ.
