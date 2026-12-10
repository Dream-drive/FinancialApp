<?php

declare(strict_types=1);

$config = require dirname(__DIR__) . "/config/database.php";
$host = $config["host"];
$database = $config["database"];
$username = $config["username"];
$password = $config["password"];

function splitSqlStatements(string $sql): array
{
    $statements = [];
    $statement = "";
    $quote = null;
    $escaped = false;
    $length = strlen($sql);

    for ($index = 0; $index < $length; $index++) {
        $character = $sql[$index];

        if ($quote !== null) {
            $statement .= $character;

            if ($escaped) {
                $escaped = false;
            } elseif ($character === "\\") {
                $escaped = true;
            } elseif ($character === $quote) {
                if ($index + 1 < $length && $sql[$index + 1] === $quote) {
                    $statement .= $sql[++$index];
                } else {
                    $quote = null;
                }
            }

            continue;
        }

        if ($character === "'" || $character === '"' || $character === "`") {
            $quote = $character;
            $statement .= $character;
        } elseif ($character === ";") {
            $statement = trim($statement);
            if ($statement !== "") {
                $statements[] = $statement;
            }
            $statement = "";
        } else {
            $statement .= $character;
        }
    }

    $statement = trim($statement);
    if ($statement !== "") {
        $statements[] = $statement;
    }

    return $statements;
}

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
            foreach (splitSqlStatements($sql) as $query) {
                $server->exec($query);
            }

            $record = $server->prepare(
                "INSERT INTO schema_migrations (migration) VALUES (?)"
            );
            $record->execute([$name]);
            if ($server->inTransaction()) {
                $server->commit();
            }

            echo "Applied {$name}" . PHP_EOL;
        } catch (Throwable $exception) {
            if ($server->inTransaction()) {
                $server->rollBack();
            }
            throw $exception;
        }
    }
} catch (Throwable $exception) {
    fwrite(STDERR, "Migration failed: " . $exception->getMessage() . PHP_EOL);
    exit(1);
}
