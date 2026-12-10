<?php

namespace App\Http;

use JsonSerializable;

final class JsonResponse
{
    public static function send(
        array|JsonSerializable $payload,
        int $status = 200
    ): never {
        http_response_code($status);
        header("Content-Type: application/json; charset=UTF-8");

        echo json_encode(
            $payload,
            JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE
        );

        exit;
    }

    public static function success(
        array|JsonSerializable $data = [],
        string $message = "Success.",
        int $status = 200
    ): never {
        self::send([
            "success" => true,
            "message" => $message,
            "data" => $data,
        ], $status);
    }

    public static function error(
        string $message,
        int $status = 400,
        array $errors = []
    ): never {
        $payload = [
            "success" => false,
            "message" => $message,
        ];

        if ($errors !== []) {
            $payload["errors"] = $errors;
        }

        self::send($payload, $status);
    }
}
