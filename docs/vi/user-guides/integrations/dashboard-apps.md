---
title: Cấu hình Dashboard Apps (Nhúng ứng dụng nội bộ)
description: Hướng dẫn nhúng iframe của một website nội bộ khác vào thanh công cụ bên phải của khung chat Shopiz.
---

# Cấu hình Dashboard Apps (Nhúng ứng dụng nội bộ)

Hướng dẫn nhúng iframe của một website nội bộ khác vào thanh công cụ bên phải của khung chat Shopiz.

## 1. Dashboard Apps là gì?
Doanh nghiệp của bạn có một phần mềm nội bộ (Ví dụ: Tra cứu điểm tích luỹ thành viên, Quản lý thẻ bảo hành máy móc). Nhân viên CSKH khi chat phải mở một Tab Chrome khác để tra cứu.

**Dashboard Apps** giúp bạn nhúng (iframe) trang web tra cứu đó thẳng vào thanh công cụ bên phải của Shopiz. Điều đặc biệt là Shopiz sẽ truyền thông tin của khách hàng đang chat (Email, SĐT) vào thẳng Iframe để trang web của bạn tự động lọc ra dữ liệu ngay lập tức.

## 2. Cách thiết lập Dashboard Apps

1. Vào **Cài đặt** > **Tích hợp** > **Dashboard Apps** > Bấm **Cấu hình**.
2. Bấm **Thêm ứng dụng mới**.
3. Điền các thông tin:
   - **Tên hiển thị:** VD: `Tra cứu thẻ Bảo hành`. Tên này sẽ hiện thành một Tab nhỏ ở bên phải khung chat.
   - **URL:** Đường dẫn đến trang web nội bộ của bạn. (VD: `https://my-company.com/warranty/lookup`).

## 3. Cơ chế truyền tham số
Trang web của bạn sẽ vô dụng nếu nó không biết nhân viên đang chat với ai. Do đó, trong ô URL, bạn hãy gắn thêm các tham số động mà Shopiz cung cấp sẵn bằng cách dùng thẻ `{}`.

**Ví dụ thực tế:**
Đường link bạn nhập vào là: `https://my-company.com/warranty/lookup?phone={contact.phone_number}&email={contact.email}`

Khi nhân viên đang chat với anh *Nguyễn Văn A* (SĐT: 0987654321, Email: a@gmail.com), Shopiz sẽ nhúng Iframe với đường dẫn thực tế là:
`https://my-company.com/warranty/lookup?phone=+84987654321&email=a@gmail.com`.

Lúc này, trang web bảo hành nội bộ của bạn chỉ việc "hứng" tham số URL này và tự động query cơ sở dữ liệu để hiển thị thông tin máy giặt anh A đã mua ra màn hình. Nhân viên không cần gõ lại SĐT thủ công.

> [!WARNING]
> Vì đây là cơ chế nhúng Iframe, trang web nội bộ của bạn (đường dẫn URL) phải cho phép nhúng (Không được set Header HTTP `X-Frame-Options: DENY` hoặc `SAMEORIGIN`). Đội IT của bạn cần cấu hình bỏ chặn Iframe đối với tên miền của Shopiz.
