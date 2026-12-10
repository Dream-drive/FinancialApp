<?php

declare(strict_types=1);

use App\Http\Request;

require_once dirname(__DIR__) . "/vendor/autoload.php";

$appConfig = require dirname(__DIR__) . "/config/app.php";
$cors = $appConfig["cors"];
date_default_timezone_set($appConfig["timezone"]);

header("Access-Control-Allow-Origin: " . $cors["allow_origin"]);
header("Access-Control-Allow-Headers: " . $cors["allow_headers"]);
header("Access-Control-Allow-Methods: " . $cors["allow_methods"]);

$request = new Request();

if ($request->method() === "OPTIONS") {
    http_response_code(204);
    exit;
}

$router = require dirname(__DIR__) . "/routes/api.php";
$router->dispatch($request->method(), $request->uri());
