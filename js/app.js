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
  const fPhone = el('input', { placeholder: '0912345678' });
  const fEmail = el('input', { placeholder: isReg ? 'sinhvien@gmail.com' : 'admin@thuvien.local' });
  const fPass = el('input', { type: 'password', placeholder: 'Tối thiểu 8 ký tự (12345678)' });
  const errP = el('p', { style: 'color:#b91c1c;font-size:13px;margin-top:8px;font-weight:500' });

  const fields = isReg ? [
    el('div', { class: 'grid-2' }, [
      el('div', {}, [el('label', { text: 'Họ tên *' }), fName]),
      el('div', {}, [el('label', { text: 'Mã SV *' }), fCode])
    ]),
    el('div', { class: 'grid-2' }, [
      el('div', {}, [el('label', { text: 'Khoa' }), fFac]),
      el('div', {}, [el('label', { text: 'SĐT *' }), fPhone])
    ]),
    el('label', { text: 'Email *' }), fEmail,
    el('label', { text: 'Mật khẩu (>= 8 ký tự) *' }), fPass
  ] : [
    el('p', { text: 'Admin: admin@thuvien.local / 12345678', style: 'font-size:12px;color:var(--muted)' }),
    el('p', { text: 'Sinh viên: duyloipham0@gmail.com / 12345678', style: 'font-size:12px;color:var(--muted)' }),
    el('label', { text: 'Email' }), fEmail,
    el('label', { text: 'Mật khẩu' }), fPass
  ];

  showModal(isReg ? 'Đăng ký Thẻ Độc giả' : 'Đăng nhập Hệ thống', [
    ...fields,
    errP,
    el('button', {
      class: 'btn btn-pri',
      style: 'width:100%;margin-top:14px',
      text: isReg ? 'Đăng ký' : 'Đăng nhập',
      onclick: async () => {
        try {
          if (isReg) {
            const p = {
              name: fName.value, code: fCode.value, faculty: fFac.value,
              phone: fPhone.value, email: fEmail.value, pass: fPass.value
            };
            const v = window.ValidationModule.validateReader(p);
            if (v) { errP.textContent = v; return; }
            const res = await api('/api/register', p);
            window.AccountsModule.setSession({ role: 'reader', user: res.user });
            closeModal();
            toast('Đăng ký thành công!');
            load();
          } else {
            const res = await api('/api/login', { email: fEmail.value, pass: fPass.value });
            window.AccountsModule.setSession(res);
            closeModal();
            toast('Xin chào, ' + res.user.name + '!');
            render();
          }
        } catch (e) {
          errP.textContent = e.message;
        }
      }
    }),
    el('button', {
      class: 'btn btn-ghost',
      style: 'width:100%;margin-top:8px',
      text: isReg ? 'Quay lại Đăng nhập' : 'Chưa có thẻ? Đăng ký ngay',
      onclick: () => openAuthModal(isReg ? 'login' : 'reg')
    })
  ]);
}

