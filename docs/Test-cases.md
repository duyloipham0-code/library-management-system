# Kiểm thử hệ thống Quản lý Thư viện

## 1. Giới thiệu

Tài liệu gồm 28 Test Case, mỗi Test Case có trường hợp thành công và thất bại. Kết quả "Đạt" được ghi nhận ngày 23/12/2026. Dữ liệu mẫu và lệnh kiểm thử: khởi tạo lại dữ liệu bằng `node server.js`; chạy `node tests/test-backend.js` và `python tests/test-ui.py`.

## 2. Test Case TC01 – Khách xem kho sách

**Mục tiêu:** Kiểm tra quyền xem của khách chưa đăng nhập.

**Tiền điều kiện:**

- Server đang chạy với dữ liệu mẫu.
- Người dùng chưa đăng nhập.

### Trường hợp 1: Xem kho sách thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | 6 đầu sách mẫu |
| Các bước | 1. Mở http://127.0.0.1:3000.<br>2. Đếm số thẻ sách. |
| Kết quả mong đợi | Hiển thị đủ 6 đầu sách. |
| Kết quả thực tế | Hiển thị 6 sách. |
| Trạng thái | Đạt |

### Trường hợp 2: Không truy cập được mục quản trị

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Khách chưa đăng nhập |
| Các bước | 1. Mở trang chủ.<br>2. Kiểm tra thanh menu. |
| Kết quả mong đợi | Chỉ có "Kho sách" và "Phiếu mượn trả". |
| Kết quả thực tế | Hiển thị 2 mục menu. |
| Trạng thái | Đạt |

## 3. Test Case TC02 – Tìm sách theo từ khóa

**Mục tiêu:** Kiểm tra chức năng tìm kiếm sách.

**Tiền điều kiện:**

- Dữ liệu mẫu đã được khởi tạo.

### Trường hợp 1: Tìm thấy sách

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Từ khóa "giả kim" |
| Các bước | 1. Mở trang chủ.<br>2. Nhập từ khóa vào ô tìm kiếm. |
| Kết quả mong đợi | Hiển thị 1 sách phù hợp. |
| Kết quả thực tế | Hiển thị 1 sách. |
| Trạng thái | Đạt |

### Trường hợp 2: Không tìm thấy sách

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Từ khóa "zzz" |
| Các bước | 1. Xóa từ khóa cũ.<br>2. Nhập "zzz". |
| Kết quả mong đợi | Thông báo không tìm thấy. |
| Kết quả thực tế | Báo không tìm thấy. |
| Trạng thái | Đạt |

## 4. Test Case TC03 – Lọc sách theo thể loại

**Mục tiêu:** Kiểm tra bộ lọc thể loại.

**Tiền điều kiện:**

- Dữ liệu mẫu đã được khởi tạo.

### Trường hợp 1: Lọc có kết quả

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Thể loại "Công nghệ thông tin" |
| Các bước | 1. Mở trang chủ.<br>2. Bấm nút lọc thể loại. |
| Kết quả mong đợi | Hiển thị đúng S001 và S002. |
| Kết quả thực tế | Hiển thị 2 sách. |
| Trạng thái | Đạt |

### Trường hợp 2: Lọc kết hợp không có kết quả

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Thể loại "Công nghệ thông tin", từ khóa "zzz" |
| Các bước | 1. Bấm lọc thể loại.<br>2. Nhập từ khóa. |
| Kết quả mong đợi | Danh sách trống, thông báo không tìm thấy. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 5. Test Case TC04 – Đăng nhập

**Mục tiêu:** Kiểm tra xác thực tài khoản trên giao diện.

**Tiền điều kiện:**

- Tài khoản đã tồn tại.

### Trường hợp 1: Đăng nhập thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | thuha@gmail.com / 12345678 |
| Các bước | 1. Bấm "Đăng nhập / Đăng ký".<br>2. Nhập thông tin.<br>3. Bấm "Đăng nhập". |
| Kết quả mong đợi | Đăng nhập được. |
| Kết quả thực tế | Đăng nhập được (qua bước 1 của TC07). |
| Trạng thái | Đạt |

