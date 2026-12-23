# Lets any cloud host that supports Docker run this PHP website (Render, Railway, Cloud Run, Azure ...)
FROM php:8.3-apache
COPY . /var/www/html/
# cloud hosts give the port number in $PORT, so Apache is told to listen on it
CMD ["sh", "-c", "sed -i \"s/Listen 80/Listen ${PORT:-80}/\" /etc/apache2/ports.conf && sed -i \"s/:80>/:${PORT:-80}>/\" /etc/apache2/sites-enabled/000-default.conf && apache2-foreground"]