# Система управления закупками

Полнофункциональная система управления закупками с Next.js + TypeScript + PostgreSQL + Redis.

## 🚀 Особенности

- **Frontend**: Next.js 15, TypeScript, MUI v5, Redux Toolkit, RTK Query
- **Backend**: Next.js API Routes, PostgreSQL, Prisma ORM, NextAuth.js v5
- **Real-time**: Socket.IO для живых обновлений
- **Кэширование**: Redis для сессий и кэша
- **Строгая типизация**: Нулевые ошибки TypeScript, запрет any/unknown/ts-ignore
- **Тестирование**: Jest, React Testing Library, Playwright E2E
- **CI/CD**: GitHub Actions, автоматический деплой
- **Мониторинг**: Prometheus, Grafana, ELK Stack
- **Контейнеризация**: Docker, Docker Compose

## 📋 Требования

- Node.js 18+ 
- pnpm 8+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+

## 🛠 Быстрый старт

### 1. Клонирование и установка

```bash
git clone <repository-url>
cd zakupki

# Установка зависимостей Frontend
cd frontend
pnpm install

# Установка зависимостей Backend  
cd ../backend
pnpm install
cd ..
```

### 2. Настройка окружения

Создайте файлы `.env.local`:

**frontend/.env.local**
```env
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:4000
```

**backend/.env.local**
```env
DATABASE_URL="postgresql://user:password@localhost:5432/zakupki"
REDIS_URL="redis://localhost:6379"
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

### 3. Запуск с Docker Compose

```bash
# Запуск всех сервисов (развертывание, БД, кэш)
docker-compose up -d

# Применение миграций БД
cd backend && pnpm prisma migrate dev
cd ..

# Запуск с мониторингом (опционально)
docker-compose -f docker-compose.yml -f docker-compose.monitoring.yml up -d
```

### 4. Запуск в режиме разработки

```bash
# Терминал 1: Backend
cd backend && pnpm dev

# Терминал 2: Frontend  
cd frontend && pnpm dev
```

Приложение доступно по адресу: http://localhost:3000

## 🧪 Тестирование

```bash
# Unit тесты Frontend
cd frontend && pnpm test

# Unit тесты Backend
cd backend && pnpm test

# E2E тесты
cd frontend && pnpm test:e2e

# Покрытие тестами
pnpm test:coverage
```

## 🏗 Сборка Production

```bash
# Сборка Frontend
cd frontend && pnpm build

# Сборка Backend
cd backend && pnpm build

# Docker образы
docker build -t zakupki-frontend ./frontend
docker build -t zakupki-backend ./backend
```

## 📊 Мониторинг

После запуска с мониторингом доступны:

- **Grafana**: http://localhost:3001 (admin/admin)
- **Prometheus**: http://localhost:9090
- **Kibana**: http://localhost:5601
- **AlertManager**: http://localhost:9093

## 🚀 CI/CD

### GitHub Actions Workflows

1. **CI Pipeline** (`.github/workflows/ci.yml`)
   - Линтинг и type-check
   - Unit и E2E тесты
   - Аудит безопасности

2. **CD Pipeline** (`.github/workflows/deploy.yml`)
   - Сборка Docker образов
   - Деплой в staging/production
   - Автоматический rollback

### Настройка секретов GitHub

```
STAGING_DATABASE_URL
STAGING_REDIS_URL  
STAGING_NEXTAUTH_SECRET
PRODUCTION_DATABASE_URL
PRODUCTION_REDIS_URL
PRODUCTION_NEXTAUTH_SECRET
SLACK_WEBHOOK
```

## 📁 Структура проекта

```
zakupki/
├── frontend/                 # Next.js Frontend
│   ├── src/
│   │   ├── components/      # React компоненты
│   │   ├── lib/            # Утилиты, store, auth
│   │   ├── api/            # RTK Query API
│   │   └── app/            # Next.js App Router
│   ├── tests/e2e/          # Playwright E2E тесты
│   └── Dockerfile
├── backend/                  # Next.js API Routes
│   ├── src/
│   │   ├── pages/api/      # API эндпоинты
│   │   └── lib/            # Утилиты, БД, auth
│   ├── prisma/             # Prisma схема и миграции
│   └── Dockerfile
├── monitoring/               # Конфиги мониторинга
├── .github/workflows/        # CI/CD пайплайны
└── docker-compose*.yml       # Оркестрация сервисов
```

## 🛡 Безопасность

- NextAuth.js v5 для аутентификации
- Хэширование паролей с bcrypt
- HTTPS в production
- Валидация с Zod
- Rate limiting API
- SQL injection защита через Prisma

## 🔧 Конфигурация

### База данных

Миграции Prisma:
```bash
cd backend
pnpm prisma migrate dev    # Разработка
pnpm prisma migrate deploy # Production
pnpm prisma generate       # Генерация клиента
```

### Кэширование Redis

Используется для:
- Сессии пользователей
- Кэш API ответов  
- Real-time уведомления

### Socket.IO

Real-time обновления:
- Статус закупок
- Новые предложения поставщиков
- Системные уведомления

## 🚨 Troubleshooting

### Частые проблемы

1. **Ошибка подключения к БД**
   ```bash
   # Проверьте статус PostgreSQL
   docker-compose ps postgres
   
   # Проверьте логи
   docker-compose logs postgres
   ```

2. **TypeScript ошибки**
   ```bash
   # Пересоздайте Prisma клиент
   cd backend && pnpm prisma generate
   
   # Очистите TypeScript кэш
   rm -rf .next && pnpm type-check
   ```

3. **Ошибки тестов**
   ```bash
   # Очистите кэш Jest
   pnpm jest --clearCache
   
   # Обновите snapshots
   pnpm test -u
   ```

## 📈 Производительность

### Оптимизации

- Next.js ISR для статических страниц
- Redis кэширование API
- Docker multi-stage builds
- Lazy loading компонентов
- Bundle splitting

### Метрики

Мониторинг через Prometheus:
- Response time API
- Database queries
- Memory/CPU usage
- Error rates

## 📝 Логирование

### Структурированные логи

- JSON формат
- Уровни: error, warn, info, debug
- Корреляционные ID
- Elasticsearch индексация

### Поиск логов

Используйте Kibana для:
- Поиск по ошибкам
- Анализ производительности  
- Отслеживание пользователей

## 🤝 Contributing

1. Fork репозитория
2. Создайте feature branch
3. Следуйте правилам кодирования:
   - Строгая типизация TypeScript
   - Запрет any, @ts-ignore
   - ESLint без предупреждений
4. Добавьте тесты
5. Создайте Pull Request

## 📄 Лицензия

MIT License - смотрите [LICENSE](LICENSE) файл.

## 🆘 Поддержка

- GitHub Issues для багов
- GitHub Discussions для вопросов
- Email: support@zakupki.example.com
