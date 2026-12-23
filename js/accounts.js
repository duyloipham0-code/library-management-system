window.AccountsModule = {
  // Đọc phiên đã lưu từ trình duyệt; mặc định là khách (guest) nếu chưa đăng nhập
  session: JSON.parse(localStorage.getItem('tlu_session')) || {
    role: 'guest',
    user: { name: 'Khách', code: '' }
  },
  isAdmin() {
    return this.session.role === 'admin';
  },
  isGuest() {
    return this.session.role === 'guest';
  },
  setSession(a) {
    this.session = a;
    if (a && a.role !== 'guest') {
      localStorage.setItem('tlu_session', JSON.stringify(a));
    } else {
      localStorage.removeItem('tlu_session');
    }
  }
};
