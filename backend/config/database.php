<?php

declare(strict_types=1);

return [
    "host" => getenv("DB_HOST") ?: "localhost",
    "database" => getenv("DB_NAME") ?: "financial_edutainment",
    "username" => getenv("DB_USER") ?: "root",
    "password" => getenv("DB_PASSWORD") ?: "",
];
