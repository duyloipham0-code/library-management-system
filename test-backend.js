// Kiểm thử Backend TC09–TC16.  Chạy:  node tests/test-backend.js
// Dữ liệu thật không bị ảnh hưởng: máy chủ chạy trên bản sao tạm với dữ liệu mẫu riêng.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');

const SRC = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const PORT = 3999;
const hash = p => crypto.createHash('sha256').update('TLU_LIB_' + p).digest('hex');
const day = n => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })
  .format(new Date(Date.now() + n * 86400000));

const book = (id, stock) => ({ id, title: 'Sách ' + id, author: 'TG', cat: 'Giáo trình', pub: 'NXB', stock, desc: '' });
const reader = (n, code) => ({ id: 'DG0' + n, code, name: 'Độc giả ' + n, faculty: 'CNTT', phone: '0912345678', email: `dg${n}@test.vn`, passHash: hash('12345678') });
const loan = (id, rid, bid, extra) => ({ id, readerId: rid, readerName: 'x', readerCode: 'x', items: [{ id: bid, title: bid, qty: 1 }], borrowDate: day(-20), dueDate: day(14), returnDate: '', status: 'Đang mượn', fine: 0, finePaid: 0, ...extra });
const FIXTURE = {
  books: [book('S001', 10), book('S002', 2), book('S003', 5)],
  readers: [reader(1, 'A10001'), reader(2, 'A10002'), reader(3, 'A10003')],
  loans: [
    loan('PM-OVER', 'DG02', 'S001', { dueDate: day(-7), status: 'Quá hạn' }),
    loan('PM-OLD', 'DG03', 'S003', { createdAt: Date.now() - 3600000 })
  ]
};

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tlu-'));
for (const f of ['server.js', 'index.html', 'js', 'css', 'images']) fs.cpSync(path.join(SRC, f), path.join(dir, f), { recursive: true });
fs.mkdirSync(path.join(dir, 'database'));
fs.writeFileSync(path.join(dir, 'database/library-db.json'), JSON.stringify(FIXTURE));

function call(url, body, token) {
  return new Promise(resolve => {
    const data = body === undefined ? null : typeof body === 'string' ? body : JSON.stringify(body);
    const req = http.request({
      host: '127.0.0.1', port: PORT, path: url, method: data === null ? 'GET' : 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }
    }, res => {
      let s = '';
      res.on('data', c => s += c);
      res.on('end', () => { let j = {}; try { j = JSON.parse(s); } catch {} resolve({ code: res.statusCode, j, s }); });
    });
    req.on('error', () => resolve({ code: 0, j: {}, s: '' }));
    req.end(data);
  });
}

const results = [];
let current;
const tc = (id, name) => results.push(current = { id, name, checks: [] });
const check = (label, ok, actual) => current.checks.push({ label, ok: !!ok, actual: String(actual) });
// Đọc thẳng tệp dữ liệu để đối chiếu
const data = () => JSON.parse(fs.readFileSync(path.join(dir, 'database/library-db.json'), 'utf8'));
const stock = id => data().books.find(b => b.id === id)?.stock;
const find = id => data().loans.find(l => l.id === id);

let server, log = '';
async function start() {
  server = spawn(process.execPath, [path.join(dir, 'server.js')], { env: { ...process.env, PORT }, stdio: ['ignore', 'pipe', 'pipe'] });
  server.stderr.on('data', d => log += d);
  await new Promise(r => server.stdout.once('data', r));
}

