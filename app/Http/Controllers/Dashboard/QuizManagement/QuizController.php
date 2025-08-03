<?php 
// app/Http/Controllers/Dashboard/QuizManagement/QuizController.php
namespace App\Http\Controllers\Dashboard\QuizManagement;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\QuizAttempt;
use Illuminate\Http\Request;
use Inertia\Inertia;

class QuizController extends Controller
{
    public function index(Request $request)
    {
        $application = $request->user()->application()->with('course')->first();
        
        if (!$application) {
            return redirect()->route('settings.my-course')->with('error', 'No active course application found');
        }

        \Illuminate\Support\Facades\Log::info('Application Course ID: ' . $application->course_id);

        $allQuizzesForCourse = Quiz::withCount('questions')
            ->where('course_id', $application->course_id)
            ->get();

        \Illuminate\Support\Facades\Log::info('Total quizzes for course (before published filter): ' . $allQuizzesForCourse->count());

        $quizzes = $allQuizzesForCourse->where('is_published', true)->values()->all();

        return \Inertia\Inertia::render('Dashboard/Settings/MyExam/Index', [
            'application' => $application,
            'quizzes' => $quizzes,
            'attempts' => QuizAttempt::where('user_id', $request->user()->id)
                ->with('quiz')
                ->latest()
                ->get()
        ]);
    }
}