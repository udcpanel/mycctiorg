<?php

// app/Http/Controllers/Api/ReferrerLookupController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class ReferrerLookupController extends Controller
{
    public function __invoke(string $student_id): JsonResponse
    {
        $user = User::where('student_id', $student_id)->first();

        if (!$user) {
            return response()->json(['message' => 'Not Found'], 404);
        }

        return response()->json([
            'name'    => $user->name,
            'contact' => $user->mobile_number,
        ]);
    }
}
