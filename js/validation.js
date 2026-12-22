window.ValidationModule = {
  validateReader(d) {
    if (!d.name || d.name.trim().length < 2) return 'Họ tên doc gia phai tu 2 ky tu tro len.';
    if (!/^[A-Za-z0-9]{4,12}$/.test(d.code || '')) return 'Mã SV/CB khong hop le (4-12 ky tu).';
    if (!/^0\d{9}$/.test(d.phone || '')) return 'So dien thoai phai gom 10 chu so bat dau bang 0.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '')) return 'Email khong dung dinh dang.';
    if (!d.pass || d.pass.length < 8) return 'Mãt khau phai co toi thieu 8 ky tu.';
    return null;
  },
  validateBook(b) {
    if (!b.id || !b.title || !b.author) return 'Vui long nhap du Mã sach, Tên sách va Tác giả.';
    if (isNaN(b.stock) || b.stock < 0) return 'Tồn kho phai >= 0.';
    return null;
  }
};
