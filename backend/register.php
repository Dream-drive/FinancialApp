
<?php

header("Content-Type: application/json");

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "Only POST requests are allowed."
    ]);

    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$fullName = trim($data["full_name"] ?? "");
$email = strtolower(trim($data["email"] ?? ""));
$userPassword = $data["password"] ?? "";

if ($fullName === "" || $email === "" || $userPassword === "") {
    http_response_code(422);

    echo json_encode([
        "success" => false,
        "message" => "All fields are required."
    ]);

    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);

    echo json_encode([
        "success" => false,
        "message" => "Enter a valid email address."
    ]);

    exit;
}

if (strlen($userPassword) < 8 || strlen($userPassword) > 72) {
    http_response_code(422);

    echo json_encode([
        "success" => false,
        "message" => "Password must be between 8 and 72 characters."
    ]);

    exit;
}

try {

    $check = $pdo->prepare(
        "SELECT id FROM users WHERE email = ?"
    );

    $check->execute([$email]);

    if ($check->fetch()) {
        http_response_code(409);

        echo json_encode([
            "success" => false,
            "message" => "Email already registered."
        ]);

        exit;
    }

    $hashedPassword = password_hash(
        $userPassword,
        PASSWORD_DEFAULT
    );

    $stmt = $pdo->prepare(
        "INSERT INTO users (full_name, email, password)
         VALUES (?, ?, ?)"
    );

    $stmt->execute([
        $fullName,
        $email,
        $hashedPassword
    ]);

    http_response_code(201);

    echo json_encode([
        "success" => true,
        "message" => "Account created successfully.",
        "user" => [
            "id" => (int) $pdo->lastInsertId(),
            "full_name" => $fullName,
            "email" => $email
        ]
    ]);

} catch (PDOException $e) {

    error_log($e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Unable to create account. Please try again."
    ]);
}
