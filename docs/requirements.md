# PHÂN TÍCH YÊU CẦU HỆ THỐNG QUẢN LÝ THƯ VIỆN

## 1. Giới thiệu hệ thống

Hệ thống Quản lý thư viện được xây dựng nhằm hỗ trợ quản lý sách, độc giả và các hoạt động mượn, trả sách. Website giúp số hóa quy trình quản lý, hỗ trợ tra cứu thông tin nhanh chóng và giảm các thao tác thủ công.

### 1.1. Các đối tượng sử dụng

| Mã | Đối tượng | Vai trò |
|---|---|---|
| ST01 | Khách | Xem và tìm kiếm sách công khai |
| ST02 | Độc giả | Đăng ký, đăng nhập, tìm kiếm và đăng ký mượn sách |
| ST03 | Thủ thư/Admin | Quản lý sách, độc giả, phiếu mượn và trả sách |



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


| Mã | Loại | Yêu cầu |
| :--- | :--- | :--- |
| **NFR01** | Bảo mật & Phân quyền | Tài khoản Độc giả và Thủ thư/Admin được phân quyền rõ ràng; mật khẩu không lưu dưới dạng văn bản thuần; tài khoản bị khóa không thể đăng nhập hoặc mượn sách. |
| **NFR02** | Tính đúng đắn | Kết quả tìm kiếm/lọc, mức phạt quá hạn (`5.000đ/ngày`), số liệu thống kê (tổng sách, đang mượn, quá hạn) và tồn kho khớp với dữ liệu thực tế. |
| **NFR03** | Toàn vẹn dữ liệu | Cộng/trừ tồn kho không bị trùng lặp hoặc lệch khi duyệt, trả, xóa đầu sách; không xóa sách đang có phiếu mượn hoạt động. |
| **NFR04** | Kiểm soát đầu vào | Chặn đăng ký trùng thông tin, bỏ trống trường bắt buộc, vượt giới hạn 5 cuốn/lượt mượn, mã QR/mã độc giả sai hoặc ngày trả không hợp lệ. |
| **NFR05** | Hiệu năng | Thao tác tra cứu, quét mã QR tại quầy và tải bảng thống kê phản hồi nhanh, không gây treo giao diện trong môi trường kiểm thử. |
| **NFR06** | Dễ sử dụng | Nhãn chức năng, trạng thái trống, thông báo lỗi/thành công và mã QR phiếu mượn hiển thị rõ ràng, dễ thao tác. |
| **NFR07** | Quyền riêng tư dữ liệu | Độc giả chỉ xem/sửa được thông tin cá nhân và lịch sử mượn trả của chính mình, không truy cập chéo tài khoản khác. |
| **NFR08** | Tương thích | Hoạt động ổn định trên các trình duyệt phổ biến phiên bản hiện hành (Chrome, Edge), không phát sinh lỗi chặn luồng chính. |
| **NFR09** | Khả dụng & Phục hồi | Không trắng trang khi thiếu dữ liệu mẫu hoặc mất kết nối tạm thời; giữ lại dữ liệu đang nhập khi có lỗi thao tác. |
| **NFR10** | Bảo trì | Mã nguồn chia module rõ ràng theo từng chức năng để dễ sửa chữa, kiểm thử và nâng cấp. |

## 4. Quy tắc nghiệp vụ (Business Rules)

