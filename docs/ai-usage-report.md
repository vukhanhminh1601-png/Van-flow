# Báo Cáo Khai Báo Sử Dụng AI — Dự án VănFlow (BTL-08 – CSE122)

## 1. Mục đích sử dụng công cụ AI trong quá trình phát triển
Nhóm sinh viên sử dụng trợ lý AI như công cụ hỗ trợ thiết kế cấu trúc kiến trúc phần mềm, tạo bộ CSS Design Tokens, rà soát accessibility (WCAG AA, `aria-label`, `aria-live`) và viết bộ dữ liệu mẫu tóm lược học thuật cho 6 tác phẩm Ngữ văn THPT.

## 2. Bảng kê khai các phần có sự tham gia của AI & Kiểm chứng thủ công

| Hạng mục | Vai trò của AI | Phần sinh viên tự kiểm chứng & chỉnh sửa |
| :--- | :--- | :--- |
| Kiến trúc JS thuần (`window.VanFlow`) | Đề xuất mô hình module không cần bundler, fallback `localStorage` | Nhóm tự đọc từng file `api.js`, `auth.js`, `ui.js`, thử nghiệm ngắt JSON Server và bật Demo Control Bar |
| Học liệu tóm lược 6 tác phẩm trong `db.json` | Biên soạn tóm lược phân đoạn và câu hỏi Quiz mẫu | Nhóm đối chiếu chương trình Ngữ văn 11–12, kiểm tra độ chính xác luận điểm và thang Rubric 4-3-2-1 |
| 3 tính năng AI mô phỏng (`js/ai-sim.js`) | Gợi ý logic rule-based (đếm từ, từ nối, từ lặp, trích xuất chủ đề) | Nhóm kiểm thử trạng thái lỗi `ai_error` và xác nhận đủ 4 nút khôi phục thao tác thủ công |
| Kiểm thử liên kết & giao diện | Hỗ trợ viết script kiểm tra cú pháp `node --check` và broken links | Nhóm tự chạy trên trình duyệt Desktop, Tablet và Mobile drawer |

## 3. Cam kết học thuật
Toàn bộ thành viên nhóm hiểu rõ từng tệp HTML/CSS/JS trong dự án và có khả năng giải thích, chỉnh sửa trực tiếp (thêm bộ lọc, đổi bảng sang thẻ, bổ sung validation, xử lý trạng thái rỗng) trong buổi bảo vệ bài tập lớn.
