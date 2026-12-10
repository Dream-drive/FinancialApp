<?php

use App\Http\Router;
use App\Http\JsonResponse;

$router = new Router();

$router->get("/api/health", function (): never {
    JsonResponse::success([
        "status" => "ok",
        "service" => "Financial Edutainment API",
    ], "API is healthy.");
});

return $router;
