<?php

namespace App\Middleware;

use App\Http\Request;
use App\Services\SessionService;

final class AuthMiddleware
{
    public function userId(Request $request): ?int
    {
        return (new SessionService())->userId($request->bearerToken());
    }
}
