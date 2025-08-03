<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CoursesList_AutoSeeder extends Seeder
{
    public function run()
    {
        $categories = ['Web Development', 'Data Science', 'Design', 'Marketing', 'Business', 'Programming'];
        $titles = [
            'Mastering JavaScript',
            'UI/UX Design Fundamentals',
            'Data Analysis with Python',
            'Digital Marketing Bootcamp',
            'Laravel for Beginners',
            'React.js Crash Course',
            'Machine Learning A-Z',
            'Startup Business Strategy',
            'Backend Development with Node.js',
            'Advanced CSS Techniques',
        ];

        for ($i = 0; $i < 10; $i++) {
            $category = $categories[array_rand($categories)];
            $acronym = '';
            $words = explode(' ', $category);
            foreach ($words as $word) {
                $acronym .= strtoupper(substr($word, 0, 1));
            }
            $courseId = $acronym . (101 + $i);

            DB::table('courses_list')->insert([
                'title' => $titles[$i],
                'course_id' => $courseId,
                'description' => 'This is a detailed course about ' . $titles[$i] . '. It covers everything you need to know to get started and advance in the field.',
                'duration' => rand(3, 8) . ' weeks',
                'course_fee' => rand(2, 4) * 500,
                'category' => $category,
                'lessons' => rand(8, 20) . ' Modules',
                'image' => 'images/courses/sample-' . ($i + 1) . '.jpg',
                'discount' => rand(0, 1) ? rand(10, 50) : null,
                'referral_commission' => rand(5, 20),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
