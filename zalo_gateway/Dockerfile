# Zalo gateway của Shopiz: giữ các tài khoản Zalo cá nhân đăng nhập (zca-js), nhận lệnh từ Rails
# qua REST /api/* và đẩy sự kiện về /webhooks/zalo_personal. Chạy đúng một bản (một listener mỗi tài khoản).
FROM node:24-alpine AS build
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3001 \
    DATA_DIR=/app/data
COPY --from=build /app/node_modules ./node_modules
COPY package.json ./
COPY src ./src
RUN mkdir -p /app/data && chown -R node:node /app/data
USER node
VOLUME ["/app/data"]
EXPOSE 3001
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3001/healthz > /dev/null || exit 1
CMD ["node", "src/server.js"]
