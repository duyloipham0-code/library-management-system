# KIỂM THỬ YÊU CẦU NGHIỆP VỤ HỆ THỐNG QUẢN LÝ THƯ VIỆN

## 1. Mục đích kiểm thử

Kiểm tra tính chính xác của các chức năng nghiệp vụ quan trọng trong hệ thống quản lý thư viện, tập trung vào đăng ký mượn sách và tính phí phạt khi trả sách quá hạn.

## 2. Test Case TC01 – Đăng ký mượn sách

**Mục tiêu:** Kiểm tra hệ thống xử lý yêu cầu đăng ký mượn sách của độc giả.

**Tiền điều kiện:**
- Độc giả đã đăng nhập vào hệ thống.
- Tài khoản độc giả đang hoạt động.
- Sách tồn tại trong hệ thống.

**Trường hợp 1: Đăng ký mượn thành công**

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Độc giả hợp lệ, sách còn khả dụng |
| Các bước | 1. Đăng nhập. 2. Tìm kiếm sách. 3. Chọn sách. 4. Gửi yêu cầu mượn. |
| Kết quả mong đợi | Hệ thống ghi nhận yêu cầu mượn và hiển thị thông báo thành công. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

**Trường hợp 2: Đăng ký mượn thất bại**

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Độc giả có tài khoản bị khóa |
| Các bước | 1. Đăng nhập bằng tài khoản hợp lệ trước khi bị khóa hoặc sử dụng phiên đăng nhập còn hiệu lực. 2. Gửi yêu cầu mượn sách. |
| Kết quả mong đợi | Hệ thống từ chối yêu cầu mượn và thông báo tài khoản không đủ điều kiện. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 3. Test Case TC02 – Tính phí phạt trả sách quá hạn

**Mục tiêu:** Kiểm tra hệ thống tính phí phạt khi độc giả trả sách muộn.

**Tiền điều kiện:**
- Độc giả có phiếu mượn đang tồn tại.
- Phiếu mượn có ngày hẹn trả.
- Thủ thư có quyền xác nhận trả sách.

**Trường hợp 1: Trả sách đúng hạn**

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Ngày trả không muộn hơn ngày hẹn trả |
| Các bước | 1. Thủ thư mở phiếu mượn. 2. Xác nhận trả sách. |
| Kết quả mong đợi | Hệ thống ghi nhận trả sách và không phát sinh phí phạt quá hạn. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

**Trường hợp 2: Trả sách quá hạn**

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Số ngày quá hạn: 3 ngày; mức phạt: 5.000 đồng/ngày |
| Các bước | 1. Thủ thư mở phiếu mượn quá hạn. 2. Xác nhận trả sách. 3. Kiểm tra phí phạt. |
| Kết quả mong đợi | Hệ thống tính phí phạt: 3 × 5.000 = 15.000 đồng. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 4. Kết luận

Hai Test Case trên tập trung kiểm tra các quy tắc nghiệp vụ quan trọng của hệ thống quản lý thư viện. Kết quả kiểm thử thực tế sẽ được cập nhật sau khi thực hiện trên website. Các trường hợp kiểm thử giúp phát hiện lỗi trong quá trình đăng ký mượn, xác nhận trả sách và tính phí phạt.
