<?php

namespace App\Controllers;

use App\Http\JsonResponse;
use App\Http\Request;
use App\Models\Quiz;
use App\Services\SessionService;
use DomainException;
use Throwable;

final class QuizController
{
    public function index(Request $request): never
    {
        $query = $request->query();
        $quizId = $query["id"] ?? "";
        if (!is_string($quizId)) {
            JsonResponse::error("Invalid quiz ID.", 422);
        }
        $quizId = trim($quizId);

        try {
            if ($quizId !== "") {
                if (!preg_match('/^[a-f0-9-]{36}$/i', $quizId)) {
                    JsonResponse::error("Invalid quiz ID.", 422);
                }

                $quiz = Quiz::findById($quizId);
                if ($quiz === null) {
                    JsonResponse::error("Quiz not found.", 404);
                }

                JsonResponse::success($quiz, "Quiz retrieved successfully.");
            }

            JsonResponse::success(
                Quiz::all(),
                "Quizzes retrieved successfully."
            );
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error("Unable to load quizzes.", 500);
        }
    }

    public function submit(Request $request): never
    {
        $userId = (new SessionService())->userId($request->bearerToken());
        if ($userId === null) {
            JsonResponse::error("Authentication required.", 401);
        }

        $body = $request->json();
        $quizId = $body["quiz_id"] ?? null;
        if (!is_string($quizId)) {
            JsonResponse::error("A valid quiz ID is required.", 422);
        }
        $quizId = trim($quizId);
        if (!preg_match('/^[a-f0-9-]{36}$/i', $quizId)) {
            JsonResponse::error("A valid quiz ID is required.", 422);
        }

        $submittedAnswers = $body["answers"] ?? null;
        if (!is_array($submittedAnswers) || $submittedAnswers === []) {
            JsonResponse::error("Answers are required.", 422);
        }

        $answers = [];
        foreach ($submittedAnswers as $answer) {
            if (!is_array($answer)) {
                JsonResponse::error("Each answer must include question and option IDs.", 422);
            }

            $questionId = $answer["question_id"] ?? null;
            $optionId = $answer["option_id"] ?? null;
            if (
                !is_string($questionId)
                || !is_string($optionId)
            ) {
                JsonResponse::error("Submitted answers are invalid.", 422);
            }

            $questionId = trim($questionId);
            $optionId = trim($optionId);
            if (
                !preg_match('/^[a-f0-9-]{36}$/i', $questionId)
                || !preg_match('/^[a-f0-9-]{36}$/i', $optionId)
                || isset($answers[$questionId])
            ) {
                JsonResponse::error("Submitted answers are invalid.", 422);
            }

            $answers[$questionId] = $optionId;
        }

        try {
            $result = Quiz::submit($userId, $quizId, $answers);
            if ($result === null) {
                JsonResponse::error("Quiz not found.", 404);
            }

            JsonResponse::success($result, "Quiz submitted successfully.");
        } catch (DomainException $exception) {
            JsonResponse::error($exception->getMessage(), 422);
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error("Unable to submit quiz.", 500);
        }
    }
}
