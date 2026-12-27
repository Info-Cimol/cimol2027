FROM php:8.2-fpm-alpine
RUN apk add --no-cache curl-dev icu-dev libzip-dev oniguruma-dev libpng-dev libjpeg-turbo-dev freetype-dev git unzip \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install curl gd intl mbstring mysqli pdo_mysql zip \
    && mv "$PHP_INI_DIR/php.ini-development" "$PHP_INI_DIR/php.ini"
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
WORKDIR /var/www/html
COPY composer.json ./
RUN composer install --no-interaction --prefer-dist --no-progress
COPY . .
COPY docker/php/entrypoint.sh /usr/local/bin/cimol-entrypoint
RUN sed -i 's/\r$//' /usr/local/bin/cimol-entrypoint \
    && chmod +x /usr/local/bin/cimol-entrypoint
RUN mkdir -p writable/cache writable/debug writable/logs writable/session writable/uploads public/uploads \
    && chown -R www-data:www-data writable public/uploads
ENTRYPOINT ["cimol-entrypoint"]
CMD ["php-fpm", "-F"]