### Trường hợp 2: Sai mật khẩu

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | admin@thuvien.local / saimatkhau |
| Các bước | 1. Bấm "Đăng nhập / Đăng ký".<br>2. Nhập thông tin.<br>3. Bấm "Đăng nhập". |
| Kết quả mong đợi | Báo lỗi, không cho đăng nhập. |
| Kết quả thực tế | Báo "Sai email hoặc mật khẩu.". |
| Trạng thái | Đạt |

## 6. Test Case TC05 – Độ dài mật khẩu khi đăng ký

**Mục tiêu:** Kiểm tra biên độ dài mật khẩu.

**Tiền điều kiện:**

- Mã sinh viên và email chưa được đăng ký.

### Trường hợp 1: Mật khẩu 8 ký tự

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Nguyễn Văn An, A45999, 0912345678, an@test.vn; mật khẩu 12345678 |
| Các bước | 1. Mở form đăng ký.<br>2. Nhập thông tin.<br>3. Bấm "Đăng ký". |
| Kết quả mong đợi | Đăng ký thành công. |
| Kết quả thực tế | "Đăng ký thành công!" |
| Trạng thái | Đạt |

### Trường hợp 2: Mật khẩu 7 ký tự

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Cùng thông tin trên; mật khẩu 1234567 |
| Các bước | 1. Mở form đăng ký.<br>2. Nhập thông tin.<br>3. Bấm "Đăng ký". |
| Kết quả mong đợi | Từ chối đăng ký. |
| Kết quả thực tế | Bị từ chối. |
| Trạng thái | Đạt |

## 7. Test Case TC06 – Quyền chọn mượn sách

**Mục tiêu:** Kiểm tra yêu cầu đăng nhập trước khi mượn.

**Tiền điều kiện:**

- Sách S001 còn khả dụng.

### Trường hợp 1: Độc giả chọn sách thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Độc giả đã đăng nhập, sách S001 |
| Các bước | 1. Đăng nhập.<br>2. Bấm "+ Chọn mượn". |
| Kết quả mong đợi | Sách được thêm vào giỏ. |
| Kết quả thực tế | Sách vào giỏ (qua bước chọn của TC07). |
| Trạng thái | Đạt |

### Trường hợp 2: Khách chọn sách

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Chưa đăng nhập, sách S001 |
| Các bước | 1. Mở trang chủ.<br>2. Bấm "+ Chọn mượn". |
| Kết quả mong đợi | Mở hộp Đăng nhập, không đổi tồn kho. |
| Kết quả thực tế | Mở hộp đăng nhập. |
| Trạng thái | Đạt |

## 8. Test Case TC07 – Giới hạn số sách mỗi lượt mượn

**Mục tiêu:** Kiểm tra giới hạn tối đa 5 cuốn.

**Tiền điều kiện:**

- Độc giả đã đăng nhập.

### Trường hợp 1: Chọn đủ 5 cuốn

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | S001, số lượng 5 |
| Các bước | 1. Đăng nhập thuha@gmail.com.<br>2. Bấm chọn S001 5 lần. |
| Kết quả mong đợi | Giỏ giữ 5/5 cuốn. |
| Kết quả thực tế | Giỏ 5/5 cuốn. |
| Trạng thái | Đạt |

### Trường hợp 2: Chọn cuốn thứ 6

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Giỏ đã có 5 cuốn |
| Các bước | 1. Bấm chọn S001 lần thứ 6. |
| Kết quả mong đợi | Giỏ giữ 5 cuốn và báo giới hạn. |
| Kết quả thực tế | Báo "Tối đa 5 cuốn / phiếu mượn.". |
| Trạng thái | Đạt |

## 9. Test Case TC08 – Chế độ Sáng/Tối

**Mục tiêu:** Kiểm tra việc lưu chế độ hiển thị.

**Tiền điều kiện:**

- Trang web đang mở.

