<?php

namespace App\Models;

use App\Database\Database;
use PDO;

final class LearningPath
{
    public static function all(): array
    {
        $database = Database::connection();

        $paths = $database->query(
            "SELECT id, title, subtitle, description, category, level,
                    duration, icon, color
             FROM learning_paths
             ORDER BY position ASC, title ASC"
        )->fetchAll(PDO::FETCH_ASSOC);

        $result = [];

        foreach ($paths as $path) {
            $pathId = (string) $path["id"];

            $outcomeStatement = $database->prepare(
                "SELECT outcome
                 FROM learning_path_outcomes
                 WHERE learning_path_id = ?
                 ORDER BY position ASC"
            );
            $outcomeStatement->execute([$pathId]);
            $outcomes = $outcomeStatement->fetchAll(PDO::FETCH_ASSOC);

            $lessonStatement = $database->prepare(
                "SELECT id, title, description, duration_minutes
                 FROM lessons
                 WHERE learning_path_id = ?
                 ORDER BY position ASC"
            );
            $lessonStatement->execute([$pathId]);
            $lessons = $lessonStatement->fetchAll(PDO::FETCH_ASSOC);

            foreach ($lessons as &$lesson) {
                $lessonId = (string) $lesson["id"];

                $objectiveStatement = $database->prepare(
                    "SELECT objective
                     FROM lesson_objectives
                     WHERE lesson_id = ?
                     ORDER BY position ASC"
                );
                $objectiveStatement->execute([$lessonId]);

                $contentStatement = $database->prepare(
                    "SELECT paragraph
                     FROM lesson_content
                     WHERE lesson_id = ?
                     ORDER BY position ASC"
                );
                $contentStatement->execute([$lessonId]);

                $lesson["duration"] = (int) $lesson["duration_minutes"];
                $lesson["objectives"] = array_column(
                    $objectiveStatement->fetchAll(PDO::FETCH_ASSOC),
                    "objective"
                );
                $lesson["content"] = array_column(
                    $contentStatement->fetchAll(PDO::FETCH_ASSOC),
                    "paragraph"
                );
                unset($lesson["duration_minutes"]);
            }
            unset($lesson);

            $result[] = [
                "id" => $pathId,
                "title" => $path["title"],
                "subtitle" => $path["subtitle"],
                "description" => $path["description"],
                "category" => $path["category"],
                "level" => $path["level"],
                "duration" => $path["duration"],
                "icon" => $path["icon"],
                "color" => $path["color"],
                "outcomes" => array_column($outcomes, "outcome"),
                "lessons" => $lessons,
            ];
        }

        return $result;
    }
}
