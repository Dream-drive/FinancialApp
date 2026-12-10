<?php

namespace App\Controllers;

use App\Http\JsonResponse;
use App\Http\Request;
use App\Services\AuthService;
use InvalidArgumentException;
use Throwable;

final class AuthController
{
    public function register(Request $request): never
    {
        $body = $request->json();

        try {
            $result = (new AuthService())->register(
                trim((string) ($body["full_name"] ?? "")),
                trim((string) ($body["email"] ?? "")),
                (string) ($body["password"] ?? "")
            );

            JsonResponse::success(
                $result,
                "Account created successfully.",
                201
            );
        } catch (InvalidArgumentException $exception) {
            JsonResponse::error(
                $exception->getMessage(),
                (int) $exception->getCode()
            );
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error(
                "Unable to create account. Please try again.",
                500
            );
        }
    }

    public function login(Request $request): never
    {
        $body = $request->json();

        try {
            $result = (new AuthService())->login(
                trim((string) ($body["email"] ?? "")),
                (string) ($body["password"] ?? "")
            );

            JsonResponse::success($result, "Login successful.");
        } catch (InvalidArgumentException $exception) {
            JsonResponse::error(
                $exception->getMessage(),
                (int) $exception->getCode()
            );
        } catch (Throwable $exception) {
            error_log($exception->getMessage());
            JsonResponse::error("Unable to log in. Please try again.", 500);
        }
    }

    public function logout(Request $request): never
    {
        (new AuthService())->logout($request->bearerToken());
        JsonResponse::success([], "Logout successful.");
    }
}
