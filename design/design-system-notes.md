# Ghi Chú Design System & Luồng Người Dùng — VănFlow

## 1. Ngôn ngữ thị giác: Modern Literary Editorial
- **Cảm hứng:** Trang sách văn học hiện đại với nền giấy kem ấm (`#FAF7F2`), mực than (`#1E242B`), điểm nhấn xanh mực (`#2B5B5E`), đỏ son bút chấm (`#B44332`) và vàng đồng (`#C88A2E`).
- **Typography:**
  - Tiêu đề, trích dẫn, văn bản phân đoạn và khung soạn thảo: `'Newsreader'`, serif.
  - Bảng biểu, nút bấm, nhãn trạng thái, điều hướng: `'Be Vietnam Pro'`, sans-serif.
- **Dark Mode (`[data-theme="dark"]`):** Nền `#14181D`, thẻ `#1C2229`, chữ `#F1ECE3` giữ độ tương phản đạt chuẩn WCAG AA cho việc đọc lâu.

## 2. Mã hóa hình dáng & màu sắc trên Bản đồ SVG (`js/work-map.js`)
Để hỗ trợ người dùng khó phân biệt màu sắc, 4 loại node được phân biệt đồng thời bằng **cả màu sắc lẫn hình học**:
- `character` (Nhân vật): Hình tròn — `--node-character`
- `event` (Sự kiện): Hình chữ nhật bo góc — `--node-event`
- `conflict` (Xung đột): Hình thoi — `--node-conflict`
- `symbol` (Biểu tượng nghệ thuật): Hình lục giác — `--node-symbol`

## 3. Luồng dữ liệu khép kín giữa 4 vai trò
1. **Admin** cấu hình thể loại (`genres`), chủ đề chương trình (`systemConfig`) và cấp quyền tài khoản (`users`).
2. **Giáo viên** tạo tác phẩm (`works`) + dựng node/quan hệ (`workNodes`) → tạo khung dàn ý mẫu (`outlines`) → giao đề viết (`writingTasks`).
3. **Học sinh** đọc tác phẩm & xem SVG (`student-work-view.html`) → lập dàn ý kéo-thả (`student-outline.html`) → viết & nộp bài (`student-writing.html`) + ôn Quiz (`student-quiz.html`).
4. **Giáo viên** nhận thông báo → chấm bài theo Rubric 4 tiêu chí + AI-2 (`teacher-grading.html`) → công bố điểm & gửi thông báo ngược lại cho Học sinh.
