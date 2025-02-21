<?php namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnsureUserIsAdmin
{
    public function handle(Request $request, Closure $next)
    {
        // Verifica si el usuario está autenticado y tiene el rol "admin"
        if (!auth()->check() || !auth()->user()->hasRole('admin')) {
            return response()->json(['message' => 'No tienes permisos para acceder a esta ruta.'], 403);
        }

        return $next($request);
    }
}