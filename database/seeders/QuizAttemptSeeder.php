<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Quiz;
use App\Models\User;
use App\Models\QuizAttempt;

class QuizAttemptSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $user = User::first(); // Get the first user, or create one if none exists
        if (!$user) {
            $user = User::factory()->create();
        }

        $quiz = Quiz::where('title', 'Digital Marketing Fundamentals Quiz')->first();

        if ($user && $quiz) {
            QuizAttempt::firstOrCreate(
                ['user_id' => $user->id, 'quiz_id' => $quiz->id],
                [
                    'score' => 85,
                    'completed_at' => now(),
                ]
            );
        }
    }
}
