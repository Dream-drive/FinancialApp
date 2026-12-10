<?php

namespace App\Controllers;

use App\Http\JsonResponse;
use App\Http\Request;
use App\Models\Story;
use App\Services\SessionService;
use Throwable;

final class StoryController
{
    public function index(Request $request): never
    {
        $storyId = trim((string) ($request->query()["id"] ?? ""));

        try {
            if ($storyId !== "") {
                if (!preg_match('/^[a-f0-9-]{36}$/i', $storyId)) {
                    JsonResponse::error("Invalid story ID.", 422);
                }

                $story = Story::findById($storyId);
                if ($story === null) {
                    JsonResponse::error("Story not found.", 404);
                }

                JsonResponse::success($story, "Story retrieved successfully.");
            }

            JsonResponse::success(
                Story::all(),
                "Stories retrieved successfully."
            );
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error("Unable to load stories.", 500);
        }
    }

    public function saveProgress(Request $request): never
    {
        $userId = (new SessionService())->userId($request->bearerToken());
        if ($userId === null) {
            JsonResponse::error("Authentication required.", 401);
        }

        $body = $request->json();
        $storyId = trim((string) ($body["story_id"] ?? ""));
        $position = filter_var(
            $body["position_seconds"] ?? 0,
            FILTER_VALIDATE_INT
        );
        $completed = filter_var(
            $body["completed"] ?? false,
            FILTER_VALIDATE_BOOLEAN,
            FILTER_NULL_ON_FAILURE
        );

        if (!preg_match('/^[a-f0-9-]{36}$/i', $storyId)) {
            JsonResponse::error("A valid story ID is required.", 422);
        }

        if ($position === false || $position < 0) {
            JsonResponse::error("Position must be a non-negative integer.", 422);
        }

        if ($completed === null) {
            JsonResponse::error("Completed must be a boolean value.", 422);
        }

        try {
            if (Story::findById($storyId) === null) {
                JsonResponse::error("Story not found.", 404);
            }

            Story::saveProgress(
                $userId,
                $storyId,
                $position,
                $completed
            );

            JsonResponse::success([], "Story progress saved.");
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error("Unable to save story progress.", 500);
        }
    }
}
