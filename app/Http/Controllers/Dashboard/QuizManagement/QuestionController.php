<?php

namespace App\Http\Controllers\Dashboard\QuizManagement;

use App\Http\Controllers\Controller;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class QuestionController extends Controller
{
    /**
     * Display a listing of questions for a quiz.
     */
    public function index(Quiz $quiz): Response
    {
        $questions = $quiz->questions()
            ->with(['options' => function ($query) {
                $query->orderBy('created_at');
            }])
            ->orderBy('created_at')
            ->get();

        return Inertia::render('Dashboard/Settings/MyExam/Questions/Index', [
            'quiz' => $quiz->only(['id', 'title', 'description']),
            'questions' => $questions,
        ]);
    }

    /**
     * Show the form for creating a new question.
     */
    public function create(Quiz $quiz): Response
    {
        return Inertia::render('Dashboard/Settings/MyExam/Questions/Create', [
            'quiz' => $quiz->only(['id', 'title']),
            'questionTypes' => [
                'multiple_choice',
                'true_false',
                'short_answer'
            ]
        ]);
    }

    /**
     * Store a newly created question.
     */
    public function store(Request $request, Quiz $quiz): RedirectResponse
    {
        $validated = $request->validate([
            'question_text' => 'required|string|max:1000',
            'question_type' => 'required|in:multiple_choice,true_false,short_answer',
            'points' => 'required|integer|min:1',
            'options' => 'required_if:question_type,multiple_choice|array',
            'options.*.text' => 'required_if:question_type,multiple_choice|string|max:255',
            'options.*.is_correct' => 'required_if:question_type,multiple_choice|boolean',
            'correct_answer' => 'required_if:question_type,true_false|boolean',
        ]);

        $question = $quiz->questions()->create([
            'question_text' => $validated['question_text'],
            'question_type' => $validated['question_type'],
            'points' => $validated['points'],
        ]);

        if ($validated['question_type'] === 'multiple_choice') {
            foreach ($validated['options'] as $option) {
                $question->options()->create([
                    'option_text' => $option['text'],
                    'is_correct' => $option['is_correct'],
                ]);
            }
        } elseif ($validated['question_type'] === 'true_false') {
            $question->options()->createMany([
                ['option_text' => 'True', 'is_correct' => $validated['correct_answer']],
                ['option_text' => 'False', 'is_correct' => !$validated['correct_answer']],
            ]);
        }

        return redirect()
            ->route('settings.my-exam.questions.index', $quiz->id)
            ->with('success', 'Question created successfully');
    }

    /**
     * Show the form for editing a question.
     */
    public function edit(Quiz $quiz, Question $question): Response
    {
        $question->load('options');

        return Inertia::render('Dashboard/Settings/MyExam/Questions/Edit', [
            'quiz' => $quiz->only(['id', 'title']),
            'question' => $question,
            'questionTypes' => [
                'multiple_choice',
                'true_false',
                'short_answer'
            ]
        ]);
    }

    /**
     * Update the specified question.
     */
    public function update(Request $request, Quiz $quiz, Question $question): RedirectResponse
    {
        $validated = $request->validate([
            'question_text' => 'required|string|max:1000',
            'question_type' => 'required|in:multiple_choice,true_false,short_answer',
            'points' => 'required|integer|min:1',
            'options' => 'required_if:question_type,multiple_choice|array',
            'options.*.id' => 'nullable|integer|exists:options,id',
            'options.*.text' => 'required_if:question_type,multiple_choice|string|max:255',
            'options.*.is_correct' => 'required_if:question_type,multiple_choice|boolean',
            'correct_answer' => 'required_if:question_type,true_false|boolean',
        ]);

        $question->update([
            'question_text' => $validated['question_text'],
            'question_type' => $validated['question_type'],
            'points' => $validated['points'],
        ]);

        if ($validated['question_type'] === 'multiple_choice') {
            $existingOptionIds = [];
            
            foreach ($validated['options'] as $optionData) {
                if (isset($optionData['id'])) {
                    $option = $question->options()->find($optionData['id']);
                    $option->update([
                        'option_text' => $optionData['text'],
                        'is_correct' => $optionData['is_correct'],
                    ]);
                    $existingOptionIds[] = $option->id;
                } else {
                    $newOption = $question->options()->create([
                        'option_text' => $optionData['text'],
                        'is_correct' => $optionData['is_correct'],
                    ]);
                    $existingOptionIds[] = $newOption->id;
                }
            }
            
            $question->options()->whereNotIn('id', $existingOptionIds)->delete();
        } elseif ($validated['question_type'] === 'true_false') {
            $question->options()->delete();
            $question->options()->createMany([
                ['option_text' => 'True', 'is_correct' => $validated['correct_answer']],
                ['option_text' => 'False', 'is_correct' => !$validated['correct_answer']],
            ]);
        } else {
            $question->options()->delete();
        }

        return redirect()
            ->route('settings.my-exam.questions.index', $quiz->id)
            ->with('success', 'Question updated successfully');
    }

    /**
     * Remove the specified question.
     */
    public function destroy(Quiz $quiz, Question $question): RedirectResponse
    {
        $question->options()->delete();
        $question->delete();

        return redirect()
            ->route('settings.my-exam.questions.index', $quiz->id)
            ->with('success', 'Question deleted successfully');
    }
}