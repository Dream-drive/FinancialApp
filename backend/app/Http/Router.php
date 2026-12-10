<?php

namespace App\Http;

use Closure;

final class Router
{
    /** @var array<string, array<string, callable>> */
    private array $routes = [];

    public function get(string $path, callable $handler): void
    {
        $this->add("GET", $path, $handler);
    }

    public function post(string $path, callable $handler): void
    {
        $this->add("POST", $path, $handler);
    }

    public function patch(string $path, callable $handler): void
    {
        $this->add("PATCH", $path, $handler);
    }

    public function delete(string $path, callable $handler): void
    {
        $this->add("DELETE", $path, $handler);
    }

    private function add(string $method, string $path, callable $handler): void
    {
        $this->routes[$method][$this->normalize($path)] = $handler;
    }

    public function dispatch(string $method, string $uri): never
    {
        $path = $this->normalize(
            parse_url($uri, PHP_URL_PATH) ?: "/"
        );

        $handler = $this->routes[$method][$path] ?? null;

        if ($handler === null) {
            JsonResponse::error("Route not found.", 404);
        }

        $handler();
    }

    private function normalize(string $path): string
    {
        $path = "/" . trim($path, "/");
        return $path === "/" ? "/" : rtrim($path, "/");
    }
}
