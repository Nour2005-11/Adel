#!/bin/sh
# ADL backend container entrypoint: key, migrations, demo data, workers, web server.
set -e

cd /var/www/html

# 1. Application key — set APP_KEY in the host's variables to keep tokens stable.
if [ -z "$APP_KEY" ]; then
  export APP_KEY="$(php artisan key:generate --show --no-ansi)"
  echo "[adl] WARNING: APP_KEY was not provided; generated a temporary one. Add it to the service variables."
fi

php artisan config:clear >/dev/null 2>&1 || true
php artisan storage:link >/dev/null 2>&1 || true

# 2. Database schema.
echo "[adl] Running migrations..."
php artisan migrate --force

# 3. Demo data on the first boot only (skip with ADL_SEED=false).
if [ "${ADL_SEED:-true}" = "true" ]; then
  if php -r '
      $dsn = sprintf("pgsql:host=%s;port=%s;dbname=%s", getenv("DB_HOST") ?: "127.0.0.1", getenv("DB_PORT") ?: "5432", getenv("DB_DATABASE") ?: "adl");
      try {
          $pdo = new PDO($dsn, getenv("DB_USERNAME"), getenv("DB_PASSWORD"), [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
          exit(((int) $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn()) > 0 ? 0 : 1);
      } catch (Throwable $e) {
          exit(1);
      }
  '; then
    echo "[adl] Database already seeded."
  else
    echo "[adl] Seeding demo data..."
    php artisan db:seed --force || echo "[adl] Seeding failed; continuing without demo data."
  fi
fi

# 4. Background workers: queue (SMS, duplicate scans) and the scheduler (reminders, archiving).
if [ "${ADL_WORKERS:-true}" = "true" ]; then
  ( while true; do php artisan queue:work --tries=3 --sleep=2 --max-time=3600 || sleep 5; done ) &
  ( while true; do php artisan schedule:work || sleep 10; done ) &
fi

# 5. HTTP server.
echo "[adl] Serving on 0.0.0.0:${PORT:-8080}"
exec php artisan serve --host=0.0.0.0 --port="${PORT:-8080}"
