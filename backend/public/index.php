<?php

declare(strict_types=1);

use App\Http\Request;

require_once dirname(__DIR__) . "/vendor/autoload.php";

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Authorization, Content-Type, Accept");
header("Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS");

$request = new Request();

if ($request->method() === "OPTIONS") {
    http_response_code(204);
    exit;
}

$router = require dirname(__DIR__) . "/routes/api.php";
$router->dispatch($request->method(), $request->uri());
