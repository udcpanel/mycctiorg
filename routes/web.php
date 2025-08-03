<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Web\AdmissionsController;
use App\Http\Controllers\Web\HomeController;
use App\Http\Controllers\Web\CourseController;
use App\Http\Controllers\Web\AboutController;
use App\Http\Controllers\Web\SuccessStoryController;
use App\Http\Controllers\Web\ContactController;
use Inertia\Inertia;
use App\Http\Controllers\Dashboard\CourseListController;
use App\Http\Controllers\Dashboard\ApplicationsController;
use App\Http\Controllers\Dashboard\UserProfileController;
use App\Http\Controllers\Dashboard\WithdrawalController;
use App\Http\Controllers\Dashboard\AssignExamController;
use App\Http\Controllers\Dashboard\QuizController;
use App\Http\Controllers\Dashboard\QuestionController;
use App\Http\Controllers\Dashboard\StudentResultController;
use App\Http\Controllers\Dashboard\StudentCoursePaymentController;

use App\Http\Controllers\CoursesViewHomeController;

Route::get('/courses-view', [CoursesViewHomeController::class, 'index']);
Route::get('/', [HomeController::class, 'index'])->name('home');


Route::get('/courses', [CourseController::class, 'index'])->name('courses.index');
Route::get('/courses/{course}', [CourseController::class, 'show'])->name('courses.show');
Route::get('/about', [AboutController::class, 'index'])->name('about');
Route::get('/success-stories', [SuccessStoryController::class, 'index'])->name('success-stories');
Route::get('/contact', [ContactController::class, 'index'])->name('contact');
Route::post('/contact', [ContactController::class, 'send'])->name('contact.send');

// Public admission form & submission
Route::get('/admission', [AdmissionsController::class, 'create'])->name('web.admissions.create');
Route::post('/admission/apply', [AdmissionsController::class, 'store'])->name('web.admissions.store');
Route::get('/admission/thank-you', [AdmissionsController::class, 'thankYou'])->name('web.admissions.thankyou');
Route::get('/admission/{admission}/pdf', [AdmissionsController::class, 'downloadPdf'])->name('web.admissions.pdf');
Route::get('payment/verify/{id}', [\App\Http\Controllers\Web\PaymentVerificationController::class, 'verify'])->name('payment.verify');

Route::get('/forgot-admission-roll', [\App\Http\Controllers\Auth\ForgotPasswordController::class, 'createAdmissionRollForm'])->name('forgot.admission.roll');
Route::post('/forgot-admission-roll', [\App\Http\Controllers\Auth\ForgotPasswordController::class, 'findAdmissionRoll'])->name('find.admission.roll');

// Dashboard Routes (base)
use App\Http\Controllers\DashboardController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
});