### Trường hợp 1: Lưu chế độ tối

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Chế độ "Tối" |
| Các bước | 1. Bấm "Tối".<br>2. Tải lại trang (F5). |
| Kết quả mong đợi | Vẫn là chế độ tối. |
| Kết quả thực tế | Vẫn ở chế độ tối. |
| Trạng thái | Đạt |

### Trường hợp 2: Mất dữ liệu đã lưu

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Dữ liệu trang đã bị xóa |
| Các bước | 1. Xóa dữ liệu trang trong trình duyệt.<br>2. Tải lại trang. |
| Kết quả mong đợi | Trở về chế độ mặc định, không lỗi. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 10. Test Case TC09 – Xác thực đăng nhập API

**Mục tiêu:** Kiểm tra đăng nhập API và chặn yêu cầu thiếu token.

**Tiền điều kiện:**

- Server đang chạy với dữ liệu kiểm thử backend.

### Trường hợp 1: Đăng nhập API thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Tài khoản Admin đúng |
| Các bước | 1. Gọi POST /api/login. |
| Kết quả mong đợi | Trả về token. |
| Kết quả thực tế | Có token. |
| Trạng thái | Đạt |

### Trường hợp 2: Xác thực thất bại

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | dg1@test.vn sai mật khẩu; yêu cầu không token |
| Các bước | 1. Gọi POST /api/login.<br>2. Gọi POST /api/book không token. |
| Kết quả mong đợi | Đăng nhập bị từ chối; API sách trả 401. |
| Kết quả thực tế | HTTP 400; HTTP 401. |
| Trạng thái | Đạt |

## 11. Test Case TC10 – Phân quyền và bảo vệ dữ liệu

**Mục tiêu:** Kiểm tra không lộ dữ liệu nhạy cảm.

**Tiền điều kiện:**

- Có dữ liệu độc giả, phiếu mượn và token sinh viên.

### Trường hợp 1: Admin truy cập hợp lệ

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Token Admin |
| Các bước | 1. Gọi GET /api kèm token. |
| Kết quả mong đợi | Trả dữ liệu quản lý, không có passHash. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

### Trường hợp 2: Truy cập trái quyền

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Không token hoặc token sinh viên |
| Các bước | 1. Gọi GET /api không token.<br>2. Truy cập tệp JSON và server.js.<br>3. Sinh viên gọi API trả PM-OLD. |
| Kết quả mong đợi | Không lộ dữ liệu; tệp trả 404; trả sách bị 403. |
| Kết quả thực tế | 0 độc giả, 0 phiếu; HTTP 404, 404, 403. |
| Trạng thái | Đạt |

## 12. Test Case TC11 – Lập phiếu mượn qua API

**Mục tiêu:** Kiểm tra lập phiếu và trừ tồn kho.

**Tiền điều kiện:**

- Độc giả DG01 tồn tại.
- S001 tồn 10.

### Trường hợp 1: Lập phiếu thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | 2 cuốn S001, hạn trả +14 ngày |
| Các bước | 1. Gọi POST /api/borrow.<br>2. Kiểm tra phiếu và tồn kho. |
| Kết quả mong đợi | Phiếu "Đang mượn", tồn còn 8. |
| Kết quả thực tế | HTTP 200; tồn 10 → 8. |
| Trạng thái | Đạt |

### Trường hợp 2: Thiếu token

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Yêu cầu mượn không token |
| Các bước | 1. Gọi POST /api/borrow. |
| Kết quả mong đợi | Trả 401, không tạo phiếu. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 13. Test Case TC12 – Dữ liệu biên khi mượn sách

**Mục tiêu:** Kiểm tra số lượng, hạn trả và điều kiện mượn.

**Tiền điều kiện:**

- S002 tồn 2.
- DG02 có phiếu quá hạn.

### Trường hợp 1: Mượn đúng số lượng tồn

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Độc giả hợp lệ, 2 cuốn S002 |
| Các bước | 1. Gọi POST /api/borrow. |
| Kết quả mong đợi | Tạo phiếu, tồn còn 0. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

