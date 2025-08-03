<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\CourseList;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index()
    {
        return Inertia::render('web/Courses', [
            'courses' => CourseList::all(),
        ]);
    }

    public function show(CourseList $course)
    {
        return Inertia::render('web/CourseDetails', [
            'course' => $course,
        ]);
    }
}
