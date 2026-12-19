<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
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

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    respond(false, "POST method required.", null, 405);
}

$input = json_decode(file_get_contents("php://input"), true);

if (!is_array($input)) {
    respond(false, "Invalid JSON data.", null, 400);
}

$userId = filter_var(
    $input["user_id"] ?? null,
    FILTER_VALIDATE_INT
);

$lessonId = filter_var(
    $input["lesson_id"] ?? null,
    FILTER_VALIDATE_INT
);

$income = $input["monthly_income"] ?? null;
$categories = $input["categories"] ?? null;

if (!$userId || !$lessonId || $userId <= 0 || $lessonId <= 0) {
    respond(false, "Valid user and lesson IDs are required.", null, 400);
}

if (!is_numeric($income) || (float)$income <= 0) {
    respond(false, "Enter a valid monthly income.", null, 400);
}

if (!is_array($categories) || count($categories) === 0) {
    respond(false, "At least one budget category is required.", null, 400);
}

$income = round((float)$income, 2);

$expenses = 0;
$savings = 0;
$cleanCategories = [];

foreach ($categories as $category) {

    if (!is_array($category)) {
        respond(false, "Invalid budget category.", null, 400);
    }

    $label = trim($category["label"] ?? "");
    $amount = $category["amount"] ?? null;
    $kind = $category["kind"] ?? "expense";

    if ($label === "" || strlen($label) > 60) {
        respond(false, "Every category needs a valid name.", null, 400);
    }

    if (!is_numeric($amount) || (float)$amount < 0) {
        respond(false, "Category amounts must be zero or greater.", null, 400);
    }

    if (!in_array($kind, ["expense", "savings"], true)) {
        respond(false, "Invalid category type.", null, 400);
    }

    $amount = round((float)$amount, 2);

    if ($kind === "savings") {
        $savings += $amount;
    } else {
        $expenses += $amount;
    }

    $cleanCategories[] = [
        "label" => $label,
        "amount" => $amount,
        "kind" => $kind
    ];
}

$total = round($expenses + $savings, 2);
$remaining = round($income - $total, 2);

$savingsPercentage = $income > 0
    ? round(($savings / $income) * 100, 2)
    : 0;

try {

    $pdo->beginTransaction();

    // Confirm that the user exists.
    $userCheck = $pdo->prepare(
        "SELECT id FROM users WHERE id = ? FOR UPDATE"
    );

    $userCheck->execute([$userId]);

    if (!$userCheck->fetch()) {
        $pdo->rollBack();
        respond(false, "User account was not found.", null, 404);
    }

    // Confirm that the lesson exists.
    $lessonCheck = $pdo->prepare(
        "SELECT id FROM lessons WHERE id = ? LIMIT 1"
    );

    $lessonCheck->execute([$lessonId]);

    if (!$lessonCheck->fetch()) {
        $pdo->rollBack();
        respond(false, "Lesson was not found.", null, 404);
    }

    // Calculate the next attempt number for this user and lesson.
    $attemptQuery = $pdo->prepare(
        "SELECT COALESCE(MAX(attempt_number), 0) + 1
         FROM user_simulation_attempts
         WHERE user_id = ? AND lesson_id = ?"
    );

    $attemptQuery->execute([$userId, $lessonId]);

    $attemptNumber = (int)$attemptQuery->fetchColumn();

    $categoriesJson = json_encode(
        $cleanCategories,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    );

    if ($categoriesJson === false) {
        throw new Exception("Could not prepare budget information.");
    }

    $save = $pdo->prepare(
        "INSERT INTO user_simulation_attempts (
            user_id,
            lesson_id,
            attempt_number,
            monthly_income,
            planned_expenses,
            planned_savings,
            total_allocated,
            remaining_balance,
            savings_percentage,
            categories
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );

    $save->execute([
        $userId,
        $lessonId,
        $attemptNumber,
        $income,
        $expenses,
        $savings,
        $total,
        $remaining,
        $savingsPercentage,
        $categoriesJson
    ]);

    $attemptId = (int)$pdo->lastInsertId();

    $pdo->commit();

   respond(true, "Your budget has been saved successfully.", [
    "id" => $attemptId,
    "attempt_id" => $attemptId,
    "created_at" => date("Y-m-d H:i:s"),
        "attempt_number" => $attemptNumber,
        "monthly_income" => $income,
        "planned_expenses" => $expenses,
        "planned_savings" => $savings,
        "total_allocated" => $total,
        "remaining_balance" => $remaining,
        "savings_percentage" => $savingsPercentage,
        "categories" => $cleanCategories
    ]);

} catch (Throwable $error) {

    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    error_log("Save simulation error: " . $error->getMessage());

    respond(
        false,
        "The budget could not be saved. Please try again.",
        null,
        500
    );
}