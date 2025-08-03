<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {       

        // 2. Sessions Table
        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable()->index();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });

        // 3. Applications Table
        Schema::create('applications', function (Blueprint $table) {
            $table->id();

            // Basic Info
            $table->string('application_number', 20)->unique();
            $table->string('name', 100);
            $table->string('father_name', 100)->nullable();
            $table->string('mother_name', 100)->nullable();
            $table->date('date_of_birth')->nullable();
            $table->unsignedTinyInteger('age')->nullable();
            $table->enum('gender', ['male', 'female', 'other'])->nullable();
            $table->string('nationality', 50)->nullable()->default('Bangladeshi');

            // Photo
            $table->string('photo')->nullable();

            // Course Info
            $table->string('course_title', 100)->nullable();
            $table->string('course_id', 20)->nullable();
            $table->string('course_fee', 100)->nullable();
            $table->string('batch', 50)->nullable();
            $table->string('preferred_batch_time', 50)->nullable();

            // Address
            $table->text('present_address')->nullable();
            $table->text('permanent_address')->nullable();

            // Contact
            $table->string('contact_number', 15)->nullable()->index();
            $table->string('email', 100)->nullable()->index();

            // Education & ID
            $table->string('educational_qualification', 100)->nullable();
            $table->string('occupation', 100)->nullable();
            $table->string('religion', 50)->nullable();
            $table->enum('nid_type', ['NID', 'Birth Certificate', 'Passport'])->nullable();
            $table->string('nid_or_birth_or_passport', 17)->nullable();

            // Referral
            $table->unsignedBigInteger('referred_by')->nullable();
            $table->foreign('referred_by')->references('id')->on('users')->nullOnDelete();

            // Admin-only
            $table->enum('status', ['pending', 'under_review', 'waitlisted', 'approved', 'rejected'])->default('pending'); // Updated
            $table->text('rejection_reason')->nullable(); // Added
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->text('admin_notes')->nullable();

            // Indexes
            $table->index('status');
            
            // Full text search
            $table->fullText(['name', 'father_name', 'mother_name']);

            $table->timestamps();
        });

        Schema::create('batches', function (Blueprint $table) {
            $table->id();
            $table->string('batch_number')->unique();
            $table->string('batch_name');
            $table->string('batch_session');
            $table->date('admission_start_date')->nullable();
            $table->date('admission_end_date')->nullable();
            $table->boolean('is_admission_ongoing')->default(false);
            $table->timestamps();

            $table->index('batch_number');
            $table->index('batch_session');
        });


    }

    public function down(): void
    {
        // Schema::dropIfExists('referral_rewards');
        // Schema::dropIfExists('quiz_answers');
        // Schema::dropIfExists('quiz_attempts');
        // Schema::dropIfExists('questions');
        // Schema::dropIfExists('quizzes');


        Schema::dropIfExists('batches');
        Schema::dropIfExists('applications');
        Schema::dropIfExists('sessions');
        
    }
};
