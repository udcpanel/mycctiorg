<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Quiz;
use App\Models\CourseList;

class QuizSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $courses = CourseList::all();

        foreach ($courses as $course) {
            Quiz::firstOrCreate(
                ['course_id' => $course->course_id, 'title' => $course->title . ' - Fundamentals Quiz'],
                [
                    'description' => 'Test your knowledge on the fundamentals of ' . $course->title . '.',
                    'time_limit' => 30,
                    'passing_score' => 70,
                    'is_published' => true,
                ]
            );

            Quiz::firstOrCreate(
                ['course_id' => $course->course_id, 'title' => $course->title . ' - Advanced Quiz'],
                [
                    'description' => 'Assess your advanced understanding of ' . $course->title . '.',
                    'time_limit' => 45,
                    'passing_score' => 75,
                    'is_published' => true,
                ]
            );
        }
    }
}
