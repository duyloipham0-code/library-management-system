# Kiểm thử giao diện và tích hợp TC01-TC08, TC17-TC20
# Cần: pip install playwright && playwright install chromium ; chạy: python tests/test-ui.py
# Mỗi test case chạy trên bản sao tạm, dữ liệu mẫu mới (không đụng dữ liệu thật).
import os, json, time, shutil, tempfile, subprocess, datetime as dt
from playwright.sync_api import sync_playwright
SRC = os.path.dirname(os.path.abspath(__file__))
URL = 'http://127.0.0.1:3888'
VN = dt.timezone(dt.timedelta(hours=7))
day = lambda n: (dt.datetime.now(VN).date() + dt.timedelta(days=n)).isoformat()
proc = None
d = tempfile.mkdtemp()
for f in ['server.js', 'index.html']: shutil.copy(os.path.join(SRC, f), d)
for f in ['js', 'css', 'images']: shutil.copytree(os.path.join(SRC, f), os.path.join(d, f))
DB = os.path.join(d, 'database', 'library-db.json')

def start():
    global proc
    proc = subprocess.Popen(['node', os.path.join(d, 'server.js')], env={**os.environ, 'PORT': '3888'}, stdout=subprocess.PIPE)
    proc.stdout.readline()

def fresh(change=None):
    if proc: proc.kill(); proc.wait()
    if os.path.exists(DB): os.remove(DB)
    start()
    if change:
        proc.kill(); proc.wait()
        data = json.load(open(DB, encoding='utf-8')); change(data)
        json.dump(data, open(DB, 'w', encoding='utf-8'), ensure_ascii=False)
        start()

def stop_wait(): time.sleep(0.7)
def toast(g): stop_wait(); return g.locator('.toast').last.inner_text()
def cards(g): return g.locator('.card').count()
def login(g, email='admin@thuvien.local', pw='12345678'):
    g.click('header button.btn-pri'); g.locator('.modal input').nth(0).fill(email)
    g.locator('.modal input').nth(1).fill(pw); g.click('.modal button:text-is("Đăng nhập")'); stop_wait()
def logout(g):
    g.locator('header button.btn-ghost').first.click(); g.click('text=Đăng xuất'); stop_wait()
def card(g, bid): return g.locator('.card', has_text=bid + ' •')

def tc01(g):
    n, nav = cards(g), g.locator('.nav button').count()
    return n == 6 and nav == 2, f'Hiển thị {n} sách, {nav} mục menu'
def tc02(g):
    g.fill('.search-box', 'giả kim'); a = cards(g); g.fill('.search-box', 'zzz')
    b = g.locator('text=Không tìm thấy đầu sách phù hợp.').count()
    return a == 1 and b == 1, f'"giả kim": {a} sách; "zzz": ' + ('báo không tìm thấy' if b else 'không báo')
def tc03(g):
    g.click('.chip:text-is("Công nghệ thông tin")'); n = cards(g)
    return n == 2, f'Hiển thị {n} sách'
def tc04(g):
    login(g, pw='saimatkhau'); ok = g.locator('.modal >> text=Sai email hoặc mật khẩu.').count()
    return ok == 1, 'Báo "Sai email hoặc mật khẩu.", không đăng nhập' if ok else 'Không báo lỗi'
def tc05(g):
    g.click('header button.btn-pri'); g.click('text=Chưa có thẻ? Đăng ký ngay')
    i = g.locator('.modal input')
    for k, v in enumerate(['Nguyễn Văn An', 'A45999', 'Khoa CNTT', '0912345678', 'an@test.vn', '1234567']): i.nth(k).fill(v)
    g.click('.modal button:text-is("Đăng ký")'); stop_wait()
    a = g.locator('.modal >> text=toi thieu 8').count()
    i.nth(5).fill('12345678'); g.click('.modal button:text-is("Đăng ký")'); msg = toast(g)
    return a == 1 and 'thành công' in msg, f'7 ký tự: ' + ('bị từ chối' if a else 'không báo') + f'; 8 ký tự: "{msg}"'
def tc06(g):
    card(g, 'S001').locator('button').click(); n = g.locator('.modal >> text=Đăng nhập Hệ thống').count()
    return n == 1, 'Mở hộp đăng nhập' if n else 'Không mở hộp đăng nhập'
def tc07(g):
    login(g, 'thuha@gmail.com')
    for _ in range(5): card(g, 'S001').locator('button').click()
    card(g, 'S001').locator('button').click(); msg = toast(g); badge = g.locator('.panel .badge').inner_text()
    return badge == '5 / 5 cuốn' and 'Tối đa 5' in msg, f'Giỏ {badge}; thông báo "{msg}"'
def tc08(g):
    g.click('text=🌙 Tối'); g.reload(); g.wait_for_selector('.card')
    ok = g.evaluate("document.body.classList.contains('dark')")
    return ok, 'Sau khi tải lại vẫn ở chế độ tối' if ok else 'Mất chế độ tối'
