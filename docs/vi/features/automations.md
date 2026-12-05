---
sidebar_position: 18
title: Quy trình tự động
---

# Quy trình tự động

## 1. Quy trình tự động là gì?
Quy trình tự động là hệ thống "công tắc tự động" cao cấp nhất của Shopiz. Nếu Macros (Lệnh thực thi nhanh) bắt buộc nhân viên phải bấm nút để chạy, thì Automations hoạt động ngầm 100% dựa trên nguyên tắc **[Sự kiện kích hoạt] + [Điều kiện] = [Hành động]**. (IF - THEN). Hệ thống sẽ thay con người trực 24/7 để phân loại luồng tin nhắn.

## 2. Tại sao tính năng này hữu ích?
- **Định tuyến thông minh:** Một công ty có 2 phòng ban: CSKH và Kỹ thuật. Automations sẽ "nghe ngóng" mọi tin nhắn mới. Hễ tin nhắn nào có chữ "Lỗi, Hỏng", nó tự bế khách đó quăng cho phòng Kỹ thuật. Hễ tin nhắn có chữ "Mua", nó quăng cho CSKH. Nhân viên không tốn thời gian lọc thủ công nữa.
- **Xóa bỏ các tác vụ lặp lại:** Bạn đang có chương trình khuyến mãi tháng 5. Bạn có thể set luật: Hễ khách nhắn tin vào Fanpage, tự động gửi ngay câu "Shop đang có sale 50%, chị cần tư vấn gì ạ?". Khách chưa kịp cất lời đã được phục vụ.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Thêm một Quy trình tự động mới
1. Truy cập **Cài đặt** > **Tự động hóa**.
2. Bấm nút **Thêm luật mới**.
3. Bạn sẽ phải điền 3 khối thông tin quan trọng:
   - **Sự kiện:** Chọn thời điểm luật này được kích hoạt. Ví dụ: Hội thoại được tạo, Hội thoại cập nhật, Tin nhắn mới.
   - **Điều kiện:** Shopiz cung cấp hơn 15 loại điều kiện lọc: Nội dung tin nhắn, Email, SĐT, Kênh, Trạng thái, Ngôn ngữ, Vị trí, Nhãn, Người phụ trách,...
   - **Hành động:** Việc hệ thống phải làm. Shopiz hỗ trợ hàng loạt hành động: Gửi tin nhắn, Gắn/Gỡ nhãn, Chuyển người phụ trách/Đội nhóm, Kích hoạt Webhook, Chuyển trạng thái hội thoại, Đổi độ ưu tiên, Thêm ghi chú nội bộ, Tắt thông báo, v.v.
4. Bấm **Tạo**.

### 3.2. Chỉnh sửa, Tạm dừng và Xóa
1. Từ danh sách Automations, bạn có thể Tạm dừng một quy tắc nếu nó là kịch bản cho chương trình Khuyến mãi đã hết hạn. Đừng Xóa vội, cứ tắt đi để sang năm dùng lại.
2. Bấm biểu tượng **Bút chì** để sửa nội dung (VD: Đổi từ khóa cần bắt).
3. Bấm **Thùng rác** để xóa vĩnh viễn luật đó.

## 4. Thực tiễn áp dụng
**Kịch bản Chia VIP và Chống Rác:**
Một doanh nghiệp muốn ưu tiên phục vụ khách VIP nhưng lại hay bị tin nhắn rác. Quản lý thiết lập 2 Automations:
- **Automation 1 (Ưu tiên Cao nhất): Bắt Spam**
  - Sự kiện: Tin nhắn mới.
  - Điều kiện: Nội dung chứa `Vay vốn` HOẶC `Tín dụng` HOẶC `Sim số đẹp`.
  - Hành động: Gắn nhãn `SPAM` + Đóng hội thoại lập tức (Khỏi cho nhân viên thấy).
- **Automation 2 (Ưu tiên Thứ 2): VIP Care**
  - Sự kiện: Phiên chat mới.
  - Điều kiện: Khách hàng thuộc Phân khúc `Khách Mua Nhiều Lần` HOẶC có Thuộc tính tùy chỉnh `Hạng` = `VIP`.
  - Hành động: Cảnh báo đỏ tới Zalo của Trưởng phòng Sales để ưu tiên tiếp đón. Gắn nhãn `VIP_Cần_Chăm`.
