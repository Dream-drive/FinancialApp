<?php

namespace App\Http;

final class Request
{
    public function method(): string
    {
        return strtoupper($_SERVER["REQUEST_METHOD"] ?? "GET");
    }

    public function uri(): string
    {
        return $_SERVER["REQUEST_URI"] ?? "/";
    }

    public function bearerToken(): ?string
    {
        $header = $_SERVER["HTTP_AUTHORIZATION"] ?? "";

        if (!preg_match('/^Bearer\s+(.*)$/i', $header, $matches)) {
            return null;
        }

        return trim($matches[1]);
    }

    public function json(): array
    {
        $body = file_get_contents("php://input");
        if ($body === false || trim($body) === "") {
            return [];
        }

        $decoded = json_decode($body, true);
        return is_array($decoded) ? $decoded : [];
    }

    public function query(): array
    {
        return $_GET;
    }
}
