<?php

declare(strict_types=1);

return [
    "name" => "Financial Edutainment API",
    "timezone" => "Africa/Accra",
    "cors" => [
        "allow_origin" => getenv("CORS_ALLOW_ORIGIN") ?: "*",
        "allow_headers" => "Authorization, Content-Type, Accept",
        "allow_methods" => "GET, POST, PATCH, DELETE, OPTIONS",
    ],
];
