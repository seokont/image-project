FROM node:18-alpine

WORKDIR /app

# Установка необходимых пакетов
RUN apk add --no-cache python3 make g++ mysql-client

# Копируем файлы зависимостей
COPY package*.json ./
COPY tsconfig.json ./
COPY nodemon.json ./

# Устанавливаем все зависимости
RUN npm ci --include=dev

# Копируем исходный код
COPY . .

# Создаем папку для логов
RUN mkdir -p logs

EXPOSE 3000

# Для разработки используем nodemon
CMD ["npm", "run", "dev"]