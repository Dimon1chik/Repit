<?php

declare(strict_types=1);

require_once __DIR__ . '/math.php';

echo '2 + 3 = ' . add(2, 3) . PHP_EOL;
echo '2 * 3 = ' . multiply(2, 3) . PHP_EOL;

echo 'Радиус по площади 78.5398 и длине 31.4159 = ' . radiusFromAreaAndLength(M_PI * 25, 2 * M_PI * 5) . PHP_EOL;
echo 'Радиус по длине окружности 31.4159 = ' . radiusFromLength(2 * M_PI * 5) . PHP_EOL;
echo 'Радиус сферы по объему 523.5988 = ' . radiusFromSphereVolume((4 / 3) * M_PI * 125) . PHP_EOL;