function openBookModal(book = null) {
  const bId = el('input', {
    value: book ? book.id : 'S' + String(db.books.length + 1).padStart(3, '0'),
    ...(book ? { readonly: 'true' } : {})
  });
  const bStock = el('input', { type: 'number', value: book ? book.stock : 10, min: '0' });
  const bTitle = el('input', { value: book ? book.title : '', placeholder: 'Tên sách' });
  const bAuthor = el('input', { value: book ? book.author : '', placeholder: 'Tác giả' });
  const bCat = el('select', {}, window.CatalogModule.categories.slice(1).map(c =>
    el('option', { value: c, text: c, ...(book && book.cat === c ? { selected: 'true' } : {}) })
  ));
  const bPub = el('input', { value: book ? book.pub : 'NXB Giáo dục' });
  const bDesc = el('textarea', { rows: '2' }, [book ? book.desc : 'Tài liệu học tập TLU.']);

  const bImg = el('input', {
    value: book && book.image ? book.image : '',
    placeholder: 'Dán link ảnh (https://...) hoặc chọn file bên dưới'
  });
  const bFile = el('input', { type: 'file', accept: 'image/*', style: 'margin-top:6px;font-size:12px' });
  const preview = el('img', {
    src: book && book.image ? book.image : '',
    style: 'width:100%;height:120px;object-fit:cover;border-radius:10px;margin-top:8px;border:1px solid var(--border);display:' + (book && book.image ? 'block' : 'none')
  });

  bImg.oninput = () => {
    const val = bImg.value.trim();
    preview.src = val;
    preview.style.display = val ? 'block' : 'none';
  };

  bFile.onchange = () => {
    const file = bFile.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast('Ảnh quá lớn, vui lòng chọn ảnh dưới 2MB!', true);
      bFile.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      bImg.value = reader.result;
      preview.src = reader.result;
      preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
  };

  showModal(book ? 'Sửa Sách' : 'Thêm Sách Mới', [
    el('div', { class: 'grid-2' }, [
      el('div', {}, [el('label', { text: 'Mã sách *' }), bId]),
      el('div', {}, [el('label', { text: 'Tồn kho *' }), bStock])
    ]),
    el('label', { text: 'Tên sách *' }), bTitle,
    el('div', { class: 'grid-2' }, [
      el('div', {}, [el('label', { text: 'Tác giả *' }), bAuthor]),
      el('div', {}, [el('label', { text: 'Thể loại' }), bCat])
    ]),
    el('label', { text: 'Nhà xuất bản' }), bPub,
    el('label', { text: 'Ảnh bìa sách (Link hoặc tải lên)' }), bImg, bFile, preview,
    el('label', { text: 'Mô tả' }), bDesc,
    el('button', {
      class: 'btn btn-pri',
      style: 'width:100%;margin-top:16px',
      text: 'Lưu sách',
      onclick: async () => {
        const p = {
          id: bId.value.trim(),
          title: bTitle.value.trim(),
          author: bAuthor.value.trim(),
          cat: bCat.value,
          pub: bPub.value.trim(),
          stock: Number(bStock.value),
          desc: bDesc.value.trim(),
          image: bImg.value.trim()
        };
        const err = window.ValidationModule.validateBook(p);
        if (err) return toast(err, true);
        try {
          await api('/api/book', p);
          closeModal();
          toast(book ? 'Đã cập nhật sách!' : 'Đã thêm sách mới!');
          load();
        } catch (e) {
          toast(e.message, true);
        }
      }
    })
  ]);
}

function openReaderModal() {
  const rCode = el('input', { placeholder: 'VD: A45999' });
  const rName = el('input', { placeholder: 'Nguyễn Văn An' });
  const rFac = el('input', { value: 'Khoa CNTT' });
  const rPhone = el('input', { placeholder: '0912345678' });
  const rEmail = el('input', { placeholder: 'an@tlu.edu.vn' });

  showModal('Thêm Độc giả mới', [
    el('div', { class: 'grid-2' }, [
      el('div', {}, [el('label', { text: 'Mã SV *' }), rCode]),
      el('div', {}, [el('label', { text: 'Họ tên *' }), rName])
    ]),
    el('div', { class: 'grid-2' }, [
      el('div', {}, [el('label', { text: 'Khoa' }), rFac]),
      el('div', {}, [el('label', { text: 'SĐT' }), rPhone])
    ]),
    el('label', { text: 'Email *' }), rEmail,
    el('button', {
      class: 'btn btn-pri', style: 'width:100%;margin-top:16px', text: 'Lưu độc giả',
      onclick: async () => {
        try {
          await api('/api/reader', {
            code: rCode.value, name: rName.value,
            faculty: rFac.value, phone: rPhone.value, email: rEmail.value
          });
          closeModal();
          toast('Đã thêm độc giả mới!');
          load();
        } catch (e) { toast(e.message, true); }
      }
    })
  ]);
}

function add(id) {
  if (window.AccountsModule.isGuest()) return openAuthModal('login');
  const b = db.books.find(x => x.id === id);
  if (!b || b.stock < 1) return toast('Sách đã hết trong kho!', true);
  if (cart.reduce((s, i) => s + i.qty, 0) >= 5) return toast('Tối đa 5 cuốn / phiếu mượn.', true);
  const e = cart.find(x => x.id === id);
  if (e) {
    if (e.qty >= b.stock) return toast('Không đủ số lượng tồn kho.', true);
    e.qty++;
  } else {
    cart.push({ id: b.id, title: b.title, qty: 1 });
  }
  toast('Đã thêm "' + b.title + '" vào phiếu mượn');
  render();
}

