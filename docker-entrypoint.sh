#!/bin/sh

# Wait for MySQL to be ready
echo "Waiting for MySQL..."
while ! nc -z mysql 3306; do
  sleep 1
done
echo "MySQL is ready!"

# Run database migrations
echo "Running database migrations..."
npm run db:migrate

# Start the application
echo "Starting application..."
exec "$@"