---
sidebar_position: 7
title: Vai trò tùy chỉnh
---

# Vai trò tùy chỉnh

## 1. Vai trò tùy chỉnh là gì?
Mặc định, Shopiz cung cấp hai cấp độ quyền hạn là `Administrator` (Quản trị viên toàn quyền) và `Agent` (Nhân viên tư vấn, chỉ được chat). Tuy nhiên, với tính năng Vai trò tùy chỉnh, hệ thống cho phép bạn "cắt tỉa" hoặc gom nhóm các quyền cụ thể lại để tạo ra một chức danh mới hoàn toàn (Ví dụ: `Trưởng ca`, `Thực tập sinh`, `Kế toán`).

## 2. Tại sao tính năng này hữu ích?
- **Bảo mật dữ liệu tối đa:** Bạn thuê sinh viên làm Part-time để trực page ca tối. Bạn không muốn họ xuất (export) file danh sách số điện thoại khách hàng mang đi bán. Custom Roles sẽ giúp bạn khóa quyền "Xuất dữ liệu" của họ.
- **Tối ưu hóa giao diện:** Một nhân viên Kế toán chỉ cần vào xem đơn hàng, không cần thiết phải nhìn thấy các cấu hình về Trợ lý AI hay Webhook rườm rà. Bạn có thể giấu đi các menu không cần thiết giúp giao diện làm việc của họ sạch sẽ hơn.

## 3. Hướng dẫn thiết lập & Sử dụng

*(Tính năng này thường chỉ mở cho các tổ chức sử dụng gói dịch vụ Nâng cao).*

### 3.1. Tạo một Vai trò mới
1. Truy cập **Cài đặt** > **Vai trò tùy chỉnh**.
2. Bấm nút **Tạo vai trò mới**.
3. Điền Tên vai trò (Ví dụ: `Nhân viên Part-time`).
4. Hệ thống sẽ hiển thị một danh sách các Quyền hạn với các ô checkbox:
   - `conversation_manage`: Quản lý toàn bộ hội thoại.
   - `conversation_unassigned_manage`: Quản lý hội thoại chưa phân công.
   - `conversation_participating_manage`: Chỉ quản lý hội thoại mình đang tham gia.
   - `contact_manage`: Quản lý liên hệ.
   - `report_manage`: Xem và xuất báo cáo thống kê.
   - `knowledge_base_manage`: Quản lý kho tri thức AI.
   - `sales_manage`: Quản lý đơn hàng và doanh số.
5. Sau khi rà soát và đánh dấu các quyền mong muốn, bấm **Lưu**.

### 3.2. Gán Vai trò cho Nhân viên
Sau khi định nghĩa xong chức danh, bạn cần áp dụng nó cho nhân sự.
1. Quay lại menu **Cài đặt** > **Nhân viên**.
2. Bấm nút Sửa (Bút chì) ở một nhân viên đang có.
3. Tại ô **Vai trò**, bấm vào dropdown. Bạn sẽ thấy tên chức danh `Nhân viên Part-time` mà bạn vừa tạo xuất hiện bên cạnh Admin và Agent.
4. Chọn chức danh đó và bấm **Lưu**. Ngay khi nhân viên này tải lại (refresh) trang web, các tính năng bị khóa sẽ lập tức biến mất khỏi màn hình của họ.

### 3.3. Chỉnh sửa và Xóa Vai trò
- Bạn có thể Chỉnh sửa một Custom Role bất kỳ lúc nào. Nếu bạn tick thêm quyền "Xóa tin nhắn", thì tất cả các nhân viên đang mang Role đó sẽ tự động có thêm quyền Xóa tin nhắn ngay lập tức.
- Bạn không thể Xóa một Custom Role nếu như vẫn còn đang có nhân viên được gán Role đó. Bạn phải đổi quyền cho các nhân viên đó về Agent mặc định trước rồi mới xóa được Role.

## 4. Thực tiễn áp dụng
**Kịch bản Xây dựng cấp bậc Trưởng ca:**
Công ty bạn có 10 nhân viên Sale, chia làm 2 ca. Bạn bầu ra 2 bạn làm Trưởng ca.
- Nhân viên Sale bình thường (Gán quyền `Agent` mặc định): Chỉ được xem và trả lời các tin nhắn mà hệ thống tự chia cho mình. Không được xem tin nhắn của người khác để tránh cướp khách.
- Bạn tạo một Role mới tên là `Team Leader`. Bạn tick chọn quyền: `view_all_conversations` (Xem toàn bộ hộp thư của team) và `assign_conversations` (Quyền phân công lại khách cho người khác).
- Bạn gán Role này cho 2 bạn Trưởng ca. Bây giờ, 2 bạn đó có thể bao quát toàn bộ công việc, nếu thấy nhân viên A đang quá tải, Trưởng ca có thể chủ động nhảy vào lấy bớt khách của A chuyển sang cho B. Khâu vận hành trơn tru mà không cần sự can thiệp của Giám đốc.
