<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Quiz;
use App\Models\QuizAttempt;
use Barryvdh\DomPDF\Facade\Pdf;

class StudentResultController extends Controller
{
    public function index(Request $request)
    {
        $query = QuizAttempt::with(['user.application.batch', 'quiz.questions.options', 'quiz.course'])
            ->whereNotNull('completed_at');

        // Basic search by student name, student ID, or quiz title
        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->whereHas('user', function ($q) use ($search) {
                    $q->where('name', 'like', '%' . $search . '%')
                      ->orWhere('student_id', 'like', '%' . $search . '%');
                });
            });
        }

        if ($examTitle = $request->input('exam_title')) {
            if ($examTitle !== 'all') {
                $query->whereHas('quiz', function ($q) use ($examTitle) {
                    $q->where('id', $examTitle);
                });
            }
        }

        if ($statusFilter = $request->input('status_filter')) {
            $query->join('quizzes', 'quiz_attempts.quiz_id', '=', 'quizzes.id')
                  ->where(function ($q) use ($statusFilter) {
                if ($statusFilter === 'passed') {
                    $q->whereRaw('quiz_attempts.score >= quizzes.passing_score');
                } elseif ($statusFilter === 'failed') {
                    $q->whereRaw('quiz_attempts.score < quizzes.passing_score');
                }
            });
        }

        if ($studentIdStart = $request->input('student_id_start')) {
            $query->whereHas('user', function ($q) use ($studentIdStart) {
                $q->where('student_id', '>=', $studentIdStart);
            });
        }

        if ($studentIdEnd = $request->input('student_id_end')) {
            $query->whereHas('user', function ($q) use ($studentIdEnd) {
                $q->where('student_id', '<=', $studentIdEnd);
            });
        }

        $sortField = $request->input('sort', 'quiz_attempts.created_at');
        $sortDirection = $request->input('direction', 'desc');

        $quizAttempts = $query->orderBy($sortField, $sortDirection)->paginate(10);

        return Inertia::render('Dashboard/StudentResults/Index', [
            'quizAttempts' => $quizAttempts,
            'filters' => $request->only(['search', 'exam_title', 'status_filter', 'student_id_start', 'student_id_end', 'sort', 'direction', 'page']),
            'examTitles' => Quiz::all(),
        ]);
    }

    public function exportPdf(Request $request)
    {
        $query = QuizAttempt::with(['user.application.batch', 'quiz.questions.options', 'quiz.course'])
            ->whereNotNull('completed_at');

        // Apply filters from the request
        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->whereHas('user', function ($q) use ($search) {
                    $q->where('name', 'like', '%' . $search . '%')
                      ->orWhere('student_id', 'like', '%' . $search . '%');
                });
            });
        }

        if ($examTitle = $request->input('exam_title')) {
            if ($examTitle !== 'all') {
                $query->whereHas('quiz', function ($q) use ($examTitle) {
                    $q->where('id', $examTitle);
                });
            }
        }

        if ($statusFilter = $request->input('status_filter')) {
            $query->join('quizzes', 'quiz_attempts.quiz_id', '=', 'quizzes.id')
                  ->where(function ($q) use ($statusFilter) {
                if ($statusFilter === 'passed') {
                    $q->whereRaw('quiz_attempts.score >= quizzes.passing_score');
                } elseif ($statusFilter === 'failed') {
                    $q->whereRaw('quiz_attempts.score < quizzes.passing_score');
                }
            });
        }

        if ($studentIdStart = $request->input('student_id_start')) {
            $query->whereHas('user', function ($q) use ($studentIdStart) {
                $q->where('student_id', '>=', $studentIdStart);
            });
        }

        if ($studentIdEnd = $request->input('student_id_end')) {
            $query->whereHas('user', function ($q) use ($studentIdEnd) {
                $q->where('student_id', '<=', $studentIdEnd);
            });
        }

        $sortField = $request->input('sort', 'quiz_attempts.created_at');
        $sortDirection = $request->input('direction', 'desc');

        $quizAttempts = $query->orderBy($sortField, $sortDirection)->get();

        $pdf = Pdf::loadView('exports.student_results_pdf', compact('quizAttempts', 'request'));
        return $pdf->download('student_results.pdf');
    }

    public function destroy(QuizAttempt $attempt)
    {
        $attempt->delete();

        return redirect()->route('dashboard.student-results.index')->with('success', 'Result deleted successfully.');
    }
}
