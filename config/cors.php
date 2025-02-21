<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure your settings for cross-origin resource sharing
    | or "CORS". This determines what cross-origin operations may execute
    | in web browsers. You are free to adjust these settings as needed.
    |
    | To learn more: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'], // Rutas a las que se aplicará CORS

    'allowed_methods' => ['*'], // Métodos HTTP permitidos (GET, POST, etc.)

    'allowed_origins' => ['*'], // Orígenes permitidos (puedes usar '*' para permitir todos)

    'allowed_origins_patterns' => [], // Patrones de orígenes permitidos (expresiones regulares)

    'allowed_headers' => ['*'], // Encabezados permitidos

    'exposed_headers' => [], // Encabezados expuestos en la respuesta

    'max_age' => 0, // Tiempo máximo de caché para las respuestas CORS (en segundos)

    'supports_credentials' => false, // Permitir credenciales (cookies, encabezados de autenticación, etc.)
];