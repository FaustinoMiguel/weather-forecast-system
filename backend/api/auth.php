<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Auth.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    Response::json(['ok' => true]);
}

$action = $_GET['action'] ?? 'login';
$input = Response::input();

try {
    $pdo = Database::connection();

    if ($action === 'register') {
        $stmt = $pdo->prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)');
        $stmt->execute([
            $input['name'] ?? '',
            $input['email'] ?? '',
            password_hash($input['password'] ?? '', PASSWORD_DEFAULT),
            $input['role'] ?? 'student',
        ]);

        $id = (int) $pdo->lastInsertId();
        Response::json([
            'user' => ['id' => $id, 'name' => $input['name'], 'email' => $input['email'], 'role' => $input['role'] ?? 'student'],
            'token' => Auth::token($id),
        ], 201);
    }

    if ($action === 'recover') {
        $token = bin2hex(random_bytes(20));
        $stmt = $pdo->prepare('INSERT INTO password_resets (email, token, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 30 MINUTE))');
        $stmt->execute([$input['email'] ?? '', $token]);
        Response::json(['ok' => true, 'message' => 'Token de recuperacao criado.']);
    }

    $stmt = $pdo->prepare('SELECT id, name, email, role, password_hash FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$input['email'] ?? '']);
    $user = $stmt->fetch();

    if (!$user || !password_verify($input['password'] ?? '', $user['password_hash'])) {
        Response::json(['error' => 'Credenciais invalidas.'], 401);
    }

    unset($user['password_hash']);
    Response::json(['user' => $user, 'token' => Auth::token((int) $user['id'])]);
} catch (Throwable $error) {
    Response::json(['error' => $error->getMessage()], 500);
}
