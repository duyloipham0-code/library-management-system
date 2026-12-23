/* TV3 (Trần Hồng Ngọc): Chuẩn hóa thông báo lỗi tiếng Việt có dấu ở validation.js */
window.ValidationModule = {
  validateReader(d) {
    if (!d.name || d.name.trim().length < 2) return 'Họ tên độc giả phải từ 2 ký tự trở lên.';
    if (!/^[A-Za-z0-9]{4,12}$/.test(d.code || '')) return 'Mã SV/CB không hợp lệ (4–12 ký tự chữ hoặc số).';
    if (!/^0\d{9}$/.test(d.phone || '')) return 'Số điện thoại phải gồm 10 chữ số bắt đầu bằng 0.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '')) return 'Email không đúng định dạng.';
    if (!d.pass || d.pass.length < 8) return 'Mật khẩu phải có tối thiểu 8 ký tự.';
    return null;
  },
  validateBook(b) {
    if (!b.id || !b.title || !b.author) return 'Vui lòng nhập đủ Mã sách, Tên sách và Tác giả.';
    if (isNaN(b.stock) || b.stock < 0) return 'Tồn kho phải lớn hơn hoặc bằng 0.';
    return null;
  }
};
