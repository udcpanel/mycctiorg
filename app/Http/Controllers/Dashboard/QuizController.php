<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\CourseList;
use App\Models\Quiz;
use Illuminate\Http\Request;
use Inertia\Inertia;

class QuizController extends Controller
{
    public function index()
    {
        $quizzes = Quiz::with('course')->latest()->get();
        return Inertia::render('Dashboard/Quizzes/Index', [
            'quizzes' => $quizzes,
        ]);
    }

    public function create()
    {
        $courses = CourseList::all();
        return Inertia::render('Dashboard/Quizzes/Create', [
            'courses' => $courses,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'course_id' => 'required|exists:courses_list,course_id',
            'time_limit' => 'integer|min:0',
            'passing_score' => 'nullable|integer|min:0|max:100',
            'is_published' => 'required|boolean',
        ]);

        Quiz::create($request->all());

        return redirect()->route('dashboard.quizzes.index')->with('success', 'Quiz created successfully.');
    }

    public function edit(Quiz $quiz)
    {
        $courses = CourseList::all();
        return Inertia::render('Dashboard/Quizzes/Edit', [
            'quiz' => $quiz,
            'courses' => $courses,
        ]);
    }

    public function update(Request $request, Quiz $quiz)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'course_id' => 'required|exists:courses_list,course_id',
            'time_limit' => 'integer|min:0',
            'passing_score' => 'nullable|integer|min:0|max:100',
            'is_published' => 'required|boolean',
        ]);

        $quiz->update($request->all());

        return redirect()->route('dashboard.quizzes.index')->with('success', 'Quiz updated successfully.');
    }

    public function destroy(Quiz $quiz)
    {
        $quiz->delete();

        return redirect()->route('dashboard.quizzes.index')->with('success', 'Quiz deleted successfully.');
    }
}
