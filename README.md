# CI/CD PHP demo — fixed version

Небольшой PHP-проект, показывающий работу простого CI-пайплайна в GitHub Actions.

## Что исправлено

- Исправлен workflow GitHub Actions: добавлены корректные отступы YAML, понятный job `tests`, checkout репозитория и настройка PHP.
- Убрана ручная установка Composer с захардкоженным SHA384-хэшем, которая часто ломается при обновлении установщика Composer.
- В тестах исправлено имя переменной `$expected` и добавлены дополнительные проверки для дробных и отрицательных чисел.
- Добавлены `declare(strict_types=1)` и понятные сообщения при падении теста.

## Запуск локально

```bash
php index.php
php tests.php
```

Через Composer:

```bash
composer test
```

## Структура

```text
.github/workflows/ci.yml  # GitHub Actions workflow
composer.json             # Composer scripts
index.php                 # Пример использования функций
math.php                  # Функции add и multiply
tests.php                 # Простые автотесты
```