| Mã | Tên quy tắc | Nội dung quy tắc | User Story liên quan |
| :--- | :--- | :--- | :--- |
| **BR01** | Tính duy nhất tài khoản | Thông tin định danh khi đăng ký (như mã sinh viên, email) phải duy nhất; chặn đăng ký trùng và không lưu mật khẩu dạng văn bản thuần. | US02 |
| **BR02** | Phân quyền & phạm vi dữ liệu | Tài khoản bị khóa không thể đăng nhập/mượn sách; Độc giả chỉ xem/cập nhật thông tin cá nhân và theo dõi phiếu của chính mình (không duyệt/sửa phiếu); thao tác quản trị chỉ dành cho Thủ thư/Admin. | US02, US04–US10 |
| **BR03** | Giới hạn & điều kiện mượn | Mỗi lượt đăng ký mượn trực tuyến tối đa 5 cuốn sách còn tồn kho; tài khoản hợp lệ, không vi phạm mới được tạo phiếu và nhận mã QR. | US01, US03 |
| **BR04** | Duyệt phiếu & bàn giao tại quầy | Yêu cầu mượn phải được Thủ thư/Admin đối chiếu (mã QR hoặc mã độc giả) và duyệt trước khi bàn giao; trừ tồn kho đúng 1 lần khi duyệt hợp lệ. | US05 |
| **BR05** | Xác nhận trả & tồn kho | Khi xác nhận trả phiếu đang mở, cộng lại tồn kho đúng số lượng; phiếu đã trả không được xác nhận lại và không cộng tồn kho lần hai. | US06, US08 |
| **BR06** | Tính & thu phí phạt quá hạn | Phí phạt quá hạn bằng `5.000đ × số ngày quá hạn` (`0đ` nếu đúng hạn); ngày trả không sớm hơn ngày mượn/không sai định dạng; thu phí do Thủ thư/Admin xác nhận. | US07, US08 |
| **BR07** | Ràng buộc xóa & cập nhật danh mục | Không cho phép xóa đầu sách đang có phiếu mượn hoạt động; thêm/sửa/xóa giữ đồng nhất dữ liệu và không làm lộ thông tin nhạy cảm. | US04, US09 |
| **BR08** | Độ chính xác thống kê | Tổng sách, sách đang mượn và phiếu quá hạn khớp dữ liệu hiện tại; khi chưa có dữ liệu hiển thị `0` hoặc trạng thái trống. | US10 |
## 5. DANH SÁCH USER STORY VÀ ACCEPTANCE CRITERIA

## 5.1. Danh sách User Story

| Mã | Tên User Story | Vai trò |
| :--- | :--- | :--- |
| **US01** | Tìm kiếm và lọc sách | Độc giả/Khách |
| **US02** | Đăng ký, đăng nhập tài khoản | Độc giả/Khách |
| **US03** | Đăng ký mượn sách trực tuyến và nhận mã QR | Độc giả |
| **US04** | Quản lý đầu sách | Thủ thư |
| **US05** | Lập và duyệt phiếu mượn tại quầy | Thủ thư |
| **US06** | Xác nhận trả sách và cập nhật tồn kho | Thủ thư |
| **US07** | Tính phí phạt quá hạn và xác nhận thu phí | Thủ thư |
| **US08** | Xem lịch sử mượn trả và phạt dự kiến | Độc giả |
| **US09** | Quản lý độc giả và khóa/mở khóa tài khoản | Thủ thư |
| **US10** | Xem bảng thống kê tổng quan | Thủ thư |

## 5.2. Mô tả chi tiết User Story và Acceptance Criteria

### US01 – Tìm kiếm và lọc sách
- **Vai trò:** Độc giả
- **User Story:** Là Độc giả, tôi muốn tìm kiếm và lọc sách theo tên, tác giả, thể loại để nhanh chóng biết sách còn sẵn trong kho.
- **Acceptance Criteria:**
  - **AC01 :** Given Độc giả đang ở trang tra cứu, When nhập/chọn tên, tác giả hoặc thể loại hợp lệ, Then hệ thống hiển thị danh sách sách kèm trạng thái/số lượng còn sẵn nhanh chóng, không treo giao diện.
  - **AC02 :** Given không có đầu sách khớp điều kiện lọc, When thực hiện tra cứu, Then hệ thống hiển thị thông báo không tìm thấy kết quả rõ ràng.
  - **AC03 :** Given sách hết tồn kho, When hiển thị kết quả, Then hệ thống đánh dấu rõ sách không còn sẵn để mượn.
  - **AC04 :** Given tham số tìm kiếm/lọc trống hoặc không hợp lệ, When gửi yêu cầu, Then hệ thống xử lý an toàn (giữ nguyên danh sách hoặc báo lỗi) mà không làm trắng trang.

### US02 – Đăng ký, đăng nhập tài khoản
- **Vai trò:** Khách / Độc giả
- **User Story:** Là Độc giả, tôi muốn đăng ký tài khoản và đăng nhập hệ thống để cập nhật thông tin cá nhân và theo dõi các phiếu mượn của mình.
- **Acceptance Criteria:**
  - **AC01:** Given người dùng nhập đủ thông tin đăng ký hợp lệ, When gửi đăng ký, Then hệ thống tạo tài khoản thành công và lưu mật khẩu dưới dạng băm (không lưu văn bản thuần).
  - **AC02:** Given thông tin đăng ký trùng lặp hoặc thiếu trường bắt buộc, When gửi đăng ký, Then hệ thống chặn thao tác và báo lỗi cụ thể.
  - **AC03:** Given tài khoản hợp lệ, When nhập đúng thông tin đăng nhập, Then hệ thống cấp phiên làm việc đúng vai trò và chỉ hiển thị thông tin cá nhân cùng các phiếu mượn thuộc tài khoản đó (chỉ xem, không có quyền duyệt/sửa phiếu).
  - **AC04:** Given nhập sai mật khẩu hoặc tài khoản bị khóa, When đăng nhập, Then hệ thống báo lỗi rõ ràng và từ chối truy cập.
  - **AC05:** Given Độc giả đã đăng nhập, When cập nhật thông tin cá nhân hợp lệ, Then hệ thống lưu thay đổi đồng nhất và không cho phép sửa dữ liệu của tài khoản khác.

