<?php

namespace App\Services;

use App\Database\Database;
use App\Models\User;

final class AuthService
{
    public function register(
        string $fullName,
        string $email,
        string $password
    ): array {
        $email = strtolower(trim($email));

        if (trim($fullName) === "") {
            throw new \InvalidArgumentException("Full name is required.", 422);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new \InvalidArgumentException("Enter a valid email address.", 422);
        }

        if (strlen($password) < 8 || strlen($password) > 72) {
            throw new \InvalidArgumentException(
                "Password must be between 8 and 72 characters.",
                422
            );
        }

        if (User::emailExists($email)) {
            throw new \InvalidArgumentException("Email already registered.", 409);
        }

        $user = User::create(
            trim($fullName),
            $email,
            password_hash($password, PASSWORD_DEFAULT)
        );

        return [
            "user" => $user,
            "token" => $this->createSession((int) $user["id"]),
        ];
    }

    public function login(string $email, string $password): array
    {
        $email = strtolower(trim($email));
        $user = User::findByEmail($email);

        if (
            $user === null
            || !password_verify($password, $user["password"])
        ) {
            throw new \InvalidArgumentException(
                "Incorrect email or password.",
                401
            );
        }

        return [
            "user" => [
                "id" => (int) $user["id"],
                "full_name" => $user["full_name"],
                "email" => $user["email"],
            ],
            "token" => $this->createSession((int) $user["id"]),
        ];
    }

    public function logout(?string $token): void
    {
        if ($token === null) {
            return;
        }

        $statement = Database::connection()->prepare(
            "UPDATE user_sessions
             SET revoked_at = CURRENT_TIMESTAMP
             WHERE id = ?"
        );
        $statement->execute([$token]);
    }

    private function createSession(int $userId): string
    {
        $token = bin2hex(random_bytes(32));
        $expiresAt = (new \DateTimeImmutable("+30 days"))
            ->format("Y-m-d H:i:s");

        $statement = Database::connection()->prepare(
            "INSERT INTO user_sessions (id, user_id, expires_at)
             VALUES (?, ?, ?)"
        );
        $statement->execute([$token, $userId, $expiresAt]);

        return $token;
    }
}
