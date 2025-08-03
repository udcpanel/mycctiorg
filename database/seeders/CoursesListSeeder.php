<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CoursesListSeeder extends Seeder
{
    public function run()
    {
        $courses = [
            [
                'title' => 'Certificate in Computer Science & Application',
                'course_id' => 'CCSA101',
                'description' => 'In today’s digital-driven corporate world, computer skills are a must—not just an advantage. Stand out in the competitive job market with our Certificate in Computer Science & Application course!.',
                'duration' => '60 Hour',
                'course_fee' => 3200,
                'category' => 'Professional Skill Development',
                'lessons' => 'Lectures 36',
                'image' => 'course_images/all.jpg',
                'discount' => 10,
                'referral_commission' => 5,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Professional Office Management',
                'course_id' => 'POM102',
                'description' => 'Microsoft office is the most desire and powerful office management software . A lot of practice and useful techniques can make you Master of Microsoft Office. Sharp your professional skill with the assistance of Chittagong Computer Technology Institute most Experienced teachers and their unique techniques.',
                'duration' => '72 Hour',
                'course_fee' => 5000,
                'category' => 'Professional Skill Development',
                'lessons' => 'Lectures 48',
                'image' => 'course_images/all.jpg',
                'discount' => 10,
                'referral_commission' => 5,
                'created_at' => now(),
                'updated_at' => now(),
            ],


            [
                'title' => 'Basic Graphic Design',
                'course_id' => 'BGD103',
                'description' => 'Now-a-days, one of the most popular creative passion is graphic Designing. With a little bit patience, hard work and creativity one can master it easily. To become a Graphic Designer “Computer World” is with you.',
                'duration' => '3 Month',
                'course_fee' => 6000,
                'category' => 'Graphic',
                'lessons' => 'Lectures 30',
                'image' => 'course_images/all.jpg',
                'discount' => 10,
                'referral_commission' => 5,
                'created_at' => now(),
                'updated_at' => now(),
            ],

            [
                'title' => 'Advanced Video Editing',
                'course_id' => 'AVE104',
                'description' => 'Master Professional-Grade Editing & Transform Your Creativity into Stunning Visual Stories!
Take your video editing skills to the next level with industry-standard tools and techniques. Whether you\'re a content creator, marketer, or aspiring filmmaker, this course will equip you with the expertise to produce cinematic-quality videos for YouTube, social media, ads, and more.',
                'duration' => '3 Month',
                'course_fee' => 6000,
                'category' => 'Graphic',
                'lessons' => 'Lectures 36',
                'image' => 'course_images/all.jpg',
                'discount' => 10,
                'referral_commission' => 5,
                'created_at' => now(),
                'updated_at' => now(),
            ],


            [
                'title' => 'Diploma in Office & Graphics Design',
                'course_id' => 'DOGD105',
                'description' => 'Master Essential Office Tools & Creative Design Skills for the Modern Workplace!. This comprehensive diploma bridges business productivity and digital creativity, equipping you with in-demand skills for administrative, corporate, and freelance careers.',
                'duration' => '6 Month',
                'course_fee' => 9000,
                'category' => 'Office & Graphics',
                'lessons' => 'Lectures 50',
                'image' => 'course_images/all.jpg',
                'discount' => 10,
                'referral_commission' => 5,
                'created_at' => now(),
                'updated_at' => now(),
            ],



            [
                'title' => 'Professional Web Design & Development',
                'course_id' => 'PWDD106',
                'description' => 'Now-a-days, one of the most popular passions is Web Design & Development. With a little bit patience, hard work and creativity one can master it easily. To become a Professional Web Designer & Developer “Chittagong Computer Technology Institute” is with you.',
                'duration' => '75 Hour',
                'course_fee' => 12000,
                'category' => 'Web Design & Development',
                'lessons' => 'Lectures 50',
                'image' => 'course_images/all.jpg',
                'discount' => 10,
                'referral_commission' => 5,
                'created_at' => now(),
                'updated_at' => now(),
            ],


            [
                'title' => 'Professional Digital Marketing',
                'course_id' => 'PDM107',
                'description' => 'Digital Marketing introduction Digital Marketing vs Traditional Marketing Website Planning Process Search engine Optimization Social Media marketing Email Marketing.',
                'duration' => '6 Month',
                'course_fee' => 10000,
                'category' => 'Digital Marketing',
                'lessons' => 'Lectures 50',
                'image' => 'course_images/all.jpg',
                'discount' => 10,
                'referral_commission' => 5,
                'created_at' => now(),
                'updated_at' => now(),
            ],
          ];

        DB::table('courses_list')->insert($courses);
    }
}