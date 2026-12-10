<?php

namespace App\Controllers;

use App\Http\JsonResponse;
use App\Http\Request;
use App\Models\User;
use App\Services\SessionService;
use Throwable;

final class ProfileController
{
    public function show(Request $request): never
    {
        $userId = (new SessionService())->userId($request->bearerToken());
        if ($userId === null) {
            JsonResponse::error("Authentication required.", 401);
        }

        try {
            $user = User::findById($userId);
            if ($user === null) {
                JsonResponse::error("User not found.", 404);
            }

            JsonResponse::success([
                "id" => (int) $user["id"],
                "full_name" => $user["full_name"],
                "email" => $user["email"],
                "profile_image" => $user["profile_image"],
                "created_at" => $user["created_at"],
            ], "Profile retrieved successfully.");
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error("Unable to load profile.", 500);
        }
    }

    public function update(Request $request): never
    {
        $userId = (new SessionService())->userId($request->bearerToken());
        if ($userId === null) {
            JsonResponse::error("Authentication required.", 401);
        }

        $fullName = trim((string) ($request->json()["full_name"] ?? ""));
        if ($fullName === "") {
            JsonResponse::error("Full name is required.", 422);
        }

        try {
            $user = User::updateProfile($userId, $fullName);
            JsonResponse::success([
                "id" => (int) $user["id"],
                "full_name" => $user["full_name"],
                "email" => $user["email"],
                "profile_image" => $user["profile_image"],
                "created_at" => $user["created_at"],
            ], "Profile updated successfully.");
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error("Unable to update profile.", 500);
        }
    }
}
