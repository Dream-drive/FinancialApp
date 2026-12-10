<?php

namespace App\Controllers;

use App\Http\JsonResponse;
use App\Models\LearningPath;
use Throwable;

final class LearningController
{
    public function catalogue(): never
    {
        try {
            JsonResponse::success(
                LearningPath::all(),
                "Learning programmes retrieved successfully."
            );
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error(
                "Unable to load learning programmes.",
                500
            );
        }
    }
}
