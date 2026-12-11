# Nền tảng AI tạo sinh – GenAI LMS

Website tĩnh mô phỏng giao diện LMS (kiểu Moodle) để tự ôn tập khóa **Generative AI Foundations Certification**.
Cấu trúc khóa học bám theo 4 buổi học và 20 mục tiêu thi; toàn bộ ghi chú ôn tập, bài tập, bảng thuật ngữ và ngân hàng câu hỏi đều được biên soạn mới.

## Mở website
Mở trực tiếp `index.html` bằng trình duyệt (Chrome/Safari/Edge) hoặc truy cập bản GitHub Pages. Không cần cài đặt hay build tool.

## Tính năng chính
- **Hai giao diện:** giao diện **Cổ điển** (mặc định, kiểu Moodle truyền thống) và giao diện **Hiện đại** (hỗ trợ dark mode, mục lục trượt, thanh tab mobile) — chuyển đổi nhanh bằng nút trên thanh đầu trang.
- **Khóa học 4 buổi (37 hoạt động):**
  - *Chung:* Hướng dẫn học và dự thi.
  - *Buổi 1–4:* ghi chú ôn tập theo từng phần, Trắc nghiệm ngắn (5 câu, đạt ≥ 70%), Bài tập tự luyện 1–4, Kiểm tra kiến thức 1–4 (8 câu, đạt ≥ 70%).
  - *Luyện thi:* Quiz 1–4 theo từng lĩnh vực (12 câu, 15 phút, đạt ≥ 90%) và **Thi mô phỏng** (45 câu trộn đủ 4 lĩnh vực, 50 phút, đạt ≥ 80%, đồng hồ tiếp tục chạy khi rời trang).
  - *Ngân hàng câu hỏi:* 4 bộ × 30 câu theo lĩnh vực (đạt ≥ 90%) và **Bảng thuật ngữ Anh – Việt**.
  - *AI trong Zoom:* 4 trang hướng dẫn sử dụng Zoom cùng LMS và AI.
- **125 câu hỏi gắn đủ 20 mục tiêu thi** (nhiều dạng: một đáp án, nhiều đáp án, đúng/sai, ghép cặp).
- **Luyện điểm yếu (`#/drill`):** thống kê câu đã làm / đang đúng / cần ôn lại theo lần trả lời gần nhất; tạo nhanh bài ôn câu sai, làm câu mới, hoặc luyện theo từng mục tiêu thi.
- **Kết quả của tôi (`#/results`):** tổng hợp tỉ lệ đúng theo 4 lĩnh vực / 20 mục tiêu thi và bảng điểm chi tiết từng bài trắc nghiệm.
- **Nhập quiz (`#/import`) & Ngân hàng câu hỏi (`#/bank`):** nhập câu hỏi từ **Moodle XML** (hỗ trợ multichoice, truefalse, shortanswer, numerical, matching và ảnh base64 nhúng), **GIFT**, hoặc **JSON** ngay trên trình duyệt; xuất câu hỏi tự thêm ra JSON.
- **Tìm kiếm & Điều hướng:** tìm không dấu trong toàn bộ khóa học, điều hướng hoạt động trước/sau và ô *Chuyển tới...* ở cuối mỗi trang.

Mọi dữ liệu (tiến độ, lần làm bài, bài nộp, câu hỏi và quiz nhập) chỉ lưu trên trình duyệt hiện tại (`localStorage`).

## Cấu trúc tệp
- `index.html` – trang khởi chạy và chuyển stylesheet theo giao diện đã lưu
- `assets/theme-classic.css` – giao diện Cổ điển (mặc định)
- `assets/style.css` – giao diện Hiện đại
- `assets/data-course.js` – cấu trúc khóa học, 20 mục tiêu thi, ghi chú bài học và bảng thuật ngữ
- `assets/data-questions.js` – ngân hàng 125 câu hỏi ôn tập
- `assets/app.js` – ứng dụng SPA
