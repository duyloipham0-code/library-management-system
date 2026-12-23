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


## 5. DANH SÁCH USER STORY VÀ ACCEPTANCE CRITERIA

### 5.1. Danh sách User Story

| Mã | Tên User Story | Vai trò | Mức ưu tiên |
|---|---|---|---|
| US01 | Tìm kiếm sách | Khách/Độc giả | High |
| US02 | Đăng ký/Đăng nhập | Khách/Độc giả | High |
| US03 | Đăng ký mượn sách và mã QR | Độc giả | High |
| US04 | Quản lý kho sách | Thủ thư | High |
| US05 | Lập và duyệt phiếu mượn | Thủ thư | High |
| US06 | Xác nhận trả sách | Thủ thư | High |
| US07 | Tính phí phạt | Thủ thư | High |
| US08 | Xem lịch sử mượn trả | Độc giả | Medium |
| US09 | Quản lý độc giả và khóa tài khoản vi phạm | Thủ thư/Admin | High |
| US10 | Xem bảng thống kê tổng quan | Thủ thư/Admin | Medium |

### 5.2. Mô tả chi tiết User Story

#### US01 – Tìm kiếm sách

- Vai trò: Khách/Độc giả.
- User Story: Với vai trò là khách hoặc độc giả, tôi muốn tìm kiếm sách theo tên hoặc mã sách để nhanh chóng tìm được cuốn sách cần tìm.

Acceptance Criteria:

- AC01: Given người dùng đang ở trang tra cứu sách, When nhập từ khóa hợp lệ và nhấn tìm kiếm, Then hệ thống hiển thị danh sách sách phù hợp.
- AC02: Given từ khóa không tồn tại, When người dùng thực hiện tìm kiếm, Then hệ thống hiển thị thông báo không tìm thấy kết quả.
- AC03: Given người dùng không nhập từ khóa, When nhấn tìm kiếm, Then hệ thống thông báo hoặc xử lý theo quy định kiểm tra dữ liệu đầu vào.

#### US02 – Đăng ký/Đăng nhập

- Vai trò: Khách/Độc giả.
- User Story: Với vai trò là người dùng, tôi muốn đăng ký và đăng nhập tài khoản để sử dụng các chức năng dành riêng cho độc giả.

Acceptance Criteria:

- AC01: Given người dùng nhập đầy đủ thông tin hợp lệ, When nhấn đăng ký, Then hệ thống tạo tài khoản thành công.
- AC02: Given người dùng đã có tài khoản và nhập đúng thông tin, When nhấn đăng nhập, Then hệ thống cho phép truy cập.
- AC03: Given người dùng nhập sai mật khẩu, When nhấn đăng nhập, Then hệ thống hiển thị thông báo lỗi.
- AC04: Given người dùng bỏ trống trường bắt buộc, When gửi biểu mẫu, Then hệ thống yêu cầu nhập đầy đủ thông tin.

#### US03 – Đăng ký mượn sách và mã QR

- Vai trò: Độc giả.
- User Story: Với vai trò là độc giả, tôi muốn đăng ký mượn sách và sử dụng mã QR liên quan đến yêu cầu mượn để thuận tiện trong quá trình thực hiện thủ tục.

Acceptance Criteria:

- AC01: Given độc giả đã đăng nhập và đủ điều kiện mượn, When gửi yêu cầu mượn sách còn khả dụng, Then hệ thống tiếp nhận yêu cầu.
- AC02: Given yêu cầu mượn được tạo thành công, When hệ thống xử lý yêu cầu, Then mã QR được tạo nếu chức năng này được hỗ trợ.
- AC03: Given sách không còn khả dụng, When độc giả gửi yêu cầu, Then hệ thống thông báo không thể đăng ký mượn.
- AC04: Given độc giả chưa đăng nhập, When truy cập chức năng đăng ký mượn, Then hệ thống yêu cầu đăng nhập.

#### US04 – Quản lý kho sách

- Vai trò: Thủ thư.
- User Story: Với vai trò là thủ thư, tôi muốn thêm, sửa, xóa và cập nhật thông tin sách để quản lý kho sách chính xác.

Acceptance Criteria:

- AC01: Given thủ thư có quyền quản lý và nhập thông tin sách hợp lệ, When nhấn lưu, Then hệ thống thêm sách thành công.
- AC02: Given sách đã tồn tại, When thủ thư cập nhật thông tin hợp lệ, Then hệ thống lưu thông tin mới.
- AC03: Given dữ liệu sách không hợp lệ, When thủ thư thực hiện lưu, Then hệ thống hiển thị thông báo lỗi.
- AC04: Given người dùng không có quyền quản lý, When thực hiện thao tác quản lý sách, Then hệ thống từ chối thao tác.

#### US05 – Lập và duyệt phiếu mượn

- Vai trò: Thủ thư.
- User Story: Với vai trò là thủ thư, tôi muốn lập và duyệt phiếu mượn để quản lý các yêu cầu mượn sách của độc giả.

Acceptance Criteria:

- AC01: Given có yêu cầu mượn hợp lệ, When thủ thư duyệt phiếu, Then hệ thống cập nhật trạng thái phiếu theo kết quả duyệt.
- AC02: Given yêu cầu mượn không đáp ứng điều kiện, When thủ thư từ chối, Then hệ thống cập nhật trạng thái từ chối.
- AC03: Given mã phiếu không tồn tại, When thủ thư tìm kiếm phiếu, Then hệ thống thông báo không tìm thấy.
- AC04: Given người dùng không có quyền thủ thư, When thực hiện duyệt phiếu, Then hệ thống từ chối thao tác.

#### US06 – Xác nhận trả sách

- Vai trò: Thủ thư.
- User Story: Với vai trò là thủ thư, tôi muốn xác nhận việc trả sách để cập nhật tình trạng sách và phiếu mượn.

Acceptance Criteria:

- AC01: Given phiếu mượn đang ở trạng thái được phép trả, When thủ thư xác nhận trả sách, Then hệ thống cập nhật trạng thái đã trả.
- AC02: Given phiếu mượn đã hoàn tất trả sách, When thủ thư xác nhận lại, Then hệ thống thông báo phiếu đã được xử lý.
- AC03: Given mã phiếu không tồn tại, When thủ thư xác nhận trả, Then hệ thống thông báo không tìm thấy phiếu.

#### US07 – Tính phí phạt

- Vai trò: Thủ thư.
- User Story: Với vai trò là thủ thư, tôi muốn hệ thống tính phí phạt dựa trên số ngày trả sách quá hạn để đảm bảo việc xử lý vi phạm thống nhất.

Acceptance Criteria:

- AC01: Given độc giả trả sách đúng hạn, When hệ thống tính phí, Then phí phạt bằng 0 đồng.
- AC02: Given độc giả trả sách muộn 1 ngày, When hệ thống tính phí, Then phí phạt là 5.000 đồng.
- AC03: Given độc giả trả sách muộn nhiều ngày, When hệ thống tính phí, Then phí phạt bằng số ngày quá hạn nhân 5.000 đồng.
- AC04: Given thông tin ngày trả hoặc hạn trả không hợp lệ, When thực hiện tính phí, Then hệ thống thông báo dữ liệu không hợp lệ.

#### US08 – Xem lịch sử mượn trả

- Vai trò: Độc giả.
- User Story: Với vai trò là độc giả, tôi muốn xem lịch sử mượn và trả sách để theo dõi hoạt động sử dụng thư viện của mình.

Acceptance Criteria:

- AC01: Given độc giả đã đăng nhập, When truy cập lịch sử mượn trả, Then hệ thống hiển thị các giao dịch thuộc tài khoản đó.
- AC02: Given độc giả chưa có giao dịch, When truy cập lịch sử, Then hệ thống hiển thị thông báo chưa có lịch sử.
- AC03: Given độc giả chưa đăng nhập, When truy cập lịch sử, Then hệ thống yêu cầu đăng nhập.
- AC04: Given độc giả truy cập lịch sử của người khác, When thực hiện truy cập trái quyền, Then hệ thống từ chối.

#### US09 – Quản lý độc giả và khóa tài khoản vi phạm

- Vai trò: Thủ thư/Admin.
- User Story: Với vai trò là thủ thư, tôi muốn quản lý thông tin độc giả và khóa tài khoản vi phạm để kiểm soát hoạt động sử dụng thư viện.

Acceptance Criteria:

- AC01: Given thủ thư đã đăng nhập và có quyền quản lý, When tìm kiếm bằng mã sinh viên hợp lệ, Then hệ thống hiển thị thông tin độc giả tương ứng.
- AC02: Given độc giả tồn tại, When thủ thư cập nhật thông tin hợp lệ, Then hệ thống lưu thông tin mới.
- AC03: Given độc giả vi phạm quy định, When người có quyền thực hiện khóa tài khoản, Then hệ thống cập nhật trạng thái tài khoản thành bị khóa.
- AC04: Given mã sinh viên không tồn tại, When thực hiện tìm kiếm, Then hệ thống thông báo không tìm thấy độc giả.
- AC05: Given người dùng không có quyền quản lý, When thực hiện khóa tài khoản, Then hệ thống từ chối thao tác.

#### US10 – Xem bảng thống kê tổng quan

- Vai trò: Thủ thư/Admin.
- User Story: Với vai trò là người quản lý thư viện, tôi muốn xem bảng thống kê tổng quan để theo dõi tình hình hoạt động của thư viện.

Acceptance Criteria:

- AC01: Given người quản lý đã đăng nhập, When truy cập trang thống kê, Then hệ thống hiển thị các số liệu tổng quan.
- AC02: Given hệ thống chưa có dữ liệu thống kê, When truy cập trang thống kê, Then hệ thống hiển thị trạng thái dữ liệu trống.
- AC03: Given người dùng không có quyền xem thống kê, When truy cập chức năng, Then hệ thống từ chối truy cập.

### 5.3. Tổng kết

Các User Story trên mô tả những nhu cầu chính của khách, độc giả và thủ thư trong hệ thống Quản lý thư viện.

Acceptance Criteria được xây dựng theo mô hình Given – When – Then, bao gồm cả trường hợp xử lý thành công và trường hợp xảy ra lỗi. Đây là cơ sở để nhóm phát triển triển khai chức năng và nhóm kiểm thử xây dựng Test Case tương ứng.

**Lưu ý:** Các quy tắc và tiêu chí cần được đối chiếu với chức năng thực tế của website trước khi nghiệm thu.

