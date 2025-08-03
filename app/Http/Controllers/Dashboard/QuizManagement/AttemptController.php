<?php 
// app/Http/Controllers/Dashboard/QuizManagement/AttemptController.php
namespace App\Http\Controllers\Dashboard\QuizManagement;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\QuizAttempt;
use Illuminate\Http\Request;

class AttemptController extends Controller
{
    public function show(Quiz $quiz, Request $request)
    {
        $user = $request->user();

        // First, check if there's a completed attempt for this user and quiz
        $completedAttempt = QuizAttempt::where('user_id', $user->id)
            ->where('quiz_id', $quiz->id)
            ->whereNotNull('completed_at')
            ->latest('completed_at')
            ->first();

        if ($completedAttempt) {
            \Illuminate\Support\Facades\Log::info('DEBUG: Found completed attempt. Redirecting to results. Attempt ID: ' . $completedAttempt->id);
            return redirect()->route('settings.my-exam.results', $completedAttempt);
        }

        // If no completed attempt, proceed with finding/creating an incomplete one
        $attempt = QuizAttempt::where('user_id', $user->id)
            ->where('quiz_id', $quiz->id)
            ->whereNull('completed_at')
            ->latest('started_at') // Get the most recent incomplete attempt
            ->first();

        $timeRemaining = null;

        if ($attempt) {
            // Calculate time remaining for the existing attempt
            if ($quiz->time_limit && $quiz->time_limit > 0) {
                $endTime = $attempt->started_at->addMinutes($quiz->time_limit);
                $calculatedTimeRemaining = $endTime->diffInSeconds(now(), false);
                $timeRemaining = max(0, $calculatedTimeRemaining);
            }

            // If the existing attempt has expired, mark it as completed and create a new one
            if ($timeRemaining !== null && $timeRemaining <= 0) {
                $attempt->update([
                    'completed_at' => now(),
                    'score' => 0, // Mark as 0 if time runs out
                ]);
                \Illuminate\Support\Facades\Log::info('DEBUG: Existing incomplete attempt expired. Creating new attempt.');
                $attempt = null; // Force creation of a new attempt
            }
        }

        // If no active, unexpired attempt was found, create a new one
        if (!$attempt) {
            $attempt = QuizAttempt::create([
                'user_id' => $user->id,
                'quiz_id' => $quiz->id,
                'started_at' => now(),
            ]);
            \Illuminate\Support\Facades\Log::info('DEBUG: Created new attempt. Attempt ID: ' . $attempt->id);

            // For a brand new attempt, timeRemaining is the full time limit
            if ($quiz->time_limit && $quiz->time_limit > 0) {
                $timeRemaining = $quiz->time_limit * 60;
            } else {
                $timeRemaining = null; // No time limit set for quiz
            }
        } else {
            // If an existing, unexpired attempt was found, ensure timeRemaining is calculated
            // This block is only reached if $attempt was not null and not expired
            if ($quiz->time_limit && $quiz->time_limit > 0 && $attempt->started_at) {
                $endTime = $attempt->started_at->addMinutes($quiz->time_limit);
                $calculatedTimeRemaining = $endTime->diffInSeconds(now(), false);
                $timeRemaining = max(0, $calculatedTimeRemaining);
            }
        }

        \Illuminate\Support\Facades\Log::info('DEBUG: Displaying quiz - Quiz ID: ' . $quiz->id . ', Attempt ID: ' . $attempt->id);
        \Illuminate\Support\Facades\Log::info('DEBUG: Quiz Time Limit: ' . ($quiz->time_limit ?? 'N/A'));
        \Illuminate\Support\Facades\Log::info('DEBUG: Attempt Started At: ' . $attempt->started_at->toDateTimeString());
        \Illuminate\Support\Facades\Log::info('DEBUG: Current Time: ' . now()->toDateTimeString());
        \Illuminate\Support\Facades\Log::info('DEBUG: Calculated Time Remaining: ' . ($timeRemaining ?? 'N/A') . ' (after max(0, ...))');

        $quiz->load(['questions' => function ($query) {
            $query->with('options')->inRandomOrder();
        }]);

        return \Inertia\Inertia::render('Dashboard/Settings/MyExam/Show', [
            'quiz' => $quiz,
            'attempt' => $attempt,
            'timeRemaining' => $timeRemaining,
        ]);
    }

    public function submit(Quiz $quiz, Request $request)
    {
        \Illuminate\Support\Facades\Log::info('DEBUG: Rendering Show.tsx with timeRemaining: ' . ($timeRemaining ?? 'N/A'));
        $attempt = QuizAttempt::where('user_id', $request->user()->id)
            ->where('quiz_id', $quiz->id)
            ->whereNull('completed_at')
            ->firstOrFail();

        $validated = $request->validate([
            'answers' => 'required|array',
            'answers.*.question_id' => 'required|exists:questions,id',
            'answers.*.answer' => 'required',
        ]);

        $score = $this->calculateScore($quiz, $validated['answers']);

        $attempt->update([
            'completed_at' => now(),
            'score' => $score,
            'answers' => $validated['answers'],
        ]);

        return redirect()->route('settings.my-exam.results', $attempt)->with([
            'score' => $score,
            'total_questions' => $quiz->questions()->count(),
        ]);
    }

    protected function calculateScore(Quiz $quiz, array $answers)
    {
        $questions = $quiz->questions()->with('options')->get();
        $totalScore = 0;

        foreach ($questions as $question) {
            $userAnswer = collect($answers)->firstWhere('question_id', $question->id);

            if ($userAnswer && $this->isAnswerCorrect($question, $userAnswer['answer'])) {
                $totalScore += $question->points;
            }
        }

        return round(($totalScore / $questions->sum('points')) * 100);
    }

    protected function isAnswerCorrect($question, $userAnswer)
    {
        if ($question->question_type === 'multiple_choice') {
            return $question->options
                ->where('is_correct', true)
                ->pluck('option_text')
                ->contains($userAnswer);
        }

        return false;
    }

    public function results(QuizAttempt $attempt)
    {
        $attempt->load('quiz.questions.options');
        $user = auth()->user();
        $application = $user->application()->with('course', 'batch')->first();

        return \Inertia\Inertia::render('Dashboard/Settings/MyExam/Results', [
            'attempt' => $attempt,
            'quiz' => $attempt->quiz,
            'application' => $application,
        ]);
    }
}