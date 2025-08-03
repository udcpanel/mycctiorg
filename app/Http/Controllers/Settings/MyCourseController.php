<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Application;
use Illuminate\Support\Facades\Auth;

class MyCourseController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $application = null;

        if ($user->student_id) {
            $application = Application::with('course')->where('student_id', $user->student_id)->first();
        }

        return Inertia::render('settings/my-course', [
            'application' => $application,
        ]);
    }
}