function changeCartQty(id, delta) {
  const item = cart.find(x => x.id === id);
  const b = db.books.find(x => x.id === id);
  if (!item || !b) return;
  const total = cart.reduce((s, i) => s + i.qty, 0);
  if (delta > 0) {
    if (total >= 5) return toast('Tối đa 5 cuốn / phiếu.', true);
    if (item.qty >= b.stock) return toast('Vượt quá số lượng tồn kho.', true);
    item.qty++;
  } else {
    item.qty--;
    if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  }
  render();
}

async function submitLoan() {
  if (window.AccountsModule.isGuest()) return openAuthModal('login');
  if (!cart.length) return toast('Bạn chưa chọn sách nào.', true);
  const auth = window.AccountsModule.session;
  const rid = auth.role === 'reader' ? auth.user.id : document.getElementById('rid').value;
  const due = document.getElementById('due').value;
  try {
    await api('/api/borrow', { rid, due, cart });
    cart = [];
    tab = 'loan';
    toast('Lập phiếu mượn thành công!');
    load();
  } catch (e) {
    toast(e.message, true);
  }
}

async function actLoan(id, type) {
  try {
    await api('/api/act', { id, type });
    const msg = type === 'fine' ? 'Đã ghi nhận thu tiền phạt!'
      : type === 'ret' ? 'Đã xác nhận trả sách!'
      : type === 'renew' ? 'Đã gia hạn thêm 7 ngày!'
      : 'Đã hủy phiếu mượn!';
    toast(msg);
    load();
  } catch (e) {
    toast(e.message, true);
  }
}

function buildBookCards(list) {
  if (!list.length) {
    return el('div', {
      style: 'grid-column:1/-1;text-align:center;padding:40px 20px;color:var(--muted);background:var(--surface);border-radius:18px;border:1px dashed var(--border)'
    }, [el('p', { text: 'Không tìm thấy đầu sách phù hợp.' })]);
  }
  return el('div', { class: 'cards' }, list.map(b => {
    const coverEl = b.image
      ? el('div', {
          class: 'cover',
          style: `background: url('${b.image}') center/cover no-repeat; min-height: 150px;`
        })
      : el('div', {
          class: 'cover',
          style: `background: ${b.color}; min-height: 150px; display:flex; align-items:center; justify-content:center;`
        }, [
          el('span', { text: b.id, style: 'font-size:24px;font-weight:700;letter-spacing:1px;opacity:.9' })
        ]);

    return el('div', { class: 'card' }, [
      el('div', {}, [
        coverEl,
        el('div', { style: 'margin:10px 0 6px' }, [
          el('small', { text: b.id + ' • ' + b.pub, style: 'color:var(--muted);display:block;font-size:11.5px' }),
          el('strong', { text: b.title, style: 'display:block;font-size:15px;margin:2px 0;line-height:1.35' }),
          el('small', { text: b.author, style: 'color:var(--muted);font-size:12.5px' })
        ]),
        el('span', { class: 'badge', text: b.cat }),
        el('p', { class: 'desc', text: b.desc })
      ]),
      el('div', { class: 'card-foot' }, [
        el('span', { style: 'font-size:13px' }, ['Còn: ', el('b', { text: b.stock + ' cuốn' })]),
        el('button', {
          class: 'btn btn-pri',
          text: b.stock > 0 ? '+ Chọn mượn' : 'Hết sách',
          ...(b.stock < 1 ? { disabled: 'true' } : {}),
          onclick: () => add(b.id)
        })
      ])
    ]);
  }));
}