(async () => {
  await start();
  const A = (await call('/api/login', { email: 'admin@thuvien.local', pass: '12345678' })).j;
  const R = (await call('/api/login', { email: 'dg1@test.vn', pass: '12345678' })).j;
  const admin = A.token, user = R.token;
  let r;

  tc('TC09', 'Đăng nhập và xác thực');
  check('Admin đăng nhập đúng được cấp phiên (token)', A.role === 'admin' && admin, admin ? 'có token' : 'không có token');
  r = await call('/api/login', { email: 'dg1@test.vn', pass: 'saimatkhau' });
  check('Sai mật khẩu bị từ chối', r.code >= 400, 'HTTP ' + r.code);
  r = await call('/api/book', { id: 'S900', title: 'x', author: 'y', stock: 1 });
  check('Gọi API quản trị khi chưa đăng nhập bị từ chối', r.code === 401, 'HTTP ' + r.code);

  tc('TC10', 'Phân quyền và bảo vệ dữ liệu');
  r = await call('/api');
  check('Khách không xem được độc giả, phiếu mượn', r.j.readers?.length === 0 && r.j.loans?.length === 0, `${r.j.readers?.length} độc giả, ${r.j.loans?.length} phiếu`);
  check('API không trả mật khẩu / mã băm', !/"pass(Hash)?":/.test(r.s), /"pass(Hash)?":/.test(r.s) ? 'có lộ' : 'không lộ');
  r = await call('/database/library-db.json');
  check('Không tải được tệp cơ sở dữ liệu', r.code === 404, 'HTTP ' + r.code);
  r = await call('/server.js');
  check('Không tải được mã nguồn server', r.code === 404, 'HTTP ' + r.code);
  r = await call('/api/act', { id: 'PM-OLD', type: 'ret' }, user);
  check('Sinh viên không được xác nhận trả sách', r.code === 403, 'HTTP ' + r.code);

  tc('TC11', 'Mượn sách hợp lệ');
  let before = stock('S001');
  r = await call('/api/borrow', { rid: 'DG01', due: day(14), cart: [{ id: 'S001', qty: 2 }] }, user);
  const mine = data().loans.find(l => l.readerId === 'DG01');
  check('Lập phiếu thành công, trạng thái Đang mượn', r.code === 200 && mine?.status === 'Đang mượn', `HTTP ${r.code}, ${mine?.status}`);
  check('Tồn kho S001 giảm 2', stock('S001') === before - 2, `${before} → ${stock('S001')}`);

  tc('TC12', 'Mượn sách: biên và dữ liệu không hợp lệ');
  const bad = async (label, cart, due = day(14), who = 'DG01') => {
    const b1 = stock('S002');
    const res = await call('/api/borrow', { rid: who, due, cart }, admin);
    check(label, res.code === 400 && stock('S002') === b1, `HTTP ${res.code}, tồn S002: ${b1} → ${stock('S002')}`);
  };
  await bad('Số lượng âm (-3) bị từ chối', [{ id: 'S002', qty: -3 }]);
  await bad('Tách 2 dòng trùng mã vượt tồn kho bị từ chối', [{ id: 'S002', qty: 2 }, { id: 'S002', qty: 1 }]);
  await bad('Vượt 5 cuốn (đang giữ 2, mượn thêm 4) bị từ chối', [{ id: 'S001', qty: 4 }]);
  await bad('Ngày hẹn trả trong quá khứ bị từ chối', [{ id: 'S002', qty: 1 }], day(-1));
  await bad('Thiếu ngày hẹn trả bị từ chối', [{ id: 'S002', qty: 1 }], '');
  await bad('Đang có phiếu quá hạn không được mượn thêm', [{ id: 'S002', qty: 1 }], day(14), 'DG02');

  tc('TC13', 'Trả sách và cập nhật tồn kho');
  const id = data().loans.find(l => l.readerId === 'DG01' && l.items[0].id === 'S001').id;
  before = stock('S001');
  r = await call('/api/act', { id, type: 'ret' }, admin);
  check('Trả sách: trạng thái Đã trả, tồn kho cộng 2', find(id).status === 'Đã trả' && stock('S001') === before + 2, `${find(id).status}, ${before} → ${stock('S001')}`);
  before = stock('S001');
  r = await call('/api/act', { id, type: 'ret' }, admin);
  check('Trả lần 2 bị từ chối, tồn kho không đổi', r.code === 400 && stock('S001') === before, `HTTP ${r.code}, ${before} → ${stock('S001')}`);

  tc('TC14', 'Tiền phạt quá hạn');
  check('Quá hạn 7 ngày → phạt 35.000 đ', find('PM-OVER').fine === 35000, find('PM-OVER').fine + ' đ');
  r = await call('/api/act', { id: 'PM-OVER', type: 'ret' }, admin);
  check('Chưa thu phạt thì không cho trả', r.code === 400, 'HTTP ' + r.code);
  r = await call('/api/act', { id: 'PM-OVER', type: 'renew' }, admin);
  check('Gia hạn không được làm mất tiền phạt', find('PM-OVER').fine === 35000, `HTTP ${r.code}, phạt còn ${find('PM-OVER').fine} đ`);
  await call('/api/act', { id: 'PM-OVER', type: 'fine' }, admin);
  r = await call('/api/act', { id: 'PM-OVER', type: 'ret' }, admin);
  check('Thu phạt xong thì trả được', r.code === 200 && find('PM-OVER').status === 'Đã trả', `HTTP ${r.code}, ${find('PM-OVER').status}`);

  tc('TC15', 'Hủy phiếu và toàn vẹn dữ liệu');
  await call('/api/borrow', { rid: 'DG01', due: day(14), cart: [{ id: 'S003', qty: 1 }] }, admin);
  const c = data().loans.find(l => l.readerId === 'DG01' && l.items[0].id === 'S003').id;
  before = stock('S003');
  r = await call('/api/act', { id: c, type: 'can' }, admin);
  check('Hủy trong 5 phút: hoàn lại tồn kho', r.code === 200 && stock('S003') === before + 1, `${before} → ${stock('S003')}`);
  before = stock('S003');
  r = await call('/api/act', { id: c, type: 'ret' }, admin);
  check('Không trả được phiếu đã hủy', r.code === 400 && stock('S003') === before, `HTTP ${r.code}, ${before} → ${stock('S003')}`);
  r = await call('/api/act', { id: 'PM-OLD', type: 'can' }, admin);
  check('Không hủy được phiếu lập quá 5 phút', r.code === 400, 'HTTP ' + r.code);
  r = await call('/api/book/del', { id: 'S001' }, admin);
  check('Không xóa sách đã có lịch sử mượn', r.code === 400, 'HTTP ' + r.code);
  r = await call('/api/reader/del', { id: 'DG02' }, admin);
  check('Không xóa độc giả đã có lịch sử mượn', r.code === 400, 'HTTP ' + r.code);

  tc('TC16', 'Thống kê và dữ liệu đầu vào không hợp lệ');
  r = await call('/api/stats', undefined, admin);
  const d = data();
  const expStock = d.books.reduce((s, b) => s + b.stock, 0);
  const expActive = d.loans.filter(l => ['Đang mượn', 'Quá hạn'].includes(l.status)).length;
  check('Thống kê khớp dữ liệu', r.j.totalStock === expStock && r.j.activeLoans === expActive, `tồn ${r.j.totalStock}/${expStock}, đang mượn ${r.j.activeLoans}/${expActive}`);
  r = await call('/api/book', { id: 'S901', title: 'x', author: 'y', stock: -5 }, admin);
  check('Tồn kho âm bị từ chối', r.code === 400, 'HTTP ' + r.code);
  r = await call('/api/reader', { code: 'A20001', name: 'Test', email: 'sai-email' }, admin);
  check('Email sai định dạng bị từ chối', r.code === 400, 'HTTP ' + r.code);
  r = await call('/api/borrow', '{abc', admin);
  check('JSON sai cú pháp trả 400', r.code === 400, 'HTTP ' + r.code);
  r = await call('/api/login', 'null');
  const alive = (await call('/api')).code === 200;
  check('Body "null" không làm sập máy chủ', r.code === 400 && alive, `HTTP ${r.code}, máy chủ ${alive ? 'còn chạy' : 'đã sập'}`);

  server.kill();
  fs.rmSync(dir, { recursive: true, force: true });
  let failed = 0;
  for (const t of results) {
    const ok = t.checks.every(x => x.ok);
    if (!ok) failed++;
    console.log(`\n${t.id} ${t.name}: ${ok ? 'PASS' : 'FAIL'}`);
    for (const x of t.checks) console.log(`   [${x.ok ? 'đạt' : 'LỖI'}] ${x.label} — ${x.actual}`);
  }
  console.log(`\nKết quả: ${results.length - failed}/${results.length} test case đạt.`);
  if (process.env.JSON_OUT) fs.writeFileSync(process.env.JSON_OUT, JSON.stringify(results));
  process.exit(failed ? 1 : 0);
})();