### Trường hợp 2: Dữ liệu mượn không hợp lệ

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Số lượng -3; dòng trùng tổng 3; thêm 4 khi đang giữ 2; hạn hôm qua; hạn trống; DG02 |
| Các bước | 1. Gửi lần lượt 6 yêu cầu.<br>2. Kiểm tra tồn S002. |
| Kết quả mong đợi | Cả 6 trả 400, tồn không đổi. |
| Kết quả thực tế | 6 lượt HTTP 400; tồn 2 → 2. |
| Trạng thái | Đạt |

## 14. Test Case TC13 – Xác nhận trả sách

**Mục tiêu:** Kiểm tra trả sách và chặn trả lặp.

**Tiền điều kiện:**

- Đã lập phiếu ở TC11.

### Trường hợp 1: Trả sách thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Phiếu "Đang mượn" |
| Các bước | 1. Gọi POST /api/act với type=ret. |
| Kết quả mong đợi | Phiếu "Đã trả", cộng tồn 2. |
| Kết quả thực tế | Đã trả; tồn 8 → 10. |
| Trạng thái | Đạt |

### Trường hợp 2: Trả lặp

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Phiếu "Đã trả" |
| Các bước | 1. Gửi lại yêu cầu trả. |
| Kết quả mong đợi | Từ chối, không cộng tồn lần hai. |
| Kết quả thực tế | HTTP 400; tồn 10 → 10. |
| Trạng thái | Đạt |

## 15. Test Case TC14 – Phí phạt quá hạn

**Mục tiêu:** Kiểm tra tính và thu phí phạt.

**Tiền điều kiện:**

- PM-OVER quá hạn 7 ngày.

### Trường hợp 1: Thu phạt rồi trả sách

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Phí phạt 35.000 đ |
| Các bước | 1. Gọi API thu phạt.<br>2. Gọi API trả sách. |
| Kết quả mong đợi | Trả sách thành công. |
| Kết quả thực tế | HTTP 200; "Đã trả". |
| Trạng thái | Đạt |

### Trường hợp 2: Chưa thu phạt

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Còn nợ 35.000 đ |
| Các bước | 1. Gọi API trả sách.<br>2. Gọi API gia hạn. |
| Kết quả mong đợi | Cả hai bị từ chối. |
| Kết quả thực tế | HTTP 400 cho cả hai. |
| Trạng thái | Đạt |

## 16. Test Case TC15 – Hủy phiếu và ràng buộc xóa

**Mục tiêu:** Kiểm tra mốc 5 phút và dữ liệu đang được sử dụng.

**Tiền điều kiện:**

- PM-OLD lập 1 giờ trước.
- S001, DG02 đang có phiếu.

### Trường hợp 1: Hủy phiếu mới

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Phiếu vừa lập |
| Các bước | 1. Lập phiếu.<br>2. Hủy trong 5 phút. |
| Kết quả mong đợi | Hủy được, hoàn tồn. |
| Kết quả thực tế | Tồn 4 → 5. |
| Trạng thái | Đạt |

### Trường hợp 2: Thao tác không hợp lệ

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Phiếu đã hủy, PM-OLD, S001, DG02 |
| Các bước | 1. Trả phiếu đã hủy.<br>2. Hủy PM-OLD.<br>3. Xóa S001 và DG02. |
| Kết quả mong đợi | Các thao tác bị từ chối. |
| Kết quả thực tế | Đều HTTP 400. |
| Trạng thái | Đạt |

## 17. Test Case TC16 – Thống kê và kiểm soát đầu vào

**Mục tiêu:** Kiểm tra số liệu thống kê và xử lý dữ liệu lỗi.

**Tiền điều kiện:**

- Có token Admin.

### Trường hợp 1: Xem thống kê thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Token Admin |
| Các bước | 1. Gọi GET /api/stats. |
| Kết quả mong đợi | Số liệu khớp dữ liệu. |
| Kết quả thực tế | Tồn 18/18; đang mượn 1/1. |
| Trạng thái | Đạt |

