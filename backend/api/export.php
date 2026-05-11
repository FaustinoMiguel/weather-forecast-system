<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/Auth.php';

try {
    $pdo = Database::connection();
    $userId = Auth::userId();
} catch (Throwable $error) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => $error->getMessage()]);
    exit;
}

header('Content-Type: text/csv; charset=utf-8');
header('Content-Disposition: attachment; filename="relatorio-tempo.csv"');

$out = fopen('php://output', 'w');
fputcsv($out, ['tipo', 'cidade_ou_metrica', 'pais_operador', 'nota_ou_limite']);

$locations = $pdo->prepare('SELECT city, country, note FROM saved_locations WHERE user_id = ?');
$locations->execute([$userId]);
foreach ($locations as $row) {
    fputcsv($out, ['localizacao', $row['city'], $row['country'], $row['note']]);
}

$alerts = $pdo->prepare('SELECT metric, operator, threshold_value FROM weather_alerts WHERE user_id = ?');
$alerts->execute([$userId]);
foreach ($alerts as $row) {
    fputcsv($out, ['alerta', $row['metric'], $row['operator'], $row['threshold_value']]);
}

fclose($out);