def last_copy(data): next(b for b in data['books'] if b['id'] == 'S006')['stock'] = 1
def tc17(g):
    login(g, 'thuha@gmail.com'); card(g, 'S006').locator('button').click(); g.click('text=Xác nhận Lập Phiếu'); stop_wait()
    g.click('.nav >> text=Kho sách'); b = card(g, 'S006').locator('button'); t, dis = b.inner_text(), b.is_disabled()
    return dis and t == 'Hết sách', f'Nút "{t}", ' + ('bị khóa' if dis else 'vẫn bấm được')
def edge(data):
    def loan(i, due, mins):
        return {'id': i, 'readerId': 'DG02', 'readerName': 'Trần Thu Hà', 'readerCode': 'A45108', 'items': [{'id': 'S002', 'title': 'CTDL', 'qty': 1}],
                'borrowDate': day(-10), 'dueDate': due, 'returnDate': '', 'status': 'Đang mượn', 'fine': 0, 'finePaid': 0, 'createdAt': int((time.time() - mins * 60) * 1000)}
    data['loans'] = [loan('PM-HOMNAY', day(0), 4), loan('PM-HOMQUA', day(-1), 6)]
def tc18(g):
    login(g); g.click('.nav >> text=Phiếu mượn trả')
    a, b = g.locator('tbody tr', has_text='PM-HOMNAY'), g.locator('tbody tr', has_text='PM-HOMQUA')
    f0, f1 = a.locator('td').nth(4).inner_text(), b.locator('td').nth(4).inner_text()
    c4, c6 = a.locator('button:text-is("Hủy")').count(), b.locator('button:text-is("Hủy")').count()
    return f0 == '0 đ' and f1.startswith('5.000') and c4 == 1 and c6 == 0, f'Hạn hôm nay: {f0}; hạn hôm qua: {f1.split(" (")[0]}; nút Hủy: phiếu 4 phút {"có" if c4 else "không"}, phiếu 6 phút {"có" if c6 else "không"}'
def tc19(g):
    login(g, 'thuha@gmail.com'); card(g, 'S001').locator('button').click(); g.click('text=Xác nhận Lập Phiếu'); stop_wait()
    g.click('.nav >> text=Kho sách'); a = card(g, 'S001').locator('.card-foot b').inner_text(); logout(g)
    login(g); g.click('.nav >> text=Phiếu mượn trả'); g.click('button:text-is("Trả sách")'); stop_wait()
    st = g.locator('tbody .pill').inner_text(); g.click('.nav >> text=Kho sách'); b = card(g, 'S001').locator('.card-foot b').inner_text()
    return a == '11 cuốn' and b == '12 cuốn' and st == 'Đã trả', f'Sau mượn còn {a}; phiếu "{st}"; sau trả còn {b}'
def tc20(g):
    g.on('dialog', lambda x: x.accept()); login(g); g.click('.nav >> text=Quản lý & Thống kê'); g.click('text=+ Thêm sách')
    g.locator('.modal input[placeholder="Tên sách"]').fill('Sách nghiệm thu'); g.locator('.modal input[placeholder="Tác giả"]').fill('Nhóm')
    g.click('text=Lưu sách'); stop_wait(); total = g.locator('.stat strong').first.inner_text()
    row = g.locator('tbody tr', has_text='Sách nghiệm thu'); added = row.count()
    row.locator('text=Sửa').click(); g.locator('.modal input[type=number]').fill('3'); g.click('text=Lưu sách'); stop_wait()
    stock = row.locator('td').nth(4).inner_text(); row.locator('text=Xóa').click(); stop_wait(); left = row.count()
    return added == 1 and total == '81 cuốn' and stock == '3' and left == 0, f'Thêm được sách, tổng tồn {total}; sửa tồn kho thành {stock}; xóa ' + ('thành công' if not left else 'thất bại')

out = []
with sync_playwright() as w:
    br = w.chromium.launch()
    for n, fn, prep in [(1,tc01,None),(2,tc02,None),(3,tc03,None),(4,tc04,None),(5,tc05,None),(6,tc06,None),(7,tc07,None),(8,tc08,None),(17,tc17,last_copy),(18,tc18,edge),(19,tc19,None),(20,tc20,None)]:
        fresh(prep); ctx = br.new_context(); g = ctx.new_page(); g.set_default_timeout(5000)
        g.goto(URL); g.wait_for_selector('.card')
        try: ok, actual = fn(g)
        except Exception as e: ok, actual = False, str(e).split('\n')[0]
        out.append({'id': f'TC{n:02d}', 'ok': bool(ok), 'actual': actual}); ctx.close()
        print(f'TC{n:02d}', 'ĐẠT' if ok else 'LỖI', actual)
    br.close()
proc.kill(); shutil.rmtree(d)
if os.environ.get('JSON_OUT'): json.dump(out, open(os.environ['JSON_OUT'], 'w'), ensure_ascii=False)
