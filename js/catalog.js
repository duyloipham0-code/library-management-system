/* TV3 (Trần Hồng Ngọc): Module lọc thể loại & tìm kiếm danh mục sách an toàn */
window.CatalogModule = {
  categories: [
    'Tất cả',
    'Giáo trình',
    'Công nghệ thông tin',
    'Kinh tế - Quản trị',
    'Chính trị - Pháp luật',
    'Văn học - Kỹ năng'
  ],
  filterBooks(books, cat, q) {
    const list = Array.isArray(books) ? books : [];
    const kw = String(q || '').trim().toLowerCase();
    return list.filter(b => {
      const matchCat = !cat || cat === 'Tất cả' || b.cat === cat;
      if (!matchCat) return false;
      if (!kw) return true;
      const text = [b.title, b.author, b.id, b.pub].filter(Boolean).join(' ').toLowerCase();
      return text.includes(kw);
    });
  }
};
