<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\Option;
use Inertia\Inertia;

class QuestionController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->input('per_page', 10);
        $search = $request->input('search');
        $quizId = $request->input('quiz_id');

        $questions = Question::with('options')
            ->when($search, function ($query, $search) {
                $query->where('question_text', 'like', '%' . $search . '%');
            })
            ->when($quizId, function ($query, $quizId) {
                $query->where('quiz_id', $quizId);
            })
            ->paginate($perPage)->withQueryString();

        $quizzes = Quiz::all();

        return Inertia::render('Dashboard/Questions/Index', [
            'questions' => $questions,
            'quizzes' => $quizzes,
            'filters' => [
                'search' => $search,
                'quiz_id' => $quizId,
                'per_page' => $perPage,
            ],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'quiz_id' => 'required|exists:quizzes,id',
            'question_text' => 'required|string',
            'question_type' => 'required|in:multiple_choice,true_false,essay',
            'points' => 'required|integer|min:1',
            'options' => 'array',
            'options.*.option_text' => 'required_if:question_type,multiple_choice,true_false|string',
            'options.*.is_correct' => 'boolean',
        ]);

        $question = Question::create($validated);

        if (in_array($validated['question_type'], ['multiple_choice', 'true_false']) && isset($validated['options'])) {
            foreach ($validated['options'] as $optionData) {
                \Illuminate\Support\Facades\Log::info('Option data before create:', $optionData);
                $question->options()->create($optionData);
            }
        }

        return redirect()->route('dashboard.questions.index')->with('success', 'Question created successfully.');
    }

    public function destroy(Question $question)
    {
        $question->options()->delete();
        $question->delete();

        return redirect()->route('dashboard.questions.index')->with('success', 'Question deleted successfully.');
    }

    public function update(Request $request, Question $question)
    {
        $validated = $request->validate([
            'quiz_id' => 'required|exists:quizzes,id',
            'question_text' => 'required|string',
            'question_type' => 'required|in:multiple_choice,true_false,essay',
            'points' => 'required|integer|min:1',
            'options' => 'array',
            'options.*.id' => 'nullable|integer',
            'options.*.option_text' => 'required_if:question_type,multiple_choice,true_false|string',
            'options.*.is_correct' => 'boolean',
        ]);

        $question->update($validated);

        if (in_array($validated['question_type'], ['multiple_choice', 'true_false']) && isset($validated['options'])) {
            $existingOptionIds = $question->options->pluck('id')->all();
            $newOptionIds = [];

            foreach ($validated['options'] as $optionData) {
                if (isset($optionData['id'])) {
                    // Update existing option
                    $option = Option::find($optionData['id']);
                    if ($option) {
                        \Illuminate\Support\Facades\Log::info('Option data before update:', $optionData);
                        $option->update($optionData);
                    }
                    $newOptionIds[] = $optionData['id'];
                } else {
                    // Create new option
                    \Illuminate\Support\Facades\Log::info('Option data before create (update context):', $optionData);
                    $newOption = $question->options()->create($optionData);
                    $newOptionIds[] = $newOption->id;
                }
            }

            // Delete options that were removed
            $optionsToDelete = array_diff($existingOptionIds, $newOptionIds);
            if (!empty($optionsToDelete)) {
                Option::destroy($optionsToDelete);
            }
        }

        return redirect()->route('dashboard.questions.index')->with('success', 'Question updated successfully.');
    }
}