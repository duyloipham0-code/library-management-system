// Tạo database/library.sqlite từ library-db.json rồi chạy các truy vấn trong queries.sql
// Chạy (Node.js 22.5+):  node --experimental-sqlite database/import-json.js
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/^\uFEFF/, '');
const data = JSON.parse(read('library-db.json'));
const out = path.join(__dirname, 'library.sqlite');
fs.rmSync(out, { force: true });
const db = new DatabaseSync(out);
db.exec(read('schema.sql'));

const insert = (table, row) => db.prepare(
  `INSERT INTO ${table} (${Object.keys(row)}) VALUES (${Object.keys(row).map(() => '?')})`
).run(...Object.values(row).map(v => v ?? null));

db.exec('BEGIN');
for (const b of data.books) insert('books', { id: b.id, title: b.title, author: b.author, category: b.cat, publisher: b.pub, stock: b.stock, color: b.color, description: b.desc, image: b.image });
for (const r of data.readers) insert('readers', { id: r.id, code: r.code, name: r.name, faculty: r.faculty, phone: r.phone, email: r.email, pass_hash: r.passHash });
for (const l of data.loans) {
  insert('loans', { id: l.id, reader_id: l.readerId, reader_name: l.readerName, reader_code: l.readerCode, borrow_date: l.borrowDate, due_date: l.dueDate, return_date: l.returnDate || null, created_at: l.createdAt, status: l.status, overdue_days: l.overdueDays || 0, fine: l.fine || 0, fine_paid: l.finePaid || 0 });
  for (const i of l.items) insert('loan_items', { loan_id: l.id, book_id: i.id, title: i.title, qty: i.qty });
}
db.exec('COMMIT');

const results = read('queries.sql').split(/\n\s*\n/).filter(Boolean).map(block => {
  const title = block.match(/^-- (.*)/)[1];
  const sql = block.replace(/^--.*\n/, '').trim();
  return { title, sql, rows: db.prepare(sql).all() };
});
if (process.env.JSON_OUT) fs.writeFileSync(process.env.JSON_OUT, JSON.stringify(results));
else for (const r of results) { console.log('\n' + r.title); console.table(r.rows); }
db.close();