### US03 – Đăng ký mượn sách trực tuyến và nhận mã QR
- **Vai trò:** Độc giả
- **User Story:** Là Độc giả, tôi muốn đăng ký mượn sách trực tuyến (tối đa 5 cuốn) và nhận mã QR phiếu mượn để đến quầy nhận sách.
- **Acceptance Criteria:**
  - **AC01 :** Given Độc giả đã đăng nhập và chọn 1–5 cuốn sách còn sẵn, When gửi đăng ký mượn, Then hệ thống tạo phiếu và hiển thị mã QR phiếu mượn rõ ràng, dễ quét.
  - **AC02 :** Given số lượng sách vượt quá 5 cuốn, When đăng ký mượn, Then hệ thống chặn thao tác và thông báo giới hạn tối đa 5 cuốn.
  - **AC03 :** Given tài khoản bị khóa, chưa đăng nhập hoặc sách hết tồn kho, When gửi yêu cầu, Then hệ thống từ chối và báo lý do mà không làm lệch tồn kho.
  - **AC04 :** Given kết nối/lưu trữ tạm thời gián đoạn khi gửi yêu cầu, When thao tác không hoàn tất, Then hệ thống giữ nguyên lựa chọn trong giỏ và không tạo phiếu trùng lặp.

### US04 – Quản lý đầu sách
- **Vai trò:** Thủ thư
- **User Story:** Là Thủ thư, tôi muốn thêm mới, cập nhật và xóa thông tin đầu sách để duy trì dữ liệu kho sách chính xác.
- **Acceptance Criteria:**
  - **AC01 :** Given Thủ thư đã xác thực đúng quyền, When thêm mới hoặc cập nhật thông tin đầu sách hợp lệ, Then hệ thống lưu dữ liệu chính xác và đồng nhất.
  - **AC02 :** Given đầu sách không có phiếu mượn đang hoạt động, When Thủ thư xóa, Then hệ thống gỡ đầu sách khỏi kho và cập nhật danh sách đồng bộ.
  - **AC03 :** Given dữ liệu không hợp lệ hoặc đầu sách đang có phiếu mượn hoạt động, When lưu/xóa, Then hệ thống báo lỗi và giữ nguyên dữ liệu cũ.
  - **AC04 :** Given tài khoản không có quyền Thủ thư/Admin, When gọi thao tác thêm/sửa/xóa đầu sách, Then hệ thống từ chối truy cập.

### US05 – Lập và duyệt phiếu mượn tại quầy
- **Vai trò:** Thủ thư
- **User Story:** Là Thủ thư, tôi muốn lập và duyệt phiếu mượn trực tiếp tại quầy (quét mã QR hoặc nhập mã độc giả) để bàn giao sách.
- **Acceptance Criteria:**
  - **AC01 :** Given mã QR hoặc mã độc giả hợp lệ, When Thủ thư lập/duyệt phiếu tại quầy, Then hệ thống đối chiếu đúng yêu cầu, cập nhật trạng thái đã duyệt, trừ tồn kho đúng 1 lần và phản hồi nhanh.
  - **AC02 :** Given mã QR/mã độc giả không tồn tại hoặc độc giả vi phạm/hết hạn mức, When xử lý, Then hệ thống báo lỗi rõ ràng và không duyệt phiếu.
  - **AC03 :** Given người dùng không có quyền Thủ thư/Admin, When thực hiện duyệt phiếu, Then hệ thống từ chối thao tác.

### US06 – Xác nhận trả sách và cập nhật tồn kho
- **Vai trò:** Thủ thư
- **User Story:** Là Thủ thư, tôi muốn xác nhận trả sách và tự động cộng lại số lượng tồn kho để sách sẵn sàng cho lượt mượn tiếp theo.
- **Acceptance Criteria:**
  - **AC01 :** Given phiếu mượn đang mở, When Thủ thư xác nhận trả, Then hệ thống cập nhật trạng thái đã trả và tự động cộng lại tồn kho đúng số lượng.
  - **AC02 :** Given phiếu đã trả trước đó, When xác nhận lại, Then hệ thống cảnh báo phiếu đã xử lý và không cộng tồn kho lần hai.
  - **AC03 :** Given người dùng không có quyền Thủ thư/Admin, When xác nhận trả sách, Then hệ thống từ chối thao tác.

