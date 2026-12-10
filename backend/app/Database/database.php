<?php

namespace App\Database;

use PDO;
use PDOException;

final class Database
{
    private static ?PDO $connection = null;

    public static function connection(): PDO
    {
        if (self::$connection instanceof PDO) {
            return self::$connection;
        }

        $config = require dirname(__DIR__, 3) . "/config/database.php";
        $host = $config["host"];
        $database = $config["database"];
        $username = $config["username"];
        $password = $config["password"];

        try {
            self::$connection = new PDO(
                "mysql:host={$host};dbname={$database};charset=utf8mb4",
                $username,
                $password,
                [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                ]
            );
        } catch (PDOException $exception) {
            throw new PDOException("Database connection failed.", 0, $exception);
        }

        return self::$connection;
    }
}