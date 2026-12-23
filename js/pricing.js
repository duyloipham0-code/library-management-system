window.PricingModule = {
  FINE_PER_DAY: 5000,
  MAX_BOOKS_PER_LOAN: 5,
  formatVND(a) { return Number(a || 0).toLocaleString('vi-VN') + ' đ'; }
};
