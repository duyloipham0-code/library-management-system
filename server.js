const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const DB_DIR = path.join(__dirname, 'database');
const DB_FILE = path.join(DB_DIR, 'library-db.json');
const FINE_PER_DAY = 5000;
const PORT = process.env.PORT || 3000;

function hashPassword(pass) {
  return crypto.createHash('sha256').update('TLU_LIB_' + pass).digest('hex');
}

function nextReaderId(readers) {
  const maxNum = readers.reduce((max, r) => {
    const m = String(r.id || '').match(/^DG(\d+)$/);
    return m ? Math.max(max, Number(m[1])) : max;
  }, 0);
  return 'DG' + String(maxNum + 1).padStart(2, '0');
}

const DEFAULT_DB = {
  books: [
    { id: 'S001', title: 'Công nghệ Phần mềm hiện đại', author: 'Ian Sommerville', cat: 'Công nghệ thông tin', pub: 'NXB Giáo dục', stock: 12, color: 'linear-gradient(135deg,#1d402d,#3b7a57)', desc: 'Quy trình Agile, Scrum, kiểm thử tự động.' },
    { id: 'S002', title: 'Cấu trúc Dữ liệu & Giải thuật', author: 'Nguyễn Đức Nghĩa', cat: 'Công nghệ thông tin', pub: 'NXB Bách Khoa', stock: 8, color: 'linear-gradient(135deg,#1e3a8a,#3b82f6)', desc: 'Độ phức tạp thuật toán, cây tìm kiếm và đồ thị.' },
    { id: 'S003', title: 'Cơ sở Dữ liệu Quan hệ', author: 'Lê Tiến Vương', cat: 'Giáo trình', pub: 'NXB KHKT', stock: 15, color: 'linear-gradient(135deg,#78350f,#d97706)', desc: 'Mô hình ERD, chuẩn hóa 3NF và SQL.' },
    { id: 'S004', title: 'Kinh tế Vĩ mô đại cương', author: 'N. Gregory Mankiw', cat: 'Kinh tế - Quản trị', pub: 'NXB Hồng Đức', stock: 10, color: 'linear-gradient(135deg,#581c87,#9333ea)', desc: 'Lạm phát, tăng trưởng và chính sách tiền tệ.' },
    { id: 'S005', title: 'Pháp luật Đại cương', author: 'Bộ GD&ĐT', cat: 'Chính trị - Pháp luật', pub: 'NXB CTQG', stock: 20, color: 'linear-gradient(135deg,#881337,#e11d48)', desc: 'Nhà nước và Pháp luật Việt Nam.' },
    { id: 'S006', title: 'Nhà Giả Kim', author: 'Paulo Coelho', cat: 'Văn học - Kỹ năng', pub: 'NXB Hội Nhà Văn', stock: 6, color: 'linear-gradient(135deg,#115e59,#14b8a6)', desc: 'Hành trình theo đuổi ước mơ.' }
  ],
  readers: [
    { id: 'DG01', code: 'A45102', name: 'Phạm Duy Lợi', faculty: 'Khoa CNTT', phone: '0912345678', email: 'duyloipham0@gmail.com', passHash: hashPassword('12345678') },
    { id: 'DG02', code: 'A45108', name: 'Trần Thu Hà', faculty: 'Khoa Kinh tế', phone: '0987654321', email: 'thuha@gmail.com', passHash: hashPassword('12345678') }
  ],
  loans: [
    { id: 'PM-202601', readerId: 'DG01', readerName: 'Phạm Duy Lợi', readerCode: 'A45102', items: [{ id: 'S001', title: 'Công nghệ Phần mềm hiện đại', qty: 1 }], borrowDate: '2026-12-01', dueDate: '2026-12-15', returnDate: '', status: 'Quá hạn', fine: 35000, finePaid: 0 }
  ]
};

if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
let db = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) : DEFAULT_DB;

