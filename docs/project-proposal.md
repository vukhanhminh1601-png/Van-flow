# Đề xuất Dự án: VănFlow — Hệ thống Hỗ trợ Giảng dạy & Học tập Ngữ văn THPT (BTL-08 – CSE122)

## 1. Bối cảnh & Vấn đề thực tiễn
Trong dạy và học môn Ngữ văn bậc THPT, học sinh thường gặp ba rào cản lớn:
1. **Khó hệ thống hóa cấu trúc tác phẩm dài:** Việc đọc tuyến tính khiến học sinh khó nắm bắt mối quan hệ giữa nhân vật, xung đột, sự kiện bước ngoặt và biểu tượng nghệ thuật.
2. **Đứt gãy từ bước lập dàn ý sang viết bài:** Học sinh thiếu công cụ rèn tư duy phân cấp (*Mở bài → Luận điểm → Luận cứ/Dẫn chứng → Nghệ thuật → Kết bài*) và khó đối chiếu dẫn chứng ngay lúc viết.
3. **Phản hồi chấm bài chậm và thiếu tiêu chí tường minh:** Giáo viên mất nhiều thời gian rà soát độ dài, mạch lạc, lặp từ trước khi chấm theo thang Rubric chi tiết.

## 2. Mục tiêu giải pháp VănFlow
- Xây dựng nền tảng web học liệu văn chương thuần Frontend (HTML5, CSS3 Tokens, Vanilla JS ES6+) nhẹ, dễ triển khai, chạy tức thì không cần build step.
- Thiết kế trải nghiệm trực quan thay cho bảng biểu CRUD khô khan: **Sơ đồ SVG tương tác**, **Trục diễn biến tâm lý (Emotional Arc)**, **Cây dàn ý kéo-thả kèm Ngân hàng dẫn chứng**, **Quiz phân tích tức thì** và **Phòng chấm Rubric 4 tiêu chí**.
- Đảm bảo **luồng nghiệp vụ khép kín 4 vai trò** (`Khách`, `Học sinh`, `Giáo viên`, `Admin`) với kho dữ liệu đồng bộ hai chế độ (JSON Server + LocalStorage fallback) và cơ chế xóa mềm (`disabled`, `archived`, `cancelled`).

## 3. Phạm vi 6 tác phẩm mẫu Ngữ văn THPT
1. *Vợ chồng A Phủ* — Tô Hoài (1952)
2. *Vợ nhặt* — Kim Lân (1955)
3. *Chiếc thuyền ngoài xa* — Nguyễn Minh Châu (1983)
4. *Chí Phèo* — Nam Cao (1941)
5. *Tây Tiến* — Quang Dũng (1948)
6. *Sóng* — Xuân Quỳnh (1967)