### Trường hợp 2: Đầu vào lỗi

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Tồn -5; email sai; body {abc và null |
| Các bước | 1. Gửi lần lượt 4 yêu cầu. |
| Kết quả mong đợi | Trả 400, server không sập. |
| Kết quả thực tế | 4 lượt HTTP 400; server vẫn chạy. |
| Trạng thái | Đạt |

## 18. Test Case TC17 – Mượn cuốn cuối cùng

**Mục tiêu:** Kiểm tra trạng thái hết sách.

**Tiền điều kiện:**

- S006 tồn 1.
- Độc giả thuha@gmail.com đã đăng nhập.

### Trường hợp 1: Mượn cuốn cuối thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | S006, số lượng 1 |
| Các bước | 1. Chọn mượn S006.<br>2. Xác nhận lập phiếu. |
| Kết quả mong đợi | Lập phiếu thành công. |
| Kết quả thực tế | Lập được phiếu. |
| Trạng thái | Đạt |

### Trường hợp 2: Mượn tiếp khi hết sách

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | S006 tồn 0 |
| Các bước | 1. Quay lại tab "Kho sách".<br>2. Kiểm tra nút tại S006. |
| Kết quả mong đợi | Nút "Hết sách" và bị khóa. |
| Kết quả thực tế | Nút bị khóa. |
| Trạng thái | Đạt |

## 19. Test Case TC18 – Phạt và mốc hủy phiếu trên giao diện

**Mục tiêu:** Kiểm tra cột Phạt và nút Hủy.

**Tiền điều kiện:**

- Admin đã đăng nhập.
- Có 2 phiếu mẫu.

### Trường hợp 1: Phiếu trong hạn

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Hạn hôm nay, lập 4 phút trước |
| Các bước | 1. Mở tab "Phiếu mượn trả".<br>2. Xem cột Phạt và nút Hủy. |
| Kết quả mong đợi | Phạt 0 đ, có nút Hủy. |
| Kết quả thực tế | 0 đ, có nút Hủy. |
| Trạng thái | Đạt |

### Trường hợp 2: Phiếu quá hạn

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Hạn hôm qua, lập 6 phút trước |
| Các bước | 1. Mở tab "Phiếu mượn trả".<br>2. Xem cột Phạt và nút Hủy. |
| Kết quả mong đợi | Phạt 5.000 đ, không có nút Hủy. |
| Kết quả thực tế | 5.000 đ, không có nút Hủy. |
| Trạng thái | Đạt |

## 20. Test Case TC19 – Luồng mượn và trả

**Mục tiêu:** Kiểm tra tích hợp giữa Độc giả và Admin.

**Tiền điều kiện:**

- S001 tồn 12.

### Trường hợp 1: Mượn rồi Admin trả

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | thuha@gmail.com; Admin |
| Các bước | 1. Độc giả mượn S001.<br>2. Đăng nhập Admin.<br>3. Bấm "Trả sách". |
| Kết quả mong đợi | Tồn 12 → 11 → 12; phiếu "Đã trả". |
| Kết quả thực tế | Đúng như mong đợi. |
| Trạng thái | Đạt |

### Trường hợp 2: Độc giả tự xác nhận trả

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Token độc giả |
| Các bước | 1. Độc giả mượn S001.<br>2. Gọi API trả phiếu. |
| Kết quả mong đợi | Trả 403, phiếu và tồn không đổi. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 21. Test Case TC20 – Quản lý đầu sách

**Mục tiêu:** Kiểm tra thêm, sửa, xóa sách.

**Tiền điều kiện:**

- Admin đã đăng nhập.

### Trường hợp 1: Thêm, sửa, xóa thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | "Sách nghiệm thu", tác giả "Nhóm" |
| Các bước | 1. Thêm sách và lưu.<br>2. Sửa tồn thành 3.<br>3. Xóa sách. |
| Kết quả mong đợi | Tổng tồn 81; sửa và xóa được. |
| Kết quả thực tế | Đúng như mong đợi. |
| Trạng thái | Đạt |

### Trường hợp 2: Dữ liệu sách không hợp lệ

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Tên trống hoặc tồn âm |
| Các bước | 1. Mở form thêm sách.<br>2. Nhập dữ liệu và lưu. |
| Kết quả mong đợi | Báo lỗi, không lưu. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 22. Test Case TC21 – Kiểm tra dữ liệu đăng ký

**Mục tiêu:** Kiểm tra trùng, thiếu trường và băm mật khẩu.

**Tiền điều kiện:**

- A45102 và duyloipham0@gmail.com đã tồn tại.

### Trường hợp 1: Đăng ký hợp lệ

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Thông tin mới, đầy đủ |
| Các bước | 1. Đăng ký.<br>2. Mở database/library-db.json xem passHash. |
| Kết quả mong đợi | Tạo được tài khoản, không lưu mật khẩu thuần. |
| Kết quả thực tế | Tạo tài khoản thành công |
| Trạng thái | Đạt |

### Trường hợp 2: Trùng hoặc thiếu thông tin

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Mã SV/email đã có; bỏ trống họ tên/SĐT |
| Các bước | 1. Nhập dữ liệu.<br>2. Bấm "Đăng ký". |
| Kết quả mong đợi | Chặn và báo lỗi cụ thể. |
| Kết quả thực tế | Hệ thống báo lỗi  |
| Trạng thái | Đạt |

## 23. Test Case TC22 – Lịch sử mượn trả cá nhân

**Mục tiêu:** Kiểm tra quyền xem lịch sử.

**Tiền điều kiện:**

- Có 1 tài khoản có phiếu và 1 tài khoản chưa có.

### Trường hợp 1: Xem lịch sử của mình

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | thuha@gmail.com; tài khoản mới |
| Các bước | 1. Đăng nhập từng tài khoản.<br>2. Mở "Phiếu mượn trả". |
| Kết quả mong đợi | Chỉ thấy phiếu của mình; tài khoản mới thấy trạng thái trống. |
| Kết quả thực tế | Chỉ hiện phiếu của mình; tài khoản mới thấy trạng thái trống. |
| Trạng thái | Đạt |

### Trường hợp 2: Truy cập chéo

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Phiếu của A45102 |
| Các bước | 1. Đăng nhập tài khoản khác.<br>2. Gọi API xem phiếu. |
| Kết quả mong đợi | Bị chặn. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 24. Test Case TC23 – Mã QR, lọc và xuất CSV

**Mục tiêu:** Kiểm tra chức năng phiếu mượn và quyền thu phạt.

**Tiền điều kiện:**

- Có phiếu quá hạn PM-202601.

### Trường hợp 1: Xem QR, lọc, xuất CSV

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | PM-202601 |
| Các bước | 1. Bấm "Chi tiết & QR".<br>2. Lọc trạng thái.<br>3. Bấm "Xuất CSV", mở bằng Excel. |
| Kết quả mong đợi | Hiện QR và nút In Phiếu; CSV không lỗi font. |
| Kết quả thực tế | Hiện QR và nút In Phiếu; CSV không lỗi font. |
| Trạng thái | Đạt |

### Trường hợp 2: Sinh viên thu phạt

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Token sinh viên |
| Các bước | 1. Gọi API thu phạt. |
| Kết quả mong đợi | Trả HTTP 403. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 25. Test Case TC24 – Quyền xem thống kê

**Mục tiêu:** Kiểm tra thống kê khi chưa có phiếu.

**Tiền điều kiện:**

- Chưa có phiếu mượn.

### Trường hợp 1: Admin xem thống kê

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Tài khoản Admin |
| Các bước | 1. Mở "Quản lý & Thống kê". |
| Kết quả mong đợi | Đang mượn, quá hạn, phạt chưa thu bằng 0. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

### Trường hợp 2: Không phải Admin

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Token sinh viên hoặc không token |
| Các bước | 1. Gọi GET /api/stats. |
| Kết quả mong đợi | Bị từ chối 401/403. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 26. Test Case TC25 – Đầu vào đặc biệt, mất kết nối, hiệu năng

**Mục tiêu:** Kiểm tra độ ổn định của hệ thống.

**Tiền điều kiện:**

- Giỏ đang có 2 sách.

### Trường hợp 1: Phản hồi trên Chrome và Edge

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Server hoạt động bình thường |
| Các bước | 1. Mở DevTools, tab Network.<br>2. Đo thời gian phản hồi API. |
| Kết quả mong đợi | API phản hồi nhanh trên cả hai. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

### Trường hợp 2: Đầu vào đặc biệt và mất kết nối

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Chuỗi trống, !@#$%, server tắt |
| Các bước | 1. Tìm kiếm.<br>2. Tắt server.<br>3. Xác nhận lập phiếu. |
| Kết quả mong đợi | Không trắng trang, giỏ còn 2 sách, không tạo phiếu trùng. |
| Kết quả thực tế | Chưa thực hiện |
| Trạng thái | Chưa kiểm thử |

## 27. Test Case TC26 – Khóa và mở khóa tài khoản

**Mục tiêu:** Kiểm tra xử lý độc giả vi phạm (ngoài phạm vi MVP).

**Tiền điều kiện:**

- Tài khoản độc giả tồn tại.

### Trường hợp 1: Mở khóa tài khoản

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Tài khoản bị khóa |
| Các bước | 1. Admin mở khóa.<br>2. Độc giả đăng nhập và mượn. |
| Kết quả mong đợi | Hoạt động bình thường. |
| Kết quả thực tế | Chức năng chưa có |
| Trạng thái | Chưa triển khai |

### Trường hợp 2: Tài khoản bị khóa

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Tài khoản bị khóa |
| Các bước | 1. Đăng nhập.<br>2. Thử mượn sách. |
| Kết quả mong đợi | Bị chặn. |
| Kết quả thực tế | Chức năng chưa có |
| Trạng thái | Chưa triển khai |

## 28. Test Case TC27 – Cập nhật hồ sơ cá nhân

**Mục tiêu:** Kiểm tra sửa thông tin (ngoài phạm vi MVP).

**Tiền điều kiện:**

- Độc giả đã đăng nhập.

### Trường hợp 1: Cập nhật thành công

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | SĐT mới |
| Các bước | 1. Mở hồ sơ.<br>2. Sửa SĐT và lưu. |
| Kết quả mong đợi | Lưu thay đổi. |
| Kết quả thực tế | Chức năng chưa có |
| Trạng thái | Chưa triển khai |

### Trường hợp 2: Sửa hồ sơ người khác

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | ID độc giả khác |
| Các bước | 1. Gửi yêu cầu sửa. |
| Kết quả mong đợi | Bị từ chối. |
| Kết quả thực tế | Chức năng chưa có |
| Trạng thái | Chưa triển khai |

## 29. Test Case TC28 – Quét QR và duyệt phiếu

**Mục tiêu:** Kiểm tra duyệt phiếu tại quầy (ngoài phạm vi MVP).

**Tiền điều kiện:**

- Có phiếu chờ duyệt.

### Trường hợp 1: Quét mã hợp lệ

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Mã QR hợp lệ |
| Các bước | 1. Mở tính năng quét.<br>2. Quét mã. |
| Kết quả mong đợi | Phiếu được duyệt, trừ tồn 1 lần. |
| Kết quả thực tế | Chức năng chưa có |
| Trạng thái | Chưa triển khai |

### Trường hợp 2: Quét mã sai

| Nội dung | Giá trị |
|---|---|
| Dữ liệu đầu vào | Mã không tồn tại |
| Các bước | 1. Mở tính năng quét.<br>2. Quét mã. |
| Kết quả mong đợi | Báo lỗi. |
| Kết quả thực tế | Chức năng chưa có |
| Trạng thái | Chưa triển khai |
