# Bảng Kiểm Kê Toàn Bộ Màn Hình & Trạng Thái — VănFlow

Tổng số: **22 màn hình HTML** (`index.html` + 21 trang trong `pages/`), phủ đầy đủ 4 vai trò và 9 trạng thái hệ thống (`Loading`, `Empty`, `Error`, `Success`, `Disabled`, `Pending`, `Rejected`, `Completed`, `Archived`).

| STT | Tệp màn hình | Vai trò được phép | Module JS | Chức năng chính & Trạng thái hỗ trợ |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `index.html` | Khách / Tất cả | `js/modules/home.js` | Trang chủ, lọc/tìm tác phẩm, Loading/Empty/Error |
| 2 | `pages/visitor-preview.html` | Khách / Tất cả | `js/modules/visitor-preview.js` + `js/work-map.js` | Xem thử Split-View + SVG Map + Emotional Arc + AI-3 |
| 3 | `pages/register.html` | Khách / Tất cả | `js/modules/register.js` | Đăng ký HS/GV có validation trùng email & mật khẩu |
| 4 | `pages/login.html` | Dùng chung | `js/modules/login.js` | Đăng nhập, chọn nhanh 3 role demo, chặn tài khoản `disabled` |
| 5 | `pages/forgot-password.html` | Dùng chung | `js/modules/forgot-password.js` | Khôi phục mật khẩu 2 bước (OTP mẫu `123456`) |
| 6 | `pages/profile.html` | HS, GV, Admin | `js/modules/profile.js` | Xem thống kê vai trò, sửa hồ sơ, đổi mật khẩu |
| 7 | `pages/settings.html` | Tất cả | `js/modules/settings.js` | Dark/Light mode, cỡ chữ & giãn dòng xem trước trực tiếp |
| 8 | `pages/notifications.html` | HS, GV, Admin | `js/modules/notifications.js` | Lọc thông báo, đánh dấu đã đọc, xóa, Loading/Empty/Error |
| 9 | `pages/403.html` | Dùng chung | Inline script | Báo lỗi sai phân quyền, hiển thị vai trò hiện tại/yêu cầu |
| 10 | `pages/404.html` | Dùng chung | Inline script | Báo lỗi không tìm thấy trang, điều hướng về Dashboard |
| 11 | `pages/student-dashboard.html` | Học sinh | `js/modules/student-dashboard.js` | Thống kê điểm, danh sách đề viết, kết quả Quiz gần đây |
| 12 | `pages/student-work-view.html` | Học sinh | `js/modules/student-work-view.js` + `js/work-map.js` | Đọc tập trung, SVG Map tương tác, Emotional Arc, AI-3 |
| 13 | `pages/student-outline.html` | Học sinh | `js/modules/student-outline.js` | Cây dàn ý kéo-thả, Quote Bank, thanh tiến độ, AI-1 |
| 14 | `pages/student-writing.html` | Học sinh | `js/modules/student-writing.js` | Soạn bài đếm từ, lưu nháp/nộp bài, dàn ý đối chiếu, xem Rubric |
| 15 | `pages/student-quiz.html` | Học sinh | `js/modules/student-quiz.js` | Quiz lọc tác phẩm/nhóm, giải thích từng câu, làm lại câu sai |
| 16 | `pages/teacher-dashboard.html` | Giáo viên | `js/modules/teacher-dashboard.js` | Thống kê lớp, phổ điểm viết, danh sách bài chờ chấm |
| 17 | `pages/teacher-work-manage.html` | Giáo viên | `js/modules/teacher-work-manage.js` | CRUD tác phẩm (xóa mềm `archived`/khôi phục) + dựng SVG Node/Edge |
| 18 | `pages/teacher-outline-build.html` | Giáo viên | `js/modules/teacher-outline-build.js` | CRUD khung dàn ý gợi ý mẫu cho học sinh |
| 19 | `pages/teacher-assignment.html` | Giáo viên | `js/modules/teacher-assignment.js` | CRUD đề viết (hủy mềm `cancelled`/mở lại) & theo dõi nộp bài |
| 20 | `pages/teacher-grading.html` | Giáo viên | `js/modules/teacher-grading.js` | Chấm Rubric 4 tiêu chí, Quick Tags, AI-2, gửi thông báo HS |
| 21 | `pages/admin-dashboard.html` | Admin | `js/modules/admin-dashboard.js` | Thống kê toàn hệ thống, phân bổ vai trò, trạng thái học liệu |
| 22 | `pages/admin-user-management.html` | Admin | `js/modules/admin-user-management.js` | CRUD tài khoản, gán vai trò/lớp, vô hiệu hóa mềm `disabled`/khôi phục |
| 23 | `pages/admin-config.html` | Admin | `js/modules/admin-config.js` | CRUD thể loại văn học (`archived`/khôi phục) & cấu hình hệ thống |
