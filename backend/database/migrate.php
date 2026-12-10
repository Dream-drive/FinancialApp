<?php

declare(strict_types=1);

$host = getenv("DB_HOST") ?: "localhost";
$database = getenv("DB_NAME") ?: "financial_edutainment";
$username = getenv("DB_USER") ?: "root";
$password = getenv("DB_PASSWORD") ?: "";

try {
    $server = new PDO(
        "mysql:host={$host};charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        ]
    );

    $server->exec(
        "CREATE DATABASE IF NOT EXISTS `{$database}` "
        . "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
    );
    $server->exec("USE `{$database}`");

    $server->exec(
        "CREATE TABLE IF NOT EXISTS schema_migrations (
            migration VARCHAR(255) PRIMARY KEY,
            applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );

    $migrationDirectory = __DIR__ . "/migrations";
    $files = glob($migrationDirectory . "/*.sql");
    sort($files);

    foreach ($files as $file) {
        $name = basename($file);
        $statement = $server->prepare(
            "SELECT migration FROM schema_migrations WHERE migration = ?"
        );
        $statement->execute([$name]);

        if ($statement->fetchColumn() !== false) {
            echo "Skipping {$name}" . PHP_EOL;
            continue;
        }

        $sql = file_get_contents($file);
        if ($sql === false) {
            throw new RuntimeException("Unable to read migration: {$name}");
        }

        $server->beginTransaction();

        try {
            foreach (array_filter(array_map("trim", explode(";", $sql))) as $query) {
                $server->exec($query);
            }

            $record = $server->prepare(
                "INSERT INTO schema_migrations (migration) VALUES (?)"
            );
            $record->execute([$name]);
            $server->commit();

            echo "Applied {$name}" . PHP_EOL;
        } catch (Throwable $exception) {
            $server->rollBack();
            throw $exception;
        }
    }
} catch (Throwable $exception) {
    fwrite(STDERR, "Migration failed: " . $exception->getMessage() . PHP_EOL);
    exit(1);
}
