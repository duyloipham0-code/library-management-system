# PHÂN TÍCH YÊU CẦU HỆ THỐNG QUẢN LÝ THƯ VIỆN

## 1. Giới thiệu hệ thống

Hệ thống Quản lý thư viện được xây dựng nhằm hỗ trợ quản lý sách, độc giả và các hoạt động mượn, trả sách. Website giúp số hóa quy trình quản lý, hỗ trợ tra cứu thông tin nhanh chóng và giảm các thao tác thủ công.

### 1.1. Các đối tượng sử dụng

| Mã | Đối tượng | Vai trò |
|---|---|---|
| ST01 | Khách | Xem và tìm kiếm sách công khai |
| ST02 | Độc giả | Đăng ký, đăng nhập, tìm kiếm và đăng ký mượn sách |
| ST03 | Thủ thư | Quản lý sách, độc giả, phiếu mượn và trả sách |
| ST04 | Admin | Quản lý hệ thống và phân quyền |

## 2. Yêu cầu chức năng (Functional Requirements)

| Mã | Tên chức năng | Mô tả |
|---|---|---|
| FR01 | Đăng ký tài khoản | Cho phép người dùng tạo tài khoản độc giả |
| FR02 | Đăng nhập/Đăng xuất | Cho phép người dùng truy cập và thoát hệ thống |
| FR03 | Tìm kiếm sách | Tìm sách theo tên, mã sách hoặc từ khóa |
| FR04 | Xem chi tiết sách | Hiển thị thông tin và tình trạng sách |
| FR05 | Quản lý kho sách | Thêm, sửa, xóa và cập nhật thông tin sách |
| FR06 | Đăng ký mượn sách | Cho phép độc giả gửi yêu cầu mượn sách |
| FR07 | Quản lý phiếu mượn | Cho phép thủ thư lập và duyệt phiếu mượn |
| FR08 | Xác nhận trả sách | Cập nhật trạng thái trả sách |
| FR09 | Tính phí phạt | Tính phí khi độc giả trả sách quá hạn |
| FR10 | Quản lý độc giả | Tìm kiếm, cập nhật và khóa tài khoản độc giả |
| FR11 | Lịch sử mượn trả | Hiển thị lịch sử mượn và trả sách |
| FR12 | Thống kê | Hiển thị số liệu tổng quan của thư viện |
| FR13 | Mã QR | Hỗ trợ tạo mã QR liên quan đến yêu cầu mượn sách |

## 3. Yêu cầu phi chức năng (Non-functional Requirements)

| Mã | Nhóm | Nội dung | Tiêu chí đánh giá |
|---|---|---|---|
| NFR01 | Hiệu năng | Hệ thống phản hồi nhanh | Trang chính tải không quá 3 giây trong môi trường kiểm thử thống nhất |
| NFR02 | Bảo mật | Bảo vệ thông tin tài khoản | Mật khẩu không lưu dưới dạng văn bản thuần |
| NFR03 | Phân quyền | Phân chia quyền theo vai trò | Người không có quyền không thể thực hiện chức năng quản trị |
| NFR04 | Dễ sử dụng | Giao diện rõ ràng | Các chức năng có nhãn và hướng dẫn dễ hiểu |
| NFR05 | Tương thích | Hỗ trợ trình duyệt phổ biến | Kiểm tra trên Chrome và Edge |
| NFR06 | Responsive | Thích ứng nhiều kích thước màn hình | Kiểm tra trên máy tính và điện thoại |
| NFR07 | Toàn vẹn dữ liệu | Dữ liệu phải nhất quán | Kiểm tra dữ liệu sau thao tác thêm, sửa, xóa |
| NFR08 | Bảo trì | Mã nguồn có cấu trúc rõ ràng | Các module được phân chia theo chức năng |

## 4. Quy tắc nghiệp vụ (Business Rules)

| Mã | Tên quy tắc | Nội dung |
|---|---|---|
| BR01 | Điều kiện mượn sách | Chỉ độc giả có tài khoản hợp lệ và đủ điều kiện mới được đăng ký mượn sách |
| BR02 | Số lượng sách | Số lượng sách được mượn phải tuân theo giới hạn thư viện |
| BR03 | Duyệt phiếu mượn | Yêu cầu mượn phải được thủ thư xử lý trước khi xác nhận hợp lệ |
| BR04 | Xác nhận trả sách | Thủ thư xác nhận trả sách và cập nhật trạng thái phiếu mượn |
| BR05 | Phí phạt quá hạn | Mức phí phạt là 5.000 đồng cho mỗi ngày trả sách quá hạn |
| BR06 | Khóa tài khoản | Tài khoản độc giả vi phạm có thể bị khóa bởi người có quyền quản lý |

**Lưu ý:** Các quy tắc và tiêu chí cần được đối chiếu với chức năng thực tế của website trước khi nghiệm thu.
