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

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    // The env list is *merged* with the known origins instead of replacing them, so setting
    // FRONTEND_ORIGINS in production never silently breaks local development.
    'allowed_origins' => array_values(array_unique(array_filter(array_map('trim', array_merge(
        [
            'http://localhost:3000', 'http://127.0.0.1:3000',
            'http://localhost:5173', 'http://127.0.0.1:5173',
            'https://nour2005-11.github.io',
        ],
        explode(',', (string) env('FRONTEND_ORIGINS', 'https://shiraa-hack.vercel.app'))
    ))))),

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,   // refresh-token cookie

];
