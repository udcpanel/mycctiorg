<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        DB::table('courses_list')->truncate();
        DB::table('applications')->truncate();
        DB::table('quizzes')->truncate();
        DB::table('questions')->truncate();
        DB::table('options')->truncate();
        DB::table('quiz_attempts')->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        $this->call([
            UserSeeder::class,
            BatchesSeeder::class,
            CoursesListSeeder::class,
            ApplicationSeeder::class,
            QuizSeeder::class,
            QuestionSeeder::class,
            OptionSeeder::class,
            QuizAttemptSeeder::class,
        ]);
    }
}
