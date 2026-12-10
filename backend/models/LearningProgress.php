<?php

namespace App\Models;

use App\Database\Database;
use PDO;

final class LearningProgress
{
    public static function update(
        int $userId,
        string $lessonId,
        string $status,
        int $progressPercent
    ): array {
        $status = in_array($status, ["not_started", "in_progress", "completed"], true)
            ? $status
            : "not_started";
        $progressPercent = max(0, min(100, $progressPercent));

        $database = Database::connection();
        $statement = $database->prepare(
            "INSERT INTO learning_progress (
                user_id, lesson_id, status, progress_percent,
                started_at, completed_at
             ) VALUES (
                ?, ?, ?, ?,
                CASE WHEN ? = 'not_started' THEN NULL ELSE CURRENT_TIMESTAMP END,
                CASE WHEN ? = 'completed' THEN CURRENT_TIMESTAMP ELSE NULL END
             )
             ON DUPLICATE KEY UPDATE
                status = VALUES(status),
                progress_percent = VALUES(progress_percent),
                started_at = CASE
                    WHEN VALUES(status) = 'not_started' THEN NULL
                    ELSE COALESCE(started_at, CURRENT_TIMESTAMP)
                END,
                completed_at = CASE
                    WHEN VALUES(status) = 'completed' THEN COALESCE(completed_at, CURRENT_TIMESTAMP)
                    ELSE NULL
                END"
        );
        $statement->execute([
            $userId,
            $lessonId,
            $status,
            $progressPercent,
            $status,
            $status,
        ]);

        return self::summary($userId);
    }

    public static function summary(int $userId): array
    {
        $database = Database::connection();

        $lessonCount = (int) $database
            ->query("SELECT COUNT(*) FROM lessons")
            ->fetchColumn();

        $completedStatement = $database->prepare(
            "SELECT COUNT(*)
             FROM learning_progress
             WHERE user_id = ? AND status = 'completed'"
        );
        $completedStatement->execute([$userId]);
        $completed = (int) $completedStatement->fetchColumn();

        $storyStatement = $database->prepare(
            "SELECT COUNT(*)
             FROM story_progress
             WHERE user_id = ? AND completed_at IS NOT NULL"
        );
        $storyStatement->execute([$userId]);
        $storyCount = (int) $storyStatement->fetchColumn();

        $quizStatement = $database->prepare(
            "SELECT COUNT(DISTINCT quiz_id)
             FROM quiz_attempts
             WHERE user_id = ?"
        );
        $quizStatement->execute([$userId]);
        $quizzes = (int) $quizStatement->fetchColumn();

        $percentage = $lessonCount > 0
            ? (int) round(($completed / $lessonCount) * 100)
            : 0;

        return [
            "percentage" => $percentage,
            "lessons_completed" => $completed,
            "stories_listened" => $storyCount,
            "quizzes_completed" => $quizzes,
            "total_lessons" => $lessonCount,
        ];
    }
}
