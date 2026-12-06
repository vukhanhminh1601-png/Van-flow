# Phân Công Nhóm 3 Sinh Viên & Trách Nhiệm Chéo — VănFlow (CSE122)

## 1. Bảng phân công chính

| Thành viên | Mảng phụ trách chính | Danh sách màn hình & module sở hữu |
| :--- | :--- | :--- |
| **SV1** | **Thiết kế hệ thống CSS, Vai trò Khách & Toàn bộ phân hệ Học sinh** | `css/*`, `index.html`, `pages/visitor-preview.html`, `pages/register.html`, `js/work-map.js`, 5 màn hình `student-*.html` và `js/modules/student-*.js`, `js/ai-sim.js` (AI-1, AI-3) |
| **SV2** | **Dữ liệu học liệu, Tầng API/Validation & Toàn bộ phân hệ Giáo viên** | `db.json`, `assets/data/seed-data.js`, `js/api.js`, `js/validator.js`, `js/ai-sim.js` (AI-2), 5 màn hình `teacher-*.html` và `js/modules/teacher-*.js` |
| **SV3** | **Phân quyền, Trang dùng chung, Phân hệ Admin & Tài liệu bàn giao** | `js/auth.js`, `js/ui.js` (App Shell + Demo Bar), 7 trang dùng chung (`login`, `forgot-password`, `profile`, `settings`, `notifications`, `403`, `404`), 3 màn hình `admin-*.html`, `README.md` & `docs/*` |

## 2. Trách nhiệm kiểm thử chéo (Cross-Review) khi bảo vệ
- **SV1 kiểm thử chéo SV2:** Tạo tác phẩm & dựng node SVG mới ở tài khoản Giáo viên (`teacher-work-manage.html`) rồi đăng nhập Học sinh kiểm tra hiển thị trên `student-work-view.html`.
- **SV2 kiểm thử chéo SV3:** Tạo tài khoản mới hoặc khóa mềm tài khoản ở `admin-user-management.html` rồi kiểm tra chặn đăng nhập tại `login.html`.
- **SV3 kiểm thử chéo SV1:** Học sinh lập dàn ý → viết & nộp bài ở `student-writing.html` → Giáo viên chấm Rubric ở `teacher-grading.html` → Học sinh nhận thông báo và xem điểm.
