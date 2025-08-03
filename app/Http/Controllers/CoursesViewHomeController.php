<?php

namespace App\Http\Controllers;

use App\Models\CourseList;
use Illuminate\Http\Request;

class CoursesViewHomeController extends Controller
{
    public function index()
    {
        $courses = CourseList::all();
        return response()->json($courses);
    }
}
