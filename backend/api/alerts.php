<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Auth.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    Response::json(['ok' => true]);
}

try {
    $pdo = Database::connection();
    $userId = Auth::userId();

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $stmt = $pdo->prepare('SELECT id, metric, operator, threshold_value AS threshold, active FROM weather_alerts WHERE user_id = ? ORDER BY id DESC');
        $stmt->execute([$userId]);
        Response::json(['items' => $stmt->fetchAll()]);
    }

    if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
        $stmt = $pdo->prepare('DELETE FROM weather_alerts WHERE id = ? AND user_id = ?');
        $stmt->execute([(int) ($_GET['id'] ?? 0), $userId]);
        Response::json(['ok' => true]);
    }

    $input = Response::input();
    if (!empty($input['id'])) {
        $stmt = $pdo->prepare('UPDATE weather_alerts SET metric = ?, operator = ?, threshold_value = ?, active = ? WHERE id = ? AND user_id = ?');
        $stmt->execute([$input['metric'], $input['operator'], $input['threshold'], (int) $input['active'], $input['id'], $userId]);
        Response::json($input);
    }

    $stmt = $pdo->prepare('INSERT INTO weather_alerts (user_id, metric, operator, threshold_value, active) VALUES (?, ?, ?, ?, ?)');
    $stmt->execute([$userId, $input['metric'], $input['operator'], $input['threshold'], (int) ($input['active'] ?? true)]);
    $input['id'] = (int) $pdo->lastInsertId();
    Response::json($input, 201);
} catch (Throwable $error) {
    Response::json(['error' => $error->getMessage()], 500);
}
