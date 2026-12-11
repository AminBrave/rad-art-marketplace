<?php

declare(strict_types=1);

use App\Http\Middleware\EnsureUserHasRole;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Throwable;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'role' => EnsureUserHasRole::class,
        ]);

        // Trust only loopback proxies (used by the local Caddy profile), never arbitrary clients.
        $middleware->trustProxies(at: ['127.0.0.1', '::1']);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (ValidationException $exception, Request $request) {
            if (! $request->is('api/*')) {
                return null;
            }

            return response()->json([
                'message' => 'errors.validation',
                'errors' => collect($exception->errors())
                    ->map(fn (array $messages): array => array_map(
                        fn (mixed $message): string => is_string($message)
                            && preg_match('/^[a-z][a-zA-Z0-9]*(?:[._-][a-zA-Z0-9]+)+$/', $message)
                                ? $message
                                : 'validation.invalid',
                        $messages,
                    ))
                    ->all(),
            ], 422);
        });

        $exceptions->render(function (Throwable $exception, Request $request) {
            if (! $request->is('api/*')) {
                return null;
            }

            $status = match (true) {
                $exception instanceof AuthenticationException => 401,
                $exception instanceof AuthorizationException => 403,
                $exception instanceof ModelNotFoundException,
                $exception instanceof NotFoundHttpException => 404,
                $exception instanceof HttpExceptionInterface => $exception->getStatusCode(),
                default => 500,
            };

            $exceptionMessage = $exception->getMessage();
            $message = is_string($exceptionMessage)
                && preg_match('/^[a-z][a-zA-Z0-9]*(?:[._-][a-zA-Z0-9]+)+$/', $exceptionMessage)
                    ? $exceptionMessage
                    : match ($status) {
                401 => 'errors.unauthorized',
                403 => 'errors.forbidden',
                404 => 'errors.notFound',
                422 => 'errors.validation',
                429 => 'errors.rateLimited',
                default => $status >= 500 ? 'errors.server' : 'errors.request',
            };

            return response()->json(['message' => $message], $status);
        });
    })->create();
