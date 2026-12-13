#!/bin/sh
# ADL backend container entrypoint: key, migrations, demo data, workers, web server.
set -e

cd /var/www/html

# 1. Application key.
# APP_KEY encrypts the national IDs and phone numbers at rest. A temporary key makes
# every previously stored value unreadable on the next boot, so with real data it is
# mandatory: set ADL_REQUIRE_APP_KEY=true and the container refuses to start without it.
if [ -z "$APP_KEY" ]; then
  if [ "${ADL_REQUIRE_APP_KEY:-false}" = "true" ]; then
    echo "[adl] FATAL: APP_KEY is not set. Refusing to start with real data (ADL_REQUIRE_APP_KEY=true)."
    exit 1
  fi
  export APP_KEY="$(php artisan key:generate --show --no-ansi)"
  echo "[adl] WARNING: APP_KEY was not provided; generated a temporary one."
  echo "[adl] WARNING: anything already encrypted in the database becomes unreadable on the next boot."
  echo "[adl] WARNING: set APP_KEY in the service variables (demo only until then)."
fi

php artisan config:clear >/dev/null 2>&1 || true
php artisan storage:link >/dev/null 2>&1 || true

# 2. Database schema.
echo "[adl] Running migrations..."
php artisan migrate --force

# 2b. Donor-facing cases. These are published on the public pages, so they are seeded
# separately from the operational demo data and only when the table is empty — a
# redeploy never duplicates them, and ADL_SEED=false keeps them out of real data.
if [ "${ADL_SEED:-true}" = "true" ]; then
  if php -r '
      $dsn = sprintf("pgsql:host=%s;port=%s;dbname=%s", getenv("DB_HOST") ?: "127.0.0.1", getenv("DB_PORT") ?: "5432", getenv("DB_DATABASE") ?: "adl");
      try {
          $pdo = new PDO($dsn, getenv("DB_USERNAME"), getenv("DB_PASSWORD"), [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
          exit(((int) $pdo->query("SELECT COUNT(*) FROM giving_cases")->fetchColumn()) > 0 ? 0 : 1);
      } catch (Throwable $e) {
          exit(1);
      }
  '; then
    echo "[adl] Giving cases already present."
  else
    echo "[adl] Seeding donor-facing cases..."
    php artisan db:seed --class=GivingCaseSeeder --force || echo "[adl] Giving cases seeding failed; continuing."
  fi
fi

# 3. Demo data on the first boot only. Always set ADL_SEED=false on a deployment that
# holds real households, so synthetic families never mix with real ones.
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
