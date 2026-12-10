<?php

namespace App\Middleware;

use App\Http\JsonResponse;

final class CorsMiddleware
{
    public function handle(array $config): void
    {
        header("Access-Control-Allow-Origin: " . $config["allow_origin"]);
        header("Access-Control-Allow-Headers: " . $config["allow_headers"]);
        header("Access-Control-Allow-Methods: " . $config["allow_methods"]);
    }
}