function render() {
  const root = document.getElementById('app');
  root.innerHTML = '';
  const auth = window.AccountsModule.session;
  const isAdmin = window.AccountsModule.isAdmin();

  const navItems = [['cat', 'Kho sách'], ['loan', 'Phiếu mượn trả']];
  if (isAdmin) navItems.push(['read', 'Độc giả'], ['stat', 'Quản lý & Thống kê']);

  root.appendChild(el('header', { class: 'top' }, [
    el('div', { class: 'brand' }, [
      el('img', {
        src: '/images/LogoTLU.png',
        alt: 'Logo TLU',
        style: 'height:42px;width:auto;object-fit:contain;border-radius:6px;background:#fff;padding:2px;'
      }),
      el('div', {}, [
        el('b', { text: 'Thư Viện Số TLU', style: 'display:block;font-size:16px' }),
        el('small', { text: 'TRƯỜNG ĐẠI HỌC THĂNG LONG', style: 'font-size:11px;color:var(--muted)' })
      ])
    ]),
    el('nav', { class: 'nav' }, navItems.map(([k, l]) =>
      el('button', { class: tab === k ? 'act' : '', text: l, onclick: () => { tab = k; render(); } })
    )),
    el('div', { style: 'display:flex;gap:10px;align-items:center' }, [
      el('button', {
        class: 'btn ' + (window.AccountsModule.isGuest() ? 'btn-pri' : 'btn-ghost'),
        text: window.AccountsModule.isGuest() ? 'Đăng nhập / Đăng ký' : auth.user.name,
        onclick: () => openAuthModal('login')
      }),
      el('button', {
        class: 'btn btn-ghost',
        text: document.body.classList.contains('dark') ? '☀️ Sáng' : '🌙 Tối',
        onclick: toggleTheme
      })
    ])
  ]));

  const wrap = el('div', { class: 'wrap' });

  // TAB 1: KHO SÁCH
  if (tab === 'cat') {
       wrap.appendChild(el('section', {
      class: 'hero',
      style: 'display:flex;flex-direction:row;justify-content:space-between;align-items:center;gap:20px;flex-wrap:nowrap;'
    }, [
      el('div', { style: 'flex:1;min-width:0;' }, [
        el('div', { text: 'MỘT TRANG SÁCH MỞ, MỖI NGÀY', style: 'font-size:12px;letter-spacing:1.8px;opacity:.85' }),
        el('h1', { text: 'Tri thức của những hành trình học thuật.' }),
        el('p', { text: 'Tra cứu giáo trình và lập phiếu mượn trực tuyến nhanh chóng.', style: 'opacity:.9' })
      ]),
      el('div', {
        class: 'hero-art',
        style: 'display:flex;align-items:center;justify-content:center;flex-shrink:0;'
      }, [
        el('div', {
          class: 'book-stack',
          style: 'width:90px;height:90px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;padding:12px;box-shadow:0 8px 20px rgba(0,0,0,0.18);'
        }, [
          el('img', {
            src: '/images/logoTLU.png',
            alt: 'Logo TLU',
            style: 'width:100%;height:100%;object-fit:contain;display:block;'
          })
        ])
      ])
    ]));


    const cardsContainer = el('div', { id: 'booksGrid' }, [
      buildBookCards(window.CatalogModule.filterBooks(db.books, cat, q))
    ]);

    const sInp = el('input', { class: 'search-box', placeholder: 'Tìm tên sách, tác giả, mã sách...', value: q });
    sInp.oninput = e => {
      q = e.target.value;
      cardsContainer.innerHTML = '';
      cardsContainer.appendChild(buildBookCards(window.CatalogModule.filterBooks(db.books, cat, q)));
    };

    const chips = el('div', { class: 'chips' }, window.CatalogModule.categories.map(c =>
      el('button', { class: 'chip ' + (cat === c ? 'act' : ''), text: c, onclick: () => { cat = c; render(); } })
    ));

    const left = el('div', { id: 'sec-books' }, [
      el('div', { class: 'sec-head' }, [
        el('div', {}, [
          el('h2', { text: 'Kho sách hôm nay' }),
          el('p', { text: db.books.length + ' đầu sách đang sẵn sàng', style: 'color:var(--muted);font-size:14px' })
        ]),
        sInp
      ]),
      chips,
      cardsContainer
    ]);

    const cItems = cart.length ? cart.map(i =>
      el('div', { class: 'cart-item' }, [
        el('div', { style: 'flex:1;min-width:0' }, [
          el('b', { text: i.title, style: 'font-size:13.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis' }),
          el('small', { text: 'Mã: ' + i.id, style: 'color:var(--muted)' })
        ]),
        el('div', { style: 'display:flex;align-items:center;gap:6px' }, [
          el('button', { class: 'btn btn-ghost', style: 'padding:2px 9px;font-size:13px', text: '-', onclick: () => changeCartQty(i.id, -1) }),
          el('b', { text: String(i.qty), style: 'min-width:16px;text-align:center;font-size:13px' }),
          el('button', { class: 'btn btn-ghost', style: 'padding:2px 9px;font-size:13px', text: '+', onclick: () => changeCartQty(i.id, 1) })
        ])
      ])
    ) : [el('p', { text: 'Chưa chọn sách nào.', style: 'color:var(--muted);padding:18px 0;text-align:center' })];

    const selR = isAdmin ? el('div', {}, [
      el('label', { text: 'Độc giả mượn' }),
      el('select', { id: 'rid' }, db.readers.map(r => el('option', { value: r.id, text: `${r.code} - ${r.name}` })))
    ]) : auth.role === 'reader' ? el('p', { style: 'margin-top:12px;font-size:13.5px' }, [
      el('b', { text: 'Độc giả: ' }), auth.user.name
    ]) : el('p', { style: 'margin-top:12px;color:var(--muted);font-size:13.5px' }, ['Cần đăng nhập để lập phiếu.']);

    const right = el('aside', { class: 'panel' }, [
      el('div', { class: 'panel-head' }, [
        el('h3', { text: 'Phiếu mượn hiện tại' }),
        el('span', { class: 'badge', text: cart.reduce((s, i) => s + i.qty, 0) + ' / 5 cuốn' })
      ]),
      ...cItems,
      selR,
      el('label', { text: 'Ngày hẹn trả' }),
      el('input', { type: 'date', id: 'due', value: getDefaultDueDate(14) }),
      el('button', {
        class: 'btn btn-pri',
        style: 'width:100%;margin-top:16px',
        text: 'Xác nhận Lập Phiếu',
        ...(cart.length || window.AccountsModule.isGuest() ? {} : { disabled: 'true' }),
        onclick: submitLoan
      })
    ]);

    wrap.appendChild(el('div', { class: 'layout' }, [left, right]));
  }

  // TAB 2: PHIẾU MƯỢN TRẢ
  if (tab === 'loan') {
    if (window.AccountsModule.isGuest()) {
      wrap.appendChild(el('div', { class: 'table-card' }, [
        el('h3', { text: 'Vui lòng đăng nhập để xem phiếu mượn' }),
        el('button', { class: 'btn btn-pri', style: 'margin-top:12px', text: 'Đăng nhập', onclick: () => openAuthModal('login') })
      ]));
    } else {
      const base = auth.role === 'reader' ? db.loans.filter(l => l.readerId === auth.user.id) : db.loans;
      const getFilteredLoans = () => {
        const kw = loanQ.trim().toLowerCase();
        return base.filter(l => {
          const matchSt = loanSt === 'Tất cả' || l.status === loanSt;
          if (!matchSt) return false;
          if (!kw) return true;
          return (
            String(l.id || '').toLowerCase().includes(kw) ||
            String(l.readerName || '').toLowerCase().includes(kw) ||
            String(l.readerCode || '').toLowerCase().includes(kw) ||
            (l.items || []).some(i => String(i.title || '').toLowerCase().includes(kw))
          );
        });
      };

      const tbody = el('tbody', {});
      const renderLoanRows = () => {
        const list = getFilteredLoans();
        tbody.innerHTML = '';
        if (!list.length) {
          tbody.appendChild(el('tr', {}, [
            el('td', { colspan: '7', style: 'text-align:center;color:var(--muted);padding:24px', text: 'Không có phiếu nào.' })
          ]));
          return;
        }
        for (const l of list) {
          const pCls = l.status === 'Quá hạn' ? 'ov' : l.status === 'Đang mượn' ? 'bor' : l.status === 'Đã hủy' ? 'can' : '';
          const canCancel5m = l.createdAt && ((Date.now() - l.createdAt) / 60000 <= 5);
          const acts = el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap' }, [
            el('button', {
              class: 'btn btn-ghost', style: 'padding:6px 10px;font-size:12px', text: 'Chi tiết & QR',
              onclick: () => window.InvoiceModule.renderDetailModal(l, el, showModal, closeModal)
            }),
            isAdmin && l.status !== 'Đã trả' && l.status !== 'Đã hủy'
              ? el('button', { class: 'btn btn-ghost', style: 'padding:6px 10px;font-size:12px', text: '+7 ngày', onclick: () => actLoan(l.id, 'renew') })
              : null,
            isAdmin && l.status !== 'Đã trả' && l.status !== 'Đã hủy' && l.fine > l.finePaid
              ? el('button', { class: 'btn btn-pri', style: 'padding:6px 10px;font-size:12px', text: 'Thu phạt', onclick: () => actLoan(l.id, 'fine') })
              : null,
            isAdmin && l.status !== 'Đã trả' && l.status !== 'Đã hủy'
              ? el('button', { class: 'btn btn-ok', text: 'Trả sách', onclick: () => actLoan(l.id, 'ret') })
              : null,
            isAdmin && l.status !== 'Đã trả' && l.status !== 'Đã hủy' && canCancel5m
              ? el('button', { class: 'btn btn-del', text: 'Hủy', title: 'Chỉ hủy được trong 5 phút sau khi lập', onclick: () => actLoan(l.id, 'can') })
              : null
          ]);
          tbody.appendChild(el('tr', {}, [
            el('td', {}, [el('b', { text: l.id })]),
            el('td', {}, [l.readerName, el('br'), el('small', { text: l.readerCode, style: 'color:var(--muted)' })]),
            el('td', {}, [l.items.map(i => `${i.title} (x${i.qty})`).join(', ')]),
            el('td', {}, [l.borrowDate, el('br'), el('small', { text: 'Hạn: ' + l.dueDate, style: 'color:var(--muted)' })]),
            el('td', {}, [l.fine > 0 ? el('b', { text: `${window.PricingModule.formatVND(l.fine)} (Đã thu: ${window.PricingModule.formatVND(l.finePaid)})`, style: 'color:#b91c1c' }) : '0 đ']),
            el('td', {}, [el('span', { class: 'pill ' + pCls, text: l.status })]),
            el('td', {}, [acts])
          ]));
        }
      };

      const loanSearch = el('input', {
        class: 'search-box',
        placeholder: 'Tìm mã phiếu, mã SV, tên độc giả, sách...',
        value: loanQ
      });
      loanSearch.oninput = e => {
        loanQ = e.target.value;
        renderLoanRows();
      };

      const fChips = el('div', { class: 'chips', style: 'margin-top:12px' }, ['Tất cả', 'Đang mượn', 'Quá hạn', 'Đã trả', 'Đã hủy'].map(s =>
        el('button', { class: 'chip ' + (loanSt === s ? 'act' : ''), text: s, onclick: () => { loanSt = s; render(); } })
      ));

      renderLoanRows();

      wrap.appendChild(el('div', { class: 'table-card' }, [
        el('div', { class: 'sec-head' }, [
          el('h2', { text: 'Danh sách Phiếu Mượn - Trả' }),
          el('div', { style: 'display:flex;gap:10px;align-items:center;flex-wrap:wrap' }, [
            loanSearch,
            el('button', {
              class: 'btn btn-ghost', text: '📥 Xuất CSV',
              onclick: () => exportCSV(
                'phieu-muon-tlu.csv',
                ['Mã phiếu', 'Mã SV', 'Độc giả', 'Sách', 'Ngày mượn', 'Hạn trả', 'Phạt', 'Đã thu', 'Trạng thái'],
                getFilteredLoans().map(l => [
                  l.id, l.readerCode, l.readerName,
                  l.items.map(i => `${i.title} (x${i.qty})`).join('; '),
                  l.borrowDate, l.dueDate, l.fine, l.finePaid, l.status
                ])
              )
            })
          ])
        ]),
        fChips,
        el('table', {}, [
          el('thead', {}, [el('tr', {}, ['Mã phiếu', 'Độc giả', 'Sách', 'Ngày', 'Phạt', 'Trạng thái', 'Thao tác'].map(h => el('th', { text: h })))]),
          tbody
        ])
      ]));
    }
  }

  // TAB 3: ĐỘC GIẢ
  if (tab === 'read' && isAdmin) {
    wrap.appendChild(el('div', { class: 'table-card' }, [
      el('div', { class: 'sec-head' }, [
        el('h2', { text: 'Hồ sơ Độc giả (' + db.readers.length + ')' }),
        el('button', { class: 'btn btn-pri', text: '+ Thêm độc giả', onclick: openReaderModal })
      ]),
      el('table', {}, [
        el('thead', {}, [el('tr', {}, ['Mã SV', 'Họ tên', 'Khoa', 'SĐT', 'Email', 'Thao tác'].map(h => el('th', { text: h })))]),
        el('tbody', {}, db.readers.map(r => el('tr', {}, [
          el('td', {}, [el('b', { text: r.code })]),
          el('td', { text: r.name }),
          el('td', { text: r.faculty }),
          el('td', { text: r.phone }),
          el('td', { text: r.email }),
          el('td', {}, [
            el('button', {
              class: 'btn btn-del', text: 'Xóa',
              onclick: async () => {
                if (confirm(`Xóa độc giả "${r.name}"?`)) {
                  try {
                    await api('/api/reader/del', { id: r.id });
                    toast('Đã xóa độc giả!');
                    load();
                  } catch (e) { toast(e.message, true); }
                }
              }
            })
          ])
        ])))
      ])
    ]));
  }

  // TAB 4: QUẢN LÝ & THỐNG KÊ
  if (tab === 'stat' && isAdmin) {
    const totalStock = stats ? stats.totalStock : db.books.reduce((s, b) => s + b.stock, 0);
    const activeLoans = stats ? stats.activeLoans : db.loans.filter(l => ['Đang mượn', 'Quá hạn'].includes(l.status)).length;
    const overdueLoans = stats ? stats.overdueLoans : db.loans.filter(l => l.status === 'Quá hạn').length;
    const unpaidFine = stats ? stats.unpaidFine : db.loans.reduce((s, l) => s + Math.max(0, (l.fine || 0) - (l.finePaid || 0)), 0);

    wrap.appendChild(el('div', { class: 'stats' }, [
      ['Tổng sách tồn kho', totalStock + ' cuốn'],
      ['Phiếu đang mượn', activeLoans + ' phiếu'],
      ['Phiếu quá hạn', overdueLoans + ' phiếu'],
      ['Phạt chưa thu', window.PricingModule.formatVND(unpaidFine)]
    ].map(([k, v]) => el('div', { class: 'stat' }, [el('small', { text: k }), el('strong', { text: v })]))));

    wrap.appendChild(el('div', { class: 'table-card' }, [
      el('div', { class: 'sec-head' }, [
        el('h2', { text: 'Quản lý Kho Sách' }),
        el('button', { class: 'btn btn-pri', text: '+ Thêm sách', onclick: () => openBookModal() })
      ]),
      el('table', {}, [
        el('thead', {}, [el('tr', {}, ['Mã', 'Tên sách', 'Tác giả', 'Thể loại', 'Kho', 'Thao tác'].map(h => el('th', { text: h })))]),
        el('tbody', {}, db.books.map(b => el('tr', {}, [
          el('td', {}, [el('b', { text: b.id })]),
          el('td', { text: b.title }),
          el('td', { text: b.author }),
          el('td', { text: b.cat }),
          el('td', {}, [el('b', { text: String(b.stock) })]),
          el('td', {}, [
            el('div', { style: 'display:flex;gap:6px' }, [
              el('button', { class: 'btn btn-ghost', style: 'padding:5px 12px;font-size:12px', text: 'Sửa', onclick: () => openBookModal(b) }),
              el('button', {
                class: 'btn btn-del', text: 'Xóa',
                onclick: async () => {
                  if (confirm('Xác nhận xóa sách "' + b.title + '"?')) {
                    try {
                      await api('/api/book/del', { id: b.id });
                      toast('Đã xóa sách!');
                      load();
                    } catch (e) { toast(e.message, true); }
                  }
                }
              })
            ])
          ])
        ])))
      ])
    ]));
  }

  root.appendChild(wrap);
}

load();