# ADL backend — Laravel 13 on PHP 8.4
# Used by Railway (and any Docker host). Build from the backend/ folder:
#   docker build -t adl-backend .
FROM php:8.4-cli-alpine

RUN apk add --no-cache \
      libpq-dev libzip-dev libxml2-dev oniguruma-dev icu-dev \
      freetype-dev libjpeg-turbo-dev libpng-dev \
      curl git unzip tzdata \
 && docker-php-ext-configure gd --with-freetype --with-jpeg \
 && docker-php-ext-install -j"$(nproc)" pdo_pgsql pgsql mbstring zip intl bcmath gd dom pcntl opcache \
 && apk del --no-network freetype-dev libjpeg-turbo-dev libpng-dev libxml2-dev \
 && rm -rf /var/cache/apk/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Dependencies first, so this layer is cached when only app code changes.
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --no-progress --prefer-dist --no-scripts --no-autoloader

COPY . .

RUN composer dump-autoload --optimize --no-dev --no-interaction \
 && mkdir -p storage/logs storage/framework/cache/data storage/framework/sessions storage/framework/views bootstrap/cache \
 && chmod -R 777 storage bootstrap/cache \
 && chmod +x docker/start.sh

ENV APP_ENV=production \
    APP_DEBUG=false \
    LOG_CHANNEL=stderr \
    QUEUE_CONNECTION=database \
    CACHE_STORE=database \
    SESSION_DRIVER=database \
    PHP_CLI_SERVER_WORKERS=8 \
    PORT=8080

EXPOSE 8080

CMD ["sh", "docker/start.sh"]
