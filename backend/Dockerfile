FROM composer:2 AS dependencies

WORKDIR /app
COPY composer.json ./
RUN composer dump-autoload --no-dev --no-interaction --optimize

FROM php:8.4-apache

RUN docker-php-ext-install pdo_mysql \
    && a2enmod rewrite \
    && sed -ri 's!/var/www/html!/var/www/html/public!g' /etc/apache2/sites-available/*.conf \
    && printf '%s\n' \
        '<Directory /var/www/html/public>' \
        '    AllowOverride All' \
        '    Require all granted' \
        '</Directory>' \
        > /etc/apache2/conf-available/financialapp.conf \
    && a2enconf financialapp

WORKDIR /var/www/html

COPY . /var/www/html
COPY --from=dependencies /app/vendor /var/www/html/vendor
