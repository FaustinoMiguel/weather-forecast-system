<?php

declare(strict_types=1);

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/';
$projectRoot = __DIR__;

if (str_starts_with($path, '/backend/')) {
    $target = realpath($projectRoot . $path);
    if ($target && str_starts_with($target, realpath($projectRoot . '/backend')) && is_file($target)) {
        require $target;
        return true;
    }
}

$asset = realpath($projectRoot . '/dist/weather-forecast-system/browser' . $path);
if ($asset && str_starts_with($asset, realpath($projectRoot . '/dist/weather-forecast-system/browser')) && is_file($asset)) {
    return false;
}

require $projectRoot . '/dist/weather-forecast-system/browser/index.html';
return true;

