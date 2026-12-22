window.CatalogModule = {
  categories: ['Tất cả', 'Giáo trình', 'Công nghệ thông tin', 'Kinh tế - Quản trị', 'Chính trị - Pháp luật', 'Văn học - Kỹ năng'],
  filterBooks(books, cat, q) {
    const kw = (q || '').trim().toLowerCase();
    return books.filter(b => (cat === 'Tất cả' || b.cat === cat) && (b.title + ' ' + b.author + ' ' + b.id).toLowerCase().includes(kw));
  }
};
