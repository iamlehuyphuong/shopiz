---
title: Hướng dẫn tích hợp tổng đài OMICall
description: Gọi điện cho khách ngay từ hồ sơ liên hệ, tự động ghi lịch sử cuộc gọi và file ghi âm vào hội thoại bằng tổng đài OMICall.
---

# Hướng dẫn tích hợp tổng đài OMICall

Gọi điện cho khách ngay từ hồ sơ liên hệ, tự động ghi lịch sử cuộc gọi và file ghi âm vào hội thoại bằng tổng đài OMICall.

## 1. Tích hợp này làm được gì?
- **Click-to-call:** Nhân viên bấm biểu tượng điện thoại trên hồ sơ khách là máy nhánh của họ đổ chuông, sau đó tổng đài nối máy tới khách.
- **Lịch sử cuộc gọi trong hội thoại:** Khi cuộc gọi kết thúc, OMICall báo về Shopiz. Shopiz ghi một dòng hoạt động vào hội thoại gần nhất của khách: chiều gọi (gọi đi hay gọi đến), thời lượng, có phải cuộc gọi tự động (callbot) không, và link **file ghi âm**. Cuộc gọi nhỡ được đánh dấu riêng.
- **Đồng bộ tag:** Tag mà nhân viên gắn cho cuộc gọi trên OMICall được đưa vào ghi chú cuộc gọi trong Shopiz.
- **Chiến dịch Callbot:** Gửi danh sách khách hàng để OMICall gọi tự động theo kịch bản.

## 2. Chuẩn bị phía OMICall
1. Đăng nhập trang quản trị OMICall với quyền quản trị viên.
2. Lấy **API Key** của doanh nghiệp trong mục tích hợp API.
3. Ghi lại **số máy nhánh (extension)** và mật khẩu SIP của từng nhân viên sẽ dùng Shopiz để gọi.

## 3. Kết nối trên Shopiz
1. Vào **Cài đặt** > **Tích hợp**.
2. Tìm thẻ **OMICall**, bấm **Kết nối** và dán **API Key**.
3. Sau khi kết nối, mở phần cấu hình OMICall để **gán máy nhánh cho nhân viên**: chọn nhân viên, chọn máy nhánh từ danh sách OMICall trả về (hoặc nhập SIP user, SIP password, SIP domain). Mỗi nhân viên chỉ gắn với một máy nhánh.

Nhân viên chưa được gán máy nhánh sẽ nhận thông báo *"Tổng đài chưa được kết nối"* khi bấm gọi.

## 4. Khai báo Webhook để nhận lịch sử cuộc gọi
Trong OMICall, cấu hình webhook sự kiện **kết thúc cuộc gọi (CDR)** trỏ về:

```
https://<ten-mien-shopiz>/webhooks/omicall
```

Shopiz khớp số điện thoại trong cuộc gọi với số của liên hệ (chấp nhận cả dạng `0xxx`, `84xxx` và `+84xxx`), rồi ghi hoạt động vào hội thoại mới nhất của liên hệ đó. Nếu một cuộc gọi được báo nhiều lần, Shopiz cập nhật dòng cũ thay vì tạo trùng.

## 5. Gọi cho khách
1. Mở hội thoại, nhìn sang cột thông tin liên hệ bên phải.
2. Bấm biểu tượng **Tạo cuộc gọi qua OMICall** cạnh số điện thoại.
3. Xác nhận trong hộp thoại. Máy nhánh của bạn (softphone hoặc điện thoại IP) đổ chuông, nhấc máy là tổng đài nối tới khách.
4. Kết thúc cuộc gọi, quay lại hội thoại để thấy dòng ghi chú kèm ghi âm vừa được thêm.

> [!NOTE]
> Click-to-call chỉ hoạt động khi nhân viên đang đăng nhập máy nhánh OMICall trên thiết bị của họ. Shopiz ra lệnh gọi, không tự phát âm thanh trong trình duyệt.
