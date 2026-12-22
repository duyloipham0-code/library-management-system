Hệ thống Quản lý Thư viện Số TLU (Library Management System)

Ứng dụng web hỗ trợ độc giả tra cứu tài liệu, đăng ký mượn sách trực tuyến qua mã QR và giúp thủ thư quản lý kho sách, lập phiếu mượn, xử lý trả sách, tính phí phạt quá hạn tự động.

1. Thông tin nhóm thực hiện

• Học phần: Công nghệ phần mềm
• Quy trình quản lý: Agile / Scrum (quản lý Backlog & Sprint trên Jira)

STT	Thành viên	Tài khoản GitHub	Vai trò Scrum	Nhánh phụ trách
1
	Thành viên 1 (Nhóm trưởng)	duyloipham0-code	Scrum Master / Lead	feature/tv1-docs-config
2
	Thành viên 2	hngoc2411	Product Owner / BA	feature/tv2-ba-backlog
3
	Thành viên 3	lucthitrinh2107-web	Frontend & UI Developer	feature/tv3-frontend-ui
4
	Thành viên 4	thuyydungg0109-hue	Backend & DB Developer	feature/tv4-backend-db

1. Thông tin nhóm thực hiệnXuất sang Trang tính

2. Cấu trúc thư mục dự án

Hiển thị mã
Tải biểu đồ xuống dưới dạng SVG (Đồ hoạ vectơ có thể mở rộng)

3. Hướng dẫn cài đặt và chạy chương trình


Cách 1: Chạy trực tiếp bằng Node.js (Khuyên dùng – Lưu dữ liệu tự động)

1. Cài đặt Node.js (phiên bản v18 trở lên).
2. Mở Terminal / PowerShell tại thư mục gốc của dự án và chạy lệnh:bash
node server.js
Hãy thận trọng khi sử dụng mã.
3. Mở trình duyệt và truy cập địa chỉ: http://localhost:3000

Cách 2: Chạy nhanh bằng Live Server (Xem giao diện tĩnh)

1. Mở thư mục dự án bằng Visual Studio Code.
2. Cài đặt tiện ích Live Server -> chuột phải vào index.html -> chọn Open with Live Server.

4. Tài khoản Demo hệ thống

• Thủ thư (Admin): thuthu@tlu.edu.vn / 123456
• Độc giả (Sinh viên): sinhvien@tlu.edu.vn / 123456
