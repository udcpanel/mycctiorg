<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('quizzes', function (Blueprint $table) {
            // Drop existing foreign key constraint if it exists by its conventional name
            $table->dropForeign('quizzes_course_id_foreign');

            // Temporarily make nullable and set values to null to allow type change
            // This is crucial if there are non-string values or if you want to clear old data
            $table->string('course_id')->nullable()->change();
            DB::table('quizzes')->update(['course_id' => null]);

            // Change the column type to string and add foreign key to courses_list.course_id
            $table->string('course_id')->change();
            $table->foreign('course_id')->references('course_id')->on('courses_list')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('quizzes', function (Blueprint $table) {
            // Drop the foreign key constraint
            $table->dropForeign(['course_id']);

            // Revert to unsignedBigInteger (assuming it was this before)
            // Note: Data loss may occur if string course_ids cannot be mapped back to integer IDs
            $table->unsignedBigInteger('course_id')->change();
            $table->foreign('course_id')->references('id')->on('courses_list');
        });
    }
};