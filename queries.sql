-- Q1. Danh sách sách và số lượng tồn kho
SELECT id, title, category, stock FROM books ORDER BY id;

-- Q2. Phiếu chưa trả (JOIN 4 bảng)
SELECT l.id AS phieu, r.code AS ma_sv, r.name AS doc_gia, b.title AS sach, i.qty, l.due_date AS han_tra, l.status
FROM loans l
JOIN readers r    ON r.id = l.reader_id
JOIN loan_items i ON i.loan_id = l.id
JOIN books b      ON b.id = i.book_id
WHERE l.status IN ('Đang mượn','Quá hạn')
ORDER BY l.due_date;

-- Q3. Tiền phạt còn nợ theo độc giả
SELECT r.code AS ma_sv, r.name AS doc_gia, SUM(l.fine - l.fine_paid) AS con_no
FROM loans l JOIN readers r ON r.id = l.reader_id
GROUP BY r.id HAVING SUM(l.fine - l.fine_paid) > 0;

-- Q4. Số lượt mượn theo đầu sách (không tính phiếu đã hủy)
SELECT b.id, b.title, COALESCE(SUM(CASE WHEN l.status <> 'Đã hủy' THEN i.qty END), 0) AS so_cuon_da_muon
FROM books b
LEFT JOIN loan_items i ON i.book_id = b.id
LEFT JOIN loans l      ON l.id = i.loan_id
GROUP BY b.id ORDER BY so_cuon_da_muon DESC, b.id;

-- Q5. Thống kê tổng hợp
SELECT (SELECT COUNT(*) FROM books) AS dau_sach,
       (SELECT SUM(stock) FROM books) AS ton_kho,
       (SELECT COUNT(*) FROM readers) AS doc_gia,
       (SELECT COUNT(*) FROM loans WHERE status IN ('Đang mượn','Quá hạn')) AS phieu_dang_muon,
       (SELECT COUNT(*) FROM loans WHERE status = 'Quá hạn') AS phieu_qua_han;

-- Q6. Kiểm tra toàn vẹn: số bản ghi vi phạm (mong đợi 0)
SELECT (SELECT COUNT(*) FROM pragma_foreign_key_check) AS loi_khoa_ngoai,
       (SELECT COUNT(*) FROM loans l WHERE NOT EXISTS (SELECT 1 FROM loan_items i WHERE i.loan_id = l.id)) AS phieu_rong,
       (SELECT COUNT(*) FROM loans WHERE fine_paid > fine) AS thu_vuot_phat;
