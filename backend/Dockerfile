# Backend Dockerfile для Next.js API Routes + PostgreSQL + Prisma
# Многоступенчатая сборка для оптимизации

FROM node:18-alpine AS base

# Установка pnpm и системных зависимостей
RUN npm install -g pnpm
RUN apk add --no-cache libc6-compat openssl

# Установка зависимостей
FROM base AS deps
WORKDIR /app

# Копируем файлы конфигурации пакетов
COPY package.json pnpm-lock.yaml* ./

# Копируем Prisma схему для генерации клиента
COPY prisma ./prisma/

# Устанавливаем зависимости
RUN pnpm install --frozen-lockfile

# Генерируем Prisma клиент
RUN pnpm prisma generate

# Сборка приложения
FROM base AS build
WORKDIR /app

# Копируем зависимости из предыдущего этапа
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/prisma ./prisma

# Копируем исходный код
COPY . .

# Переменные окружения для сборки
ENV NEXT_TELEMETRY_DISABLED 1
ENV NODE_ENV production

# Сборка приложения
RUN pnpm build

# Производственный образ
FROM base AS runtime
WORKDIR /app

# Создаем пользователя без root привилегий
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Копируем Prisma клиент и схему
COPY --from=build --chown=nextjs:nodejs /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=build --chown=nextjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=build --chown=nextjs:nodejs /app/prisma ./prisma

# Копируем собранное приложение
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /app/public ./public

# Копируем необходимые Node.js модули
COPY --from=build --chown=nextjs:nodejs /app/node_modules ./node_modules

# Переключаемся на пользователя nextjs
USER nextjs

# Переменные окружения
ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1
ENV PORT 4000
ENV HOSTNAME "0.0.0.0"

# Открываем порт для API
EXPOSE 4000

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node healthcheck.js || exit 1

# Команда запуска
CMD ["sh", "-c", "pnpm prisma migrate deploy && node server.js"]