### US07 – Tính phí phạt quá hạn và xác nhận thu phí
- **Vai trò:** Thủ thư
- **User Story:** Là Thủ thư, tôi muốn hệ thống tự động tính phí phạt quá hạn (5.000đ/ngày) và xác nhận thu phí khi độc giả trả sách trễ.
- **Acceptance Criteria:**
  - **AC01 :** Given ngày trả vượt hạn trả `n` ngày (`n > 0`), When hệ thống tính phí, Then kết quả tự động đúng bằng `n * 5.000đ` (và bằng `0đ` nếu trả đúng hạn).
  - **AC02 :** Given ngày trả sớm hơn ngày mượn hoặc dữ liệu ngày không hợp lệ, When tính phí, Then hệ thống báo lỗi kiểm soát đầu vào và không lưu sai lệch.
  - **AC03 :** Given có phí phạt phát sinh, When Thủ thư xác nhận đã thu, Then hệ thống lưu trạng thái đã thanh toán đồng nhất và chặn thao tác trái quyền.

### US08 – Xem lịch sử mượn trả và phạt dự kiến
- **Vai trò:** Độc giả
- **User Story:** Là Độc giả, tôi muốn xem lịch sử mượn trả, hạn trả và số tiền phạt dự kiến để chủ động trả sách đúng hạn.
- **Acceptance Criteria:**
  - **AC01 :** Given Độc giả đã đăng nhập, When mở lịch sử mượn trả, Then hệ thống chỉ hiển thị phiếu, hạn trả và mức phạt dự kiến khớp công thức của chính tài khoản đó.
  - **AC02 :** Given tài khoản chưa có lịch sử mượn trả, When truy cập, Then hệ thống hiển thị trạng thái trống rõ ràng.
  - **AC03 :** Given người dùng chưa đăng nhập hoặc cố truy cập lịch sử của tài khoản khác, When mở trang/API, Then hệ thống chặn truy cập.

### US09 – Quản lý độc giả và khóa/mở khóa tài khoản
- **Vai trò:** Thủ thư
- **User Story:** Là Thủ thư, tôi muốn quản lý danh sách độc giả và khóa/mở khóa tài khoản vi phạm để đảm bảo nội quy thư viện.
- **Acceptance Criteria:**
  - **AC01 :** Given Thủ thư đã xác thực đúng quyền, When khóa tài khoản vi phạm, Then hệ thống chuyển trạng thái sang bị khóa và chặn đăng nhập/mượn mới ngay lập tức.
  - **AC02 :** Given tài khoản đang bị khóa, When Thủ thư mở khóa, Then hệ thống khôi phục trạng thái hoạt động và hiển thị xác nhận rõ ràng.
  - **AC03 :** Given thao tác khóa/mở khóa diễn ra, When cập nhật tài khoản, Then không làm lộ mật khẩu băm hoặc dữ liệu nhạy cảm không liên quan.

### US10 – Xem bảng thống kê tổng quan
- **Vai trò:** Thủ thư
- **User Story:** Là Thủ thư, tôi muốn xem bảng thống kê tổng quan (tổng sách, sách đang mượn, phiếu quá hạn) để theo dõi tình hình hoạt động.
- **Acceptance Criteria:**
  - **AC01 :** Given Thủ thư đã đăng nhập, When mở bảng thống kê, Then hệ thống hiển thị nhanh và chính xác tổng sách, sách đang mượn và số phiếu quá hạn khớp dữ liệu hiện tại.
  - **AC02 :** Given hệ thống chưa có dữ liệu, When mở bảng thống kê, Then hệ thống hiển thị giá trị `0` hoặc trạng thái trống dễ hiểu.
  - **AC03 :** Given tài khoản không có quyền Thủ thư/Admin, When truy cập trang thống kê, Then hệ thống từ chối truy cập.
### 5.3. Tổng kết

Các User Story trên mô tả những nhu cầu chính của khách, độc giả và thủ thư trong hệ thống Quản lý thư viện.

Acceptance Criteria được xây dựng theo mô hình Given – When – Then, bao gồm cả trường hợp xử lý thành công và trường hợp xảy ra lỗi. Đây là cơ sở để nhóm phát triển triển khai chức năng và nhóm kiểm thử xây dựng Test Case tương ứng.

**Lưu ý:** Các quy tắc và tiêu chí cần được đối chiếu với chức năng thực tế của website trước khi nghiệm thu.
