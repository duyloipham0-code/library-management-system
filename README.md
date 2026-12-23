# Thư Viện Số TLU – Hệ thống quản lý mượn trả sách

## 1. Yêu cầu
- Node.js 18 trở lên (riêng phần chạy truy vấn SQL cần 22.5 trở lên). Tải bản LTS tại https://nodejs.org
- Trình duyệt Chrome, Edge hoặc Firefox.
- **Không cần cài thư viện nào** (không cần `npm install`): dự án chỉ dùng module có sẵn của Node.js.

Kiểm tra: `node -v`

## 2. Cấu hình
| Biến môi trường | Mặc định | Ý nghĩa |
|---|---|---|
| `PORT` | `3000` | Cổng chạy website |
| `ADMIN_EMAIL` | `admin@thuvien.local` | Email quản trị (viết thường) |
| `ADMIN_PASSWORD` | `12345678` | Mật khẩu quản trị (mật khẩu demo, nên đổi) |

PowerShell: `$env:PORT=4000; $env:ADMIN_PASSWORD="MatKhauMoi123"; node server.js`

macOS/Linux: `PORT=4000 ADMIN_PASSWORD=MatKhauMoi123 node server.js`

## 3. Cơ sở dữ liệu
- Dữ liệu thật: `database/library-db.json`, không cần cài hệ quản trị CSDL. Nếu tệp chưa có, server tự tạo dữ liệu mẫu.
- Lần chạy đầu, mật khẩu lưu dạng chữ thường (dữ liệu cũ) được tự chuyển sang dạng băm. Nên sao lưu tệp trước.
- `database/schema.sql`: mô hình quan hệ; `database/queries.sql`: các truy vấn mẫu.
- Tạo bản SQLite và chạy truy vấn: `node --experimental-sqlite database/import-json.js`
  (tạo `database/library.sqlite`; đây là bản sao để truy vấn, website không đọc tệp này).

## 4. Chạy website
```
cd QUAN-LY-THU-VIEN-CNPM
node server.js
```
Mở http://127.0.0.1:3000 (server chỉ nhận kết nối từ chính máy đang chạy). Dừng: `Ctrl + C`.

| Vai trò | Email | Mật khẩu |
|---|---|---|
| Thủ thư | admin@thuvien.local | 12345678 |
| Sinh viên | duyloipham0@gmail.com | 12345678 |

## 5. Kiểm thử
`node tests/test-backend.js` – chạy TC09–TC16 trên bản sao tạm, không đụng dữ liệu thật (cần cổng 3999 trống).

## 6. Kịch bản demo
1. Đăng nhập sinh viên, chọn sách, lập phiếu: tồn kho giảm.
2. Đăng xuất, đăng nhập thủ thư, mở "Phiếu mượn trả": phiếu quá hạn hiện tiền phạt.
3. Thu phạt, rồi "Trả sách": tồn kho tăng lại.
4. Mở "Quản lý & Thống kê".

Lưu ý: độc giả đang có phiếu quá hạn không được mượn thêm.

## 7. API
| Phương thức | Đường dẫn | Quyền |
|---|---|---|
| GET | `/api` | Khách: chỉ sách; độc giả: dữ liệu của mình; thủ thư: tất cả |
| GET | `/api/stats` | Thủ thư |
| POST | `/api/login`, `/api/register`, `/api/logout` | Công khai |
| POST | `/api/borrow` | Đã đăng nhập |
| POST | `/api/act` (`fine`, `ret`, `renew`, `can`) | Thủ thư |
| POST | `/api/book`, `/api/book/del`, `/api/reader`, `/api/reader/del` | Thủ thư |

Sau đăng nhập, gửi header `Authorization: Bearer <token>`. Phiên hết hạn sau 8 giờ hoặc khi server khởi động lại.
