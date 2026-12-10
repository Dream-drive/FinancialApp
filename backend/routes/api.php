<?php

use App\Http\Router;
use App\Http\JsonResponse;
use App\Http\Request;
use App\Controllers\AuthController;
use App\Controllers\LearningController;
use App\Controllers\ProgressController;
use App\Controllers\ProfileController;
use App\Controllers\StoryController;
use App\Controllers\QuizController;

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

$router->get("/api/users/me/progress", function (): never {
    (new ProgressController())->summary(new Request());
});

$router->patch("/api/learning-progress", function (): never {
    (new ProgressController())->update(new Request());
});

$router->get("/api/users/me", function (): never {
    (new ProfileController())->show(new Request());
});

$router->patch("/api/users/me", function (): never {
    (new ProfileController())->update(new Request());
});

$router->get("/api/stories", function (): never {
    (new StoryController())->index(new Request());
});

$router->post("/api/stories/progress", function (): never {
    (new StoryController())->saveProgress(new Request());
});

$router->get("/api/quizzes", function (): never {
    (new QuizController())->index(new Request());
});

$router->post("/api/quizzes/attempts", function (): never {
    (new QuizController())->submit(new Request());
});

return $router;
