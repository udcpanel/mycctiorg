<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Question;
use App\Models\Option;

class OptionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $questions = Question::all();

        foreach ($questions as $question) {
            Option::firstOrCreate(['question_id' => $question->id, 'option_text' => 'Correct Answer for ' . $question->question_text, 'is_correct' => true]);
            Option::firstOrCreate(['question_id' => $question->id, 'option_text' => 'Incorrect Answer 1 for ' . $question->question_text, 'is_correct' => false]);
            Option::firstOrCreate(['question_id' => $question->id, 'option_text' => 'Incorrect Answer 2 for ' . $question->question_text, 'is_correct' => false]);
        }
    }
}
