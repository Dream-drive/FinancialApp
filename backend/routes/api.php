<?php

use App\Http\Router;
use App\Http\JsonResponse;
use App\Http\Request;
use App\Controllers\AuthController;
use App\Controllers\LearningController;

$router = new Router();

$router->get("/api/health", function (): never {
    JsonResponse::success([
        "status" => "ok",
        "service" => "Financial Edutainment API",
    ], "API is healthy.");
});

$router->post("/api/auth/register", function (): never {
    (new AuthController())->register(new Request());
});

$router->post("/api/auth/login", function (): never {
    (new AuthController())->login(new Request());
});

$router->post("/api/auth/logout", function (): never {
    (new AuthController())->logout(new Request());
});

$router->get("/api/learning-paths", function (): never {
    (new LearningController())->catalogue();
});

return $router;
