<?php

declare(strict_types=1);

require_once __DIR__ . '/math.php';

$tests = [
    [add(2, 3), 5, 'Сложение 2 + 3'],
    [add(-1, 0), -1, 'Сложение -1 + 0'],
    [add(1.5, 2.5), 4.0, 'Сложение дробных чисел'],
    [multiply(2, 3), 6, 'Умножение 2 и 3'],
    [multiply(0, 3), 0, 'Умножение 0 и 3'],
    [multiply(-2, 3), -6, 'Умножение отрицательного числа'],
];

$passed = 0;

foreach ($tests as [$result, $expected, $name]) {
    if ($result === $expected) {
        echo "$name выполнен успешно" . PHP_EOL;
        $passed++;
        continue;
    }

    echo "$name завершился с ошибкой: ожидалось $expected, получено $result" . PHP_EOL;
}

$total = count($tests);
echo "Итог: $passed из $total тестов завершилось успешно." . PHP_EOL;

exit($passed === $total ? 0 : 1);
