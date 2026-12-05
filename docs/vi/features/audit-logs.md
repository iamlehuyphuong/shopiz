---
sidebar_position: 24
title: Nhật ký hoạt động
---

# Nhật ký hoạt động

## 1. Nhật ký hoạt động là gì?
Nhật ký hoạt động hay còn gọi là "Hộp đen" của hệ thống Shopiz. Nó là một cuốn sổ điện tử tự động ghi chép lại mọi hành động thay đổi, cài đặt, chỉnh sửa, hoặc xóa dữ liệu diễn ra trên toàn bộ tài khoản doanh nghiệp. Mỗi bản ghi (record) đều chỉ rõ 3 yếu tố: **Ai** đã làm **Việc gì** vào **Lúc nào**.

## 2. Tại sao tính năng này hữu ích?
- **Đảm bảo tính Minh bạch:** Khi công ty có nhiều quản lý cùng có quyền Admin, nếu một cấu hình đột nhiên bị hỏng (Ví dụ: Một kênh Zalo OA bị ngắt kết nối, hoặc danh sách khách VIP bị xóa), Audit Logs sẽ lập tức lôi ra thủ phạm, tránh việc đổ lỗi qua lại.
- **Kiểm soát Bảo mật & Pháp lý:** Với các tổ chức lớn như Ngân hàng hoặc Bệnh viện, việc bảo mật hồ sơ khách hàng là yếu tố sống còn. Nhật ký hoạt động giúp đội ngũ Security rà soát xem có nhân sự nào đang xuất (export) dữ liệu trái phép hay thực hiện các hành vi bất thường vào nửa đêm hay không.

## 3. Hướng dẫn thiết lập & Sử dụng

### 3.1. Truy cập Nhật ký hoạt động
*(Tính năng này thường chỉ hiển thị cho Quản trị viên cấp cao nhất - Super Admin hoặc Owner).*
1. Truy cập menu **Cài đặt** ở góc dưới bên trái màn hình.
2. Kéo xuống phần Cài đặt nâng cao, chọn **Nhật ký hoạt động**.
3. Bạn sẽ thấy một bảng danh sách dài sắp xếp theo thứ tự thời gian từ mới nhất đến cũ nhất.

### 3.2. Cách đọc và Tra cứu một bản ghi
Một dòng nhật ký cơ bản sẽ hiển thị dưới dạng: 
`[Thời gian] - [Tên nhân viên/Email] - [Thao tác] - [Đối tượng]`.
- Ví dụ: `15/08/2026 14:05:00 - nguyenvan@shopiz.pro - Deleted - Contact #12345`.
- Giải thích: Nhân viên Nguyễn Văn đã xóa hồ sơ khách hàng có ID 12345 vào lúc 14h05.

Để tìm một sự kiện cụ thể giữa hàng ngàn dòng log, bạn có thể sử dụng tính năng Lọc theo Tên nhân viên hoặc lọc theo khoảng Thời gian nghi ngờ.

### 3.3. Quy định về việc Xóa Log (Không thể xóa)
- Nhằm đảm bảo tính minh bạch tuyệt đối, hệ thống Shopiz **KHÔNG CHO PHÉP** bất kỳ ai (kể cả Super Admin) được quyền xóa hay chỉnh sửa các dòng log trong Audit Logs. 
- Dữ liệu này sẽ được lưu trữ và mã hóa an toàn trên máy chủ của Shopiz trong suốt vòng đời của gói dịch vụ, tạo thành một bằng chứng thép cho mọi cuộc kiểm toán nội bộ.

## 4. Thực tiễn áp dụng
**Kịch bản Xử lý "Bóng Ma" Hủy Đơn Hàng:**
1. Giám đốc Sales phát hiện dạo này tỷ lệ đơn hàng bị Hủy tăng đột biến. Cứ cuối ngày lại có vài chục đơn trạng thái biến thành `Đã Hủy`. Hỏi toàn bộ nhân viên không ai nhận.
2. Giám đốc mở màn hình **Nhật ký hoạt động**.
3. Kéo tìm các sự kiện liên quan đến từ khóa `Order` và hành động `Update`.
4. Hệ thống hiện ra một loạt log: *"Lúc 02:00 Sáng - Nhân viên B - Cập nhật Order #888 thành Trạng thái Hủy"*.
5. Bằng chứng rành rành. Nhân viên B hóa ra đã lén lút đăng nhập vào ban đêm, hủy đơn của công ty rồi tuồn đơn đó cho cửa hàng riêng của mình để ăn chênh lệch.
6. Giám đốc lập tức có chứng cứ sa thải B và báo công an. Vụ việc gian lận được giải quyết nhanh gọn và triệt để nhờ "Hộp đen" của hệ thống.
