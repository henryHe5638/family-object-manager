# 多阶段构建 Dockerfile

# 阶段 1: 构建前端
FROM node:20-alpine AS frontend-builder

WORKDIR /app/frontend

# 复制前端依赖文件
COPY frontend/package.json ./

# 启用 corepack 并安装依赖
RUN corepack enable && pnpm install --no-frozen-lockfile

# 复制前端源码
COPY frontend/ ./

# 构建前端
RUN pnpm run build

# 阶段 2: 构建后端
FROM node:20-alpine AS backend-builder

WORKDIR /app/backend

# 复制后端依赖文件
COPY backend/package.json ./

# 安装编译工具（better-sqlite3 在 musl 环境下需要从源码编译）
# 使用阿里云镜像源，避免 apk 访问 dl-cdn.alpinelinux.org 卡住
RUN sed -i 's|https://dl-cdn.alpinelinux.org|http://mirrors.aliyun.com|g' /etc/apk/repositories \
    && apk add --no-cache python3 make g++

# 启用 corepack 并安装依赖
RUN corepack enable && pnpm install --no-frozen-lockfile

# 复制后端源码
COPY backend/ ./

# 构建后端 TypeScript
RUN pnpm run build

# 阶段 3: 生产镜像
FROM node:20-alpine

WORKDIR /app

# 安装生产依赖
COPY backend/package.json ./
RUN sed -i 's|https://dl-cdn.alpinelinux.org|http://mirrors.aliyun.com|g' /etc/apk/repositories \
    && apk add --no-cache python3 make g++
RUN corepack enable && pnpm install --prod --no-frozen-lockfile

# 从构建阶段复制编译后的后端代码
COPY --from=backend-builder /app/backend/dist ./dist

# 从构建阶段复制前端静态文件
COPY --from=frontend-builder /app/frontend/dist ./public

# 创建上传目录与数据目录
RUN mkdir -p uploads /app/data

# 暴露端口（可通过 PORT 环境变量配置）
ARG PORT=3000
EXPOSE ${PORT}

# 设置环境变量
ENV NODE_ENV=production \
    PORT=${PORT}

# 健康检查（使用环境变量 PORT）
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "const port = process.env.PORT || 3000; require('http').get(\`http://localhost:\${port}/health\`, (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# 启动应用
CMD ["node", "dist/index.js"]
