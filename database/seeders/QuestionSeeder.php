<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Quiz;
use App\Models\Question;

class QuestionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $quizzes = Quiz::all();

        foreach ($quizzes as $quiz) {
            Question::firstOrCreate(
                ['quiz_id' => $quiz->id, 'question_text' => 'What is the main concept of ' . $quiz->title . '?'],
                ['question_type' => 'multiple_choice']
            );
            Question::firstOrCreate(
                ['quiz_id' => $quiz->id, 'question_text' => 'Which of the following is a key element in ' . $quiz->title . '?'],
                ['question_type' => 'multiple_choice']
            );
        }
    }
}
