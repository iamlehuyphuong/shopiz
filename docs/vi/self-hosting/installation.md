---
sidebar_position: 1
title: Cài đặt Shopiz tự triển khai
description: Chạy Shopiz mã nguồn mở trên máy chủ của bạn bằng Docker, hoặc dựng môi trường phát triển từ mã nguồn.
---

# Cài đặt Shopiz tự triển khai

Shopiz là phần mềm mã nguồn mở, phát triển dựa trên [Chatwoot](https://github.com/chatwoot/chatwoot). Bạn có thể dùng bản đám mây tại [shopiz.pro](https://shopiz.pro) hoặc tự cài đặt trên máy chủ của mình. Mã nguồn và nơi báo lỗi nằm tại [github.com/iamlehuyphuong/shopiz](https://github.com/iamlehuyphuong/shopiz).

> [!NOTE]
> Trang này dành cho đội kỹ thuật. Nếu bạn dùng bản đám mây, bạn không cần làm gì ở phần này.

## 1. Yêu cầu hệ thống
- Máy chủ Linux tối thiểu 2 vCPU, 4 GB RAM (khuyến nghị 4 vCPU, 8 GB RAM khi bật Trợ lý AI).
- Docker và Docker Compose.
- PostgreSQL 16 có extension `pgvector` (image `pgvector/pgvector:pg16` đã có sẵn).
- Redis.
- Một tên miền có HTTPS. Hầu hết các nền tảng (Zalo, TikTok, Facebook, cổng thanh toán) chỉ gửi webhook tới địa chỉ HTTPS công khai.

## 2. Chạy bằng Docker
Image chính thức được phát hành tại `ghcr.io/iamlehuyphuong/shopiz`.

1. Tải mã nguồn và tạo file cấu hình:

```bash
git clone https://github.com/iamlehuyphuong/shopiz.git
cd shopiz
cp .env.example .env
```

2. Mở file `.env` và điền tối thiểu các giá trị sau:

```bash
SECRET_KEY_BASE=<chuoi-ngau-nhien-dai>   # tạo bằng: openssl rand -hex 64
FRONTEND_URL=https://chat.congty.vn
POSTGRES_HOST=postgres
POSTGRES_USERNAME=postgres
POSTGRES_PASSWORD=<mat-khau-manh>
REDIS_URL=redis://redis:6379
REDIS_PASSWORD=<mat-khau-manh>
RAILS_ENV=production
```

3. Mở `docker-compose.production.yaml`, đổi `image` của dịch vụ `base` thành `ghcr.io/iamlehuyphuong/shopiz:latest` và đặt `POSTGRES_PASSWORD` trùng với file `.env`.

4. Khởi tạo cơ sở dữ liệu và chạy ứng dụng:

```bash
docker compose -f docker-compose.production.yaml run --rm rails bundle exec rails db:chatwoot_prepare
docker compose -f docker-compose.production.yaml up -d
```

5. Ứng dụng lắng nghe ở cổng `3000` trên `127.0.0.1`. Đặt Nginx hoặc Caddy phía trước để cấp HTTPS và chuyển tiếp về cổng này. Nhớ bật hỗ trợ WebSocket cho đường dẫn `/cable`.

6. Truy cập `FRONTEND_URL`, tạo tài khoản quản trị đầu tiên theo hướng dẫn trên màn hình.

## 3. Bật mã hoá dữ liệu nhạy cảm
Token của Zalo, TikTok và các khoá tích hợp được mã hoá khi bạn khai báo khoá mã hoá. Tạo khoá bằng lệnh sau và chép ba giá trị vào `.env`:

```bash
docker compose -f docker-compose.production.yaml run --rm rails bundle exec rails db:encryption:init
```

```bash
ACTIVE_RECORD_ENCRYPTION_PRIMARY_KEY=...
ACTIVE_RECORD_ENCRYPTION_DETERMINISTIC_KEY=...
ACTIVE_RECORD_ENCRYPTION_KEY_DERIVATION_SALT=...
```

## 4. Môi trường phát triển
Dành cho lập trình viên muốn sửa mã nguồn hoặc đóng góp.

- Ruby đúng phiên bản trong file `.ruby-version`, Node.js 24 và pnpm 10.
- PostgreSQL 16 có `pgvector` và Redis chạy trên máy.

```bash
cp .env.example .env
bundle install && pnpm install
bundle exec rails db:chatwoot_prepare
bundle exec rails db:seed     # dữ liệu mẫu, không bắt buộc
pnpm dev
```

Ứng dụng chạy tại `http://localhost:3005`. Đặt `FRONTEND_URL` trong `.env` trùng với địa chỉ này. Quy ước đóng góp mã nguồn nằm trong file `CONTRIBUTING.md` của kho mã.

## 5. Cập nhật phiên bản
Shopiz định kỳ hợp nhất các bản phát hành của Chatwoot. Để cập nhật bản Docker:

```bash
docker compose -f docker-compose.production.yaml pull
docker compose -f docker-compose.production.yaml run --rm rails bundle exec rails db:chatwoot_prepare
docker compose -f docker-compose.production.yaml up -d
```

Sao lưu cơ sở dữ liệu trước mỗi lần cập nhật.

## Bước tiếp theo
Khai báo khoá ứng dụng cho Zalo, TikTok, Facebook, Google và Trợ lý AI tại [Cấu hình hệ thống](/docs/self-hosting/configuration).