// Consolidated Dashboard Routes
Route::prefix('dashboard')->name('dashboard.')->middleware(['auth', 'verified', \App\Http\Middleware\AdminMiddleware::class])->group(function () {

    Route::resource('course-list', CourseListController::class)->except(['show']);

    Route::resource('questions', \App\Http\Controllers\Dashboard\QuestionController::class);

    Route::resource('quizzes', \App\Http\Controllers\Dashboard\QuizController::class);

    Route::resource('users', \App\Http\Controllers\Dashboard\UserManagementController::class);

    Route::resource('student-course-payment', \App\Http\Controllers\Dashboard\StudentCoursePaymentController::class)->only(['index']);
    Route::get('student-course-payment/export/pdf', [\App\Http\Controllers\Dashboard\StudentCoursePaymentController::class, 'exportPdf'])->name('student-course-payment.export.pdf');
    Route::get('student-course-payment/export-single-pdf/{application_id}', [\App\Http\Controllers\Dashboard\StudentCoursePaymentController::class, 'exportSinglePdf'])->name('student-course-payment.export-single-pdf');

    Route::post('payments', [\App\Http\Controllers\Dashboard\PaymentController::class, 'store'])->name('payments.store');
Route::post('payments/verify', [\App\Http\Controllers\Dashboard\PaymentController::class, 'verify'])->name('payments.verify');

    Route::get('student-results', [\App\Http\Controllers\Dashboard\StudentResultController::class, 'index'])->name('student-results.index');
    Route::get('student-results/export/pdf', [\App\Http\Controllers\Dashboard\StudentResultController::class, 'exportPdf'])->name('student-results.export.pdf');
    Route::delete('student-results/{attempt}', [\App\Http\Controllers\Dashboard\StudentResultController::class, 'destroy'])->name('student-results.destroy');

    Route::get('withdrawals', [\App\Http\Controllers\Dashboard\WithdrawalController::class, 'index'])->name('withdrawals.index');
    Route::put('withdrawals/{withdrawal}/approve', [\App\Http\Controllers\Dashboard\WithdrawalController::class, 'approve'])->name('withdrawals.approve');
    Route::put('withdrawals/{withdrawal}/reject', [\App\Http\Controllers\Dashboard\WithdrawalController::class, 'reject'])->name('withdrawals.reject');
    Route::get('withdrawals/export/pdf', [\App\Http\Controllers\Dashboard\WithdrawalController::class, 'exportPdf'])->name('withdrawals.export.pdf');
    Route::get('withdrawals/{withdrawal}/receipt', [\App\Http\Controllers\Dashboard\WithdrawalController::class, 'exportReceipt'])->name('withdrawals.export.receipt');

    Route::prefix('batches')->name('batches.')->group(function () {
        Route::get('/', [\App\Http\Controllers\Dashboard\BatchController::class, 'index'])->name('index');
        Route::post('/', [\App\Http\Controllers\Dashboard\BatchController::class, 'store'])->name('store');
        Route::put('{batch}', [\App\Http\Controllers\Dashboard\BatchController::class, 'update'])->name('update');
        Route::delete('{batch}', [\App\Http\Controllers\Dashboard\BatchController::class, 'destroy'])->name('destroy');
    });

    Route::prefix('applications')->name('applications.')->group(function () {
        // Basic CRUD
        Route::get('/', [ApplicationsController::class, 'index'])->name('index');
        Route::get('/{application}', [ApplicationsController::class, 'show'])->name('show');
        Route::delete('/{application}', [ApplicationsController::class, 'destroy'])->name('destroy');
        
        // Status changes
        Route::put('{application}/approve', [ApplicationsController::class, 'approve'])->name('approve');
        Route::post('/{application}/reject', [ApplicationsController::class, 'reject'])->name('reject');
        Route::post('/{application}/update-status', [ApplicationsController::class, 'updateStatus'])->name('updateStatus');
        
        // Bulk actions - all changed to POST to match React component
        Route::post('/bulk-approve', [ApplicationsController::class, 'bulkApprove'])->name('bulk_approve');
        Route::post('/bulk-reject', [ApplicationsController::class, 'bulkReject'])->name('bulk_reject');
        Route::post('/bulk-delete', [ApplicationsController::class, 'bulkDelete'])->name('bulk_delete');
        
        // Export
        Route::get('/export/{format}', [ApplicationsController::class, 'export'])->name('export');
        Route::get('/{application}/pdf', [ApplicationsController::class, 'downloadPdf'])->name('downloadPdf');

    });
});

Route::post('/settings/student-profile', [\App\Http\Controllers\ProfileController::class, 'updateStudentProfile'])->middleware(['auth', 'verified'])->name('student.profile.update');


Route::prefix('settings/my-exam')->middleware(['auth', 'verified'])->group(function () {
    Route::get('/', [\App\Http\Controllers\Dashboard\QuizManagement\QuizController::class, 'index'])
        ->name('settings.my-exam.index');
    
    Route::get('/quizzes/{quiz}', [\App\Http\Controllers\Dashboard\QuizManagement\AttemptController::class, 'show'])
        ->name('settings.my-exam.show');
    
    Route::post('/quizzes/{quiz}/submit', [\App\Http\Controllers\Dashboard\QuizManagement\AttemptController::class, 'submit'])
        ->name('settings.my-exam.submit');
    
    Route::get('/attempts/{attempt}', [\App\Http\Controllers\Dashboard\QuizManagement\AttemptController::class, 'results'])
        ->name('settings.my-exam.results');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';