<?php

declare(strict_types=1);

require_once __DIR__ . '/math.php';

function assertSameValue(mixed $result, mixed $expected, string $name): bool
{
    if ($result === $expected) {
        echo "$name выполнен успешно" . PHP_EOL;
        return true;
    }

    echo "$name завершился с ошибкой: ожидалось $expected, получено $result" . PHP_EOL;
    return false;
}

function assertFloatEquals(float $result, float $expected, string $name, float $epsilon = 0.000001): bool
{
    if (abs($result - $expected) <= $epsilon) {
        echo "$name выполнен успешно" . PHP_EOL;
        return true;
    }

    echo "$name завершился с ошибкой: ожидалось $expected, получено $result" . PHP_EOL;
    return false;
}

function assertThrows(callable $callback, string $name): bool
{
    try {
        $callback();
    } catch (InvalidArgumentException) {
        echo "$name выполнен успешно" . PHP_EOL;
        return true;
    }

    echo "$name завершился с ошибкой: ожидалось исключение InvalidArgumentException" . PHP_EOL;
    return false;
}

$checks = [
    assertSameValue(add(2, 3), 5, 'Сложение 2 + 3'),
    assertSameValue(add(-1, 0), -1, 'Сложение -1 + 0'),
    assertFloatEquals(add(1.5, 2.5), 4.0, 'Сложение дробных чисел'),
    assertSameValue(multiply(2, 3), 6, 'Умножение 2 и 3'),
    assertSameValue(multiply(0, 3), 0, 'Умножение 0 и 3'),
    assertSameValue(multiply(-2, 3), -6, 'Умножение отрицательного числа'),

    assertFloatEquals(radiusFromAreaAndLength(M_PI * 25, 2 * M_PI * 5), 5.0, 'Радиус по площади и длине'),
    assertFloatEquals(radiusFromLength(2 * M_PI * 5), 5.0, 'Радиус по длине окружности'),
    assertFloatEquals(radiusFromSphereVolume((4 / 3) * M_PI * 125), 5.0, 'Радиус по объему сферы'),

    assertThrows(fn () => radiusFromAreaAndLength(0, 10), 'Ошибка при нулевой площади'),
    assertThrows(fn () => radiusFromLength(-10), 'Ошибка при отрицательной длине'),
    assertThrows(fn () => radiusFromSphereVolume(0), 'Ошибка при нулевом объеме сферы'),
];

$passed = count(array_filter($checks));
$total = count($checks);

echo "Итог: $passed из $total тестов завершилось успешно." . PHP_EOL;

exit($passed === $total ? 0 : 1);
