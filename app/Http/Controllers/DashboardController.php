<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Withdrawal;
use App\Models\Payment;
use App\Models\Batch;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $isAdmin = $user->role === 'admin';
        $isStudent = $user->role === 'student';

        $studentProfile = null;

        if ($isStudent) {
            $studentProfile = Application::where('student_id', $user->student_id)->first();
        }

        if ($isAdmin) {
            $admittedStudentsCount = Application::where('status', 'approved')->count();
            $pendingStudentsCount = Application::where('status', 'pending')->count();
            $pendingWithdrawalsCount = Withdrawal::where('status', 'pending')->count();
            $pendingPaymentsCount = Payment::where('status', 'pending')->count();
            $admittedStudentsCurrentMonthCount = Application::where('status', 'approved')
                ->whereMonth('created_at', Carbon::now()->month)
                ->whereYear('created_at', Carbon::now()->year)
                ->count();

            $biggestBatch = Batch::orderByDesc('batch_number')->first();
            $biggestBatchNumber = $biggestBatch ? $biggestBatch->batch_number : 'N/A';
            $studentsInBiggestBatchCount = 0;

            if ($biggestBatch) {
                $studentsInBiggestBatchCount = Application::where('status', 'approved')
                    ->where('batch', $biggestBatch->batch_number)
                    ->count();
            }

            $startDate = Carbon::now()->startOfMonth();
            $endDate = Carbon::now()->endOfMonth();

            $admittedStudentsDailyCount = Application::select(
                    DB::raw('DATE(created_at) as date'),
                    DB::raw('count(*) as count')
                )
                ->where('status', 'approved')
                ->whereBetween('created_at', [$startDate, $endDate])
                ->groupBy('date')
                ->orderBy('date')
                ->get()
                ->map(function ($item) {
                    return [
                        'date' => Carbon::parse($item->date)->format('M d'),
                        'count' => $item->count,
                    ];
                });
        } else {
            $admittedStudentsCount = 0;
            $pendingStudentsCount = 0;
            $pendingWithdrawalsCount = 0;
            $pendingPaymentsCount = 0;
            $admittedStudentsCurrentMonthCount = 0;
            $biggestBatchNumber = 'N/A';
            $studentsInBiggestBatchCount = 0;
            $admittedStudentsDailyCount = [];
        }

        return Inertia::render('dashboard', [
            'admittedStudentsCount' => $admittedStudentsCount,
            'pendingStudentsCount' => $pendingStudentsCount,
            'pendingWithdrawalsCount' => $pendingWithdrawalsCount,
            'pendingPaymentsCount' => $pendingPaymentsCount,
            'admittedStudentsCurrentMonthCount' => $admittedStudentsCurrentMonthCount,
            'biggestBatchNumber' => $biggestBatchNumber,
            'studentsInBiggestBatchCount' => $studentsInBiggestBatchCount,
            'admittedStudentsDailyCount' => $admittedStudentsDailyCount,
            'isAdmin' => $isAdmin,
            'isStudent' => $isStudent,
            'studentProfile' => $studentProfile,
        ]);
    }
}
