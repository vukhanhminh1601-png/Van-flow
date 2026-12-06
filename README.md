# VănFlow — Hệ thống Hỗ trợ Giảng dạy & Học tập Môn Ngữ văn THPT (BTL-08 – CSE122)

Nguyên mẫu Frontend đa trang, đa vai trò xây dựng bằng **HTML5 ngữ nghĩa + CSS3 Design Tokens + Vanilla JavaScript ES6+** theo phong cách **Modern Literary Editorial**, chạy trực tiếp qua Live Server, HTTP tĩnh, `file://` hoặc kết hợp **JSON Server** (`db.json`).

---

## 1. Hướng dẫn chạy dự án

### Cách 1: Chạy nhanh không cần cài đặt (LocalStorage Fallback)
1. Mở thư mục dự án bằng VS Code và bật **Live Server** tại `index.html` (hoặc mở trực tiếp `index.html` trên trình duyệt).
2. `js/api.js` tự động phát hiện không có JSON Server và khởi tạo dữ liệu mẫu từ `assets/data/seed-data.js` vào `localStorage`.

### Cách 2: Chạy với JSON Server (CRUD qua REST API)
```bash
npx json-server --watch db.json --port 3000
```
Sau đó mở `index.html` qua Live Server; `js/api.js` sẽ tự kết nối `http://localhost:3000`.

---

## 2. Tài khoản Demo 4 vai trò

| Vai trò | Email | Mật khẩu | Ghi chú |
| :--- | :--- | :--- | :--- |
| **Khách** | *(Không cần đăng nhập)* | — | Xem thư viện tại `index.html` và bản đồ mẫu tại `pages/visitor-preview.html` |
| **Học sinh** | `hs.minhanh@vanflow.edu.vn` | `Student@123` | Lớp 12A1 — Có sẵn dàn ý, bài viết đã chấm & chưa chấm, kết quả Quiz |
| **Giáo viên** | `gv.lananh@vanflow.edu.vn` | `Teacher@123` | Phụ trách 12A1 — Tạo tác phẩm, dựng SVG node, giao đề, chấm Rubric |
| **Admin** | `admin@vanflow.edu.vn` | `Admin@123` | Quản lý tài khoản, vô hiệu hóa mềm & cấu hình thể loại/chủ đề |
| *(Tài khoản bị khóa)* | `hs.thaochi@vanflow.edu.vn` | `Student@123` | Dùng để kiểm thử chặn đăng nhập trạng thái `disabled` |

Ngoài ra, bạn có thể nhấn vào **nút bánh răng nổi góc dưới bên phải (Demo Control Bar)** trên bất kỳ trang nào để chuyển nhanh 4 vai trò, bật mô phỏng trạng thái (`Loading / Empty / Error / AI Fail`) hoặc `Reset dữ liệu gốc`.

---

## 3. 4 điểm nhấn truyền đạt kiến thức trực quan
1. **Bản đồ tác phẩm & Nhân vật SVG tương tác** (`pages/student-work-view.html`, `pages/visitor-preview.html`, `js/work-map.js`): Split-View văn bản phân đoạn (có Đọc tập trung & chỉnh cỡ chữ) + sơ đồ SVG 4 loại nút (`character`, `event`, `conflict`, `symbol`), đường nối có nhãn, Zoom/Filter/Search, Tooltip, click mở Panel phân tích đồng thời cuộn highlight đoạn trích, biểu đồ **Emotional Arc** SVG và **AI-3: Tóm tắt thông minh** 3 chế độ.
2. **Lập dàn ý phân cấp kéo-thả** (`pages/student-outline.html`): Sắp xếp luận điểm bằng Drag & Drop hoặc mũi tên `↑/↓`, chèn dẫn chứng trực tiếp từ **Ngân hàng dẫn chứng**, thanh tiến độ cấu trúc, **AI-1: Gợi ý dàn ý** và chuyển thẳng sang trang Viết bài.
3. **Quiz ôn tập kèm gợi ý phân tích** (`pages/student-quiz.html`): Lọc theo tác phẩm & nhóm kiến thức, đồng hồ tùy chọn, hộp giải thích ngay sau từng câu + liên kết tới bản đồ tác phẩm, biểu đồ phân tích 4 nhóm kiến thức và làm lại câu sai.
4. **Phòng viết bài & Phòng chấm Rubric** (`pages/student-writing.html`, `pages/teacher-grading.html`): Bộ đếm từ realtime, đối chiếu dàn ý, Rubric 4 tiêu chí (*4đ – 3đ – 2đ – 1đ*), Quick Tags, **AI-2: Chấm sơ bộ & kiểm tra diễn đạt** kèm luồng xử lý lỗi AI 4 hành động.

---

## 4. Cấu trúc thư mục
- `index.html`, `db.json`, `README.md`
- `assets/data/seed-data.js`
- `css/`: `tokens.css`, `base.css`, `components.css`, `pages.css`, `responsive.css`
- `js/`: `api.js`, `auth.js`, `ui.js`, `validator.js`, `ai-sim.js`, `work-map.js`
- `js/modules/`: 18 module JS tách biệt theo từng màn hình chức năng
- `pages/`: 21 trang HTML ngữ nghĩa cho 4 vai trò + các trang dùng chung (`login`, `register`, `forgot-password`, `profile`, `settings`, `notifications`, `403`, `404`)
- `docs/` & `design/`: Tài liệu đề xuất, bảng kiểm kê màn hình, phân công nhóm, báo cáo sử dụng AI và ghi chú Design System.
