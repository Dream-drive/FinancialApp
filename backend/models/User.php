<?php

namespace App\Models;

use App\Database\Database;
use PDO;

final class User
{
    public static function findById(int $id): ?array
    {
        $statement = Database::connection()->prepare(
            "SELECT id, full_name, email, profile_image, created_at
             FROM users
             WHERE id = ?
             LIMIT 1"
        );
        $statement->execute([$id]);
        $user = $statement->fetch(PDO::FETCH_ASSOC);

        return is_array($user) ? $user : null;
    }

    public static function updateProfile(
        int $id,
        string $fullName
    ): array {
        $database = Database::connection();
        $statement = $database->prepare(
            "UPDATE users
             SET full_name = ?
             WHERE id = ?"
        );
        $statement->execute([trim($fullName), $id]);

        $user = self::findById($id);
        if ($user === null) {
            throw new \RuntimeException("User not found.");
        }

        return $user;
    }
    public static function findByEmail(string $email): ?array
    {
        $statement = Database::connection()->prepare(
            "SELECT id, full_name, email, password
             FROM users
             WHERE email = ?
             LIMIT 1"
        );
        $statement->execute([$email]);
        $user = $statement->fetch(PDO::FETCH_ASSOC);

        return is_array($user) ? $user : null;
    }

    public static function emailExists(string $email): bool
    {
        $statement = Database::connection()->prepare(
            "SELECT id FROM users WHERE email = ? LIMIT 1"
        );
        $statement->execute([$email]);

        return $statement->fetchColumn() !== false;
    }

    public static function create(
        string $fullName,
        string $email,
        string $passwordHash
    ): array {
        $database = Database::connection();
        $statement = $database->prepare(
            "INSERT INTO users (full_name, email, password)
             VALUES (?, ?, ?)"
        );
        $statement->execute([$fullName, $email, $passwordHash]);

        $id = (int) $database->lastInsertId();

        return [
            "id" => $id,
            "full_name" => $fullName,
            "email" => $email,
        ];
    }
}
