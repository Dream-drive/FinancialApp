<?php

namespace App\Controllers;

use App\Http\JsonResponse;
use App\Http\Request;
use App\Models\LearningProgress;
use App\Services\SessionService;
use Throwable;

final class ProgressController
{
    public function summary(Request $request): never
    {
        $userId = (new SessionService())->userId($request->bearerToken());

        if ($userId === null) {
            JsonResponse::error("Authentication required.", 401);
        }

        try {
            JsonResponse::success(
                LearningProgress::summary($userId),
                "Learning progress retrieved successfully."
            );
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error("Unable to load learning progress.", 500);
        }
    }

    public function update(Request $request): never
    {
        $userId = (new SessionService())->userId($request->bearerToken());

        if ($userId === null) {
            JsonResponse::error("Authentication required.", 401);
        }

        $body = $request->json();
        $lessonId = trim((string) ($body["lesson_id"] ?? ""));
        $status = trim((string) ($body["status"] ?? "not_started"));
        $percent = (int) ($body["progress_percent"] ?? 0);

        if ($lessonId === "") {
            JsonResponse::error("Lesson ID is required.", 422);
        }

        try {
            JsonResponse::success(
                LearningProgress::update(
                    $userId,
                    $lessonId,
                    $status,
                    $percent
                ),
                "Learning progress saved successfully."
            );
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error("Unable to save learning progress.", 500);
        }
    }
}
