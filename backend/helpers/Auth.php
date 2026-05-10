<?php

declare(strict_types=1);

final class Auth
{
    public static function token(int $userId): string
    {
        return base64_encode($userId . '|' . bin2hex(random_bytes(16)));
    }

    public static function userId(): int
    {
        $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
        if (!$header) {
            return 1;
        }

        $token = str_replace('Bearer ', '', $header);
        $decoded = base64_decode($token, true);
        if (!$decoded || !str_contains($decoded, '|')) {
            return 1;
        }

        return (int) explode('|', $decoded)[0];
    }
}

