window.AccountsModule = {
  session: { role: 'admin', user: { name: 'Thủ thư Admin', code: 'ADMIN' } },
  isAdmin() { return this.session.role === 'admin'; },
  isGuest() { return this.session.role === 'guest'; },
  setSession(a) { this.session = a; }
};
