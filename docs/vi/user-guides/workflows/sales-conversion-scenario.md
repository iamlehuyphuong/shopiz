---
title: Kịch bản Tăng tốc Chốt đơn
description: Sử dụng sức mạnh của Macros, Tin nhắn mẫu và tích hợp phần mềm Kho hàng để chốt đơn thần tốc trong các chiến dịch Mega Sale.
---

# Kịch bản Tăng tốc Chốt đơn

Vào những chiến dịch bán hàng lớn, nhân viên rất dễ bị quá tải bởi số lượng tin nhắn khổng lồ. Tài liệu này sẽ hướng dẫn bạn cách tối ưu hóa từng thao tác của nhân viên bằng Tin nhắn soạn sẵn, Lệnh thực thi nhanh (Macros) và tích hợp hệ thống phần mềm quản lý kho để tăng tốc độ chốt đơn lên mức tối đa.

## 1. Bài toán thực tế
Vào các ngày Mega Sale (11/11, Black Friday), lượng tin nhắn đổ về Fanpage tăng gấp 10 lần. 
Nhân viên Sales bị quá tải vì phải lặp đi lặp lại thao tác: Gửi ảnh bảng giá -> Hỏi tên tuổi SĐT -> Kiểm tra tồn kho trên KiotViet -> Báo lại khách -> Xin địa chỉ -> Mở KiotViet lên gõ lại đơn hàng.

Quy trình này mất khoảng 5 phút cho mỗi khách. Nếu có 100 khách cùng lúc, hệ thống sẽ sập và khách sẽ bỏ đi mua shop khác.

## 2. Giải pháp Thiết lập trên Shopiz

Chúng ta sẽ tối ưu hoá từng giây của nhân viên bằng 3 công cụ: **Tin nhắn mẫu**, **Macros**, và **Tích hợp KiotViet**.

### Bước 1: Chuẩn bị "Đạn" (Tin nhắn mẫu)
1. Vào **Cài đặt** > **Tin nhắn soạn sẵn**.
2. Tạo mã `/banggia`: Chèn sẵn file ảnh Bảng giá Sale Black Friday.
3. Tạo mã `/xinthongtin`: *Dạ để chốt ưu đãi, anh/chị cho shop xin: Họ tên, Số điện thoại và Địa chỉ nhận hàng nhé ạ.*
4. Tạo mã `/chotdon`: *Shop đã lên đơn thành công! Mã vận đơn của anh/chị là...*

### Bước 2: Gom thao tác bằng Macros
Thay vì phải làm 3 việc: Gắn nhãn `Đã chốt đơn` + Chuyển trạng thái hội thoại sang `Đã đóng` + Chuyển khách này cho ban `Vận hành đơn`. Chúng ta tạo một nút bấm duy nhất.
1. Vào **Cài đặt** > **Macros**.
2. Tạo Macro tên là: `[Sales] Chốt đơn thành công`.
3. Hành động:
   - Gắn nhãn `Đã chốt đơn`.
   - Chuyển người phụ trách sang `Kho & Vận hành`.
   - Đóng hội thoại.

### Bước 3: Tích hợp KiotViet
1. Đảm bảo KiotViet đã được kết nối (Xem bài Hướng dẫn kết nối KiotViet).
2. Các sản phẩm Sale đã được tải sẵn về thanh bên phải của khung chat.

## 3. Luồng làm việc siêu tốc

Khi một khách hàng vào hỏi mua sản phẩm trong ngày Sale:

1. **Giây thứ 1:** Khách hỏi giá. Nhân viên gõ phím `/banggia` rồi Enter. Ảnh bảng giá được gửi đi lập tức.
2. **Giây thứ 5:** Khách chốt mua áo thun size M màu Đen. Nhân viên nhìn sang thanh công cụ KiotViet bên phải khung chat, gõ tìm "Áo thun M đen". Thấy tồn kho báo còn `15` cái.
3. **Giây thứ 10:** Nhân viên gõ `/xinthongtin` rồi Enter.
4. **Giây thứ 20:** Khách cung cấp Họ tên, Địa chỉ. 
5. **Giây thứ 25:** Nhờ tính năng Nhận diện thông tin tự động, SĐT và Email của khách chớp sáng, nhân viên bấm **Lưu**. Thông tin khách lập tức chui vào CRM.
6. **Giây thứ 30:** Nhân viên bấm nút **Thêm vào giỏ hàng** ngay trên món áo thun M ở cột bên phải. Khung Đơn hàng hiện ra, thông tin người nhận đã tự động được điền sẵn. Nhân viên chỉ việc bấm **Tạo đơn hàng**.
7. **Giây thứ 35:** Đơn hàng được đẩy thẳng sang KiotViet. Nhân viên gõ `/chotdon` để thông báo cho khách.
8. **Giây thứ 40:** Nhân viên chọn mục **Macros** ở thanh công cụ bên phải, tìm lệnh `[Sales] Chốt đơn thành công` và bấm **Bắt đầu**. Khách này biến mất khỏi màn hình, nhường chỗ cho khách mới.

**Kết quả:** Thời gian xử lý giảm từ 5 phút xuống còn chưa tới 1 phút. Không cần mở bất kỳ một thẻ trình duyệt nào khác. Mọi thao tác gõ phím được đưa về tối thiểu.
