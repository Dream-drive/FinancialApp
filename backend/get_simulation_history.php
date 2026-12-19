<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "db.php";

function respond($success, $message, $data = null, $status = 200) {
    http_response_code($status);

    echo json_encode([
        "success" => $success,
        "message" => $message,
        "data" => $data
    ]);

    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    respond(false, "GET method required.", null, 405);
}

$userId = filter_input(INPUT_GET, "user_id", FILTER_VALIDATE_INT);
$lessonId = filter_input(INPUT_GET, "lesson_id", FILTER_VALIDATE_INT);

if (!$userId || !$lessonId || $userId <= 0 || $lessonId <= 0) {
    respond(false, "Valid user and lesson IDs are required.", null, 400);
}

try {

    $query = $pdo->prepare(
        "SELECT
            id,
            attempt_number,
            monthly_income,
            planned_expenses,
            planned_savings,
            total_allocated,
            remaining_balance,
            savings_percentage,
            categories,
            created_at
         FROM user_simulation_attempts
         WHERE user_id = ? AND lesson_id = ?
         ORDER BY attempt_number DESC"
    );

    $query->execute([$userId, $lessonId]);

    $attempts = $query->fetchAll(PDO::FETCH_ASSOC);

    foreach ($attempts as &$attempt) {
        $attempt["id"] = (int)$attempt["id"];
        $attempt["attempt_number"] = (int)$attempt["attempt_number"];

        $attempt["monthly_income"] = (float)$attempt["monthly_income"];
        $attempt["planned_expenses"] = (float)$attempt["planned_expenses"];
        $attempt["planned_savings"] = (float)$attempt["planned_savings"];
        $attempt["total_allocated"] = (float)$attempt["total_allocated"];
        $attempt["remaining_balance"] = (float)$attempt["remaining_balance"];
        $attempt["savings_percentage"] = (float)$attempt["savings_percentage"];

        $attempt["categories"] = json_decode(
            $attempt["categories"],
            true
        ) ?? [];
    }

    unset($attempt);

    respond(true, "Simulation history retrieved successfully.", [
        "total_attempts" => count($attempts),
        "attempts" => $attempts
    ]);

} catch (Throwable $error) {

    error_log("Simulation history error: " . $error->getMessage());

    respond(
        false,
        "Could not retrieve simulation history.",
        null,
        500
    );
}