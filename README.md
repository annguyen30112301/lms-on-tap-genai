# LMS Ôn tập – Generative AI Foundations

Website mô phỏng giao diện LMS (kiểu Moodle) để tự ôn tập khóa *Generative AI Foundations Certification*.
Cấu trúc khóa học theo mục lục khóa gốc; ghi chú, bài tập và câu hỏi được biên soạn lại.

## Mở website
Nhấp đúp `index.html` (mở bằng Chrome/Safari/Edge). Không cần cài đặt hay chạy server.

## Có gì
- Trang khóa học: 7 phần, đánh dấu hoàn thành, thanh tiến độ.
- Ghi chú ôn tập cho từng video, trang Zoom, mục tiêu và hướng dẫn dự thi.
- 14 bài trắc nghiệm: 6 bài theo phần, 4 bài Kiểm tra kiến thức (10 câu ngẫu nhiên),
  4 bài luyện thi Quiz 1–4 (15 câu ngẫu nhiên, 60 phút, cần đạt ≥ 90%, tính lần cao nhất).
- Làm bài kiểu Moodle: điều hướng câu, gắn cờ, đồng hồ, trang tóm tắt, xem lại kèm đáp án và giải thích.
- Assignment 1–4: nộp bài dạng văn bản. Diễn đàn: ghi chú cá nhân.
- Ngân hàng câu hỏi: 80 câu; nhập thêm bằng GIFT hoặc JSON, xuất câu đã thêm ra JSON.

Mọi dữ liệu (tiến độ, lần làm bài, câu hỏi tự thêm) lưu trong trình duyệt (localStorage).

## Tệp
- `assets/data-course.js` – cấu trúc khóa học và nội dung ghi chú
- `assets/data-questions.js` – ngân hàng câu hỏi
- `assets/app.js` – ứng dụng
- `assets/style.css` – giao diện
