<?php

declare(strict_types=1);

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../services/ExternalWeatherService.php';

try {
    $city = trim($_GET['city'] ?? 'Luanda');
    $service = new ExternalWeatherService();
    Response::json($service->forecast($city));
} catch (Throwable $error) {
    Response::json(['error' => $error->getMessage()], 500);
}

