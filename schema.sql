-- Mô hình quan hệ của Thư Viện Số TLU (cú pháp SQLite).
-- Ứng dụng đang lưu dữ liệu trong database/library-db.json; lược đồ này ánh xạ từ tệp đó
-- để mô tả cấu trúc, kiểm tra toàn vẹn và truy vấn bằng SQL (xem import-json.js).
PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS loan_items;
DROP TABLE IF EXISTS loans;
DROP TABLE IF EXISTS readers;
DROP TABLE IF EXISTS books;

CREATE TABLE books (
  id          TEXT    NOT NULL PRIMARY KEY,
  title       TEXT    NOT NULL,
  author      TEXT    NOT NULL,
  category    TEXT,
  publisher   TEXT,
  stock       INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  color       TEXT,
  description TEXT,
  image       TEXT
);

CREATE TABLE readers (
  id        TEXT NOT NULL PRIMARY KEY,
  code      TEXT NOT NULL UNIQUE,
  name      TEXT NOT NULL,
  faculty   TEXT,
  phone     TEXT,
  email     TEXT NOT NULL UNIQUE,
  pass_hash TEXT NOT NULL
);

CREATE TABLE loans (
  id           TEXT    NOT NULL PRIMARY KEY,
  reader_id    TEXT    NOT NULL REFERENCES readers(id) ON DELETE RESTRICT,
  reader_name  TEXT    NOT NULL,   -- bản chụp tại thời điểm mượn
  reader_code  TEXT    NOT NULL,   -- bản chụp tại thời điểm mượn
  borrow_date  TEXT    NOT NULL,   -- YYYY-MM-DD
  due_date     TEXT    NOT NULL CHECK (due_date >= borrow_date),
  return_date  TEXT,
  created_at   INTEGER,            -- mili-giây, dùng cho luật hủy trong 5 phút
  status       TEXT    NOT NULL CHECK (status IN ('Đang mượn','Quá hạn','Đã trả','Đã hủy')),
  overdue_days INTEGER NOT NULL DEFAULT 0 CHECK (overdue_days >= 0),
  fine         INTEGER NOT NULL DEFAULT 0 CHECK (fine >= 0),
  fine_paid    INTEGER NOT NULL DEFAULT 0 CHECK (fine_paid >= 0)
);

CREATE TABLE loan_items (
  loan_id TEXT    NOT NULL REFERENCES loans(id) ON DELETE CASCADE,
  book_id TEXT    NOT NULL REFERENCES books(id) ON DELETE RESTRICT,
  title   TEXT    NOT NULL,        -- bản chụp tên sách
  qty     INTEGER NOT NULL CHECK (qty > 0),
  PRIMARY KEY (loan_id, book_id)
);

CREATE INDEX idx_loans_reader ON loans(reader_id);
CREATE INDEX idx_items_book   ON loan_items(book_id);
