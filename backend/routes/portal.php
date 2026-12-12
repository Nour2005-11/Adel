<?php

use App\Http\Controllers\PortalController;
use Illuminate\Support\Facades\Route;

/*
| ADL donor portal API — public, no authentication.
|
| This file is deliberately NOT registered in bootstrap/app.php yet: the
| donor portal front end runs on curated demo data until the payment and
| partner-organisation flows are ready. To enable it, add to
| Application::configure()->withRouting(...):
|
|     then: function () {
|         Route::middleware('api')->prefix('api')->group(base_path('routes/portal.php'));
|     }
|
| Rate limits are the first line of defence for an endpoint anyone can call.
*/

Route::prefix('v1/portal')->group(function () {
    Route::middleware('throttle:120,1')->group(function () {
        Route::get('cases', [PortalController::class, 'index']);
        Route::get('cases/{id}', [PortalController::class, 'show']);
    });

    // A pledge writes rows: keep it tight per IP.
    Route::post('pledges', [PortalController::class, 'pledge'])->middleware('throttle:10,1');

    // The code is a shared secret; a low limit makes guessing useless.
    Route::get('tracking/{code}', [PortalController::class, 'track'])
        ->middleware('throttle:20,1')
        ->where('code', '[A-Za-z0-9\-]{4,16}');
});
