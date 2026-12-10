<?php

namespace App\Models;

use App\Database\Database;
use PDO;

final class Story
{
    public static function all(): array
    {
        $database = Database::connection();
        $stories = $database->query(
            "SELECT id, title, description, audio_path,
                    duration_seconds, category
             FROM stories
             ORDER BY position ASC, title ASC"
        )->fetchAll(PDO::FETCH_ASSOC);

        return array_map(
            static fn (array $story): array => self::format(
                $story,
                self::content($database, (string) $story["id"])
            ),
            $stories
        );
    }

    public static function findById(string $id): ?array
    {
        $database = Database::connection();
        $statement = $database->prepare(
            "SELECT id, title, description, audio_path,
                    duration_seconds, category
             FROM stories
             WHERE id = ?
             LIMIT 1"
        );
        $statement->execute([$id]);
        $story = $statement->fetch(PDO::FETCH_ASSOC);

        if (!is_array($story)) {
            return null;
        }

        return self::format($story, self::content($database, $id));
    }

    public static function saveProgress(
        int $userId,
        string $storyId,
        int $positionSeconds,
        bool $completed
    ): void {
        $statement = Database::connection()->prepare(
            "INSERT INTO story_progress (
                user_id, story_id, last_position_seconds, completed_at
             ) VALUES (
                ?, ?, ?, CASE WHEN ? = 1 THEN CURRENT_TIMESTAMP ELSE NULL END
             )
             ON DUPLICATE KEY UPDATE
                last_position_seconds = GREATEST(
                    last_position_seconds,
                    VALUES(last_position_seconds)
                ),
                completed_at = CASE
                    WHEN VALUES(completed_at) IS NOT NULL
                    THEN COALESCE(completed_at, CURRENT_TIMESTAMP)
                    ELSE completed_at
                END"
        );
        $statement->execute([
            $userId,
            $storyId,
            max(0, $positionSeconds),
            $completed ? 1 : 0,
        ]);
    }

    private static function content(PDO $database, string $storyId): array
    {
        $statement = $database->prepare(
            "SELECT paragraph
             FROM story_content
             WHERE story_id = ?
             ORDER BY position ASC"
        );
        $statement->execute([$storyId]);

        return array_column($statement->fetchAll(PDO::FETCH_ASSOC), "paragraph");
    }

    private static function format(array $story, array $content): array
    {
        return [
            "id" => (string) $story["id"],
            "title" => $story["title"],
            "description" => $story["description"],
            "category" => $story["category"],
            "durationSeconds" => (int) $story["duration_seconds"],
            "audioUrl" => $story["audio_path"] ?: null,
            "content" => $content,
        ];
    }
}
