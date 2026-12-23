
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync('database/library.sqlite');

const sql = `
SELECT
    l.id AS phieu,
    r.code AS ma_sv,
    r.name AS doc_gia,
    b.title AS sach,
    i.qty,
    l.due_date AS han_tra,
    l.status
FROM loans l
JOIN readers r ON r.id = l.reader_id
JOIN loan_items i ON i.loan_id = l.id
JOIN books b ON b.id = i.book_id
WHERE l.status IN ('Đang mượn', 'Quá hạn')
ORDER BY l.due_date;
`;

console.log('Q2. Phiếu chưa trả (JOIN 4 bảng)');
console.log('\nCÂU LỆNH SQL:');
console.log(sql);

console.log('KẾT QUẢ:');
console.table(db.prepare(sql).all());

db.close();
