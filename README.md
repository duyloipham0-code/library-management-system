# Hệ thống Quản lý Thư viện Số TLU (Library Management System)

Ứng dụng web hỗ trợ độc giả tra cứu tài liệu, đăng ký mượn sách trực tuyến qua mã QR và giúp thủ thư quản lý kho sách, lập phiếu mượn, xử lý trả sách, tính phí phạt quá hạn tự động.

## 1. Thông tin nhóm thực hiện
* **Học phần:** Công nghệ phần mềm
* **Quy trình quản lý:** Agile / Scrum (quản lý Backlog & Sprint trên Jira)

| STT | Họ và tên | Tài khoản GitHub | Vai trò Scrum | Nhánh phụ trách |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Phạm Duy Lợi (Nhóm trưởng) | `duyloipham0-code` | Scrum Master / Lead | `feature/tv1-docs-config` |
| 2 | Vũ Thùy Dung | `thuyydungg0109-hue` | Product Owner / BA | `feature/tv2-ba-backlog` |
| 3 | Trần Hồng Ngọc | `hngoc2411` | Frontend & UI Developer | `feature/tv3-frontend-ui` |
| 4 | Lục Thị Chinh | `lucthitrinh2107-web` | Backend & DB Developer | `feature/tv4-backend-db` |

## 2. Cấu trúc thư mục dự án

    library-management-system/
    ├── css/
    │   └── style.css          # Định dạng giao diện, Responsive, Light/Dark Mode
    ├── database/
    │   └── schema.sql         # Kịch bản thiết kế CSDL quan hệ (9 bảng & ràng buộc)
    ├── images/                # Tài nguyên hình ảnh, logo, ảnh bìa sách
    ├── js/
    │   ├── accounts.js        # Quản lý tài khoản độc giả & thủ thư
    │   ├── app.js             # Điều hướng chính & khởi tạo hệ thống
    │   ├── catalog.js         # Tra cứu, tìm kiếm & lọc danh mục sách
    │   ├── invoice.js         # Xử lý phiếu mượn, trả sách & cập nhật tồn kho
    │   ├── pricing.js         # Tính phí phạt quá hạn (5.000đ/ngày)
    │   ├── qr.js              # Tạo & đọc mã QR phiếu mượn
    │   └── validation.js      # Kiểm tra dữ liệu đầu vào & quy tắc nghiệp vụ
    ├── index.html             # Giao diện ứng dụng chính
    ├── server.js              # Máy chủ Node.js phục vụ API và lưu trữ dữ liệu
    ├── library-db.json        # Cơ sở dữ liệu JSON lưu trữ trạng thái thực tế
    └── README.md              # Tài liệu hướng dẫn cài đặt và vận hành

### Vai trò của các thành phần chính
* **`css/`**: Chứa tệp `style.css` quy định bố cục giao diện, bảng màu, hiển thị đa thiết bị (Responsive) và chế độ Sáng/Tối (Light/Dark Mode).
* **`database/`**: Chứa tệp `schema.sql` mô tả cấu trúc 9 bảng dữ liệu quan hệ, khóa chính, khóa ngoại và các ràng buộc kiểm tra nghiệp vụ.
* **`images/`**: Lưu trữ toàn bộ hình ảnh minh họa, logo hệ thống và ảnh bìa các đầu sách.
* **`js/`**: Thư mục chứa mã nguồn xử lý logic phía client, được tách thành từng mô-đun độc lập (`accounts`, `app`, `catalog`, `invoice`, `pricing`, `qr`, `validation`).
* **`index.html`**: Trang giao diện gốc của ứng dụng web.
* **`server.js` & `library-db.json`**: Máy chủ Node.js cục bộ và tệp lưu trữ dữ liệu trạng thái thực tế của thư viện.

## 3. Hướng dẫn cài đặt và chạy chương trình

### Cách 1: Chạy trực tiếp bằng Node.js (Khuyên dùng – Lưu dữ liệu tự động)
1. Cài đặt **Node.js** (phiên bản v18 trở lên).
2. Mở Terminal / PowerShell tại thư mục gốc của dự án và chạy lệnh:

       node server.js

3. Mở trình duyệt và truy cập địa chỉ: `http://localhost:3000`

### Cách 2: Chạy nhanh bằng Live Server (Xem giao diện tĩnh)
1. Mở thư mục dự án bằng **Visual Studio Code**.
2. Cài đặt tiện ích **Live Server** -> chuột phải vào `index.html` -> chọn **Open with Live Server**.

## 4. Tài khoản Demo hệ thống
* **Thủ thư (Admin):** `thuthu@tlu.edu.vn` / `123456`
* **Độc giả (Sinh viên):** `sinhvien@tlu.edu.vn` / `123456`
