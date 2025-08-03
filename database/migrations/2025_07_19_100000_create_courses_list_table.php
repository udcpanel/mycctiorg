<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateCoursesListTable extends Migration
{
    public function up()
    {
        Schema::create('courses_list', function (Blueprint $table) {
            $table->id();

            $table->string('title');
            $table->string('course_id')->unique();
            $table->text('description');
            $table->string('duration'); // Example: "10 hours", "4 weeks"
            $table->decimal('course_fee', 8, 2); // Max: 999,999.99

            $table->string('category');
            $table->string('lessons')->nullable(); // Changed from json() to string()

            $table->string('image')->nullable(); // URL or path to the course image
            $table->decimal('discount', 8, 2)->nullable(); // Optional discount
            $table->decimal('referral_commission', 8, 2)->default(0.00); // Default to 0

            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('courses_list');
    }
}
