# 多阶段构建 Dockerfile
#
# 缓存分层约定：
# 1. 工具链（apk）与 pnpm 版本准备单独成层，放在依赖清单拷贝之前
# 2. 先只拷贝 pnpm-lock.yaml 执行 pnpm fetch，package.json 改动（如版本号）不会让依赖下载层失效
# 3. 后端生产依赖由构建阶段直接复制进最终镜像，最终阶段不再重复安装或编译原生模块

ARG PNPM_VERSION=9.15.0

# 阶段 1: 构建前端
FROM node:20-alpine AS frontend-builder
ARG PNPM_VERSION

WORKDIR /app/frontend

RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate

# 仅依赖 lockfile 预取依赖，源码或版本号变化可复用此层
COPY frontend/pnpm-lock.yaml ./
RUN pnpm fetch

COPY frontend/package.json ./
RUN pnpm install --offline --frozen-lockfile

# 复制前端源码并构建
COPY frontend/ ./
RUN pnpm run build

# 阶段 2: 构建后端
FROM node:20-alpine AS backend-builder
ARG PNPM_VERSION

WORKDIR /app/backend

# 编译工具链单独成层（better-sqlite3 在 musl 环境下需要从源码编译）
# 使用阿里云镜像源，避免 apk 访问 dl-cdn.alpinelinux.org 卡住
RUN sed -i 's|https://dl-cdn.alpinelinux.org|http://mirrors.aliyun.com|g' /etc/apk/repositories \
    && apk add --no-cache python3 make g++

RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate

COPY backend/pnpm-lock.yaml ./
RUN pnpm fetch

COPY backend/package.json ./
RUN pnpm install --offline --frozen-lockfile

# 复制后端源码并构建，构建后裁剪掉开发依赖，供最终镜像直接复用
COPY backend/ ./
RUN pnpm run build && pnpm prune --prod

# 阶段 3: 生产镜像
FROM node:20-alpine

WORKDIR /app

# 从构建阶段复制编译产物与已裁剪的生产依赖（无需再次安装/编译）
COPY --from=backend-builder /app/backend/dist ./dist
COPY --from=backend-builder /app/backend/node_modules ./node_modules

# 从构建阶段复制前端静态文件
COPY --from=frontend-builder /app/frontend/dist ./public

# 依赖清单放在最后拷贝，版本号变更只影响这一小层
COPY backend/package.json ./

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
