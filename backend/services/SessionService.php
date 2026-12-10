<?php

namespace App\Services;

use App\Database\Database;
use PDO;

final class SessionService
{
    public function userId(?string $token): ?int
    {
        if ($token === null || $token === "") {
            return null;
        }

        $statement = Database::connection()->prepare(
            "SELECT user_id
             FROM user_sessions
             WHERE id = ?
               AND revoked_at IS NULL
               AND expires_at > CURRENT_TIMESTAMP
             LIMIT 1"
        );
        $statement->execute([$token]);
        $result = $statement->fetch(PDO::FETCH_ASSOC);

        return is_array($result) ? (int) $result["user_id"] : null;
    }
}
