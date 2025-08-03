<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Admin user
        DB::table('users')->insert([
            'student_id' => '000000',
            'name' => 'Admin',
            'email' => 'admin@myccit.org',
            'password' => Hash::make('Admin123'),
            'role' => 'admin',
            'mobile_number' => '01585450114',
            'date_of_birth' => '2000-01-01',
            'gender' => 'male',
            'nationality' => 'Bangladeshi',
            'education_qualification' => 'Masters',
            'religion' => 'Islam',
            'age' => 30,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // Student users
        $students = [
            [
                'student_id' => '145001',
                'name' => 'Rahim Uddin',
                'email' => 'rahim@myccti.org',
            ],
            [
                'student_id' => '145002',
                'name' => 'Karim Hossain',
                'email' => 'karim@myccti.org',
            ],
            [
                'student_id' => '145003',
                'name' => 'Nasrin Akter',
                'email' => 'nasrin@myccti.org',
            ],
        ];

        foreach ($students as $key => $student) {
            DB::table('users')->insert([
                'student_id' => $student['student_id'],
                'name' => $student['name'],
                'email' => $student['email'],
                'password' => Hash::make('admin123'),
                'role' => 'student',
                'mobile_number' => '0171000000' . ($key + 1),
                'date_of_birth' => '2000-01-01',
                'gender' => in_array($student['name'], ['Nasrin Akter', 'Sumi Akter', 'Amina Khatun']) ? 'female' : 'male',
                'nationality' => 'Bangladeshi',
                'education_qualification' => 'HSC',
                'religion' => 'Islam',
                'age' => 24,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}