function save() {
  const today = new Date().toISOString().slice(0, 10);
  for (const l of db.loans) {
    if (l.status === 'Đang mượn' && l.dueDate < today) l.status = 'Quá hạn';
    const end = l.status === 'Đã trả' && l.returnDate ? l.returnDate : today;
    const overdueDays = Math.max(0, Math.ceil((new Date(end) - new Date(l.dueDate)) / 86400000));
    l.overdueDays = overdueDays;
    l.fine = l.status === 'Đã hủy' ? 0 : overdueDays * FINE_PER_DAY;
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
}
save();

const sendJSON = (res, status, data) => {
  res.writeHead(status, { 'Content-Type': 'application/json;charset=utf-8' });
  res.end(JSON.stringify(data));
};

const MIME = {
  '.html': 'text/html;charset=utf-8',
  '.css': 'text/css;charset=utf-8',
  '.js': 'application/javascript;charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json;charset=utf-8'
};

http.createServer((req, res) => {
  const urlPath = req.url.split('?')[0];

  if (urlPath === '/api' && req.method === 'GET') {
    save();
    // Ẩn passHash/pass khi trả danh sách độc giả về client
    const safeReaders = db.readers.map(({ pass, passHash, ...rest }) => rest);
    return sendJSON(res, 200, { ...db, readers: safeReaders });
  }

  if (urlPath === '/api/stats' && req.method === 'GET') {
    save();
    const totalStock = db.books.reduce((s, b) => s + Number(b.stock || 0), 0);
    const activeLoans = db.loans.filter(l => ['Đang mượn', 'Quá hạn'].includes(l.status)).length;
    const overdueLoans = db.loans.filter(l => l.status === 'Quá hạn').length;
    const unpaidFine = db.loans.reduce((s, l) => s + Math.max(0, (l.fine || 0) - (l.finePaid || 0)), 0);
    return sendJSON(res, 200, {
      totalBooks: db.books.length,
      totalStock,
      totalReaders: db.readers.length,
      activeLoans,
      overdueLoans,
      unpaidFine
    });
  }

  if (req.method === 'POST') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      let p = {};
      try { p = JSON.parse(body || '{}'); }
      catch { return sendJSON(res, 400, { err: 'Dữ liệu JSON không hợp lệ.' }); }

      if (urlPath === '/api/login') {
        const email = String(p.email || '').trim().toLowerCase();
        const pass = String(p.pass || '');
        if ((email === 'admin@thuvien.local' && pass === '12345678') || (email === 'thuthu@tlu.edu.vn' && pass === '123456')) {
          return sendJSON(res, 200, { role: 'admin', user: { name: 'Thủ thư Admin', code: 'ADMIN' } });
        }
        const u = db.readers.find(x =>
          x.email.toLowerCase() === email &&
          (x.passHash ? x.passHash === hashPassword(pass) : x.pass === pass)
        );
        if (!u) return sendJSON(res, 400, { err: 'Sai email hoặc mật khẩu.' });
        const { pass: _, passHash: __, ...safeUser } = u;
        return sendJSON(res, 200, { role: 'reader', user: safeUser });
      }

      if (urlPath === '/api/register') {
        const email = String(p.email || '').trim().toLowerCase();
        const code = String(p.code || '').trim().toUpperCase();
        if (!email || !code || !p.name || !p.pass) {
          return sendJSON(res, 400, { err: 'Vui lòng nhập đầy đủ thông tin.' });
        }
        if (String(p.pass).length < 8) {
          return sendJSON(res, 400, { err: 'Mật khẩu tối thiểu 8 ký tự.' });
        }
        if (db.readers.some(x => x.email.toLowerCase() === email || x.code === code)) {
          return sendJSON(res, 400, { err: 'Mã SV hoặc Email đã tồn tại.' });
        }
        const u = {
          id: nextReaderId(db.readers),
          code,
          name: p.name.trim(),
          faculty: p.faculty || 'Khoa CNTT',
          phone: p.phone || '',
          email,
          passHash: hashPassword(p.pass)
        };
        db.readers.push(u);
        save();
        const { passHash: _, ...safeUser } = u;
        return sendJSON(res, 200, { user: safeUser });
      }

      if (urlPath === '/api/borrow') {
        const rd = db.readers.find(x => x.id === p.rid);
        if (!rd) return sendJSON(res, 400, { err: 'Không tìm thấy độc giả.' });
        if (!Array.isArray(p.cart) || p.cart.length === 0) {
          return sendJSON(res, 400, { err: 'Giỏ mượn đang trống.' });
        }

        const act = db.loans
          .filter(l => l.readerId === rd.id && ['Đang mượn', 'Quá hạn'].includes(l.status))
          .reduce((s, l) => s + l.items.reduce((a, i) => a + i.qty, 0), 0);
        const reqQ = p.cart.reduce((s, i) => s + Number(i.qty || 0), 0);
        if (act + reqQ > 5) {
          return sendJSON(res, 400, { err: 'Mỗi độc giả chỉ được mượn tối đa 5 cuốn.' });
        }

        for (const i of p.cart) {
          const bk = db.books.find(x => x.id === i.id);
          if (!bk || bk.stock < i.qty) {
            return sendJSON(res, 400, { err: 'Không đủ tồn kho: ' + (i.title || i.id) });
          }
        }
        for (const i of p.cart) db.books.find(x => x.id === i.id).stock -= i.qty;

        db.loans.unshift({
          id: 'PM-' + crypto.randomBytes(2).toString('hex').toUpperCase(),
          readerId: rd.id,
          readerName: rd.name,
          readerCode: rd.code,
          items: p.cart,
          borrowDate: new Date().toISOString().slice(0, 10),
          dueDate: p.due,
          returnDate: '',
          createdAt: Date.now(),
          status: 'Đang mượn',
          fine: 0,
          finePaid: 0
        });
      }

      if (urlPath === '/api/act') {
        const l = db.loans.find(x => x.id === p.id);
        if (!l) return sendJSON(res, 400, { err: 'Không tìm thấy phiếu mượn.' });

        if (p.type === 'fine') l.finePaid = l.fine;

        if (p.type === 'ret') {
          if (l.fine > l.finePaid) {
            return sendJSON(res, 400, { err: 'Phải thu đủ tiền phạt trước khi trả sách.' });
          }
          l.status = 'Đã trả';
          l.returnDate = new Date().toISOString().slice(0, 10);
          l.items.forEach(i => {
            const bk = db.books.find(x => x.id === i.id);
            if (bk) bk.stock += i.qty;
          });
        }

        if (p.type === 'renew') {
          if (l.status === 'Đã trả' || l.status === 'Đã hủy') {
            return sendJSON(res, 400, { err: 'Không thể gia hạn phiếu đã hoàn tất hoặc đã hủy.' });
          }
          const d = new Date(l.dueDate);
          d.setDate(d.getDate() + 7);
          l.dueDate = d.toISOString().slice(0, 10);
          const today = new Date().toISOString().slice(0, 10);
          if (l.dueDate >= today && l.fine <= l.finePaid) l.status = 'Đang mượn';
        }

        if (p.type === 'can' && l.status !== 'Đã hủy' && l.status !== 'Đã trả') {
          const createdMs = l.createdAt || 0;
          const diffMin = (Date.now() - createdMs) / 60000;
          if (!createdMs || diffMin > 5) {
            return sendJSON(res, 400, { err: 'Chỉ được hủy/xóa phiếu mượn trong vòng 5 phút kể từ khi lập!' });
          }
          l.status = 'Đã hủy';
          l.items.forEach(i => {
            const bk = db.books.find(x => x.id === i.id);
            if (bk) bk.stock += i.qty;
          });
        }
      }

      if (urlPath === '/api/book') {
        if (!p.id || !p.title) return sendJSON(res, 400, { err: 'Thiếu mã hoặc tên sách.' });
        const idx = db.books.findIndex(x => x.id === p.id);
        if (idx >= 0) db.books[idx] = { ...db.books[idx], ...p, stock: Number(p.stock || 0) };
        else db.books.push({
          ...p,
          stock: Number(p.stock || 0),
          color: p.color || 'linear-gradient(135deg,#1d402d,#3b7a57)'
        });
      }

      if (urlPath === '/api/book/del') {
        const isBorrowed = db.loans.some(
          l => ['Đang mượn', 'Quá hạn'].includes(l.status) &&
               l.items.some(i => i.id === p.id)
        );
        if (isBorrowed) {
          return sendJSON(res, 400, { err: 'Không thể xóa sách vì đang có độc giả mượn!' });
        }
        db.books = db.books.filter(x => x.id !== p.id);
      }

      if (urlPath === '/api/reader') {
        const code = String(p.code || '').trim().toUpperCase();
        const email = String(p.email || '').trim().toLowerCase();
        if (!code || !p.name || !email) {
          return sendJSON(res, 400, { err: 'Thiếu Mã SV, Họ tên hoặc Email.' });
        }
        if (db.readers.some(r => r.code === code || r.email.toLowerCase() === email)) {
          return sendJSON(res, 400, { err: 'Mã SV hoặc Email đã tồn tại.' });
        }
        db.readers.push({
          id: nextReaderId(db.readers),
          code,
          name: p.name.trim(),
          faculty: p.faculty || 'Khoa CNTT',
          phone: p.phone || '',
          email,
          passHash: hashPassword(p.pass || '12345678')
        });
      }

      if (urlPath === '/api/reader/del') {
        const hasActive = db.loans.some(l => l.readerId === p.id && ['Đang mượn', 'Quá hạn'].includes(l.status));
        if (hasActive) {
          return sendJSON(res, 400, { err: 'Độc giả đang có sách chưa trả, không thể xóa.' });
        }
        db.readers = db.readers.filter(r => r.id !== p.id);
      }

      save();
      return sendJSON(res, 200, { ok: true });
    });
    return;
  }

  const fp = path.join(__dirname, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
    res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
    return fs.createReadStream(fp).pipe(res);
  }
  res.writeHead(404);
  res.end('Not Found');
}).listen(PORT, '127.0.0.1', () => console.log(`>>> THƯ VIỆN SỐ TLU ĐANG CHẠY TẠI: http://127.0.0.1:${PORT}`));
