<?php

use App\Http\Controllers\Api\ReferrerLookupController;

Route::get('/referrer/{student_id}', App\Http\Controllers\Api\ReferrerLookupController::class);