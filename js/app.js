let tab = 'cat';
let cart = [];
let db = { books: [], readers: [], loans: [] };
let stats = null;
let q = '';
let cat = 'Tất cả';
let loanSt = 'Tất cả';
let loanQ = '';
let modalNode = null;

function el(t, a = {}, ch = []) {
  const n = document.createElement(t);
  for (const [k, v] of Object.entries(a)) {
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k === 'style') n.style.cssText = v;
    else if (k.startsWith('on')) n[k] = v;
    else if (v !== false && v !== null && v !== undefined) n.setAttribute(k, v);
  }
  for (const c of ch) {
    if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return n;
}

function toast(msg, isErr = false) {
  let wrap = document.querySelector('.toast-wrap');
  if (!wrap) {
    wrap = el('div', { class: 'toast-wrap' });
    document.body.appendChild(wrap);
  }
  const t = el('div', { class: 'toast' + (isErr ? ' err' : ''), text: msg });
  wrap.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(8px)';
    t.style.transition = '0.2s ease';
    setTimeout(() => t.remove(), 220);
  }, 2600);
}

function exportCSV(filename, headers, rows) {
  const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = '\uFEFF' + [headers.map(esc).join(','), ...rows.map(r => r.map(esc).join(','))].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Đã xuất file ' + filename);
}

function getDefaultDueDate(days = 14) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function closeModal() {
  if (modalNode) {
    modalNode.remove();
    modalNode = null;
  }
}

function showModal(title, nodes) {
  closeModal();
  const box = el('div', { class: 'modal' }, [
    el('div', {
      style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--border)'
    }, [
      el('h3', { text: title }),
      el('button', { class: 'btn btn-ghost', style: 'padding:4px 12px', text: '×', onclick: closeModal })
    ]),
    ...nodes
  ]);
  modalNode = el('div', {
    class: 'modal-bg',
    onclick: e => { if (e.target === modalNode) closeModal(); }
  }, [box]);
  document.body.appendChild(modalNode);
}

async function api(u, d) {
  const r = await fetch(u, d ? {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(d)
  } : {});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.err || 'Lỗi xử lý dữ liệu');
  return j;
}

async function load() {
  try {
    db = await api('/api');
    stats = await api('/api/stats').catch(() => null);
    render();
  } catch (e) {
    toast('Không tải được dữ liệu từ server: ' + e.message, true);
  }
}

if (localStorage.getItem('tlu_lib_theme') === 'dark') {
  document.body.classList.add('dark');
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  localStorage.setItem('tlu_lib_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}

function openAuthModal(mode = 'login') {
  const auth = window.AccountsModule.session;
  if (!window.AccountsModule.isGuest()) {
    return showModal('Quản lý Tài khoản', [
      el('p', {
        text: `Đang đăng nhập: ${auth.user.name} (${auth.user.code})`,
        style: 'margin-bottom:16px'
      }),
      el('div', { style: 'display:flex;gap:10px;flex-wrap:wrap' }, [
        el('button', {
          class: 'btn btn-ghost',
          text: 'Quyền Thủ thư Admin',
          onclick: () => {
            window.AccountsModule.setSession({ role: 'admin', user: { name: 'Thủ thư Admin', code: 'ADMIN' } });
            closeModal();
            toast('Đã chuyển sang quyền Thủ thư Admin');
            render();
          }
        }),
        db.readers.length ? el('button', {
          class: 'btn btn-ghost',
          text: 'Quyền SV ' + db.readers[0].name,
          onclick: () => {
            window.AccountsModule.setSession({ role: 'reader', user: db.readers[0] });
            closeModal();
            toast('Đã chuyển sang quyền Độc giả');
            render();
          }
        }) : null,
        el('button', {
          class: 'btn btn-del',
          text: 'Đăng xuất',
          onclick: () => {
            window.AccountsModule.setSession({ role: 'guest', user: null });
            cart = [];
            tab = 'cat';
            closeModal();
            toast('Đã đăng xuất');
            render();
          }
        })
      ])
    ]);
  }

  const isReg = mode === 'reg';
  const fName = el('input', { placeholder: 'VD: Nguyễn Văn An' });
  const fCode = el('input', { placeholder: 'VD: A45999' });
  const fFac = el('input', { value: 'Khoa CNTT' });
  const fPhone = el('input', { placeholder: '091234567
