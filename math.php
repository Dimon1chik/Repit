<?php

declare(strict_types=1);

function add(int|float $x, int|float $y): int|float
{
    return $x + $y;
}

function multiply(int|float $x, int|float $y): int|float
{
    return $x * $y;
}

/**
 * Расчет радиуса окружности по площади круга и длине окружности.
 * Формула: r = 2S / L, где S — площадь круга, L — длина окружности.
 */
function radiusFromAreaAndLength(int|float $area, int|float $length): float
{
    if ($area <= 0 || $length <= 0) {
        throw new InvalidArgumentException('Площадь и длина должны быть положительными числами.');
    }

    return (2 * $area) / $length;
}

/**
 * Расчет радиуса окружности по длине окружности.
 * Формула: r = L / (2π), где L — длина окружности.
 */
function radiusFromLength(int|float $length): float
{
    if ($length <= 0) {
        throw new InvalidArgumentException('Длина окружности должна быть положительным числом.');
    }

    return $length / (2 * M_PI);
}

/**
 * Расчет радиуса сферы по ее объему.
 * Формула: r = ∛(3V / 4π), где V — объем сферы.
 */
function radiusFromSphereVolume(int|float $volume): float
{
    if ($volume <= 0) {
        throw new InvalidArgumentException('Объем сферы должен быть положительным числом.');
    }

    return ((3 * $volume) / (4 * M_PI)) ** (1 / 3);
}
