<?php

namespace App\Models;

use App\Database\Database;
use DomainException;
use PDO;
use Throwable;

final class Quiz
{
    public static function all(): array
    {
        $quizzes = Database::connection()->query(
            "SELECT q.id, q.title, q.description, q.passing_score,
                    COUNT(qq.id) AS question_count
             FROM quizzes q
             LEFT JOIN quiz_questions qq ON qq.quiz_id = q.id
             GROUP BY q.id, q.title, q.description, q.passing_score
             ORDER BY q.title ASC"
        )->fetchAll(PDO::FETCH_ASSOC);

        return array_map(
            static fn (array $quiz): array => self::formatSummary($quiz),
            $quizzes
        );
    }

    public static function findById(string $id): ?array
    {
        $database = Database::connection();
        $statement = $database->prepare(
            "SELECT id, title, description, passing_score
             FROM quizzes
             WHERE id = ?
             LIMIT 1"
        );
        $statement->execute([$id]);
        $quiz = $statement->fetch(PDO::FETCH_ASSOC);

        if (!is_array($quiz)) {
            return null;
        }

        $questions = self::questionData($database, $id);
        return [
            ...self::formatSummary($quiz + [
                "question_count" => count($questions),
            ]),
            "questions" => array_map(
                static fn (array $question): array => [
                    "id" => $question["id"],
                    "question" => $question["question"],
                    "options" => array_map(
                        static fn (array $option): array => [
                            "id" => $option["id"],
                            "text" => $option["text"],
                        ],
                        $question["options"]
                    ),
                ],
                $questions
            ),
        ];
    }

    public static function submit(
        int $userId,
        string $quizId,
        array $answers
    ): ?array {
        $database = Database::connection();
        $statement = $database->prepare(
            "SELECT id, title, passing_score
             FROM quizzes
             WHERE id = ?
             LIMIT 1"
        );
        $statement->execute([$quizId]);
        $quiz = $statement->fetch(PDO::FETCH_ASSOC);

        if (!is_array($quiz)) {
            return null;
        }

        $questions = self::questionData($database, $quizId);
        if ($questions === []) {
            throw new DomainException("This quiz has no questions.");
        }

        if (count($answers) !== count($questions)) {
            throw new DomainException("Answer every question before submitting.");
        }

        $correctCount = 0;
        $review = [];
        foreach ($questions as $question) {
            $questionId = $question["id"];
            $selectedOptionId = $answers[$questionId] ?? null;
            if ($selectedOptionId === null) {
                throw new DomainException("Answer every question before submitting.");
            }

            $selectedOption = null;
            $correctOption = null;
            foreach ($question["options"] as $option) {
                if ($option["id"] === $selectedOptionId) {
                    $selectedOption = $option;
                }
                if ($option["isCorrect"]) {
                    $correctOption = $option;
                }
            }

            if ($selectedOption === null || $correctOption === null) {
                throw new DomainException("Submitted options do not match this quiz.");
            }

            $isCorrect = $selectedOption["id"] === $correctOption["id"];
            if ($isCorrect) {
                $correctCount++;
            }
            $review[] = [
                "questionId" => $questionId,
                "question" => $question["question"],
                "selectedOptionId" => $selectedOption["id"],
                "selectedOptionText" => $selectedOption["text"],
                "correctOptionId" => $correctOption["id"],
                "correctOptionText" => $correctOption["text"],
                "isCorrect" => $isCorrect,
                "explanation" => (string) ($question["explanation"] ?? ""),
            ];
        }

        $totalQuestions = count($questions);
        $score = (int) round(($correctCount / $totalQuestions) * 100);
        $passingScore = (int) $quiz["passing_score"];
        $passed = $score >= $passingScore;

        $database->beginTransaction();
        try {
            $insert = $database->prepare(
                "INSERT INTO quiz_attempts (
                    id, quiz_id, user_id, score, passed
                 ) VALUES (?, ?, ?, ?, ?)"
            );
            $insert->execute([
                self::uuid(),
                $quizId,
                $userId,
                $score,
                $passed ? 1 : 0,
            ]);
            $database->commit();
        } catch (Throwable $exception) {
            if ($database->inTransaction()) {
                $database->rollBack();
            }
            throw $exception;
        }

        return [
            "quizId" => $quizId,
            "score" => $score,
            "passed" => $passed,
            "correctCount" => $correctCount,
            "totalQuestions" => $totalQuestions,
            "passingScore" => $passingScore,
            "review" => $review,
        ];
    }

    private static function questionData(PDO $database, string $quizId): array
    {
        $statement = $database->prepare(
            "SELECT qq.id AS question_id, qq.question, qq.explanation,
                    qo.id AS option_id, qo.option_text, qo.is_correct
             FROM quiz_questions qq
             INNER JOIN quiz_options qo ON qo.question_id = qq.id
             WHERE qq.quiz_id = ?
             ORDER BY qq.position ASC, qo.position ASC"
        );
        $statement->execute([$quizId]);

        $questions = [];
        foreach ($statement->fetchAll(PDO::FETCH_ASSOC) as $row) {
            $questionId = (string) $row["question_id"];
            if (!isset($questions[$questionId])) {
                $questions[$questionId] = [
                    "id" => $questionId,
                    "question" => $row["question"],
                    "explanation" => $row["explanation"],
                    "options" => [],
                ];
            }
            $questions[$questionId]["options"][] = [
                "id" => (string) $row["option_id"],
                "text" => $row["option_text"],
                "isCorrect" => (bool) $row["is_correct"],
            ];
        }

        return array_values($questions);
    }

    private static function formatSummary(array $quiz): array
    {
        return [
            "id" => (string) $quiz["id"],
            "title" => $quiz["title"],
            "description" => $quiz["description"] ?? "",
            "passingScore" => (int) $quiz["passing_score"],
            "questionCount" => (int) $quiz["question_count"],
        ];
    }

    private static function uuid(): string
    {
        $bytes = random_bytes(16);
        $bytes[6] = chr((ord($bytes[6]) & 0x0f) | 0x40);
        $bytes[8] = chr((ord($bytes[8]) & 0x3f) | 0x80);
        $hex = bin2hex($bytes);

        return sprintf(
            "%s-%s-%s-%s-%s",
            substr($hex, 0, 8),
            substr($hex, 8, 4),
            substr($hex, 12, 4),
            substr($hex, 16, 4),
            substr($hex, 20)
        );
    }
}
